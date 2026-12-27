import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { run } from './expected.mjs';
import { readTar } from './tar-reader.mjs';

const stage = 'test/cases/gil/stage_012379.gil';
const composite = 'test/cases/composites/test_All_Composite.gia';
const report = (file) => JSON.parse(run(['calls', file, '--format', 'json'])).calls[0];
const lines = (...args) => run(['calls', ...args]).split('\n').filter(Boolean);

const TABLES = ['signals', 'composites', 'event_nodes', 'exec_nodes', 'data_nodes'];
const section = (out, title) => {
  const from = out.indexOf(`# ${title}`), to = out.findIndex((l, i) => i > from && l.startsWith('# '));
  return out.slice(from + 1, to < 0 ? out.length : to);
};

test('calls lists every node of every graph once in the four node listings, and signal nodes in the signal listing too', () => {
  for (const file of [stage, composite]) {
    const item = report(file);
    const rows = [...item.composites, ...item.event_nodes, ...item.exec_nodes, ...item.data_nodes];
    const graphs = JSON.parse(run(['code', file, '--format', 'json'])).code[0].items.filter((x) => x.type === 'graph');
    assert.equal(rows.length, graphs.reduce((n, g) => n + g.nodes.length, 0), file);
    assert.ok(item.data_nodes.every((r) => !r.flow_outputs.length && !r.flow_inputs.length), 'a data node has no flow');
    assert.ok(item.event_nodes.every((r) => !r.flow_inputs.length && !r.inputs.length), 'an event node takes nothing');
    assert.ok(item.signals.every((r) => r.role === 'send' || r.role === 'listen'));
    assert.ok(item.signals.every((r) => !r.graph.name.startsWith('<composite>')), 'signals are listed where a graph has or calls them');
  }
});

test('calls text: sections, signal roles, wires, values, flow sources and targets, used / dropped outputs', () => {
  const out = lines(stage);
  assert.deepEqual(out.filter((l) => l.startsWith('# ')), ['# signal calls', '# composite calls', '# event nodes', '# execution node calls', '# data node reads']);
  const has = (re) => assert.ok(out.some((l) => re.test(l)), String(re));
  has(/^send +Signal_2 +'Send' +\$0004 +Parameter_1 <= When_Timer_Is_Triggered\$0005\.Timer_Sequence_ID; Parameter_2 = 4\.00; Parameter_3 = Vec\(1, 2, 3\); Parameter_4 = true;/);
  has(/^listen +Signal_2 +'Receive' +\$0005 +used: Parameter_10; dropped: Event_Source_Entity, /);
  has(/Parameter_4 = false \(default\); Parameter_5 = null \(default\);/);
  has(/^Monitor_Signal<"Signal_2"> +'Receive' +\$0005 +out\(0\) => Print_String\$0006; used: Parameter_10; dropped: /);
  has(/^Print_String +'Receive' +\$0006 +in\(0\) <= Monitor_Signal<"Signal_2">\$0005; String <= Monitor_Signal<"Signal_2">\$0005\.Parameter_10 +out\(0\) => void$/);
  has(/^Double_Branch +'Graph' +\$0004 +in\(0\) <= When_Entity_Is_Created\$0001; Condition <= Equal\$0003 +out\(Yes\) => Print_String\$0005; out\(No\) => Destroy_Entity\$0006$/);
  has(/^Get_Node_Graph_Variable<"Graph_Var"> +'Graph' +\$0008 +Variable_Name = "Graph_Var" +used: Variable_Value$/);
  has(/Input <= 'Create Composite Node'\$0001; _3D_Vector = Vec\(1, 2, 3\)/);
});

test('calls text: a composite body names the composite inputs, entries and exits', () => {
  const out = lines(composite);
  assert.ok(out.some((l) => / in\(0\) <= entry\(0\); Control_Expression <= In\.Control_Expression +out\(Default\) => void; out\(Static_Var\) => exit\(1\)$/.test(l)));
});

test('calls text: a signal behind composite calls has the ids of the calls in its node id and the composites behind its graph', () => {
  const signals = section(lines(composite), 'signal calls');
  assert.ok(signals.some((l) => /^send +Static_1 +'All_Composite' \[inlined via 'Create Composite Node\(24\)'\] +\$0027\$0030$/.test(l)), signals.join('\n'));
});

test('calls text: Execute only by sequence lists its flow outputs up to the last wired one', () => {
  const report3 = report('test/cases/gil/stage_012379.gil');
  const rows = [...report3.event_nodes, ...report3.exec_nodes].filter((r) => r.name === 'Execute_only_by_sequence');
  assert.ok(rows.length > 0);
  for (const r of rows) assert.ok(!r.flow_outputs.length || r.flow_outputs.at(-1).targets.length + r.flow_outputs.at(-1).exits.length > 0);
});

test('calls --tab: one tab between the columns, an empty column stays', () => {
  const out = lines(stage, '--tab');
  assert.ok(out.includes("send\tSignal_1\tUNUSED 'Send'\t$0002"));
  assert.ok(out.some((l) => /^Create Composite Node\t'New Node Graph'\t\$0001\t\tused: Value$/.test(l)));
});

test('calls document formats: a table per kind, an entry of a cell per line, no inputs column for events', () => {
  const md = run(['calls', stage, '--format', 'markdown']);
  assert.match(md, /^## Signal calls \(8\)$/m);
  assert.match(md, /\| Role \| Signal \| Graph \| Node ID \| Pins \|/);
  assert.match(md, /^## Event nodes \(\d+\)\n\n\| Node \| Graph \| Node ID \| Outputs \|/m);
  assert.match(md, /\| Node \| Graph \| Node ID \| Inputs \| Outputs \|/);
  assert.match(md, /<br>Parameter\\_2 = 0\.00 \(default\)<br>/);
});

test('llm --tar writes the five tables of calls per input file', () => {
  const dir = mkdtempSync(join(tmpdir(), 'calls-tar-'));
  try {
    const file = join(dir, 'a.tar');
    run(['llm', stage, '--tar', file]);
    const files = new Map([...readTar(readFileSync(file))].map(([name, data]) => [name, data.toString('utf8')]));
    for (const t of TABLES) assert.ok(files.has(`calls/${t}.stage_012379.txt`), t);
    assert.match(files.get('calls/signals.stage_012379.txt'), /^# signal calls\nsend\tSignal_1\t'Both'\t\$0004\n/);
    assert.match(files.get('llm.md'), /- \/calls\/data_nodes\.stage_012379\.txt/);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('calls colors: node ids and dropped outputs are bright red, the word dropped is gray', () => {
  const out = run(['calls', stage, '--format', 'color']);
  assert.match(out, /\x1b\[93mMonitor_Signal\x1b\[0m<"\x1b\[33mSignal_2\x1b\[0m">\x1b\[91m\$0005\x1b\[0m/);
  assert.match(out, /\x1b\[90mdropped:\x1b\[0m \x1b\[91mEvent_Source_Entity\x1b\[0m/);
});

test('pseudocode: the $node of a data node call has the color of a comment', () => {
  const out = run(['code', 'test/cases/codegen/codetest_1.gia', '--pseudocode', '--format', 'color']);
  assert.match(out, /\x1b\[93mGet_Self_Entity\x1b\[0m\x1b\[90m\$\d{4}\x1b\[0m/);
});

test('pseudocode: a node named in a generated comment has its subtitle', () => {
  const out = run(['code', stage, '--pseudocode']);
  assert.match(out, /\/\/ Monitor_Signal<"Signal_2">\.Parameter_10$/m);
  assert.match(out, /\/\/ called from 'event_0002: Monitor_Signal<"Signal_1">'/);
  assert.match(out, /void "node_0004"; \/\/ Send_Signal<"Signal_1">/);
});

const nested = 'test/cases/engine73/nested_signals.gia';

test('calls --name: the whole first column, with any subtitle unless one is given', () => {
  const names = (name) => {
    const item = JSON.parse(run(['calls', nested, '--name', name, '--format', 'json'])).calls[0];
    return ['signals', 'composites', 'event_nodes', 'exec_nodes', 'data_nodes'].flatMap((k) => item[k].map((r) => (r.subtitle == null ? r.name : `${r.name}<"${r.subtitle}">`)));
  };
  assert.deepEqual([...new Set(names('Send_Signal'))].sort(), ['Send_Signal<"S_Inner">', 'Send_Signal<"S_Outer">']);
  assert.deepEqual([...new Set(names('Send_Signal<"S_Outer">'))], ['Send_Signal<"S_Outer">']);
  assert.deepEqual([...new Set(names('S_Outer'))], ['S_Outer'], 'a signal name selects the signal rows, not the nodes it is the subtitle of');
  assert.deepEqual(names('Send'), []);
});

test('calls marks the rows of nodes nothing runs as UNUSED, in every place of call on its own', () => {
  const unused = lines(nested).filter((l) => l.includes('UNUSED'));
  assert.equal(unused.length, 2);
  assert.match(unused[0], /^send +S_Inner +UNUSED 'Graph' \[inlined via 'Unused'\] +\$0013\$0010 /);
  assert.match(unused[1], /^Send_Signal<"S_Inner"> +UNUSED '<composite>Unused' +\$0010 +in\(0\) <= void; /);
});

test('calls marks a value nobody wired or edited as (default); a boolean signal parameter is a boolean', () => {
  const out = lines(nested);
  assert.ok(out.some((l) => /\$0013\$0010 Int2 = 0 \(default\); Str2 = "" \(default\); Cred2 = undefined \(default\); Bool = false \(default\)$/.test(l)));
  assert.ok(out.some((l) => /\$0004\$0020 Int2 <= .*; Bool = false$/.test(l)), 'an edited value has no mark');
});

test('pseudocode: Execute only by sequence has the branches up to the last wired one', () => {
  const out = run(['code', stage, '--pseudocode']);
  assert.match(out, /case "1":\n\s+await GoTo\("node_0002"\);[^\n]*\n\s+break;\n\s+\}\n/);
  assert.match(out, /await Execute_only_by_sequence\(\{\n\s+Event: \$\.event,\n\s+\}\);\n\s+return Exit\(\);/);
});

test('a composite with an event is in use wherever a graph holds a call of it, wired or not', () => {
  const out = run(['code', nested, '--pseudocode']);
  assert.doesNotMatch(out, /UNUSED COMPOSITE/);
});

test('Get Entity Type List has the slots up to its Count', () => {
  const rows = JSON.parse(run(['calls', 'test/cases', '--lenient', '--name', 'Get_Entity_Type_List', '--format', 'json'])).calls.flatMap((c) => c.data_nodes);
  assert.ok(rows.length > 0);
  // Count is left at its default of 1, so of the ten slots only the first is a pin.
  assert.deepEqual(rows[0].inputs.map((p) => p.name), ['Count', '_0']);
});

test('an event inside a composite with no flow pins has an entry case in the graph that holds the call', () => {
  const out = run(['code', nested, '--pseudocode']);
  assert.match(out, /case 'node_0013\.event_0007':\{/);
  assert.doesNotMatch(out, /case 'orphaned':\{\s*throw 'unreachable';\s*Composite\['Unused'\]/);
});
