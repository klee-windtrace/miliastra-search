// Local filter references (Boolean / integer filter graphs chosen in components, scan tags, unit statuses and VFX tools), on test/cases/filters/filters_a.gil, filters_b.gia and filters_c.gil (game 7.2.0, see FORMAT.md).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseBundle } from '../src/model.mjs';
import { NodeDb } from '../src/nodedb.mjs';
import { buildRefs } from '../src/refs.mjs';
import { mountsOf, filtersOf, filtersIn } from '../src/mounts.mjs';
import { walkRaw } from '../src/decode.mjs';
import { fileDump } from '../src/dump.mjs';
import { casesDir, lenField, varField } from './helpers.mjs';
import { run } from './expected.mjs';
import { tableParts } from '../src/present/doc.mjs';

const file = path.join(casesDir, 'filters', 'filters_a.gil');
const b = parseBundle(fs.readFileSync(file), { file });
const db = new NodeDb();
const filtersOn = (host, className) => filtersOf(b).filter((f) => f.host.name === host && (!className || f.host.className === className)).map((f) => f.graph?.graph.name ?? `<missing ${f.guid}>`);

test('every component that offers a filter: the filters chosen in it, by host', () => {
  assert.deepEqual(filtersOn('Tab'), ['Tab_Bool', 'Tab_Int']);                               // tabs 2 and 3 (tab 1 has none)
  assert.deepEqual(filtersOn('Scan2'), ['Scan_Bool']);                                       // scan tags are configs, not prefabs
  assert.deepEqual(filtersOn('Scan3'), ['Scan_Int']);
  assert.deepEqual(filtersOn('Bubble').sort(), ['Bubble_Bool', 'Bubble_Int']);
  assert.deepEqual(filtersOn('Nameplate').sort(), ['Nameplate_Bool', 'Nameplate_Int']);
  assert.deepEqual(filtersOn('Name', 'OBJECT_ENTITY').sort(), ['Nameplate_Bool', 'Nameplate_Int']); // the same component on an entity
  assert.deepEqual(filtersOn('Hit2'), ['Hit_Bool']);
  assert.deepEqual(filtersOn('Hit3'), ['Hit_Int']);
  assert.deepEqual(filtersOn('Proj2'), ['Proj_Bool']);                                       // a projectile has the on-hit component too
  assert.deepEqual(filtersOn('Proj3'), ['Proj_Int']);
  assert.deepEqual(filtersOn('VFX').sort(), ['VFX_Bool', 'VFX_Int']);
  assert.deepEqual(filtersOn('Disruptor').sort(), ['CharDis_Bool', 'CharDis_Int', 'CreaDis_Bool', 'CreaDis_Int']); // character and creation disruptor devices
  assert.deepEqual(filtersOn('Loot2'), ['Loot_Bool']);
  assert.deepEqual(filtersOn('Loot3'), ['Loot_Int']);
});

test('a component with no filter chosen, or none of the components, lists nothing', () => {
  for (const name of ['Scan1', 'Nothing', 'Scan', 'Hit1', 'Proj1', 'Loot1', 'Stage Entity']) assert.deepEqual(filtersOn(name), [], name);
  assert.equal(filtersOf(b).length, 22);
  assert.ok(filtersOf(b).every((f) => f.graph), 'every filter of the file is found');
});

test('the selected filter type decides the graph domain: Boolean 20001, integer 20006', () => {
  for (const f of filtersOf(b)) {
    assert.equal(f.service, f.graph.graph.service);
    assert.equal(f.service, /_Bool$/.test(f.graph.graph.name) ? 20001 : 20006, f.graph.graph.name);
  }
});

test('filters are no graph mounts: the mounts and the counts do not see them; the reference index lists them as `filter` mounts', () => {
  assert.deepEqual(mountsOf(b), []);
  const refs = buildRefs([b], db);
  const mr = refs.refs.filter((r) => r.kind === 'mount');
  assert.equal(mr.length, 22);
  assert.ok(mr.every((r) => r.role === 'filter'));
  assert.match(run(['info', path.relative(path.join(casesDir, '..', '..'), file), '--format', 'text', '--key', 'mounts']), /^0$/m);
});

test('dump: a filter is a mount of the slot `filter`, named with the tag of its graph', () => {
  const d = fileDump(b, db);
  const tab = d.items.find((x) => x.type === 'resource' && x.name === 'Tab');
  assert.deepEqual(tab.mounts.map((m) => [m.slot, m.host.slot, m.graph]), [['filter', 'filter', { tag: 'filter', name: 'Tab_Bool' }], ['filter', 'filter', { tag: 'filter', name: 'Tab_Int' }]]);
  const out = run(['dump', path.relative(path.join(casesDir, '..', '..'), file), '--format', 'text']);
  assert.match(out, /^MOUNT '<filter>Tab_Bool' -> OBJECT "Tab" filter$/m);
  assert.match(out, /^MOUNT '<filter>Scan_Int' -> SCAN_TAG "Scan3" filter$/m);
  assert.match(out, /^MOUNT '<filter>Nameplate_Int' -> OBJECT_ENTITY "Name" filter$/m);
  assert.match(run(['dump', path.relative(path.join(casesDir, '..', '..'), file), '--format', 'markdown']), /filter: '<u>\\<filter\\><\/u>\*Tab\\_Bool\*'/);
});

// ---- what a reference looks like in the raw level ----
const msg = (...parts) => Buffer.concat(parts);
const refMsg = (f, guid) => lenField(f, msg(varField(1, 1), varField(2, guid)));
const component = (kind, payloadField, payload) => lenField(7, msg(varField(1, kind), lenField(payloadField, payload)));
const fields = (buf) => walkRaw(buf);

test('filtersIn: the type next to the reference tells the service; an empty reference or an unknown kind is no filter', () => {
  // on-hit component (kind 12, payload 22): 6 = reference, 503 = type
  const hit = (extra) => fields(component(12, 22, msg(extra)));
  assert.deepEqual(filtersIn(hit(msg(refMsg(6, 99), varField(503, 57))), [7], 'entity'), [{ guid: 99, service: 20006 }]);
  assert.deepEqual(filtersIn(hit(msg(refMsg(6, 99), varField(503, 13))), [7], 'entity'), [{ guid: 99, service: 20001 }]);
  assert.deepEqual(filtersIn(hit(refMsg(6, 99)), [7], 'entity'), [{ guid: 99, service: null }]);      // type absent: any domain
  assert.deepEqual(filtersIn(hit(msg(lenField(6, Buffer.alloc(0)), varField(503, 13))), [7], 'entity'), []); // nothing chosen
  assert.deepEqual(filtersIn(hit(varField(503, 13)), [7], 'entity'), []);
  assert.deepEqual(filtersIn(fields(component(99, 22, refMsg(6, 99))), [7], 'entity'), []);              // not a component with a filter
  assert.deepEqual(filtersIn(hit(refMsg(6, 99)), [5], 'entity'), []);                                    // not in a component list that is searched
  assert.deepEqual(filtersIn(hit(refMsg(6, 99)), [7], 'config'), []);                                    // kinds of the other numbering
});

test('filtersIn: a filter used several times is listed once; the order is the one of the file', () => {
  const tab = (id, guid, type) => lenField(2, msg(varField(1, id), refMsg(6, guid), varField(504, type)));
  const comp = fields(component(17, 27, msg(tab(1, 7, 13), tab(2, 5, 57), tab(3, 7, 13), tab(4, 7, 57))));
  assert.deepEqual(filtersIn(comp, [7], 'entity'), [{ guid: 7, service: 20001 }, { guid: 5, service: 20006 }, { guid: 7, service: 20006 }]);
});

test('a filter whose selected type does not match its graph is a missing graph', () => {
  // Tab 2 chooses the Boolean graph `Tab_Bool` with type 13; type 57 (integer filter) looks for an integer graph with that GUID
  const buf = Buffer.from(fs.readFileSync(file));
  const at = buf.indexOf('Tab2 ID: 2') + 'Tab2 ID: 2'.length;
  assert.deepEqual([...buf.subarray(at, at + 3)], [0xc0, 0x1f, 13]); // field 504 = 13
  buf[at + 2] = 57;
  const bad = parseBundle(buf, { file });
  const tab = fileDump(bad, db).items.find((x) => x.type === 'resource' && x.name === 'Tab');
  assert.deepEqual(tab.mounts.map((m) => [m.graph, m.graph_guid]), [[null, 1082130433], [{ tag: 'filter', name: 'Tab_Int' }, 1082130434]]);
  assert.match(run(['dump', path.relative(path.join(casesDir, '..', '..'), file), '--format', 'text']), /^MOUNT '<filter>Tab_Bool'/m); // the unpatched file
});

// ---- unit statuses, VFX tools, GIA ----
const fileC = path.join(casesDir, 'filters', 'filters_c.gil');
const fileB = path.join(casesDir, 'filters', 'filters_b.gia');
const bc = parseBundle(fs.readFileSync(fileC), { file: fileC });
const bb = parseBundle(fs.readFileSync(fileB), { file: fileB });
const on = (bundle, host) => filtersOf(bundle).filter((f) => f.host.name === host).map((f) => f.graph?.graph.name ?? `<missing ${f.guid}>`);
const summary = (bundle) => filtersOf(bundle).map((f) => `${f.host.name}:${f.graph?.graph.name}`).sort();

test('unit status effects and VFX tool tracks choose Boolean filters', () => {
  assert.deepEqual(on(bc, 'Status_Crea').sort(), ['Attack DMG Adjustment', 'DMG Taken Adjustment', 'Creation Invisible', 'Enable Outline Effect', 'Enable Transparency Effect'].sort());
  assert.deepEqual(on(bc, 'Status_Char'), ['Character Hidden']);
  assert.deepEqual(on(bc, 'Status_Obj'), ['Object Invisible']);
  assert.deepEqual(on(bc, 'Tool_Timed'), ['Timed_Bool']);       // two tracks choose it: listed once
  assert.deepEqual(on(bc, 'Tool_Looped'), ['Looped_Bool']);
  assert.deepEqual(on(bc, 'Scan2'), ['Scan_Bool']);
  assert.deepEqual(on(bc, 'Scan3'), ['Scan_Int']);
  assert.equal(filtersOf(bc).length, 11);
  assert.ok(filtersOf(bc).every((f) => f.graph && f.service === 20001 === (f.graph.graph.service === 20001)));
});

test('a GIA gives the same filters as the GIL (scan tag, statuses, VFX tools)', () => {
  assert.equal(filtersOf(bb).length, 11);
  assert.deepEqual(summary(bb), summary(bc));
});

test('refs: every filter is a mount of the role `filter`; a used filter graph is not unused', () => {
  const refs = buildRefs([bc], db);
  const mr = refs.refs.filter((r) => r.kind === 'mount');
  assert.equal(mr.length, 11);
  assert.ok(mr.every((r) => r.role === 'filter'));
});

test('warns: a filter graph that no component chooses is unused; the ones that are chosen are not', () => {
  const rel = (f) => path.relative(path.join(casesDir, '..', '..'), f);
  const unusedLines = (f) => run(['warns', rel(f), '--format', 'text']).split('\n').filter((l) => /FILTER_GRAPH/.test(l));
  assert.deepEqual(unusedLines(fileC), []);
  assert.deepEqual(unusedLines(file), []);
  assert.ok(unusedLines(path.join(casesDir, 'gil', 'stage_7.gil')).length > 0);
});

test('Rich tables of mounts are split by role group without changing the lines', () => {
  const rel = (f) => path.relative(path.join(casesDir, '..', '..'), f);
  const md = run(['refs', rel(fileC), '--kind', 'mount', '--format', 'markdown']);
  assert.match(md, /\| mount \| filter \|/);
  assert.doesNotMatch(md, /\| mount \| status \|/);
  const parts = tableParts({ cols: ['mount', 'entity', 'status', 'filter'], rows: [['a', 'x', '', ''], ['b', '', '', 'f'], ['c', '', 's', '']], split: { lead: 1, groups: [[1], [2], [3]] } });
  assert.deepEqual(parts.map((t) => [t.cols, t.rows.map((r) => r[0])]), [[['mount', 'entity'], ['a']], [['mount', 'status'], ['c']], [['mount', 'filter'], ['b']]]);
  assert.equal(tableParts({ cols: ['a'], rows: [['x']] }).length, 1);
});
