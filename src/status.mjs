// L1c: the settings and effects of a unit status config, read from the raw protobuf. See FORMAT.md, "Unit statuses".
//
// A status is a config (a `.gil` root-15 entry of type 1, the config of a `.gia` resource of class 7) with a component of kind 6, whose payload
// (field 21) is `{ 1: body }`:
//   body.1  settings:     1 initial duration (float), 2 status graph { 1: 1, 2: guid, 501: 20003 }, 4 infinite duration, 5 maximum stack layers,
//                         6 overlapping data update, 7 stack shared duration, 8 extended duration (float), 9 maximum duration (float),
//                         10 maximum extended duration limit
//   body.2  coexistence:  1 stack from different applier sources, 2 same name update strategy, 3 record latest applier, 4 coexistence limit
//   body.3  effects:      1* { 1: effect id, 2: parameter* }
//   body.4  replacement status list, body.5 yielding status list: 1* { 1: 1, 2: status guid }
// A field that holds the zero value is left out. An effect id is `effect * 10000 + variant`; the variant is the choice of the effect's dropdown
// (element, reaction, ...), 1 for an effect without one. A parameter is `{ 1: type, <payload> }` (PARAM below).
import { walkRaw } from './decode.mjs';
import { host } from './host.mjs';
import { isEditorId, idTypeNumber } from './ids.mjs';

const safe = (b) => { try { return walkRaw(b); } catch { return []; } };
const first = (items, f) => items.find((x) => x.field === f);
const msg = (items, f) => { const x = first(items, f); return x?.wire === 2 ? safe(x.value) : []; };
const messages = (items, f) => items.filter((x) => x.field === f && x.wire === 2).map((x) => safe(x.value));
const utf8 = new TextDecoder();
const text = (x) => (x?.wire === 2 ? utf8.decode(x.value) : '');
/** A varint of a signed field: a negative number arrives as a huge unsigned one. */
const signed = (v) => Number(BigInt.asIntN(64, BigInt(v ?? 0)));
const num = (items, f) => signed(first(items, f)?.value);
const flag = (items, f) => num(items, f) !== 0;
const float = (items, f) => { const x = first(items, f); return x?.wire === 5 ? new DataView(x.value.buffer, x.value.byteOffset, 4).getFloat32(0, true) : 0; };

const STATUS_COMPONENT = 6, STATUS_PAYLOAD = 21;
/** The service domain of a unit status filter (Boolean filters). */
const FILTER_SERVICE = 20001;
/** The id type of a node graph (bits 22-28, see ids.mjs): tells a filter reference of an effect that the effect table does not list. */
const GRAPH_ID_TYPE = 2;

function packedVarints(bytes) {
  const out = [];
  let v = 0n, shift = 0n;
  for (const b of bytes) {
    v |= BigInt(b & 0x7f) << shift;
    if (b & 0x80) shift += 7n; else { out.push(Number(v)); v = 0n; shift = 0n; }
  }
  return out;
}

/** The parameter types: field 1 of a parameter -> [kind, reader of the payload]. */
const PARAM = {
  2: ['enum', (m) => num(m, 3)],
  3: ['int', (m) => num(m, 4)],
  4: ['float', (m) => float(m, 5)],
  5: ['bool', (m) => flag(m, 6)],
  6: ['str', (m) => text(first(m, 7))],
  7: ['vec', () => null],
  8: ['set', (m) => { const x = first(m, 8); return x?.wire === 2 ? packedVarints(x.value) : []; }],
  9: ['strings', (m) => m.filter((x) => x.field === 9 && x.wire === 2).map(text)],
  10: ['ref', (m) => num(msg(m, 12), 2)],
  11: ['tagged', (m) => { const v = msg(m, 13); return { key: text(first(v, 1)), value: float(v, 2) }; }],
};
function param(m) {
  const spec = PARAM[num(m, 1)];
  return spec ? { kind: spec[0], value: spec[1](m) } : { kind: 'none', value: null };
}

let table = null;
/** The effect table (data/status-effects.json). */
export const effectTable = () => (table ??= JSON.parse(host.data('data/status-effects.json')));

/**
 * What the table says about the effect id `id`: { effect (the number of the static effect), dynamic, variant, def (null for an unknown effect),
 * variants (the dropdown of the effect, or null), specs (its parameters [{ at, name, ... }], or null when they are not listed) }.
 */
export function effectInfo(id) {
  const t = effectTable(), number = Math.floor(id / 10000), variant = id % 10000;
  const base = t.dynamic[number];
  const effect = base ?? number;
  const def = t.effects[effect] ?? null;
  const variants = def?.variants ? t.variants[def.variants] : null;
  let specs = null;
  if (def) specs = base != null || !def.params ? [{ at: 0, name: 'value' }] : Array.isArray(def.params) ? def.params : def.params[variant] ?? null;
  return { effect, dynamic: base != null, variant, def, variants, specs };
}

/**
 * The status of a config `f` (its decoded fields), `compFields` = its component lists; null when it has no status component.
 * Returns { graph: { guid, service } | null, settings..., yields: [guid], replaces: [guid], effects: [{ id, params: [{ kind, value }] }] }.
 */
export function scanStatus(f, compFields) {
  for (const c of f.filter((x) => compFields.includes(x.field) && x.wire === 2)) {
    const comp = safe(c.value);
    if (num(comp, 1) !== STATUS_COMPONENT) continue;
    const body = msg(msg(comp, STATUS_PAYLOAD), 1);
    if (!body.length) continue;
    const s = msg(body, 1), co = msg(body, 2), ref = msg(s, 2);
    const list = (field) => messages(msg(body, field), 1).map((m) => num(m, 2));
    return {
      graph: first(ref, 2) ? { guid: num(ref, 2), service: num(ref, 501) || null } : null,
      duration: float(s, 1), infinite: flag(s, 4), maxStacks: num(s, 5), overlapUpdate: flag(s, 6), sharedDuration: flag(s, 7),
      extendedDuration: float(s, 8), maxDuration: float(s, 9), limitExtended: flag(s, 10),
      stackSources: flag(co, 1), updateStrategy: num(co, 2), recordApplier: flag(co, 3), coexistenceLimit: num(co, 4),
      replaces: list(4), yields: list(5),
      effects: messages(msg(body, 3), 1).map((e) => ({ id: num(e, 1), params: messages(e, 2).map(param) })),
    };
  }
  return null;
}

/** The Boolean filters the effects of a status choose: [{ guid, service }], each once, in the order of the file. */
export function statusFilters(status) {
  const out = [];
  for (const e of status.effects) {
    const { specs, def } = effectInfo(e.id);
    const refs = def ? (specs ?? []).filter((s) => s.filter).map((s) => e.params[s.at])
      : e.params.filter((p) => p.kind === 'ref' && isEditorId(p.value) && idTypeNumber(p.value) === GRAPH_ID_TYPE);
    for (const p of refs) if (p?.kind === 'ref' && p.value && !out.some((x) => x.guid === p.value)) out.push({ guid: p.value, service: FILTER_SERVICE });
  }
  return out;
}
