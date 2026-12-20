// L0b: the shared-creation files. A shared stage is stored as several files whose payloads are protobuf messages:
//   .gilh  a GilFile holding the core sections only
//   .gis   { 1: section index (0-based, absent for 0), 2: a GilFile slice holding the content of that section }
//   .gils  local settings of the editing session (GilLocalSetting): the 64 section names and flags
// Concatenating the bytes of every root field of the .gilh and of the slices, in file order, gives the root fields of the
// equivalent .gil (FORMAT.md, "Shared creation files"). Merging is therefore done on the raw root fields; the decoder merges
// the repeated message fields it then meets.

import { walkRaw, decodeMessage, Census } from './decode.mjs';
import { decodeGil } from './gil.mjs';

export const SECTION_COUNT = 64;

function varint(n) {
  let v = BigInt(n);
  const out = [];
  while (v > 0x7fn) { out.push(Number(v & 0x7fn) | 0x80); v >>= 7n; }
  out.push(Number(v));
  return out;
}

/** The section index (0-based) and the GilFile payload of a .gis payload; `slice` is null when the file carries none. */
export function sliceOf(payload) {
  let section = 0, slice = null;
  for (const it of walkRaw(payload)) {
    if (it.field === 1 && it.wire === 0) section = Number(it.value);
    else if (it.field === 2 && it.wire === 2) slice = it.value;
  }
  return { section, slice };
}

/** The GilFile payload carried by a .gilh or .gis payload (`kind` = 'gilh' | 'gis'). */
export function stagePayloadOf(kind, payload) {
  return kind === 'gis' ? sliceOf(payload).slice ?? new Uint8Array(0) : payload;
}

/**
 * One GilFile payload made of several: every root field once, in ascending order; a scalar keeps its first value, the
 * bytes of a length-delimited field are concatenated in the order of `payloads`.
 */
export function mergeStage(payloads) {
  const byField = new Map();
  for (const p of payloads) {
    for (const it of walkRaw(p)) {
      const e = byField.get(it.field);
      if (e) e.items.push(it); else byField.set(it.field, { wire: it.wire, items: [it] });
    }
  }
  const out = [];
  for (const field of [...byField.keys()].sort((a, b) => a - b)) {
    const { wire, items } = byField.get(field);
    out.push(...varint((BigInt(field) << 3n) | BigInt(wire)));
    if (wire === 0) out.push(...varint(items[0].value));
    else if (wire === 2) {
      const total = items.reduce((n, i) => n + i.value.length, 0);
      out.push(...varint(total));
      for (const i of items) for (const b of i.value) out.push(b);
    } else for (const b of items[0].value) out.push(b);
  }
  return Uint8Array.from(out);
}

/** The part of a file name before the section number and the extension: `12_3.gis` and `12.gilh` both give `12`. */
export function stageStem(name) {
  return name.replace(/\.(gilh|gis)$/i, '').replace(/_\d+$/, '');
}

/** The settings of a .gils payload: { stageId, originId, created, editing, sections: [{ section (1-based), name, used, flag_3, category, flag_5 }] }. */
export function decodeSettings(payload, root) {
  const g = decodeMessage(payload, root.messages.get('GilLocalSetting'), new Census());
  const entries = g.sections?.entries ?? [];
  return {
    stageId: g.stage_id ?? null, originId: g.origin_id ?? null, created: g.created != null ? Number(g.created) : null,
    editing: (g.sections?.editing ?? 0) + 1,
    sections: entries.map((e, i) => ({ section: (e.index ?? i) + 1, name: e.name ?? '', used: !!e.used, flag_3: e.flag_3 ?? 0, category: e.category ?? 0, flag_5: e.flag_5 ?? 0 })),
    componentNames: g.component_names?.names ?? [],
  };
}

/** How many resources a single part holds when it is decoded on its own; null when it cannot be decoded. */
export function countResources(payload, root) {
  try { return decodeGil(payload, root, new Census()).ab.resources.length; } catch { return null; }
}
