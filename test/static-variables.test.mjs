// Static resolution of variable reads (src/staticres.mjs) on hand-built graphs: only the parts of a parsed bundle the resolver reads.
import test from 'node:test';
import assert from 'node:assert/strict';
import '../src/host-node.mjs';
import { NodeDb } from '../src/nodedb.mjs';
import { Resolver } from '../src/resolve.mjs';
import { StaticResolver } from '../src/staticres.mjs';
import { plain } from '../src/present/doc.mjs';

const db = new NodeDb();
const PRINT = 1, GET_LOCAL = 18, SET_LOCAL = 19, SET_GRAPH = 323, GET_GRAPH = 337, CLIENT_SET = 200081, CLIENT_GET = 200082;

const str = (v) => ({ k: 'str', v, set: true });
const lit = (index, v) => ({ kind: 3, index, value: str(v), conns: [] });
const wire = (index, node, out) => ({ kind: 3, index, value: null, conns: [{ node, index: out }] });
const node = (index, id, ...pins) => ({ index, shell: { id, kind: 22000, service: 20000 }, kernel: null, pins });
const call = (index, guid, ...pins) => ({ index, shell: { id: guid, kind: 22001, service: 20000 }, kernel: null, pins });
const variable = (name, v, isPublic = false) => ({ name, value: str(v), isPublic, typeId: 6 });

function graph(guid, nodes, { variables = [], portMappings = [], kind = 20000 } = {}) {
  const edges = nodes.flatMap((n) => n.pins.flatMap((p) => p.conns.map((c) => ({ from: { node: c.node, kind: 4, index: c.index }, to: { node: n.index, kind: 3, index: p.index } }))));
  return { kind: 'graph', guid, name: `g${guid}`, graph: { kind, nodes, edges, portMappings, variables } };
}
/** A composite: its declaration and its body. `ports`: [external kind, external index, inner node, inner pin index] (3 input, 4 output). */
function composite(guid, nodes, ports) {
  const portMappings = ports.map(([kind, index, inner, pin]) => ({ ext: { kind, index }, node: inner, int: { kind, index: pin } }));
  const pins = (kind) => ports.filter((p) => p[0] === kind).map((p) => ({ kind, index: p[1], name: `p${p[1]}` }));
  const iface = { name: `C${guid}`, category: 1000, inflows: [], outflows: [], inputs: pins(3), outputs: pins(4), metaPins: [] };
  return [{ kind: 'interface', guid, iface }, graph(guid, nodes, { portMappings, kind: 21002 })];
}

function resolve(resources, at, { frames, host } = {}) {
  const bundle = { resources: [...resources, ...[host ?? []].flat()] };
  const graphs = resources.filter((r) => r.kind === 'graph');
  const SR = new StaticResolver(bundle, new Resolver(bundle, db), graphs);
  return SR.resolvePin(graphs[0].graph ? graphs[0] : null, at, 0, { frames });
}
// every case below reads pin #0 of node 99, a Print String fed by the variable read under test
const probe = (from, out) => node(99, PRINT, wire(0, from, out));
const isValue = (r, v) => { assert.equal(r.kind, 'value', plain(r.reason ?? '')); assert.equal(r.v, v); };
const isDynamic = (r, why) => { assert.equal(r.kind, 'dynamic', `${r.kind} ${r.v ?? ''}`); assert.match(plain(r.reason), why); };

const local = (initial, ...sets) => resolve([graph(1, [node(1, GET_LOCAL, lit(0, initial)), probe(1, 1), ...sets.map((v, i) => node(2 + i, SET_LOCAL, wire(0, 1, 0), lit(1, v)))])], 99);

test('local variable: every Set and a non-empty initial value agree on one string', () => {
  isValue(local('a'), 'a');
  isValue(local('', 'a', 'a'), 'a');
  isValue(local('a', 'a'), 'a');
  assert.equal(local('').kind, 'unset');
  assert.equal(local('', '').kind, 'unset');
  isDynamic(local('a', 'b'), /may hold different values: 'a', 'b'/);
  isDynamic(local('', 'a', 'b'), /may hold different values/);
  isDynamic(local('a', ''), /different values: 'a', ''/);
  isDynamic(local('', 'a', ''), /different values/);
});

test('local variable: a Set that copies a variable nothing is written to writes an empty string', () => {
  const nodes = (other) => [node(1, GET_LOCAL, lit(0, 'a')), node(2, GET_LOCAL, lit(0, other)), node(3, SET_LOCAL, wire(0, 1, 0), wire(1, 2, 1)), probe(1, 1)];
  isDynamic(resolve([graph(1, nodes(''))], 99), /different values: 'a', ''/);
  isValue(resolve([graph(1, nodes('a'))], 99), 'a');
});

test('local variable: one value that is computed makes the read dynamic', () => {
  const g = graph(1, [node(1, GET_LOCAL, lit(0, 'a')), node(2, SET_LOCAL, wire(0, 1, 0), wire(1, 3, 0)), node(3, 50), probe(1, 1)]);
  isDynamic(resolve([g], 99), /value set by \[2\] Set Local Variable is not static: .*computed at runtime/);
});

test('local variable: copies of one variable into another are followed, and copies in a circle add nothing', () => {
  const nodes = [node(1, GET_LOCAL, lit(0, '')), node(2, GET_LOCAL, lit(0, 'a')), node(3, SET_LOCAL, wire(0, 1, 0), wire(1, 2, 1)), node(4, SET_LOCAL, wire(0, 2, 0), wire(1, 1, 1)),
    node(5, SET_LOCAL, wire(0, 1, 0), wire(1, 1, 1)), probe(1, 1)];
  isValue(resolve([graph(1, nodes)], 99), 'a');
  isDynamic(resolve([graph(1, [...nodes, node(6, SET_LOCAL, wire(0, 2, 0), lit(1, 'b'))])], 99), /different values/);
});

test('local variable: Set nodes behind composite inputs and outputs write it too', () => {
  // the composite takes the Local Variable pin and sets it inside
  const setter = composite(500, [node(1, SET_LOCAL, lit(1, 'b'))], [[3, 0, 1, 0]]);
  const main = graph(1, [node(1, GET_LOCAL, lit(0, 'a')), call(2, 500, wire(0, 1, 0)), probe(1, 1)]);
  isDynamic(resolve([main, ...setter], 99), /different values: 'a', 'b'/);
  // the composite hands the Local Variable pin out and the caller sets it
  const owner = composite(501, [node(1, GET_LOCAL, lit(0, ''))], [[4, 0, 1, 0], [4, 1, 1, 1]]);
  const user = graph(1, [call(2, 501), node(3, SET_LOCAL, wire(0, 2, 0), lit(1, 'z')), probe(2, 1)]);
  isValue(resolve([user, ...owner], 99), 'z');
  // a body looked at on its own cannot see those Set nodes
  const body = owner[1];
  const inner = graph(501, [...body.graph.nodes, probe(1, 1)], { kind: 21002, portMappings: body.graph.portMappings });
  isDynamic(resolve([inner, owner[0]], 99), /leaves the composite through an output/);
});

const graphVar = (declared, nodes, opts, resources = []) => resolve([graph(1, [node(1, GET_GRAPH, lit(0, 'v')), probe(1, 0), ...nodes], { variables: [variable('v', declared, opts?.isPublic)] }), ...resources], 99, opts);
const set = (index, name, value) => node(index, SET_GRAPH, lit(0, name), lit(1, value));

test('graph variable: the declared value and every Set of the name agree; Set nodes of other names do not count', () => {
  isValue(graphVar('a', []), 'a');
  isValue(graphVar('', [set(2, 'v', 'a'), set(3, 'other', 'b'), set(4, '', 'c')]), 'a');
  isValue(graphVar('a', [set(2, 'v', 'a')]), 'a');
  isDynamic(graphVar('a', [set(2, 'v', '')]), /different values: 'a', ''/);
  isDynamic(graphVar('a', [set(2, 'v', 'b')]), /different values: 'a', 'b'/);
  assert.equal(graphVar('', []).kind, 'unset');
});

test('graph variable: a Set whose name is not static may write any variable', () => {
  isDynamic(graphVar('a', [node(2, SET_GRAPH, wire(0, 3, 0), lit(1, 'a')), node(3, 50)]), /may be set by an unknown Set: \[2\] Set Node Graph Variable/);
  isDynamic(graphVar('a', [node(2, SET_GRAPH, wire(0, 3, 0), lit(1, 'a')), node(3, GET_GRAPH, lit(0, 'v'))]), /unknown Set/);
});

test('graph variable: Set nodes inside composites count', () => {
  const inner = composite(500, [set(1, 'v', 'b')], []);
  isDynamic(graphVar('a', [call(2, 500)], {}, inner), /different values: 'a', 'b'/);
  isDynamic(graphVar('a', [call(2, 777)], {}, [composite(777, [], [])[0]]), /has no body/);
});

// a host that mounts graph 1; `own` is the value it sets for the variable 'v', none when it keeps the declared one
const host = (name, own) => ({ kind: 'opaque', className: 'OBJECT', name, mounts: [{ graph: 1, slot: 'graph', service: null, edits: own === undefined ? [] : [{ name: 'v', value: str(own) }] }] });
const published = (declared, hosts, sets = [], isPublic = true) => graphVar(declared, sets, { host: hosts, isPublic });

test('published variable: each mount starts with its own value, else the declared one, and the mounts have to agree', () => {
  isValue(published('a', []), 'a');
  isValue(published('a', [host('1'), host('2')]), 'a');
  isValue(published('a', [host('1', 'h')]), 'h');
  isValue(published('a', [host('1', 'h'), host('2', 'h')]), 'h');
  isDynamic(published('a', [host('1', 'h'), host('2', 'i')]), /different values: 'h', 'i'/);
  isDynamic(published('a', [host('1', 'h'), host('2')]), /different values: 'h', 'a'/);
  isValue(published('a', [host('1', 'h')], [], false), 'a');
});

test('published variable: a Set has to agree with the values the mounts start with, and an empty one counts when they differ', () => {
  const same = () => [set(2, 'v', 'h')];
  isValue(published('a', [host('1', 'h')], same()), 'h');
  isDynamic(published('h', [host('1', 'i')], same()), /different values: 'i', 'h'/);
  isDynamic(published('a', [host('1', ''), host('2')]), /different values: '', 'a'/);
  isValue(published('a', [host('1', '')], same()), 'h');
  assert.equal(published('a', [host('1', '')]).kind, 'unset');
});

test('graph variable read inside a composite body: the graph of the caller owns it', () => {
  const reader = composite(500, [node(1, GET_GRAPH, lit(0, 'v')), probe(1, 0)], []);
  const main = graph(1, [call(2, 500), set(3, 'v', 'x')], { variables: [variable('v', '')] });
  const SR = () => { const bundle = { resources: [main, ...reader] }; return new StaticResolver(bundle, new Resolver(bundle, db), [main, reader[1]]); };
  isValue(SR().resolvePin(reader[1], 99, 0, { frames: [{ gr: main, nodeIdx: 2 }] }), 'x');
  isDynamic(SR().resolvePin(reader[1], 99, 0), /unknown caller/);
});

test('client local variable: told by its name, it holds what its Set nodes give', () => {
  const g = (...values) => graph(1, [node(1, CLIENT_GET, lit(0, 'n')), probe(1, 0), ...values.map((v, i) => node(2 + i, CLIENT_SET, lit(0, 'n'), lit(1, v)))]);
  isValue(resolve([g('a', 'a')], 99), 'a');
  isDynamic(resolve([g('a', 'b')], 99), /different values/);
  isDynamic(resolve([g('a', '')], 99), /different values/);
  assert.equal(resolve([g()], 99).kind, 'unset');
});
