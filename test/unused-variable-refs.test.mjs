import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseBundle } from '../src/model.mjs';
import { NodeDb } from '../src/nodedb.mjs';
import { buildReport } from '../src/report.mjs';
import { renderReport } from '../src/present/index.mjs';
import { casesDir } from './helpers.mjs';

// `refs --name` marks a custom / graph variable use `(UNUSED)` when nothing runs its node: an execution node no event reaches, a data node no reachable
// execution node reads, anything in a composite body nobody calls. test_All_Composite.gia has one graph (All_Composite) that wraps every node of a graph
// that uses variables in a composite call of its own (the number is the call node, the node in brackets the one inside its body):
//   2 -> 18 -> 17 (flow)   18 holds Set Custom Variable [37], 17 holds Set Custom Variable [38]; the event [1] in call 1 starts the chain
//   16 -> 17 (data)        16 holds Get Custom Variable [40] and gives its value to 17
const db = new NodeDb();
const load = (cat, name) => { const file = path.join(casesDir, cat, name); return parseBundle(fs.readFileSync(file), { file: name }); };
const options = (name) => ({ lang: 'en', node_db: null, input: null, lenient: false, kind: null, name, sort_desc: false });
const reportOf = (bundle, name) => buildReport('refs', { bundles: [bundle], db, options: options(name) });
const references = (bundle, name) => reportOf(bundle, name).refs.references;
const unusedBy = (refs) => Object.fromEntries(refs.filter((r) => r.node).map((r) => [r.node.index, r.unused]));
const cut = (bundle, from, to) => {
  const g = bundle.resources.find((r) => r.graph && r.graph.kind !== 21002).graph;
  const before = g.edges.length;
  g.edges = g.edges.filter((e) => !(e.from.node === from && e.to.node === to));
  assert.ok(g.edges.length < before, `the wire ${from} -> ${to} exists`);
};
const allComposite = () => load('composites', 'test_All_Composite.gia');

test('every use of a variable in a wired graph is used', () => {
  const b = allComposite();
  assert.deepEqual(unusedBy(references(b, 'Static_Var')), { 1: false, 37: false, 38: false, 40: false });
  assert.ok(references(b, 'Static_Graph').filter((r) => r.node).every((r) => r.unused === false));
});

test('a Get inside a composite whose value no caller reads is unused; the nodes next to it are not', () => {
  const b = allComposite();
  cut(b, 16, 17);
  assert.deepEqual(unusedBy(references(b, 'Static_Var')), { 1: false, 37: false, 38: false, 40: true });
});

test('a Set in a composite call that no flow reaches is unused, and so is the Get only it reads', () => {
  const b = allComposite();
  cut(b, 18, 17);
  assert.deepEqual(unusedBy(references(b, 'Static_Var')), { 1: false, 37: false, 38: true, 40: true });
});

test('a chain cut at its start leaves every node after the event unused', () => {
  const b = allComposite();
  cut(b, 2, 18);
  assert.deepEqual(unusedBy(references(b, 'Static_Var')), { 1: false, 37: true, 38: true, 40: true });
});

test('a graph variable is judged the same way: its Get is read by call 24 through call 25', () => {
  const b = allComposite();
  assert.deepEqual(unusedBy(references(b, 'Static_Graph')), { 4: false, 41: false, 42: false, 44: false });
  cut(b, 25, 24);
  assert.deepEqual(unusedBy(references(b, 'Static_Graph')), { 4: false, 41: false, 42: false, 44: true });
});

test('the text, markdown and color formats show `(UNUSED)` in the details of such a use only', () => {
  const b = allComposite();
  cut(b, 16, 17);
  const report = reportOf(b, 'Static_Var');
  const text = renderReport(report, { format: 'text' }).text.split('\n').filter((l) => /^custom_variable/.test(l));
  assert.equal(text.length, 4);
  const flagged = text.filter((l) => /\(UNUSED\)/.test(l));
  assert.equal(flagged.length, 1);
  assert.match(flagged[0], / literal get @ 'All_Composite'\/\[40\] Get Custom Variable \(50\) in#1 "Variable Name" \(UNUSED\) \[inlined via /);
  assert.match(renderReport(report, { format: 'markdown' }).text, /\*\*\(UNUSED\)\*\*<br>\*\\\[inlined via\*/);
  assert.match(renderReport(report, { format: 'color' }).text, /\u001b\[91m\(UNUSED\)\u001b\[0m/);
});

test('the overview, a declaration and a kind that is not a variable carry no judgement', () => {
  const b = allComposite();
  cut(b, 16, 17);
  const overview = buildReport('refs', { bundles: [b], db, options: options(null) }).refs;
  assert.ok(overview.references.every((r) => r.unused === null));
  assert.equal(references(b, 'Static_Graph').find((r) => r.mode === 'declaration').unused, null);
  assert.ok(references(b, 'Signal_1').every((r) => r.unused === null));
});

test('a composite body that no graph calls runs nowhere: all its variable uses are unused', () => {
  const b = load('composites', 'var_change.gia');
  assert.deepEqual(references(b, 'Var2').map((r) => r.unused), [false, false]);
  // take the calls of VAR_TEST_2 (node 15) and VAR_TEST_3 (node 13) out of the graph that holds them
  const g = b.resources.find((r) => r.graph && r.graph.kind !== 21002).graph;
  const gone = new Set([13, 15]);
  g.nodes = g.nodes.filter((n) => !gone.has(n.index));
  g.edges = g.edges.filter((e) => !gone.has(e.from.node) && !gone.has(e.to.node));
  const refs = references(b, 'Var2');
  assert.equal(refs.length, 2);
  assert.deepEqual(refs.map((r) => r.unused), [true, true]);
  assert.deepEqual(references(b, 'Var1').map((r) => r.unused), [false, false]); // VAR_TEST_1 is still called
});
