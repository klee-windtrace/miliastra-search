// L1b: .gil (whole-stage save) -> the same "entry" objects a .gia AssetBundle contains.
//
// A .gil has the same container as a .gia, but its payload is the entire stage (level). The graphs live in the
// node-graph section (root field 10) as bare messages without ResourceEntry wrappers, so this module only has to (1) decode the level with the GilFile schema, (2) re-wrap those messages as
// ResourceEntry-shaped objects (graph_data / interface_data / struct_data) and (3) list every other resource the level
// holds as an "opaque" entry (name / class / GUID, plus the graph mounts and static/dynamic flag read by mounts.mjs).
// model.mjs then treats both formats identically.
//
// GIL carries no resource_class field (GIA does), so the class is *derived*:
//   * graphs         from the service domain of the graph identity
//   * declarations   send-signal -> 14, everything else (composite, listen signal, struct nodes) -> 12
//   * configs (15)   from the entry's own `config_type` field
//   * templates/entities from the GUID band (see `band`) and, for projectiles, the base config id
// Classes that GIA has no number for get a `GIL_*` name and classId null (printed as `class=-`).

import { decodeMessage, recordSizes, walkRaw } from './decode.mjs';
import { scanLevel, FOLDER_BY_SERVICE, FOLDER_BY_CLASS, folderKey, COMPOSITE_FAMILY, DEFAULT_TAB_RANK } from './mounts.mjs';
import { SKILL_BY_CONFIG_TYPE } from './skills.mjs';

const GRAPH_CLASS_BY_SERVICE = { 20000: 9, 20001: 10, 20002: 11, 20003: 22, 20004: 23, 20005: 46, 20006: 47, 20007: 51, 20008: 52, 20009: 53, 20010: 64 };

// root.15 entry `config_type` -> ResourceClass
const CONFIG_CLASS = { 1: 7, 4: 17, 6: 8, 7: 16, 9: 26, 17: 30, 18: 45, 22: 39, 26: 49, 27: 48, 28: 54, 30: 60, 32: 58, 36: 65 };
const CONFIG_EXTRA = { 5: 'GIL_GROWTH_CURVE', 12: 'GIL_INVENTORY_TEMPLATE' };

const PROJECTILE_BASE_CONFIG = 10003001;

// GUID bands: the game allocates GUIDs in blocks of 2^22 starting at 0x40000000; the block index tells the family.
const band = (guid) => (guid >= 0x40000000 ? (guid - 0x40000000) >>> 22 : -1);
const TEMPLATE_CLASS_BY_BAND = { 1: 1, 2: 2, 3: 18, 4: 19 };          // object, creation, player template, character template
const ENTITY_CLASS_BY_BAND = { 1: 3, 2: 4 };                          // object entity, creation entity
const ENTITY_EXTRA_BY_BAND = { 3: 'GIL_PLAYER_ENTITY', 4: 'GIL_CHARACTER_ENTITY', 5: 'GIL_LEVEL_ENTITY' };

const componentName = (comps) => (comps || []).find((c) => c.kind === 1)?.name?.text ?? '';

// The `slot` of a mount says which kind of host a graph is mounted on: 'entity' (entities, prefabs, stage entity),
// 'player' / 'character' (the two template halves; a class says it per mounted graph, by its PlayerBP / AvatarBP label),
// 'status' (a status config), 'skill' (a skill: the graphs its timeline calls). The two tables below give the slot of a template and of a class graph.
const TEMPLATE_SLOT_BY_BAND = { 3: 'player', 4: 'character' };
const CLASS_SLOT_BY_LABEL = { PlayerBP: 'player', AvatarBP: 'character' };
const CONFIG_TYPE_STATUS = 1, CONFIG_TYPE_CLASS = 4;

// Folder facts of the folder-index entry `key` (see folderKey): { folder, folderRank, folderPos }, or {} when it is not listed.
function folderOf(raw, key) {
  const place = raw.folders.placeByKey.get(key);
  return place ? { folder: raw.folders.byKey.get(key), folderRank: place.rank, folderPos: place.pos } : {};
}

const LIST_OF_STRUCT = 26, STRUCT = 25; // server type ids of L<Struct> and Struct

/**
 * The variables the level's saves declare, as custom variables in the shape of varscan.mjs. Each slot of an in-game save (root 31) is a list of structs with no
 * initial content; a mirrored save (root 54) is one struct, the generated "Mirrored Save" struct (its primary key and its data content). A save is not tied to a
 * template in the file, so every player template and player entity has all of them. A variable that several saves declare alike is listed once.
 */
function saveVariables(g) {
  const out = [];
  const add = (name, typeId, structId, value) => { if (!out.some((v) => v.name === name && v.typeId === typeId && v.structId === structId)) out.push({ name, typeId, structId, keyType: null, valueType: null, value }); };
  for (const save of g.save_data?.sets || []) {
    for (const slot of save.body?.slots || []) add(slot.name ?? '', LIST_OF_STRUCT, slot.type?.struct_id ?? null, { k: 'list', items: [] });
  }
  for (const save of g.mirror_saves?.sets || []) {
    if (save.body?.variable != null) add(save.body.variable, STRUCT, save.body.type?.struct_id ?? null, { k: 'struct', items: [] });
  }
  return out;
}

/** The structs a save refers to, as { structId, role, note }: its slots (in-game save), or the generated struct and the data struct (mirrored save). */
const slotRefs = (save) => (save.body?.slots || []).filter((s) => s.type?.struct_id != null).map((s) => ({ structId: s.type.struct_id, role: 'save-slot', note: `${save.body.name ?? ''}: ${s.name ?? ''}` }));
const mirrorRefs = (save) => [
  ...(save.body?.type?.struct_id != null ? [{ structId: save.body.type.struct_id, role: 'mirrored-save', note: `${save.body.name ?? ''}: ${save.body.variable ?? ''}` }] : []),
  ...(save.body?.content?.type?.struct_id != null ? [{ structId: save.body.content.type.struct_id, role: 'mirrored-save-content', note: `${save.body.name ?? ''}: ${save.body.content.name ?? ''}` }] : []),
];

// Root fields that hold several kinds of content: their sections are their sub-fields.
const SPLIT_ROOTS = new Set([10, 11, 44]);
const varintLength = (n) => { let len = 1; while (n >= 128) { n = Math.floor(n / 128); len++; } return len; };

/**
 * The raw sections of a level payload and the bytes each takes in the file, tags and lengths included: [{ section: 'root.4', size }]. Every length-delimited
 * field that holds something is a section, whether it is interpreted or not; scalar fields are left out.
 */
export function sectionSizes(payload) {
  const sizes = new Map();
  const walk = (buf, prefix) => {
    for (const it of walkRaw(buf)) {
      if (it.wire !== 2 || !it.value.length) continue;
      if (prefix === 'root' && SPLIT_ROOTS.has(it.field)) { walk(it.value, `root.${it.field}`); continue; }
      const section = `${prefix}.${it.field}`;
      sizes.set(section, (sizes.get(section) ?? 0) + varintLength(it.field * 8) + varintLength(it.value.length) + it.value.length);
    }
  };
  walk(payload, 'root');
  return [...sizes].map(([section, size]) => ({ section, size }));
}

/** Every non-graph resource in root order. Each: { section, size, classId|null, className|null, guid, name, mounts?, filters?, dynamic? }. */
function listOpaque(g, raw) {
  const out = [];
  // every loop below goes through `each` and adds one resource per element, which is the record the resource takes its size from
  let size = 0;
  function* each(list) { for (const x of list || []) { size = recordSizes.get(x); yield x; } }
  const add = (section, classId, className, guid, name, extra) => out.push({ section, size, classId, className, guid: guid ?? null, name: name ?? '', ...extra });
  // the variables of a player template or player entity: its own custom variables, then those of the in-game saves it does not declare itself
  const saves = saveVariables(g);
  const withSaves = (vars) => (vars ? [...vars, ...saves.filter((s) => !vars.some((v) => v.name === s.name && v.typeId === s.typeId && v.structId === s.structId))] : vars);
  const graphMounts = (info, slotOf) => (info?.graphs || []).map((r) => ({ slot: slotOf(r), graph: r.guid, service: r.service, edits: r.edits }));
  for (const t of each(g.templates?.entries)) {
    const cls = t.config_id === PROJECTILE_BASE_CONFIG && band(t.guid) === 1 ? 25 : TEMPLATE_CLASS_BY_BAND[band(t.guid)];
    const slot = TEMPLATE_SLOT_BY_BAND[band(t.guid)] || 'entity';
    add('root.4', cls ?? 0, cls == null ? 'UNKNOWN_TYPE' : null, t.guid, componentName(t.components), { mounts: graphMounts(raw.templates.get(t.guid), () => slot), filters: raw.templates.get(t.guid)?.filters ?? [], variables: (cls === 18 ? withSaves : (x) => x)(raw.templates.get(t.guid)?.variables ?? null) });
  }
  for (const e of each(g.entities?.entries)) {
    const b = band(e.guid);
    const info = raw.entities.get(e.guid);
    // Player / character entities mirror their template (same name, same graphs): the mounts and filters are reported on the template only.
    const mirror = ENTITY_EXTRA_BY_BAND[b] === 'GIL_PLAYER_ENTITY' || ENTITY_EXTRA_BY_BAND[b] === 'GIL_CHARACTER_ENTITY';
    const mounts = mirror ? [] : graphMounts(info, () => 'entity'), filters = mirror ? [] : info?.filters ?? [];
    // An object entity is STATIC unless it carries the dynamic component list (see mounts.mjs). Creation entities are always dynamic.
    if (b === 1) add('root.5', 3, info?.dynamic === false ? 'STATIC_ENTITY' : null, e.guid, componentName(e.components), { mounts, filters, dynamic: info?.dynamic !== false, parent: info?.parent ?? null, variables: info?.variables ?? null });
    else if (ENTITY_CLASS_BY_BAND[b]) add('root.5', ENTITY_CLASS_BY_BAND[b], null, e.guid, componentName(e.components), { mounts, filters, parent: info?.parent ?? null, variables: info?.variables ?? null });
    else add('root.5', null, ENTITY_EXTRA_BY_BAND[b] || 'UNKNOWN_TYPE', e.guid, componentName(e.components), { mounts, filters, parent: info?.parent ?? null, variables: (ENTITY_EXTRA_BY_BAND[b] === 'GIL_PLAYER_ENTITY' ? withSaves : (x) => x)(info?.variables ?? null) });
  }
  for (const t of each(g.terrains?.entries)) add('root.7', 5, null, t.guid, t.info?.name);
  for (const u of each(g.ui?.entries)) {
    const name = (u.info || []).find((i) => i.name)?.name?.text ?? '';
    if (u.parent) add('root.9', 15, null, u.guid, name);          // control: has a parent layout
    else if (name) add('root.9', 20, null, u.guid, name);         // layout
    else add('root.9', null, 'GIL_UI_UNNAMED', u.guid, '');
  }
  for (const p of each(g.level_settings?.respawn_points?.entries)) add('root.11.3', null, 'GIL_RESPAWN_POINT', p.guid, p.name);
  for (const p of each(g.level_settings?.preset_points?.entries)) add('root.11.5', 6, null, p.guid, p.name);
  for (const t of each(g.global_timers?.entries)) add('root.12', 24, null, null, t.name);   // timers have no GUID in a level
  for (const c of each(g.configs?.entries)) {
    const name = componentName(c.components);
    const info = raw.configs.get(c.guid);
    let mounts = [];
    const status = c.config_type === CONFIG_TYPE_STATUS ? info?.status ?? null : null;
    if (status?.graph) mounts = [{ slot: 'status', graph: status.graph.guid, service: status.graph.service, edits: [] }];
    if (c.config_type === CONFIG_TYPE_CLASS) mounts = graphMounts(info, (r) => CLASS_SLOT_BY_LABEL[r.label] || 'entity');
    const family = SKILL_BY_CONFIG_TYPE.get(c.config_type);
    if (family && info?.skill) mounts = info.skill.graphs.map((guid) => ({ slot: 'skill', graph: guid, service: family.service, edits: [] }));
    if (CONFIG_CLASS[c.config_type]) add('root.15', CONFIG_CLASS[c.config_type], null, c.guid, name, { mounts, filters: info?.filters ?? [], skillType: info?.skill?.type, status });
    else add('root.15', null, CONFIG_EXTRA[c.config_type] || `GIL_CONFIG_${c.config_type}`, c.guid, name, { mounts, filters: info?.filters ?? [] });
  }
  for (const c of each(g.cameras?.entries)) add('root.18', 13, null, c.guid, c.info?.name);
  for (const u of each(g.unit_tags?.entries)) add('root.30', 44, null, u.guid, u.name);
  for (const s of each(g.save_data?.entries)) add('root.31', 41, null, s.guid, s.info?.name?.text);
  for (const s of each(g.save_data?.sets)) add('root.31', 41, null, s.guid, s.body?.name, { structRefs: slotRefs(s) });
  for (const s of each(g.mirror_saves?.sets)) add('root.54', 41, null, s.guid, s.body?.name, { structRefs: mirrorRefs(s) });
  for (const s of each(g.mirror_saves?.temp)) add('root.54', 41, null, s.guid, s.body?.name);
  for (const n of each(g.player_notifications?.entries)) add('root.55', null, 'GIL_PLAYER_NOTIFICATION', n.guid, n.body?.name, { structRefs: n.body?.type?.struct_id != null ? [{ structId: n.body.type.struct_id, role: 'player-notification', note: n.body.name ?? '' }] : [] });
  for (const p of each(g.paths?.entries)) add('root.32', 38, null, p.guid, componentName(p.components));
  for (const d of each(g.deployment_groups?.entries)) add('root.33', 43, null, d.guid, d.name);
  for (const s of each(g.scene_templates?.kind_a)) add('root.44.1', 55, null, s.guid, s.name);
  for (const s of each(g.scene_templates?.kind_b)) add('root.44.2', 56, null, s.guid, s.name);
  return out;
}

/**
 * Decode a .gil payload. Returns an AssetBundle-shaped object (`resources` only, no `dependencies`: a level has no
 * primary/dependency split) plus `level` metadata. Every entry carries `_gil` = { section, folder?, folderRank?, folderPos?, mounts?, filters?, dynamic?, parent?, variables?, skillType?, status? }, and
 * { classId, className } when the class is not the plain numeric `resource_class`.
 */
export function decodeGil(payload, root, census) {
  const g = decodeMessage(payload, root.messages.get('GilFile'), census);
  const ng = g.node_graphs || {};
  const raw = scanLevel(payload);
  const resources = [];
  const push = (e, section, record) => resources.push({ ...e, _gil: { section, size: recordSizes.get(record), ...(e._gil || {}) } });

  for (const w of ng.graphs || []) {
    const gr = w.graph;
    const where = FOLDER_BY_SERVICE[gr?.identity?.service_domain];
    const key = where && folderKey(where, gr?.identity?.runtime_id);
    push({ identity: { asset_guid: gr?.identity?.runtime_id }, internal_name: gr?.display_name || '',
      resource_class: GRAPH_CLASS_BY_SERVICE[gr?.identity?.service_domain] ?? 0, graph_data: { inner: w }, _gil: folderOf(raw, key) }, 'root.10.1', w);
  }
  for (const w of ng.interfaces || []) {
    const f = w.interface;
    push({ identity: { asset_guid: f?.id?.shell_ref?.runtime_id }, internal_name: f?.name || '',
      resource_class: f?.impl?.send_signal ? 14 : 12, interface_data: { inner: w } }, 'root.10.2', w);
  }
  // The palette lists a composite by its declaration's id (the id nodes call it by), not by the body's GUID, which can differ.
  const declOfBody = new Map();
  for (const w of ng.interfaces || []) {
    const body = w.interface?.id?.graph_ref?.runtime_id, decl = w.interface?.id?.shell_ref?.runtime_id;
    if (body != null && decl != null) declOfBody.set(body, decl);
  }
  for (const w of ng.composite_bodies || []) {
    const gr = w.graph;
    // a composite in no custom palette folder is not listed anywhere: it is in the default tab
    const guid = declOfBody.get(gr?.identity?.runtime_id) ?? gr?.identity?.runtime_id;
    const inFolder = raw.compositeFolders.has(guid);
    const place = inFolder ? { folder: raw.compositeFolders.get(guid), folderRank: raw.compositeRanks.get(guid) }
      : { folder: raw.folders.defaultTab.get(COMPOSITE_FAMILY), folderRank: DEFAULT_TAB_RANK };
    push({ identity: { asset_guid: gr?.identity?.runtime_id }, internal_name: gr?.display_name || '',
      resource_class: GRAPH_CLASS_BY_SERVICE[gr?.identity?.service_domain] ?? 0, graph_data: { inner: w }, _gil: place }, 'root.10.4', w);
  }
  for (const sd of ng.structs || []) {
    push({ identity: { asset_guid: sd.concreteField?.id ?? sd.genericField?.id }, internal_name: '',
      resource_class: 29, struct_data: { def: sd } }, 'root.10.6', sd);
  }
  for (const o of listOpaque(g, raw)) {
    const where = FOLDER_BY_CLASS[o.classId];
    resources.push({ identity: { asset_guid: o.guid ?? undefined }, internal_name: o.name, resource_class: o.classId ?? 0,
      _gil: { section: o.section, size: o.size, className: o.className, classId: o.classId, mounts: o.mounts || [], filters: o.filters || [], dynamic: o.dynamic, parent: o.parent ?? null, variables: o.variables ?? null, skillType: o.skillType ?? null, status: o.status ?? null, structRefs: o.structRefs ?? [],
        ...(where && o.guid != null ? folderOf(raw, folderKey(where, o.guid)) : {}) } });
  }
  return {
    ab: { resources, dependencies: [], mode_flag: g.mode_flag, engine_version: g.engine_version },
    level: { name: g.level_name ?? '', stageId: g.stage_id ?? null, originId: g.origin_id ?? null, created: g.created != null ? Number(g.created) : null, sharedCreation: g.shared_creation === 1 },
  };
}
