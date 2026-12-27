// The subtitles of the report of `calls`, on the fixtures that wire names through variables and composites.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parseBundle } from '../src/model.mjs';
import { NodeDb } from '../src/nodedb.mjs';
import { analyzeBundle } from '../src/analyze.mjs';
import { fileCalls } from '../src/calls.mjs';
import { casesDir } from './helpers.mjs';

const db = new NodeDb();
const bundle = parseBundle(fs.readFileSync(path.join(casesDir, 'resolution', 'test_resolution.gia')), { file: 'test_resolution.gia' });
const report = fileCalls(bundle, db, { analysis: analyzeBundle(bundle, db) });
const row = (kind, graphName, node) => report[kind].find((r) => r.graph.name === graphName && r.node === node);

test('a composite call takes the value of its first String input as its subtitle', () => {
  assert.equal(row('composites', 'Indirect', 4).subtitle, 'test2');   // a constant
  assert.equal(row('composites', 'Static', 24).subtitle, 'tm');       // through Get Local Variable
  assert.equal(row('composites', 'Static', 31).subtitle, 'gvar4');    // through the output of another composite
});

test('a pin fed by a variable read has a subtitle when the value is static', () => {
  assert.equal(row('exec_nodes', 'Indirect', 9).subtitle, 'test4');   // Stop Timer, the name is in a graph variable
});
