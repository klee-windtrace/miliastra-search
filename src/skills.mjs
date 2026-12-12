// L1c: what a skill config says about its type and about the node graphs its timeline calls. See FORMAT.md, "Skills".
//
// A skill is a config (a `.gil` root-15 entry, the config of a `.gia` resource): `{ 1: guid, 2: config type, 4: [component] }`. A component is
// `{ 1: kind, <payload field>: payload }`; two of them matter here.
//   * The skill config (kind 21 for a character / control skill, payload field 30; kind 73 for a creation skill, payload field 78): its payload is
//     `{ 1: { ... } }`, and inside that message
//       character / control: 1.4 = skill type (absent for an instant skill), 5 = [{ 1: graph guid, 2: event id }], the events of an instant skill;
//       creation:            4 = [{ 1: graph guid, 2: event id }], the events of an instant skill (a creation skill has no type field that tells
//                            an instant skill from a normal one: the instant one has no animation slot).
//   * The timeline (kind 35, payload field 45): `{ 1: timeline }` with, in the timeline,
//       2 = tracks, 3 = animation slots in timeline order `{ 2: animation id, 5: branch id, 6: slot id }`,
//       4 = start events `{ 1: graph guid, 3: event id, 4: slot id }` (the beginning of the slot),
//       5 = end events (same layout; the end of the slot),
//       6 = node graph events `{ 1: graph guid, 4: time in ms within the slot (float), 5: event id, 6: slot id, 7: track id }`.
// Event ids and slot ids count up in the order things were created, not in timeline order. Every graph reference of a skill is one of these
// events, and the slot's animation length is not in the file (the animation is a game asset), so the events of different slots cannot be put
// on a common clock: slots keep the order of the slot list, and inside a slot the order is start events, node graph events by time, end events.
import { walkRaw } from './decode.mjs';

const safe = (b) => { try { return walkRaw(b); } catch { return []; } };
const first = (items, f) => items.find((x) => x.field === f);
const all = (items, f) => items.filter((x) => x.field === f && x.wire === 2);
const f32 = (u8) => new DataView(u8.buffer, u8.byteOffset, 4).getFloat32(0, true);

/**
 * The three families of skills: `configType` = the type of a `.gil` root-15 entry, `classId` = the resource class, `service` = the service domain of
 * the graphs the family's timelines call (a GUID is unique per domain only), `prefix` = what the skill type is shown with, `types` = the values of the
 * type field (a value that is not listed is shown as `type#N`), `eventsField` = where the instant skill's events are.
 */
export const SKILL_FAMILIES = [
  { name: 'character', configType: 6, classId: 8, service: 20002, prefix: '', configKind: 21, payload: 30,
    types: { 1: 'hold', 2: 'normal', 3: 'combo', 4: 'aiming', 5: 'set', 6: 'air' }, eventsField: 5 },
  { name: 'control', configType: 36, classId: 65, service: 20010, prefix: 'control_', configKind: 21, payload: 30,
    types: { 1: 'hold', 2: 'normal' }, eventsField: 5 },
  { name: 'creation', configType: 28, classId: 54, service: 20008, prefix: 'creation_', configKind: 73, payload: 78,
    types: null, eventsField: 4 },
];
export const SKILL_BY_CONFIG_TYPE = new Map(SKILL_FAMILIES.map((x) => [x.configType, x]));
export const SKILL_BY_CLASS = new Map(SKILL_FAMILIES.map((x) => [x.classId, x]));
const TIMELINE_KIND = 35, TIMELINE_PAYLOAD = 45;

/** The graph guids of the events `[{ 1: graph }]`, in file order. */
const eventGraphs = (list) => list.map((e) => first(safe(e.value), 1)?.value).filter((g) => g != null);

/**
 * The graphs a timeline calls, each once, in the order they logically come: the events of the slots one after the other in slot order, inside a
 * slot its start events, then its node graph events by time, then its end events. `tl` = the decoded fields of the timeline message.
 */
function timelineGraphs(tl) {
  const slotRank = new Map(all(tl, 3).map((s, i) => [first(safe(s.value), 6)?.value, i]).filter(([id]) => id != null));
  const events = [];
  const add = (list, phase) => list.forEach((e, seq) => {
    const m = safe(e.value), guid = first(m, 1)?.value;
    if (guid == null) return;
    const time = phase === 1 ? (first(m, 4)?.wire === 5 ? f32(first(m, 4).value) : 0) : 0;
    events.push({ guid, slot: slotRank.get(first(m, phase === 1 ? 6 : 4)?.value) ?? slotRank.size, phase, time, seq });
  });
  add(all(tl, 4), 0);
  add(all(tl, 6), 1);
  add(all(tl, 5), 2);
  events.sort((a, b) => a.slot - b.slot || a.phase - b.phase || a.time - b.time || a.seq - b.seq);
  return events.map((e) => e.guid);
}

/**
 * The type and the graphs of one skill. `f` = the decoded fields of the config, `compFields` = the fields of it that are component lists, `family` =
 * an entry of SKILL_FAMILIES. Returns `{ type, graphs }`: `type` = the skill type as shown (`normal`, `control_instant`, `creation_normal`, ...),
 * `graphs` = the guids of the graphs it calls, each once (an instant skill's events first, then the timeline's).
 */
export function scanSkill(f, compFields, family) {
  let typeValue = null, instantEvents = [], timeline = null;
  for (const c of f.filter((x) => compFields.includes(x.field) && x.wire === 2)) {
    const comp = safe(c.value), kind = first(comp, 1)?.value;
    if (kind === family.configKind) {
      const inner = safe(first(safe(first(comp, family.payload)?.value ?? new Uint8Array()), 1)?.value ?? new Uint8Array());
      if (family.types) typeValue = first(safe(first(inner, 1)?.value ?? new Uint8Array()), 4)?.value ?? 0;
      instantEvents = eventGraphs(all(inner, family.eventsField));
    } else if (kind === TIMELINE_KIND) {
      const body = first(comp, TIMELINE_PAYLOAD);
      if (body?.wire === 2) timeline = safe(first(safe(body.value), 1)?.value ?? new Uint8Array());
    }
  }
  const tl = timeline ?? [];
  const instant = family.types ? typeValue === 0 : all(tl, 3).length === 0;
  const word = instant ? 'instant' : family.types ? family.types[typeValue] ?? `type#${typeValue}` : 'normal';
  return { type: `${family.prefix}${word}`, graphs: [...new Set([...instantEvents, ...timelineGraphs(tl)])] };
}
