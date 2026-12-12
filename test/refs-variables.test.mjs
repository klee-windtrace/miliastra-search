// The `Variables` part of a literal_id entry (every variable that holds an id), and the items of the parts that list hosts, holders or notes.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseBundle } from '../src/model.mjs';
import { NodeDb } from '../src/nodedb.mjs';
import { buildRefs, buildOverviewRows } from '../src/refs.mjs';
import { fromRich, plain } from '../src/present/doc.mjs';
import { casesDir } from './helpers.mjs';

const db = new NodeDb();
const load = (cat, name) => { const file = path.join(casesDir, cat, name); return parseBundle(fs.readFileSync(file), { file }); };
const rowsOf = (b) => buildOverviewRows(buildRefs([b], db).refs);
const idVar = (name, ty, v) => ({ name, value: { k: 'id', ty, v, set: true } });
const items = (e) => e.parts.find((p) => p.role === 'Variables').items.map((i) => plain(fromRich(i)));

test('an id held in a graph variable, in a custom variable of a host and in a value a host sets is one `Variables` part with one item each', () => {
  const b = load('filters', 'filters_a.gil');
  const prefab = b.resources.find((r) => r.className === 'OBJECT');
  prefab.variables = [idVar('Custom A', 'Pfb', prefab.guid), idVar('Custom B', 'Pfb', prefab.guid)];
  b.resources.find((r) => r.graph && r.graph.kind !== 21002).graph.variables = [idVar('Graph A', 'Pfb', prefab.guid)];
  const e = rowsOf(b).find((r) => r.kind === 'literal_id' && r.key === `Pfb:${prefab.guid}`);
  assert.ok(e);
  assert.deepEqual(e.parts.map((p) => p.role), ['Variables']);
  const list = items(e);
  assert.equal(list.length, 3);
  assert.match(list[0], /^'.*' "Graph A"$/);
  assert.equal(list[1], `OBJECT:"${prefab.name}" "Custom A"`);
  assert.equal(list[2], `OBJECT:"${prefab.name}" "Custom B"`);
  assert.equal(e.parts[0].count, 3);
});

test('the parts that list hosts or usages carry one item per entry', () => {
  const b = load('filters', 'filters_a.gil');
  const e = rowsOf(b).find((r) => r.kind === 'mount' && /Nameplate_Bool/.test(r.key));
  const p = e.parts.find((x) => x.role === 'filter');
  assert.equal(p.count, 2);
  assert.deepEqual(p.items.map((i) => plain(fromRich(i))), ['OBJECT:"Nameplate"', 'OBJECT_ENTITY:"Name"']);
  assert.equal(p.graphs, null);
  assert.ok(rowsOf(b).every((r) => r.parts.every((q) => 'items' in q && !('note' in q))));
});

test('the table formats print every item of a part on a line of its own; the text lines keep `; `', async () => {
  const { run } = await import('./expected.mjs');
  const f = path.join('test', 'cases', 'filters', 'filters_a.gil');
  const md = run(['refs', f, '--kind', 'mount', '--format', 'markdown']);
  assert.match(md, /\*\*2\*\*<br>OBJECT:"\*\*Nameplate\*\*"<br>OBJECT\\_ENTITY:"\*\*Name\*\*"/);
  assert.doesNotMatch(md, /"\*\*Nameplate\*\*"; /);
  assert.match(run(['refs', f, '--kind', 'mount', '--format', 'text']), /2 filter: OBJECT:"Nameplate"; OBJECT_ENTITY:"Name"/);
});

test('a custom variable of an entity that holds a prefab id is listed next to the graph variable that holds it', () => {
  const b = load('variables72', 'refs_variable.gil');
  const e = rowsOf(b).find((r) => r.kind === 'literal_id');
  assert.equal(e.key, 'Pfb:1077936129');
  assert.deepEqual(items(e), [`'New Node Graph' "Variable_1"`, `OBJECT_ENTITY:"Stone Functional Platform" "Add variable 1"`]);
  assert.equal(e.parts[0].count, 2);
  const refs = buildRefs([b], db).refs.filter((r) => r.kind === 'literal_id');
  assert.deepEqual(refs.map((r) => r.role).sort(), ['custom_variable', 'graph_variable']);
});
