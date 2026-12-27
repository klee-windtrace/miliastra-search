// Names read from local and graph variables, on a stage whose graphs cover the ways a variable is written: each timer node of a graph names one case.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseBundle } from '../src/model.mjs';
import { NodeDb } from '../src/nodedb.mjs';
import { analyzeBundle } from '../src/analyze.mjs';
import { fileCalls } from '../src/calls.mjs';
import { buildRefs } from '../src/refs.mjs';
import { casesDir } from './helpers.mjs';

const db = new NodeDb();
const bundle = parseBundle(fs.readFileSync(path.join(casesDir, 'resolution', 'string_resolution.gil')), { file: 'string_resolution.gil' });
const { refs } = buildRefs([bundle], db);

/** `{ node index: name }` of the timer nodes of a graph, the nodes of the composites it calls included. */
const names = (graph) => Object.fromEntries(refs.filter((r) => (r.kind === 'timer' || r.kind === 'global_timer') && r.graph === graph && !r.rawCopy).map((r) => [r.node, r.key]));
const DYNAMIC = '<dynamic>', UNSET = '<unset>';
const LOCAL = { 3: 'Initial', 5: UNSET, 8: 'Const', 11: 'Changed', 14: DYNAMIC, 16: 'Agree', 45: DYNAMIC };
const GRAPH = { 22: 'Init', 26: UNSET, 27: DYNAMIC, 29: 'Change', 33: DYNAMIC, 35: 'Correct', 38: DYNAMIC };

test('local and graph variables, read and written in one graph', () => {
  assert.deepEqual(names('Source'), { ...LOCAL, ...GRAPH });
});

test('the same variables read and written through composites', () => {
  // a timer name typed inside a composite belongs to the composite, not to its caller
  const { 8: inside, ...passed } = LOCAL;
  assert.deepEqual(names('Compose'), { ...passed, ...GRAPH });
  assert.deepEqual(names('<composite>Reads')[8], inside);
});

test('variable names that are themselves wired, and local variables copied into one another', () => {
  assert.deepEqual(names('Wired'), { 1: 'Correct_1', 3: 'Correct_2' });
  assert.deepEqual(names('Chain'), { 3: 'Name' });
});

test('a Set whose name is only known at run time makes every graph variable of its graph unknown', () => {
  assert.deepEqual(names('Badwired'), { 1: DYNAMIC, 3: DYNAMIC });
  const note = (node) => refs.find((r) => r.graph === 'Badwired' && r.kind === 'global_timer' && r.node === node).note;
  assert.match(note(1), /graph variable name is not static/);        // the name of the variable read is computed
  assert.match(note(3), /may be set by an unknown Set/);             // the name is typed in, and a Set could write it
});

test('published graph variable: the stored value without a mount, the edited one with it, dynamic when mounts differ', () => {
  assert.deepEqual(names('Mount_1'), { 2: 'Older' });
  assert.deepEqual(names('Mount_2'), { 2: 'Newer' });
  assert.deepEqual(names('Mount_3'), { 2: DYNAMIC });
  const reason = refs.find((r) => r.graph === 'Mount_3' && r.kind === 'timer').note;
  assert.match(reason, /'Player', 'Prefab'/);
  assert.doesNotMatch(reason, /Older/);
});

test('a composite call takes its first String input as its subtitle', () => {
  const report = fileCalls(bundle, db, { analysis: analyzeBundle(bundle, db) });
  const subtitle = (name) => report.composites.find((r) => r.name === name).subtitle;
  assert.equal(subtitle('Reads'), 'Initial');
  assert.equal(subtitle('Test1'), 'A');
  assert.equal(subtitle('Test2'), 'C');
});
