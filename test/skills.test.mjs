// Skills: type and graph calls of a skill timeline (see FORMAT.md, "Skills"), the Parent column of dump, the mounts with the slot `skill`, and the unused
// resources of warns. test/cases/skills: skill_graphs.gia (a skill of every type, each calling its graphs 1..6 / Control1..3 / Creation1..3) and
// skill_bow.gia (two skills with graphs stacked on the start / end of a slot, and one graph called several times).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseBundle } from '../src/model.mjs';
import { NodeDb } from '../src/nodedb.mjs';
import { buildRefs, unusedJson } from '../src/refs.mjs';
import { mountsOf } from '../src/mounts.mjs';
import { walkRaw } from '../src/decode.mjs';
import { scanSkill, SKILL_FAMILIES } from '../src/skills.mjs';
import { casesDir, lenField, varField } from './helpers.mjs';
import { run } from './expected.mjs';

const load = (n) => { const file = path.join(casesDir, 'skills', n); return parseBundle(fs.readFileSync(file), { file }); };
const graphs = load('skill_graphs.gia'), bow = load('skill_bow.gia');
const db = new NodeDb();
const skill = (b, name) => b.resources.find((r) => r.name === name);
const called = (b, name) => mountsOf(b).filter((m) => m.host.name === name).map((m) => m.graph.graph.name);

test('every skill type: the type shown and the graphs in the expected order', () => {
  const char = ['1', '2', '3', '4', '5', '6'];
  for (const [name, type] of [['Instant', 'instant'], ['Hold', 'hold'], ['Normal', 'normal'], ['Combo', 'combo'], ['Aiming', 'aiming'], ['Air', 'air'], ['Set', 'set']]) {
    assert.equal(skill(graphs, name).skillType, type, name);
    assert.deepEqual(called(graphs, name), char, name);
  }
  // control skills: hold is type 1, normal is type 2, instant has no type
  for (const [name, type] of [['Control_Instant', 'control_instant'], ['Control_Normal', 'control_normal'], ['Control_Hold', 'control_hold']]) {
    assert.equal(skill(graphs, name).skillType, type, name);
    assert.deepEqual(called(graphs, name), ['Control1', 'Control2', 'Control3'], name);
  }
  for (const [name, type] of [['Creation_Instant', 'creation_instant'], ['Creation_Normal', 'creation_normal']]) {
    assert.equal(skill(graphs, name).skillType, type, name);
    assert.deepEqual(called(graphs, name), ['Creation1', 'Creation2', 'Creation3'], name);
  }
  assert.equal(graphs.resources.find((r) => r.className === 'OBJECT')?.skillType ?? null, null);
});

test('mounts of a skill: slot `skill`, the domain of its family', () => {
  const m = mountsOf(graphs).filter((x) => x.host.className === 'CONTROL_SKILL' || x.host.name.startsWith('Control_'));
  assert.ok(m.length === 9 && m.every((x) => x.slot === 'skill' && x.graph.graph.service === 20010));
  assert.ok(mountsOf(graphs).filter((x) => x.host.name.startsWith('Creation_')).every((x) => x.graph.graph.service === 20008));
});

test('stacked start / end events and a graph called several times: slot order, start, time, end; each graph once', () => {
  assert.deepEqual(called(bow, 'Bow Combo'), ['1', '2', '3', 'Bow Combo: Turn Towards Target', 'Bow Rapid Shot 01', 'Bow Rapid Shot 02', '4', '5', '6', 'Bow Rapid Shot 03']);
  assert.deepEqual(called(bow, 'Bow Aiming'), ['Charge Effect_Pyro 01', '1', '2', '3', 'Charge Effect_Pyro 02', '4', '5', '6', 'Charge Effect_Pyro 03', 'Bow Charged Rapid Shot 01', 'Bow Charged Rapid Shot 02']);
  assert.deepEqual([skill(bow, 'Bow Combo').skillType, skill(bow, 'Bow Aiming').skillType], ['combo', 'aiming']);
});

// --- scanSkill on built timelines ---
const slot = (id) => lenField(3, varField(6, id));
const ev = (field, g, id) => lenField(field, Buffer.concat([varField(1, g), varField(4, id)]));
const timed = (g, t, id) => { const f = Buffer.alloc(5); f[0] = (4 << 3) | 5; f.writeFloatLE(t, 1); return lenField(6, Buffer.concat([varField(1, g), f, varField(6, id)])); };
const comp = (kind, payload, body) => lenField(4, Buffer.concat([varField(1, kind), lenField(payload, body)]));
const timeline = (...parts) => comp(35, 45, lenField(1, Buffer.concat(parts)));
const config = (family, type, events) => comp(family.configKind, family.payload, lenField(1, Buffer.concat([
  lenField(1, type ? varField(4, type) : Buffer.alloc(0)), ...events.map((g) => lenField(family.eventsField, varField(1, g)))])));
const scan = (familyName, ...comps) => scanSkill(walkRaw(Buffer.concat([varField(1, 7), varField(2, 6), ...comps])), [4], SKILL_FAMILIES.find((x) => x.name === familyName));

test('scanSkill: order inside and across slots, ties, dedup, unknown slots', () => {
  const r = scan('character', config(SKILL_FAMILIES[0], 2, []), timeline(
    slot(10), slot(20), slot(30),
    ev(5, 9, 10), ev(5, 8, 10), // two end events of slot 10: file order
    timed(5, 300, 20), timed(4, 100, 20), timed(3, 100, 20), // by time, ties by file order
    ev(4, 2, 20), ev(4, 1, 10), ev(4, 3, 20), // start events
    timed(6, 5, 30), ev(5, 1, 30), // a repeated graph is listed at its first place
    ev(5, 77, 99), // a slot nobody lists: last
  ));
  assert.deepEqual(r, { type: 'normal', graphs: [1, 9, 8, 2, 3, 4, 5, 6, 77] });
});

test('scanSkill: instant skill (events of the config), types of the three families', () => {
  const [ch, co, cr] = SKILL_FAMILIES;
  assert.deepEqual(scan('character', config(ch, 0, [4, 5, 4]), timeline()), { type: 'instant', graphs: [4, 5] });
  assert.equal(scan('character', config(ch, 1, []), timeline(slot(1))).type, 'hold');
  assert.equal(scan('character', config(ch, 9, []), timeline(slot(1))).type, 'type#9');
  assert.equal(scan('control', config(co, 0, [1]), timeline()).type, 'control_instant');
  assert.equal(scan('control', config(co, 2, []), timeline(slot(1))).type, 'control_normal');
  assert.equal(scan('control', config(co, 7, []), timeline(slot(1))).type, 'control_type#7');
  assert.deepEqual(scan('creation', config(cr, 0, [3]), timeline()), { type: 'creation_instant', graphs: [3] });
  assert.deepEqual(scan('creation', config(cr, 0, []), timeline(slot(1), ev(4, 6, 1))), { type: 'creation_normal', graphs: [6] });
  assert.deepEqual(scan('character', config(ch, 2, [])), { type: 'normal', graphs: [] }, 'no timeline: no graphs');
});

test('dump: the type of a skill is its Parent; refs: a column `skill` after `status`', () => {
  const text = run(['dump', path.join('test', 'cases', 'skills', 'skill_graphs.gia'), '--format', 'text']);
  assert.match(text, /^RESOURCE "Normal" SKILL .*parent=\[normal\]/m);
  assert.match(text, /^RESOURCE "Creation_Instant" CUSTOM_CREATION_SKILL .*parent=\[creation_instant\]/m);
  const { refs } = buildRefs([graphs], db);
  const m = refs.filter((r) => r.kind === 'mount' && r.key === '1');
  assert.equal(m.length, 7);
  assert.deepEqual([...new Set(m.map((r) => r.role))], ['skill']);
});

test('unused resources: a graph a skill calls is used; unmounted ones are listed by type; prefabs first, composites last', () => {
  assert.deepEqual(buildRefs([graphs, bow], db).unused, []);
  const b = load('skill_graphs.gia');
  for (const r of b.resources) r.mounts = [];
  const u = buildRefs([b], db).unused;
  assert.equal(u.length, 12);
  assert.deepEqual([...new Set(u.map((x) => x.resource))], ['SKILL_NODE_GRAPH', 'CREATION_SKILL_GRAPH', 'CHARACTER_CONTROL_SKILL_GRAPH']);
  assert.equal(unusedJson(u[0]).graph.tag, 'skill');

  const gil = parseBundle(fs.readFileSync(path.join(casesDir, 'mounts', 'test_mount.gil')), { file: 'test_mount.gil' });
  const ug = buildRefs([gil], db).unused;
  assert.deepEqual(ug.map((x) => [x.resource, x.name]), [['OBJECT (prefab)', 'Prefab_NotPlaced'], ['OBJECT (prefab)', 'Prefab_Placed']]);
  // an entity made from a prefab uses it; the graphs of an unused prefab are used all the same
  const prefab = gil.resources.find((r) => r.className === 'OBJECT' && r.name === 'Prefab_Graphs');
  assert.ok(!ug.some((x) => x.guid === prefab.guid));
  for (const r of gil.resources) if (r.parentId != null) r.parentId = null;
  const all = buildRefs([gil], db).unused;
  assert.equal(all.filter((x) => x.resource === 'OBJECT (prefab)').length, 5);
  assert.ok(all.some((x) => x.guid === prefab.guid));
  assert.ok(all.every((x) => x.resource === 'OBJECT (prefab)'), 'every graph there is mounted on something');
});

test('unused resources: the creation status and status decision graphs are not judged', () => {
  const b = parseBundle(fs.readFileSync(path.join(casesDir, 'gil', 'stage_9.gil')), { file: 'stage_9.gil' });
  for (const r of b.resources) r.mounts = [];
  const classes = new Set(buildRefs([b], db).unused.map((x) => x.resource));
  for (const c of ['CREATION_STATUS_GRAPH', 'STATUS_DECISION_GRAPH']) assert.ok(!classes.has(c), c);
});

test('warns: the unused resources come before the limits; no composite-never-called finding', () => {
  const text = run(['warns', path.join('test', 'cases', 'skills', 'skill_graphs.gia'), '--format', 'text']);
  assert.match(text, /## unused resources\n\(no unused graphs or prefabs\)\n\n## limits/);
  const t2 = run(['warns', path.join('test', 'cases', 'mounts', 'test_mount.gil'), '--format', 'text']);
  assert.match(t2, /## unused resources\nOBJECT \(prefab\) guid='\d+' "Prefab_NotPlaced"/);
  assert.ok(!/never-called/.test(t2));
});
