// Findings for a reference that leads nowhere: a graph mount or local filter whose graph is not in the file, and an id-shaped prefab / entity / config id with no resource.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseBundle } from '../src/model.mjs';
import { NodeDb } from '../src/nodedb.mjs';
import { buildRefs } from '../src/refs.mjs';
import { isEditorId, idTypeNumber, idTypeName } from '../src/ids.mjs';
import { plain } from '../src/present/doc.mjs';
import { casesDir } from './helpers.mjs';

const db = new NodeDb();
const load = (cat, name) => { const file = path.join(casesDir, cat, name); return parseBundle(fs.readFileSync(file), { file }); };
const findingsOf = (b, type) => buildRefs([b], db).findings.filter((f) => f.type === type);
const text = (f) => plain(f.message);

test('ids: the shape of an editable id and its type', () => {
  assert.equal(isEditorId(1073741824), true);
  assert.equal(isEditorId(1073741823), false);
  assert.equal(isEditorId(0x5fffffff), true);
  assert.equal(isEditorId(0x60000000), false);
  assert.equal(isEditorId(-1), false);
  assert.equal(idTypeNumber(1082130432), 2);
  assert.equal(idTypeName('config', 1082130432), 'Client Node Graph');
  assert.equal(idTypeName('config', 1077936128), 'Unit Status');
  assert.equal(idTypeName('entity', 1077936128), 'Object (prefab)');
  assert.equal(idTypeName('entity', 1082130432), 'Creation');
  assert.equal(idTypeName('entity', 1094713344), 'Stage');
  assert.equal(idTypeName('config', 1090519040), 'Class');
  assert.equal(idTypeName('entity', 1090519040), null);
});

test('a prefab id in a pin that no prefab has is a warning; adding the prefab clears it', () => {
  const b = load('skills', 'skill_bow.gia');
  const f = findingsOf(b, 'missing-prefab-reference');
  assert.equal(f.length, 8);
  assert.ok(f.every((x) => x.level === 'warn' && x.kind === 'literal_id' && x.file.endsWith('skill_bow.gia')));
  assert.match(text(f[0]), /^\[2\] Fixed-Point Projectile Launch in#0 "Projectile's Prefab ID" in graph '<skill>Bow Charged Rapid Shot 01' holds the prefab id 1077936132 \(id type: Object \(prefab\)\), which no resource of this file has$/);
  b.resources.push({ guid: 1077936132, className: 'OBJECT', kind: 'opaque', name: 'Arrow' });
  assert.equal(findingsOf(b, 'missing-prefab-reference').length, f.filter((x) => x.key !== 'Pfb:1077936132').length);
  assert.ok(!findingsOf(b, 'missing-prefab-reference').some((x) => x.key === 'Pfb:1077936132'));
  // a resource of the wrong id space does not count
  const c = load('skills', 'skill_bow.gia');
  c.resources.push({ guid: 1077936132, className: 'UNIT_STATUS', kind: 'opaque', name: 'Status' });
  assert.ok(findingsOf(c, 'missing-prefab-reference').some((x) => x.key === 'Pfb:1077936132'));
});

test('a variable holding a config id or an entity id that nothing has is a warning, by id type; an integer variable is not judged', () => {
  const b = load('gia', 'sample_8.gia');
  const gr = b.resources.find((r) => r.graph?.variables?.length);
  const set = (v, value) => { v.value = value; };
  const [v0, v1, v2] = [0, 1, 2].map((i) => (gr.graph.variables[i] = { ...gr.graph.variables[0], name: `V${i}` }));
  set(v0, { k: 'id', ty: 'Cfg', v: 1077936129, set: true });
  set(v1, { k: 'id', ty: 'Gid', v: 1077936130, set: true });
  set(v2, { k: 'int', ty: 'Int', v: 1077936131, set: true });
  const { findings } = buildRefs([b], db);
  const cfg = findings.find((x) => x.type === 'missing-config-reference');
  assert.ok(cfg && cfg.level === 'warn');
  assert.match(text(cfg), /^graph variable "V0" \(\S+\) of graph .* holds the config id 1077936129 \(id type: Unit Status\), which no resource of this file has$/);
  assert.match(text(findings.find((x) => x.type === 'missing-entity-reference')), /holds the entity id 1077936130 \(id type: Object \(prefab\)\)/);
  assert.ok(!findings.some((x) => /1077936131/.test(x.key)));
});

test('a config id of a custom mini-map or its image resource is not judged (mini-maps are not read yet)', () => { // TEMPORARY, with MINIMAP_CONFIG_TYPES
  const b = load('gia', 'sample_8.gia');
  const gr = b.resources.find((r) => r.graph?.variables?.length);
  const idOf = (type) => (0x40000000 | (type << 22)) + 1;
  gr.graph.variables[0].value = { k: 'id', ty: 'Cfg', v: idOf(35), set: true };
  assert.equal(idTypeName('config', idOf(35)), 'Custom Mini-Map');
  assert.equal(findingsOf(b, 'missing-config-reference').length, 0);
  gr.graph.variables[0].value = { k: 'id', ty: 'Cfg', v: idOf(36), set: true };
  assert.equal(findingsOf(b, 'missing-config-reference').length, 0);
  gr.graph.variables[0].value = { k: 'id', ty: 'Cfg', v: idOf(1), set: true }; // another config type is still judged
  assert.equal(findingsOf(b, 'missing-config-reference').length, 1);
});

test('a small number or a number outside the editable range is no id to look for', () => {
  const b = load('gia', 'sample_8.gia');
  const gr = b.resources.find((r) => r.graph?.variables?.length);
  gr.graph.variables[0].value = { k: 'id', ty: 'Cfg', v: 12345, set: true };
  assert.equal(findingsOf(b, 'missing-config-reference').length, 0);
  gr.graph.variables[0].value = { k: 'id', ty: 'Cfg', v: 0x60000001, set: true };
  assert.equal(findingsOf(b, 'missing-config-reference').length, 0);
});

test('a config id that is the guid of a graph of the file, or of any non-entity resource, is found', () => {
  const b = load('gia', 'sample_8.gia');
  const gr = b.resources.find((r) => r.graph?.variables?.length);
  b.resources.push({ guid: 1099000000, className: 'SKILL', kind: 'opaque', name: 'Skill' });
  gr.graph.variables[0].value = { k: 'id', ty: 'Cfg', v: 1099000000, set: true };
  assert.equal(findingsOf(b, 'missing-config-reference').length, 0);
});

test('an entity made from a prefab that is not in the file is a warning when the prefab id is an editable id', () => {
  const b = load('filters', 'filters_a.gil');
  const e = b.resources.find((r) => r.className === 'OBJECT_ENTITY');
  e.parentId = 1077990000;
  const f = findingsOf(b, 'missing-prefab-reference');
  assert.equal(f.length, 1);
  assert.match(text(f[0]), /^OBJECT_ENTITY "[^"]*" \(made from the prefab\) holds the prefab id 1077990000 \(id type: Object \(prefab\)\), which no resource of this file has$/);
  e.parentId = 20001010; // the id of a native object
  assert.equal(findingsOf(b, 'missing-prefab-reference').length, 0);
});

test('a local filter whose graph is not in the file is a warning', () => {
  const b = load('filters', 'filters_a.gil');
  assert.equal(findingsOf(b, 'missing-filter-graph').length, 0);
  const i = b.resources.findIndex((r) => r.graph?.name === 'Tab_Bool');
  b.resources.splice(i, 1);
  const f = findingsOf(b, 'missing-filter-graph');
  assert.equal(f.length, 1);
  assert.equal(f[0].level, 'warn');
  assert.equal(f[0].kind, 'mount');
  assert.match(text(f[0]), /^OBJECT "Tab" chooses the local filter with guid 1082130433 \(service 20001\), which this file does not have$/);
});

test('a graph mount or a skill call whose graph is not in the file is a warning', () => {
  const b = load('mounts', 'test_mount.gil');
  assert.equal(findingsOf(b, 'missing-graph-mount').length, 0);
  const i = b.resources.findIndex((r) => r.kind === 'graph' && r.graph.kind !== 21002 && b.resources.some((h) => (h.mounts || []).some((m) => m.graph === r.guid)));
  const guid = b.resources[i].guid;
  b.resources.splice(i, 1);
  const f = findingsOf(b, 'missing-graph-mount');
  assert.ok(f.length >= 1 && f.every((x) => x.level === 'warn' && x.kind === 'mount'));
  assert.ok(f.every((x) => text(x).includes(`with guid ${guid}`)));
});

test('the warns report lists them in text form', async () => {
  const { run } = await import('./expected.mjs');
  const out = run(['warns', path.join('test', 'cases', 'skills', 'skill_bow.gia'), '--format', 'text']);
  assert.match(out, /^WARN  missing-prefab-reference: /m);
});
