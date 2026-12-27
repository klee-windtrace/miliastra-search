// data/overlay.json holds title corrections: '<official title> _sic_ <correction>'. The official part has to be the title of the database, so that a
// title the game changes is noticed.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { ident } from '../src/ident.mjs';

const read = (rel) => JSON.parse(fs.readFileSync(new URL(rel, import.meta.url), 'utf8').replace(/^\uFEFF/, ''));
const overlay = read('../data/overlay.json'), db = read('../data/nodes.json');

test('every corrected title starts with the official one', () => {
  for (const [id, { names }] of Object.entries(overlay.nodes)) {
    for (const [lang, title] of Object.entries(names)) {
      const [official, correction, ...rest] = title.split(' _sic_ ');
      assert.equal(official, db.nodes[id]?.names[lang], `${id} ${lang}`);
      assert.ok(correction && !rest.length, `${id} ${lang}: ${title}`);
    }
  }
});

test('every title, corrected or not, holds words to name a function with', () => {
  for (const [id, node] of Object.entries(db.nodes)) {
    for (const [lang, official] of Object.entries(node.names ?? {})) assert.ok(ident(overlay.nodes[id]?.names[lang] ?? official), `${id} ${lang}: ${official}`);
  }
});
