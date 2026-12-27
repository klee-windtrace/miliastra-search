// The `calls` mode: every node instance of a file as one row. Five listings: the signals the graphs send and listen to, the calls of composites, the native
// events, the other execution nodes, and the data nodes. A row says which node it is, what leads to each of its flow inputs, what each data input is given
// (a wire or a value), where its flow outputs lead and which of its data outputs are read.
// A composite body is a graph of its own, so its nodes are listed once, under the composite. The signal listing is the exception: it follows every call, so
// that a signal node inside a composite is listed once for each place a graph (not a body) calls it from, with what the caller gives it; it has its own node
// rows as well. An item of the calls report (see JSON.md); src/present/calls.mjs prints it.
// A row is `unused` when nothing runs its node: no event reaches an execution node, no execution node that runs reads a data node. A node of a composite
// body is judged by every place a graph calls the composite from, so one of a composite that no graph calls is unused. Mounting plays no part.
//   fileCalls(bundle, db, { analysis, name }) -> plain data object
import { codeBuilder } from './code.mjs';
import { flowLabel, isSequenceEvent, trimSequence } from './pseudocode.mjs';
import { graphRef } from './present/doc.mjs';
import { analyzeBundle, taggedGraphLabel, fileFacts, unresolvedNodes } from './analyze.mjs';

const COMPOSITE_BODY_KIND = 21002;
// pin kinds of the file format
const IN_FLOW = 1, OUT_FLOW = 2, IN_PARAM = 3, OUT_PARAM = 4, META_RPC = 5;

const compare = (a, b) => a.localeCompare(b);

export function fileCalls(bundle, db, { analysis = null, name = null } = {}) {
  const an = analysis ?? analyzeBundle(bundle, db);
  const { R, dup } = an;
  const pseudocodeOf = codeBuilder(bundle, db, an, false);
  const expandedOf = codeBuilder(bundle, db, an, true); // tells which nodes of a graph and its composite calls run

  const graphs = new Map();
  /** What the rows of a graph are made from: the view of its nodes, its label, and what leads to each flow input. */
  function graphOf(res) {
    let g = graphs.get(res);
    if (g) return g;
    const view = pseudocodeOf.graphView(res), { gi } = view;
    const flowSources = new Map(); // `node:pin` of a flow input -> the flow outputs wired to it
    for (const [from, targets] of gi.flowOut) {
      const [node, index] = from.split(':').map(Number);
      for (const to of targets) {
        const key = `${to.node}:${to.index}`;
        flowSources.set(key, [...(flowSources.get(key) ?? []), { node, index }]);
      }
    }
    g = { res, view, gi, label: taggedGraphLabel(res, dup, R), flowSources };
    graphs.set(res, g);
    return g;
  }
  // A scope is a graph as it is looked at: on its own (`parent` null), or as the body behind one call node of the scope `parent`. `calls` are the indexes
  // of the call nodes leading to it and `via` the composites they call, outermost first.
  const rootScope = (res) => ({ g: graphOf(res), parent: null, call: null, calls: [], via: [] });
  const childScope = (scope, n, d) => ({ g: graphOf(d.callee.body), parent: scope, call: n, calls: [...scope.calls, n.index], via: [...scope.via, { name: d.callee.name, node: n.index }] });

  /** The composite call stack of a scope, as the frames of the static resolver. */
  const framesOf = (scope) => (scope.parent ? [...framesOf(scope.parent), { gr: scope.parent.g.res, nodeIdx: scope.call.index }] : []);

  function nodeRef(scope, index) {
    const { view, gi } = scope.g, n = gi.byIdx.get(index);
    if (!n) return { index, calls: scope.calls, name: null, subtitle: null, composite: false };
    const d = view.describe(n);
    return { index, calls: scope.calls, name: d.callee ? d.callee.name : d.fn, subtitle: view.subtitle(n, framesOf(scope)), composite: !!d.callee };
  }
  const flowName = (d, side, index) => flowLabel(d[side].find((p) => p.index === index)?.name) || String(index);
  const externalName = (scope, kind, index) => flowLabel(scope.g.view.externalPin(kind, index).name) || String(index);

  /** Where an input takes its value from: a wire, an input of the composite, or the value it holds (the game's default when the file stores none). */
  function inputOf(scope, n, pin) {
    const { view, gi } = scope.g;
    const base = { name: pin.key, hidden: false, source: null, value: null, enum: null, resource: null };
    let expr = null;
    const src = pin.kind === IN_PARAM ? gi.dataIn.get(`${n.index}:${pin.index}`)?.[0] : null;
    const port = pin.kind === IN_PARAM ? gi.inDataPorts.get(`${n.index}:${pin.index}`) : null;
    // behind a call, an input of the composite is what the caller gives the call
    const outer = port != null && scope.parent ? scope.parent.g.view.inputPins(scope.call).find((p) => p.kind === IN_PARAM && p.index === port) : null;
    const given = outer ? inputOf(scope.parent, scope.call, outer) : null;
    if (src) {
      const from = gi.byIdx.get(src.node), outputs = from ? view.describe(from).outData : [];
      // the only output of a node needs no name
      base.source = { kind: 'node', node: nodeRef(scope, src.node), pin: outputs.length === 1 ? null : outputs.find((o) => o.index === src.index)?.key ?? `_${src.index}` };
    } else if (given && (given.source || given.value)) {
      Object.assign(base, { source: given.source, value: given.value, enum: given.enum, resource: given.resource });
    } else if (port != null && !scope.parent) {
      base.source = { kind: 'port', name: gi.keys?.inputs.get(port) ?? view.externalPin(IN_PARAM, port).name ?? `_${port}` };
    } else {
      expr = view.storedValue(n, pin) ?? (pin.kind === IN_PARAM ? view.defaultValue(n, pin.index) : null);
      if (expr?.kind === 'literal') {
        base.value = expr.value;
        base.enum = expr.enum?.name ?? null;
        base.resource = expr.resource;
      }
    }
    base.hidden = view.hiddenInput(n, pin, expr);
    return base;
  }

  /** What leads to each flow input: flow outputs of other nodes, and flow inputs of the composite whose body this is. */
  function flowInputs(scope, n, d) {
    const { view, gi, flowSources } = scope.g;
    return d.inFlow.map((pin) => ({
      name: flowName(d, 'inFlow', pin.index),
      sources: (flowSources.get(`${n.index}:${pin.index}`) ?? []).map((from) => {
        const source = gi.byIdx.get(from.node), outputs = source ? view.describe(source).outFlow : [];
        return { node: nodeRef(scope, from.node), output: outputs.length > 1 ? outputs.find((o) => o.index === from.index)?.key ?? String(from.index) : null };
      }),
      entries: [...gi.inFlowPorts].filter(([, list]) => list.some((m) => m.node === n.index && m.pin === pin.index)).map(([ext]) => externalName(scope, IN_FLOW, ext)),
    }));
  }
  function flowOutputs(scope, n, d) {
    const { view, gi } = scope.g;
    const outputs = d.outFlow.map((out) => ({
      name: out.key,
      targets: (gi.flowOut.get(`${n.index}:${out.index}`) ?? []).map((to) => {
        const target = gi.byIdx.get(to.node), inputs = target ? view.describe(target) : null;
        return { node: nodeRef(scope, to.node), input: inputs && inputs.inFlow.length > 1 ? flowName(inputs, 'inFlow', to.index) : null };
      }),
      exits: (gi.outFlowPorts.get(`${n.index}:${out.index}`) ?? []).map((ext) => externalName(scope, OUT_FLOW, ext)),
    }));
    return isSequenceEvent(d) ? trimSequence(outputs, (o) => o.targets.length || o.exits.length) : outputs;
  }
  /** True when something reads output `index` of a node: a wire, or, behind a call, a reader of the output of the call that hands it out. */
  function isRead(scope, node, index) {
    const { res, gi } = scope.g;
    if ((gi.outRefs.get(node) ?? []).includes(index)) return true;
    return res.graph.portMappings.some((pm) => pm.ext.kind === OUT_PARAM && pm.node === node && pm.int.index === index
      && (!scope.parent || isRead(scope.parent, scope.call.index, pm.ext.index)));
  }
  const dataOutputs = (scope, n, d) => d.outData.map((o) => ({ name: o.key, used: isRead(scope, n.index, o.index) }));

  const nodesOf = (scope) => [...scope.g.res.graph.nodes].sort((a, b) => a.index - b.index);
  /** A signal node is one bound to a signal declaration, or a native one that holds the signal's name in its "Signal Name" meta pin. */
  function signalOf(scope, n, d) {
    const user = d.info.user?.iface;
    if (user?.sendSignal || user?.listenSignal) return { role: user.listenSignal ? 'listen' : 'send', name: d.info.extra.signal ?? '' };
    if (user || d.callee) return null;
    const meta = scope.g.view.inputPins(n).find((p) => p.kind === META_RPC && p.name?.endsWith('Signal Name'));
    return meta ? { role: d.event ? 'listen' : 'send', name: scope.g.view.subtitle(n, framesOf(scope)) ?? '' } : null;
  }
  /** The data inputs of a node; a signal node's "Signal Name" is left out, as the row says it. */
  function inputsOf(scope, n, signal) {
    let pins = scope.g.view.inputPins(n);
    if (signal) pins = pins.filter((p) => !(p.kind === META_RPC && (scope.g.view.describe(n).info.user || p.name?.endsWith('Signal Name'))));
    return pins.map((p) => inputOf(scope, n, p));
  }

  const rows = { signals: [], composites: [], event_nodes: [], exec_nodes: [], data_nodes: [] };
  const usedIn = new Map(); // composite body -> the indexes of its nodes that run behind some call
  const pathOf = (scope) => scope.calls.map((i) => `${i}.`).join('');
  /**
   * Whether node `index` of a scope runs (`used`: the set of the graph the scope starts in). A composite call is no node of that set: it runs when
   * something inside it does, when a node that runs passes the flow to it or when one reads what it gives out.
   */
  function runs(scope, index, used, seen = new Set()) {
    const { view, gi } = scope.g, n = gi.byIdx.get(index);
    if (!n) return false;
    const d = view.describe(n), path = pathOf(scope);
    if (!d.callee?.body) return used.has(`${path}/${index}`);
    const key = `${path}/${index}`;
    if (seen.has(key)) return false;
    seen.add(key);
    const inside = `${path}${index}.`;
    if ([...used].some((k) => k.startsWith(inside))) return true;
    return d.inFlow.some((pin) => (scope.g.flowSources.get(`${index}:${pin.index}`) ?? []).some((from) => runs(scope, from.node, used, seen)))
      || gi.g.edges.some((e) => e.from.kind === OUT_PARAM && e.to.kind === IN_PARAM && e.from.node === index && runs(scope, e.to.node, used, seen))
      || (!!scope.parent && [...gi.inFlowPorts.values()].some((list) => list.some((m) => m.node === index)) && runs(scope.parent, scope.call.index, used, seen));
  }
  /** Walks a graph and every composite call below it: lists the signal nodes, and notes which nodes of the composite bodies run. */
  function walk(scope, inside, used) {
    for (const n of nodesOf(scope)) {
      const d = scope.g.view.describe(n), signal = signalOf(scope, n, d);
      const running = runs(scope, n.index, used);
      if (running && scope.parent) usedIn.set(scope.g.res, (usedIn.get(scope.g.res) ?? new Set()).add(n.index));
      if (signal) {
        rows.signals.push({ unused: !running, role: signal.role, name: signal.name, graph: graphRef(rootOf(scope).g.label), via: scope.via, node: n.index,
          inputs: inputsOf(scope, n, signal), outputs: dataOutputs(scope, n, d) });
      }
      const body = d.callee?.body;
      if (body && !inside.has(body)) walk(childScope(scope, n, d), new Set([...inside, body]), used);
    }
  }
  const rootOf = (scope) => (scope.parent ? rootOf(scope.parent) : scope);

  const graphsOfFile = bundle.resources.filter((r) => r.kind === 'graph' && r.graph);
  const usedByRoot = new Map();
  for (const res of graphsOfFile) {
    if (res.graph.kind === COMPOSITE_BODY_KIND) continue;
    const used = expandedOf.usedNodes(res);
    usedByRoot.set(res, used);
    walk(rootScope(res), new Set(), used);
  }
  for (const res of graphsOfFile) {
    const scope = rootScope(res), body = res.graph.kind === COMPOSITE_BODY_KIND;
    const ran = (index) => (body ? !!usedIn.get(res)?.has(index) : runs(scope, index, usedByRoot.get(res)));
    for (const n of nodesOf(scope)) {
      const d = scope.g.view.describe(n), signal = signalOf(scope, n, d);
      rows[d.callee ? 'composites' : d.event ? 'event_nodes' : d.exec ? 'exec_nodes' : 'data_nodes'].push({
        name: d.callee ? d.callee.name : d.fn,
        subtitle: scope.g.view.subtitle(n, framesOf(scope)),
        graph: graphRef(scope.g.label),
        unused: !ran(n.index),
        node: n.index,
        flow_inputs: flowInputs(scope, n, d),
        inputs: inputsOf(scope, n, signal),
        flow_outputs: flowOutputs(scope, n, d),
        outputs: dataOutputs(scope, n, d),
      });
    }
  }
  // by name, so that all uses of one thing are together; then senders before listeners, the graph, the calls a node is behind and the node
  const path = (r) => [...(r.via ?? []).map((v) => v.node), r.node];
  const comparePaths = (a, b) => { const i = a.findIndex((x, at) => x !== b[at]); return i < 0 ? a.length - b.length : a[i] - (b[i] ?? -1); };
  const order = (a, b) => compare(a.name, b.name) || compare(a.subtitle ?? '', b.subtitle ?? '') || (a.role === b.role ? 0 : a.role === 'send' ? -1 : 1)
    || compare(a.graph.name, b.graph.name) || compare(a.graph.tag ?? '', b.graph.tag ?? '') || comparePaths(path(a), path(b));
  // `name` selects rows by what their first column holds: the name, or the name with its subtitle
  const named = (r) => r.name === name || (r.subtitle != null && `${r.name}<"${r.subtitle}">` === name);
  for (const key of Object.keys(rows)) {
    if (name != null) rows[key] = rows[key].filter(named);
    rows[key].sort(order);
  }
  return { ...fileFacts(bundle, db), ...rows, unresolved_nodes: unresolvedNodes(R) };
}
