import test from 'node:test';
import assert from 'node:assert/strict';
import { pinNameSets, pinNameTable } from '../scripts/list-pin-names.mjs';

const pin = (EN, CHS, DE = EN) => ({ names: { CHS, DE, EN } });
const db = { languages: ['CHS', 'DE', 'EN'], sources: [], nodes: {
  2: { id: 2, names: { EN: 'B', CHS: '乙' }, pins: { 'in_param:0': pin('Value', '值'), 'in_param:1': pin('Value', '值', 'Wert'), 'in_param:2': pin('0', '0'), 'in_flow:0': {} } },
  1: { id: 1, names: { EN: 'A', CHS: '甲' }, pins: { 'out_param:0': pin('Value', '值') } },
} };

test('pins named alike in every language share a row, which names the pin of the lowest node id', () => {
  const { languages, rows, constant } = pinNameSets(db);
  assert.deepEqual(languages, ['CHS', 'EN', 'DE']);
  assert.deepEqual(rows.map((r) => [r.id, r.pin, r.uses, ...r.names]), [[1, 'out_param:0', 2, '值', 'Value', 'Value'], [2, 'in_param:1', 1, '值', 'Value', 'Wert']]);
  assert.deepEqual(constant.map((s) => s.names[0]), ['0']);
});

test('the table has a column per language and the node titles in Chinese and English', () => {
  const text = pinNameTable(db);
  assert.match(text, /^\| # \| Node ID \| Node \(CHS\) \| Node \(EN\) \| Pin \| Uses \| CHS \| EN \| DE \|$/m);
  assert.match(text, /^\| 1 \| 1 \| 甲 \| A \| out_param:0 \| 2 \| 值 \| Value \| Value \|$/m);
});
