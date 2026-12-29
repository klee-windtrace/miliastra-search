// The `attr` mode: one item per file with the attributes set in the editor, as resolved data: the unit statuses with their settings and effects.
// An item of `attr` in the attr report (see JSON.md); src/present/attr.mjs prints it.
//   fileAttr(bundle, db, { analysis }) -> plain data object
// Every stored setting is in the data, also one that another setting switches off (the renderer decides what to show).
import { folderLabel } from './model.mjs';
import { graphRef } from './present/doc.mjs';
import { effectInfo } from './status.mjs';
import { analyzeBundle, graphLabel, fileFacts } from './analyze.mjs';

/** What a reference of an effect can point at: the resource classes per kind of reference (a guid is unique per kind only). */
const REF_CLASSES = {
  status: ['UNIT_STATUS'],
  skill: ['SKILL', 'CONTROL_SKILL', 'CUSTOM_CREATION_SKILL'],
  shield: ['SHIELD'],
  scan_tag: ['SCAN_TAG'],
  ui_control: ['UI_CONTROL'],
  vfx: ['VFX_TOOL'],
  attribute_group: ['GIL_CONFIG_31', 'class#59'],
};
/** Same name status update strategy by number. */
const UPDATE_STRATEGIES = ['cannot_update', 'minimum_time_remaining', 'earliest_update_time', 'earliest_application_time'];
/** Skill slot parameter -> value of the game's "Skill Slot" enum family. */
const SKILL_SLOT_FAMILY = 31, SKILL_SLOT_BASE = 3100;

export function fileAttr(bundle, db, { analysis = null } = {}) {
  const { R, dup, mountsOfHost } = analysis ?? analyzeBundle(bundle, db);

  const nameOf = (kind, guid) => {
    const hit = bundle.resources.find((x) => x.guid === guid && REF_CLASSES[kind].includes(x.className));
    return hit ? { class_name: hit.className, name: hit.name } : null;
  };
  // a value name of the node database reads `<family name>_<value name>`; the value name alone says enough next to its parameter
  const enumName = (family, value) => db.pick(db.enums[family]?.values?.[value])?.replace(/^.*[_＿]/, '') ?? null;
  const filterGraph = (guid) => bundle.resources.find((x) => x.kind === 'graph' && x.graph && x.guid === guid && x.graph.service === 20001) ?? null;

  const enumValue = (family, value) => { const n = enumName(family, value); return { kind: 'enum', set: true, value, names: n == null ? [] : [n] }; };
  const id = (value, resource) => ({ kind: 'id', set: true, value, resource });
  /** A value of a parameter as a `value` object of the report, read as its spec says. */
  const valueOf = (p, spec) => {
    const set = true;
    if (spec.ref) return id(p.value, p.value ? nameOf(spec.ref, p.value) : null);
    if (spec.slot) return enumValue(SKILL_SLOT_FAMILY, SKILL_SLOT_BASE + p.value);
    if (spec.labels) return { kind: 'str', set, value: spec.labels[p.value] ?? `#${p.value}` };
    if (p.kind === 'set') return { kind: 'list', set, items: p.value.map((v) => (spec.family ? enumValue(spec.family, v) : { kind: 'int', set, value: v })) };
    if (spec.family) return enumValue(spec.family, p.value);
    switch (p.kind) {
      case 'int': case 'enum': return { kind: 'int', set, value: p.value + (spec.offset ?? 0) };
      case 'float': return { kind: 'float', set, value: p.value };
      case 'bool': return { kind: 'bool', set, value: p.value };
      case 'str': return { kind: 'str', set, value: p.value };
      case 'strings': return { kind: 'list', set, items: p.value.map((value) => ({ kind: 'str', set, value })) };
      case 'ref': return id(p.value, null);
      default: return null; // a vector (coordinates) or an empty slot
    }
  };
  const paramOf = (p, spec) => {
    const name = spec.name;
    if (!p) return { name, value: null, graph: null, key: null };
    if (spec.filter) {
      const res = p.value ? filterGraph(p.value) : null;
      return { name, value: p.value ? id(p.value, null) : null, graph: res ? graphRef(graphLabel(res, dup, R)) : null, key: null };
    }
    if (p.kind === 'tagged') { // a value a parameter dictionary can override by its key
      return { name, value: { kind: 'float', set: true, value: p.value.value }, graph: null, key: p.value.key || null };
    }
    return { name, value: valueOf(p, spec), graph: null, key: null };
  };

  const effectOf = (e) => {
    const { effect, dynamic, variant, def, variants, specs } = effectInfo(e.id);
    let option = null;
    if (variants) {
      const v = variants.values[variant];
      option = { name: variants.name, number: variant, value: typeof v === 'number' ? enumName(variants.family, v) : v ?? null };
    }
    // an effect (or a variant of one) the table does not describe lists its parameters as they are, named by position
    const params = specs ? specs.map((s) => paramOf(e.params[s.at], s))
      : e.params.map((p, at) => paramOf(p, { at, name: `#${at}` })).filter((p) => p.value != null || p.key != null);
    return { id: e.id, effect, title: def?.title ?? null, dynamic, option, params };
  };

  const statuses = [];
  for (const r of bundle.resources) {
    const s = r.status;
    if (!s) continue;
    const mount = (mountsOfHost.get(r) || []).find((m) => m.slot === 'status');
    const listed = (guids) => guids.map((guid) => ({ guid, name: nameOf('status', guid)?.name ?? null }));
    const effects = s.effects.map(effectOf);
    // every filter the effects choose, each once
    const filters = [];
    for (const p of effects.flatMap((e) => e.params)) {
      if (p.name === 'filter' && p.value && !filters.some((x) => x.guid === p.value.value)) filters.push({ guid: p.value.value, graph: p.graph });
    }
    statuses.push({
      guid: r.guid, name: r.name, folder: folderLabel(r),
      graph: mount?.graph ? graphRef(graphLabel(mount.graph, dup, R)) : null, graph_guid: s.graph?.guid ?? null, filters,
      duration: s.duration, infinite: s.infinite, max_stacks: s.maxStacks, overlap_update: s.overlapUpdate,
      shared_duration: s.sharedDuration, extended_duration: s.extendedDuration, limit_extended: s.limitExtended, max_duration: s.maxDuration,
      stack_sources: s.stackSources, record_applier: s.recordApplier, coexistence_limit: s.coexistenceLimit,
      update_strategy: UPDATE_STRATEGIES[s.updateStrategy] ?? `type#${s.updateStrategy}`,
      replaces: listed(s.replaces), yields: listed(s.yields), effects,
    });
  }
  return { ...fileFacts(bundle, db), statuses };
}
