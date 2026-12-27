import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../src/host-node.mjs';
import { NodeDb } from '../src/nodedb.mjs';

const rules = JSON.parse(fs.readFileSync(new URL('../data/ref-rules.json', import.meta.url), 'utf8').replace(/^\uFEFF/, ''));
const db = new NodeDb();

test('every subtitle pin is a string input of its node, or the Signal Name meta pin', () => {
  const ids = rules.subtitlePins.nodes.flatMap((r) => r.nodes);
  assert.equal(new Set(ids).size, ids.length, 'one pin per node');
  for (const { pin, nodes } of rules.subtitlePins.nodes) {
    const [kind, index] = pin.split(':');
    for (const id of nodes) {
      // the database lists the meta pins of kind `meta_rpc` as `client_exec`
      const def = db.node(id)?.pins?.[`${kind === 'meta_rpc' ? 'client_exec' : kind}:${index}`];
      assert.ok(def, `${id} has no ${pin}`);
      if (kind === 'in_param') assert.equal(def.type, 'Str', `${id} ${pin}`);
      else assert.match(db.pinName(id, 'client_exec', Number(index)), /Signal Name$/, `${id} ${pin}`);
    }
  }
});

test('the nodes that carry a referenced name have their subtitle on the same pin', () => {
  const pinOf = new Map(rules.subtitlePins.nodes.flatMap((r) => r.nodes.map((id) => [id, r.pin])));
  for (const r of rules.namedPins) assert.equal(pinOf.get(r.node), r.pin, `node ${r.node}`);
});
