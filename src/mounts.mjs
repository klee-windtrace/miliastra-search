// L1c: what the node-graph *mounts* and the static/dynamic flag of a .gil look like in the raw level.
//
// Both live inside "component" lists that the GilFile schema keeps opaque (only the name component is decoded), so this
// module walks the raw protobuf of root sections 4 (templates), 5 (entities) and 15 (configs) once and returns facts
// keyed by section + guid. It also reads the folder index (root 6) and the composite palette (root 10.3), which the schema
// leaves opaque as well. See FORMAT.md.
//
// A component is `{1: kind, <payload field>: payload}`; the payload field depends on the kind (kind 1 -> 11, kind 3 -> 13,
// kind 6 -> 21).
//   * Graph mount (entities, prefabs, templates, stage entity, classes): component kind 3, payload
//       13: { 1: { 1: { 1: 1, 2: <graph guid>, 501: <graph service domain> } [, 501: "PlayerBP"|"AvatarBP"] } ... }
//     The wrapper's 501 label exists only on classes: PlayerBP = graph runs on the Player, AvatarBP = on the Character.
//     A host that changes the value of a published graph variable lists it in the slot as `2: variable` (the layout of a custom variable, see
//     varscan.mjs), after the graph reference. Only the values that differ from the graph's own are listed; the entity of a prefab that edits
//     a value stores the value it ends up with (the prefab's, if it did not change it), so a mount without `2` is a mount of the graph's defaults.
//     A player / character *template* is two separate root-4 entries (band 3 / band 4 of the GUID), so there the host
//     itself says which one it is.
//   * Status graph (config type 1): component kind 6 -> field 21 -> 1 -> 1 -> 2 = { 1: 1, 2: <guid>, 501: 20003 };
//     a status without a graph has the same message with only `501: 20003`.
//   * Skill (config types 6, 28, 36; .gia classes 8, 54, 65): the graphs its timeline calls, in timeline order, and its type; see skills.mjs.
//   * Local filter reference (entities, prefabs, projectiles, scan tag configs): a component of a kind that offers a Boolean / integer filter
//       carries `{ 1: 1, 2: <graph guid> }` at a fixed place of its payload and the filter type next to it (see FILTER_SITES); a filter that is not
//       selected is an empty message, or absent. These references are read apart from the graph mounts (`filters`, `filtersOf`).
//   * Dynamic entity: the entry carries an extra list of "dynamic" components (entity field 7, template field 8:
//     hit effects, unit status, ...). A static entity has none, or only a kind-1 component. Base config ids do not tell them apart (a static
//     entity converted to dynamic keeps its static config id), the extra list does.
import { walkRaw } from './decode.mjs';
import { scanVariables, readVariable } from './varscan.mjs';
import { scanSkill, SKILL_BY_CONFIG_TYPE, SKILL_BY_CLASS } from './skills.mjs';

const safe = (b) => { try { return walkRaw(b); } catch { return []; } };
const first = (items, f) => items.find((x) => x.field === f);

/**
 * Static or dynamic? `f` = the decoded fields of an entity definition, `dynField` = its dynamic component list field.
 * Dynamic = the list holds a component other than kind 1. Kind 1 alone (`{1: 1, 11: {}}`) is on static entities too
 * (a native static object such as the Pavilion has exactly that); a dynamic list has more kinds.
 */
export function isDynamic(f, dynField) {
  return f.filter((x) => x.field === dynField && x.wire === 2).some((c) => first(safe(c.value), 1)?.value !== 1);
}

/** The id an entity was created from: `{ 1: id, 2: 1 }` in field 2 of its definition. A prefab's GUID, or the id of a native object. */
const parentOf = (f) => { const p = first(f, 2); return p?.wire === 2 ? first(safe(p.value), 1)?.value ?? null : null; };

/** Resource classes of a .gia whose definition is an entity (field 12) or a template (field 11); both are `{ 1: guid, 2: parent, 5-8: components }` (see scanGiaDefinitions). */
const GIA_ENTITY_CLASSES = new Set([3, 4]), GIA_TEMPLATE_CLASSES = new Set([1, 2, 18, 19, 25]);

/**
 * The same facts for a .gia: an entity resource (class 3 object entity, 4 creation entity) carries the entity definition in its field 12 and a
 * template (1 prefab, 2 creation, 18 player, 19 character, 25 projectile) the template definition in its field 11 (both opaque in the schema),
 * `12 -> 1 = { 1: guid, 2: { 1: parent id, 2: 1 }, 5: [components], 6: [components], 7: [dynamic components], 8: base config }`,
 * i.e. the very layout of a root-5 entry of a .gil; a template has its dynamic components in field 8 instead of 7, like a root-4 entry.
 * Returns one value per resource in the order the decoder lists them (all `resources`, then all `dependencies`):
 * `{ dynamic, parent, variables, graphs, filters }` for an entity and `{ dynamic: null, parent: null, variables, graphs, filters }` for a template (`dynamic` is only
 * told for an object entity: a creation entity is always dynamic; `graphs` = the mounted graphs as in scanSection), `{ ..., variables: null, graphs, skillType }`
 * for a skill (class 8, 54 or 65; `graphs` = the graphs its timeline calls, see skills.mjs), `{ ..., variables: null, graphs: [], filters }` for any other config that uses
 * a filter (scan tag, unit status, effect tool), null for everything else.
 */
export function scanGiaDefinitions(payload) {
  const root = walkRaw(payload);
  const entries = [...root.filter((x) => x.field === 1 && x.wire === 2), ...root.filter((x) => x.field === 2 && x.wire === 2)];
  return entries.map((e) => {
    const f = safe(e.value);
    const cls = first(f, 5)?.value;
    const family = SKILL_BY_CLASS.get(cls);
    if (family) { // a skill: its config is `15 -> 1`, laid out like a root-15 entry of a .gil
      const cfg = safe(first(safe(first(f, 15)?.value ?? new Uint8Array()), 1)?.value ?? new Uint8Array());
      const skill = scanSkill(cfg, [4], family);
      return { dynamic: null, parent: null, variables: null, graphs: skill.graphs.map((guid) => ({ guid, service: family.service, label: null, edits: [] })), filters: [], skillType: skill.type };
    }
    const entity = GIA_ENTITY_CLASSES.has(cls);
    if (!entity && !GIA_TEMPLATE_CLASSES.has(cls)) { // any other config (scan tag, unit status, effect tool, ...): its config is `15 -> 1` too
      const filters = filtersIn(safe(first(safe(first(f, 15)?.value ?? new Uint8Array()), 1)?.value ?? new Uint8Array()), [4, 5], 'config');
      return filters.length ? { dynamic: null, parent: null, variables: null, graphs: [], filters } : null;
    }
    const def = first(safe(first(f, entity ? 12 : 11)?.value ?? new Uint8Array()), 1);
    if (def?.wire !== 2) return null;
    const d = safe(def.value);
    if (!entity) return { dynamic: null, parent: null, variables: scanVariables(d, 8), graphs: mountsIn(d, [6, 7, 8]), filters: filtersIn(d, [6, 7, 8], 'entity') };
    return { dynamic: cls === 3 ? isDynamic(d, 7) : null, parent: parentOf(d), variables: scanVariables(d, 7), graphs: mountsIn(d, [5, 6, 7]), filters: filtersIn(d, [5, 6, 7], 'entity') };
  });
}

/** [{ guid, service, label, edits }] graph references inside the payload of a kind-3 component (field 13); `label` = class slot label, `edits` = the variables the slot lists (readVariable). */
function graphRefs(payload) {
  const out = [];
  for (const slot of safe(payload)) {          // repeated 1
    if (slot.field !== 1 || slot.wire !== 2) continue;
    const inner = safe(slot.value);
    const ref = first(inner, 1);
    const label = first(inner, 501);
    if (!ref || ref.wire !== 2) continue;
    const r = safe(ref.value);
    const guid = first(r, 2)?.value;
    if (guid == null) continue;
    out.push({ guid, service: first(r, 501)?.value ?? null, label: label?.wire === 2 ? new TextDecoder().decode(label.value) : null,
      edits: inner.filter((x) => x.field === 2 && x.wire === 2).map((x) => readVariable(x.value)) });
  }
  return out;
}

/** The graph mounts of a definition `f` (its decoded fields): the kind-3 components of the lists `compFields`, a graph listed once per label. */
function mountsIn(f, compFields) {
  const graphs = [];
  for (const c of f.filter((x) => compFields.includes(x.field) && x.wire === 2)) {
    const comp = safe(c.value);
    if (first(comp, 1)?.value !== 3) continue;
    const p = first(comp, 13);
    if (p?.wire === 2) graphs.push(...graphRefs(p.value));
  }
  const seen = new Set();
  return graphs.filter((g) => { const k = `${g.guid}/${g.label}`; return seen.has(k) ? false : (seen.add(k), true); });
}

// Local filters. The components below hold a reference to a filter graph per filtered item: `ref` is the message `{ 1: 1, 2: <guid> }`.
// `items` is the path (repeated fields) from the component payload to the message that holds the reference (empty: the payload itself),
// `ref` the path from there to the reference, `type` the field next to it with the type of filter that was selected, which is the folder family of
// the graph (13 Boolean filters, 57 integer filters; FOLDER_BY_SERVICE) and so tells the graph's service domain. A site without `type` accepts one kind of
// filter only, the domain of which is `service`. A site with `slots` has items that are effects `{ 1: effect id, 2: parameter* }`: only the parameter
// at index `slots[effect id]` holds a filter, the other parameters of an effect refer to other things (a VFX, a VFX tool, a skill) in the same
// message layout. Of an effect that `slots` does not list, the parameters of the filter parameter type (FILTER_PARAM_TYPE) are the filters.
// `space`: the component kinds of entities, prefabs and projectiles (`entity`) and of root-15 configs (`config`) are numbered apart.
// The parameter of each unit status effect that selects a Boolean filter: 380001 create VFX, 2110001 cast skill, 2160001 and 2170001 (the two effects that
// have no other reference).
// Parameter type (field 1 of a parameter) of a filter selection.
const FILTER_PARAM_TYPE = 10;
const UNIT_STATUS_FILTER_SLOTS = { 380001: 8, 2110001: 3, 2160001: 2, 2170001: 2 };
const FILTER_SITES = [
  { what: 'tab',                 space: 'entity', kind: 17, payload: 27, items: [2],        ref: [6],   type: 504 },
  { what: 'text bubble',         space: 'entity', kind: 28, payload: 39, items: [501],      ref: [504], type: 605 },
  { what: 'nameplate',           space: 'entity', kind: 27, payload: 38, items: [501],      ref: [504], type: 605 },
  { what: 'on-hit detection',    space: 'entity', kind: 12, payload: 22, items: [],         ref: [6],   type: 503 },
  { what: 'loot',                space: 'entity', kind: 36, payload: 47, items: [],         ref: [3],   type: 501 },
  { what: 'effect player',       space: 'entity', kind: 6,  payload: 16, items: [1],        ref: [8],   type: 507 },
  { what: 'character disruptor', space: 'entity', kind: 15, payload: 25, items: [1],        ref: [5],   type: 505 },
  { what: 'creation disruptor',  space: 'entity', kind: 48, payload: 58, items: [1],        ref: [3],   type: 505 },
  { what: 'scan tag',            space: 'config', kind: 55, payload: 67, items: [1, 501],   ref: [501], type: 512 },
  { what: 'unit status effect',  space: 'config', kind: 6,  payload: 21, items: [1, 3, 1],    ref: [12],  service: 20001, slots: UNIT_STATUS_FILTER_SLOTS },
  { what: 'effect tool track',   space: 'config', kind: 90, payload: 82, items: [1, 1, 11, 3, 12], ref: [3], type: 2 },
];
const FILTER_SERVICE_BY_TYPE = { 13: 20001, 57: 20006 };
const children = (bufs, field) => bufs.flatMap((b) => safe(b).filter((x) => x.field === field && x.wire === 2).map((x) => x.value));

/**
 * The local filters a definition `f` (its decoded fields) refers to: [{ guid, service }] over the kinds of FILTER_SITES found in the component lists
 * `compFields`, in the order of the file, a filter listed once. `service` = the service domain implied by the selected filter type (null when the file
 * does not say). `space` = which numbering of component kinds the lists use (FILTER_SITES).
 */
export function filtersIn(f, compFields, space) {
  const out = [], seen = new Set();
  for (const c of f.filter((x) => compFields.includes(x.field) && x.wire === 2)) {
    const comp = safe(c.value);
    const kind = first(comp, 1)?.value;
    const site = FILTER_SITES.find((s) => s.space === space && s.kind === kind);
    const payload = site ? first(comp, site.payload) : null;
    if (payload?.wire !== 2) continue;
    let items = [payload.value];
    for (const field of site.items) items = children(items, field);
    if (site.slots) {
      items = items.flatMap((effect) => {
        const slot = site.slots[first(safe(effect), 1)?.value];
        const params = children([effect], 2);
        if (slot != null) return params[slot] ? [params[slot]] : [];
        return params.filter((p) => first(safe(p), 1)?.value === FILTER_PARAM_TYPE);
      });
    }
    for (const item of items) {
      let refs = [item];
      for (const field of site.ref) refs = children(refs, field);
      const type = first(safe(item), site.type)?.value;
      for (const ref of refs) {
        const guid = first(safe(ref), 2)?.value;
        if (guid == null) continue;
        const service = (site.type != null ? FILTER_SERVICE_BY_TYPE[type] : site.service) ?? null, key = `${guid}/${service}`;
        if (!seen.has(key)) { seen.add(key); out.push({ guid, service }); }
      }
    }
  }
  return out;
}

/**
 * Raw facts per entry of one root section.
 * @param compFields  which fields of an entry are component lists (graph mounts are searched in all of them)
 * @param dynField    the field holding the dynamic component list (null if the section has none)
 * @param configs     the section holds configs (root 15): their status graph and skill timeline are read too
 * Returns Map(guid -> { graphs: [{guid, service, label, edits}], filters: [{guid, service}] (see filtersIn), dynamic: boolean|null, parent: id|null, statusGraph: {guid,service}|null|undefined,
 *   variables: [custom variable] | null (a section without a dynamic list: see varscan.mjs), skill: { type, graphs: [guid] } | undefined (a skill config, see skills.mjs) }).
 */
export function scanSection(rootItems, section, { compFields, dynField = null, configs = false }) {
  const out = new Map();
  for (const sec of rootItems.filter((x) => x.field === section && x.wire === 2)) {
    for (const e of safe(sec.value)) {
      const f = safe(e.value);
      const guid = first(f, 1)?.value;
      if (guid == null) continue;
      let statusGraph;
      for (const c of f.filter((x) => compFields.includes(x.field) && x.wire === 2)) {
        const comp = safe(c.value);
        const kind = first(comp, 1)?.value;
        if (configs && kind === 6) {
          const p = first(comp, 21);
          const ref = p?.wire === 2 ? first(safe(first(safe(first(safe(p.value), 1)?.value ?? new Uint8Array()), 1)?.value ?? new Uint8Array()), 2) : null;
          if (ref?.wire === 2) { const r = safe(ref.value); const g = first(r, 2)?.value; statusGraph = g != null ? { guid: g, service: first(r, 501)?.value ?? null } : null; }
        }
      }
      const dynamic = dynField == null ? null : isDynamic(f, dynField);
      const family = configs ? SKILL_BY_CONFIG_TYPE.get(first(f, 2)?.value) : null;
      out.set(guid, { parent: parentOf(f), graphs: mountsIn(f, compFields), filters: filtersIn(f, compFields, configs ? 'config' : 'entity'), dynamic, statusGraph, skill: family ? scanSkill(f, compFields, family) : undefined,
        variables: dynField == null ? null : scanVariables(f, dynField) });
    }
  }
  return out;
}

// The folder index (root 6): one entry per resource family, `{1: family, 2: root{1:"root", 4: [custom folder]}, 3: default tab}`;
// a folder / tab is `{1: name, 5: [{1: type, 2: guid}]}`. GUIDs repeat across kinds, so an item is keyed by "family/type/guid".
// The family is needed besides the type: family 3 (every entity and prefab instance) lists prefabs with the same type code as the
// prefab family 6. The order of the custom folders and of the items inside a folder is the order the editor lists them in.
const decode = (b) => new TextDecoder().decode(b);
// Folder-index family of the entity node graphs; composites (also entity-domain graphs) share its default tab.
export const COMPOSITE_FAMILY = 4;
// Where each graph domain (service_domain) is filed: its family and item type code.
export const FOLDER_BY_SERVICE = {
  20000: { family: 4, type: 800 }, 20001: { family: 13, type: 2100 }, 20002: { family: 14, type: 2200 }, 20003: { family: 15, type: 2300 },
  20004: { family: 16, type: 2400 }, 20005: { family: 20, type: 4300 }, 20006: { family: 57, type: 6300 }, 20007: { family: 58, type: 6600 },
  20008: { family: 59, type: 6700 }, 20009: { family: 60, type: 6800 }, 20010: { family: 67, type: 7400 },
};
// The same for the non-graph resources whose folders are decoded, by resource class (see gil.mjs): prefab, status config,
// skill, custom creation skill, character control skill.
export const FOLDER_BY_CLASS = {
  1: { family: 6, type: 100 }, 7: { family: 11, type: 1900 }, 8: { family: 12, type: 2800 }, 54: { family: 61, type: 6900 }, 65: { family: 68, type: 7500 },
};
/** Key of an item of the folder index (see scanFolderIndex). */
export const folderKey = (place, guid) => `${place.family}/${place.type}/${guid}`;
/** `folderRank` of the default tab (every custom folder has a rank of 0 or more). */
export const DEFAULT_TAB_RANK = -1;

/**
 * { byKey: Map(folderKey -> folder or tab name),
 *   placeByKey: Map(folderKey -> { rank, pos }), rank = position of the folder among the custom folders of its family
 *     (DEFAULT_TAB_RANK for the default tab), pos = position of the item inside its folder,
 *   defaultTab: Map(family -> name of that family's default tab) }.
 * The default tab is the entry's field 3 ("Uncategorized Tab", localized with the game language); custom folders are
 * field 2.4 (a user folder lives under the "root" node, which is field 2).
 */
export function scanFolderIndex(rootItems) {
  const byKey = new Map(), placeByKey = new Map(), defaultTab = new Map();
  const visit = (buf, rank, famId) => {
    const m = safe(buf), nm = first(m, 1);
    const name = nm?.wire === 2 ? decode(nm.value) : null;
    let pos = 0;
    for (const it of m) {
      if (it.wire !== 2) continue;
      if (it.field === 5) {
        const e = safe(it.value); const t = first(e, 1)?.value, g = first(e, 2)?.value;
        if (name != null && t != null && g != null) { const key = `${famId}/${t}/${g}`; byKey.set(key, name); placeByKey.set(key, { rank, pos: pos++ }); }
      }
    }
  };
  for (const s of rootItems.filter((x) => x.field === 6 && x.wire === 2)) for (const e of safe(s.value)) {
    if (e.field !== 1 || e.wire !== 2) continue;
    const fam = safe(e.value), famId = first(fam, 1)?.value;
    let customRank = 0;
    const tab = fam.find((c) => c.field === 3 && c.wire === 2);
    if (tab) {
      visit(tab.value, DEFAULT_TAB_RANK, famId);
      const nm = first(safe(tab.value), 1);
      if (nm?.wire === 2 && famId != null) defaultTab.set(famId, decode(nm.value));
    }
    // folders sit under the "root" node (field 2); its own items, if any, are not filed in a folder
    for (const root of fam.filter((c) => c.field === 2 && c.wire === 2)) {
      for (const f of safe(root.value).filter((x) => x.field === 4 && x.wire === 2)) visit(f.value, customRank++, famId);
    }
  }
  return { byKey, placeByKey, defaultTab };
}

/**
 * The composite palette (root 10 field 3): `{2: {1: "Composite Node", 2: [{1: folder name, 3: [{1: {5: declaration id}}]}]}}`.
 * The id is the one nodes call the composite by (its declaration's), which can differ from the body's GUID.
 * Returns Map(declaration id -> folder name). A composite that sits in no custom folder is not listed at all: it is in
 * the default tab (see COMPOSITE_FAMILY). `ranks` (optional Map) receives the position of each folder in the palette.
 */
export function scanCompositeFolders(rootItems, ranks = new Map()) {
  const out = new Map();
  for (const s of rootItems.filter((x) => x.field === 10 && x.wire === 2)) for (const it of safe(s.value)) {
    if (it.field !== 3 || it.wire !== 2) continue;
    const pal = first(safe(it.value), 2);
    if (!pal || pal.wire !== 2) continue;
    const pm = safe(pal.value);
    let rank = 0;
    for (const folder of pm.filter((x) => x.field === 2 && x.wire === 2)) {
      const fm = safe(folder.value), fname = first(fm, 1);
      if (fname?.wire !== 2) continue;
      const thisRank = rank++;
      for (const ref of fm.filter((x) => x.field === 3 && x.wire === 2)) {
        const loc = first(safe(ref.value), 1);
        const g = loc?.wire === 2 ? first(safe(loc.value), 5)?.value : null;
        if (g != null) { out.set(g, decode(fname.value)); ranks.set(g, thisRank); }
      }
    }
  }
  return out;
}

/** All raw facts of a level payload: { templates, entities, configs } maps (see scanSection), plus the folder indexes. */
export function scanLevel(payload) {
  const root = walkRaw(payload);
  const compositeRanks = new Map();
  return {
    templates: scanSection(root, 4, { compFields: [6, 7, 8], dynField: 8 }),
    entities: scanSection(root, 5, { compFields: [5, 6, 7], dynField: 7 }),
    configs: scanSection(root, 15, { compFields: [4, 5], configs: true }),
    folders: scanFolderIndex(root),
    compositeFolders: scanCompositeFolders(root, compositeRanks),
    compositeRanks,
  };
}

/**
 * Every graph mount of a bundle, joined to the graph resource: [{ host, slot, guid, service, graph|null, edits }] (`edits`: see the mount's layout above).
 * GIL GUIDs are unique per kind only, so the graph is looked up by GUID *and* service domain (the mount carries it);
 * composite bodies cannot be mounted. `graph` is null when the file has no such graph (mount left dangling).
 */
export function mountsOf(bundle) {
  const graphs = bundle.resources.filter((r) => r.kind === 'graph' && r.graph && r.graph.kind !== 21002);
  const out = [];
  for (const host of bundle.resources) for (const m of host.mounts || []) {
    const graph = graphs.find((g) => g.guid === m.graph && (m.service == null || g.graph.service === m.service)) ?? null;
    out.push({ host, slot: m.slot, guid: m.graph, service: m.service, graph, edits: m.edits ?? [] });
  }
  return out;
}

/**
 * Every local filter reference of a bundle, joined to the graph resource: [{ host, slot: 'filter', guid, service, graph|null }]; the graph is looked up by
 * GUID and service domain like a mount's (`service` is null when the file does not tell the filter type: any domain). `graph` is null when the file has no
 * such graph. Filters are not graph mounts: `mountsOf`, and with it the reference index and the usage of graphs, does not see them.
 */
export function filtersOf(bundle) {
  const graphs = bundle.resources.filter((r) => r.kind === 'graph' && r.graph && r.graph.kind !== 21002);
  const out = [];
  for (const host of bundle.resources) for (const f of host.filters || []) {
    const graph = graphs.find((g) => g.guid === f.guid && (f.service == null || g.graph.service === f.service)) ?? null;
    out.push({ host, slot: 'filter', guid: f.guid, service: f.service, graph });
  }
  return out;
}
