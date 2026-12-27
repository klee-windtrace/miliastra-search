// L4a: tiny static analyzer for node-graph code, used by refs.mjs and pseudocode.mjs (subtitles). Deliberately not a general interpreter:
// it only answers two questions.
//
//  1. resolvePin():  "what string does this input pin hold?" – following wires through composites and variable reads
//     (local variables, node graph variables), so a wired name that has exactly one possible value is *static*.
//  2. analyzeListener(): "which names does this When-…-Changes/Triggered event really handle?" – walks the
//     execution chain after the event while it is a pure compare-and-branch name switch (Multiple Branches /
//     Double Branch+Equal) and reports the handled names; anything else in the chain is a catch-all path.
//
// Variable reads. A variable holds whatever was written to it last, which depends on the run, so a read is static only when every value that can be in
// it agrees: what every Set node that can write it writes, and the initial value (the Initial Value pin of Get Local Variable; the start value of
// a graph variable). Each of them has to be static itself (the same rules apply to it), and all have to
// be one and the same string, with one exception: an empty initial value is the placeholder of a variable that is filled in later, so it is left out
// (an empty string that a Set node writes is a value like any other).
// A graph starts with the declared value of a variable, except where a host that mounts it sets its own for a published one: that value replaces the
// declared one before anything runs. So the start values are what each mount of the graph gives (the declared value for a graph nothing mounts), and
// mounts that start with different strings make the variable unknown, an empty string among them. A local variable is written by the Set Local
// Variable nodes its "Local Variable" pin leads to. A graph variable is written by the Set nodes of its name anywhere in the graph, composites
// included, and any Set node whose name is not static may write it, which makes it unknown. A client graph's local variable is told by its name and
// works like a graph variable without a declaration.
//
// Everything here is by shell node id (see data/nodes.json); pin indices are the *shell* indices.

import { S, T, Tjoin } from './present/doc.mjs';
import { mountsOf } from './mounts.mjs';

const BODY_KIND = 21002; // composite body graph (see refs.mjs COMPOSITE_BODY_KIND)
const COMPOSITE_CATEGORY = 1000; // `category` of a composite's declaration
const N = { DOUBLE_BRANCH: 2, MULTI_BRANCH: 3, EQUAL: 14, GET_LOCAL: 18, SET_LOCAL: 19, SET_GRAPH_VAR: 323, GET_GRAPH_VAR: 337, CLIENT_SET_LOCAL: 200081, CLIENT_GET_LOCAL: 200082 };
const MAX_DEPTH = 64; // wires cannot loop in a valid graph, but a file may be malformed: bound the recursion

const plain = (v) => (v && v.k === 'poly' ? v.inner : v);
const dyn = (reason, via = []) => ({ kind: 'dynamic', reason, via });
const prefixed = (r, ...steps) => ({ ...r, via: [...steps, ...r.via] });

/**
 * Result of resolving a pin:
 *   { kind: 'value',   v: string, via: string[] }   statically known string (via = the nodes crossed, consumer -> producer)
 *   { kind: 'unset',   reason?, via }               ends in an empty / never-set value
 *   { kind: 'symbol',  id, via }                    the caller-supplied symbol (listener analysis: "the event's name pin")
 *   { kind: 'dynamic', reason, via }                computed at runtime, several possible values, or not something we understand
 *
 * Internally a graph is looked at as an *instance*: a real graph (the root), or the body of a composite behind one call node of another instance.
 */
export class StaticResolver {
  /** @param bundle parsed Bundle  @param R its Resolver  @param graphs the bundle's graph resources */
  constructor(bundle, R, graphs) {
    this.bundle = bundle;
    this.R = R;
    this.graphs = graphs;
    this._nodes = new Map(); // graph res -> Map(index -> { n, info })
    this._wires = new Map(); // graph res -> Map('node:out' -> input pins it feeds)
    this._roots = new Map(); // graph res -> root instance
    this._naming = new Set(); // variable names being resolved, to stop a name that depends on itself
    this._mounts = null;
    // composite declaration guid -> body graph resource (same lookup refs.mjs uses for its call graph)
    this.bodyByDecl = new Map();
    for (const gr of graphs) if (gr.graph.kind === BODY_KIND) { const d = R.declForBody(gr); if (d) this.bodyByDecl.set(d.guid, gr); }
  }

  _node(gr, idx) {
    let m = this._nodes.get(gr);
    if (!m) { m = new Map(gr.graph.nodes.map((n) => [n.index, { n, info: this.R.node(gr.graph, n) }])); this._nodes.set(gr, m); }
    return m.get(idx) || null;
  }
  _targets(gr, node, out) {
    let m = this._wires.get(gr);
    if (!m) {
      m = new Map(); this._wires.set(gr, m);
      for (const e of gr.graph.edges) if (e.from.kind === 4 && e.to.kind === 3) { const k = `${e.from.node}:${e.from.index}`; if (!m.has(k)) m.set(k, []); m.get(k).push(e.to); }
    }
    return m.get(`${node}:${out}`) ?? [];
  }
  _isComposite(info) { return info.user?.iface?.category === COMPOSITE_CATEGORY; }

  // ---- instances ----
  _root(gr) {
    let r = this._roots.get(gr);
    if (!r) { r = { gr, parent: null, call: null, key: '', children: new Map(), sets: null, collecting: false }; r.root = r; this._roots.set(gr, r); }
    return r;
  }
  /** The body of the composite called by node `nodeIdx` of instance `inst`, or null when the node is no composite call with a body in the file. */
  _child(inst, nodeIdx) {
    let c = inst.children.get(nodeIdx);
    if (c !== undefined) return c;
    const rec = this._node(inst.gr, nodeIdx);
    const body = rec && this._isComposite(rec.info) ? this.bodyByDecl.get(rec.info.user.res.guid) : null;
    c = body ? { gr: body, parent: inst, call: nodeIdx, key: `${inst.key}${nodeIdx}.`, children: new Map(), root: inst.root } : null;
    inst.children.set(nodeIdx, c);
    return c;
  }
  /** The instance of graph `gr` reached through the composite call stack `frames` ([{ gr, nodeIdx }], outermost first). */
  _instance(gr, frames) {
    let inst = this._root(frames.length ? frames[0].gr : gr);
    for (const f of frames) inst = this._child(inst, f.nodeIdx) ?? inst;
    return inst;
  }

  _outName(info, idx) { return this.R.pinName(info, { kind: 4, index: idx, uid: null }).name; }
  _declName(bodyGr, kind, idx) {
    const f = this.R.declForBody(bodyGr)?.iface;
    return (kind === 3 ? f?.inputs : f?.outputs)?.find((p) => p.index === idx)?.name || null;
  }
  _lbl(gr, idx, info, extra = '') { return T`${S('nodeIndex', `[${idx}]`)} ${S('nodeName', info.name)}${extra}`; }

  /**
   * Resolve input pin `pinIdx` of node `nodeIdx` of graph resource `gr`.
   * opts.symbol = { gr, nodeIdx, pinIdx, id }: an output pin that resolves to { kind:'symbol', id } (used for event name pins).
   * opts.frames = composite call stack [{ gr, nodeIdx }] (outermost first) when `gr` is a body we descended into;
   *   leave empty when starting at a physical node (then a composite *input port* is unresolvable: it depends on the caller).
   */
  resolvePin(gr, nodeIdx, pinIdx, opts = {}) { return this._in(gr, nodeIdx, pinIdx, opts.frames || [], opts.symbol || null); }

  _in(gr, nodeIdx, pinIdx, frames, sym) { return this._resolve(this._instance(gr, frames), nodeIdx, pinIdx, sym); }

  /**
   * Like resolvePin, for a Boolean input pin: 'true' | 'false' | 'dynamic' (wired, or no usable literal), or null when
   * the pin has no entry at all (the engine default applies). A pin exposed as a composite input port is read from
   * the call site found on `opts.frames`; without frames the answer is 'dynamic' (it differs per caller).
   */
  resolveBool(gr, nodeIdx, pinIdx, opts = {}) { return this._bool(gr, nodeIdx, pinIdx, opts.frames || [], 0); }

  // The mapping that exposes in-param pin `pinIdx` of node `nodeIdx` as an input port of the composite body `gr`, if any.
  _inPortMap(gr, nodeIdx, pinIdx) {
    if (gr.graph.kind !== BODY_KIND) return null;
    return gr.graph.portMappings.find((x) => x.ext.kind === 3 && x.node === nodeIdx && x.int.kind === 3 && x.int.index === pinIdx) || null;
  }

  _bool(gr, nodeIdx, pinIdx, frames, depth) {
    if (depth > MAX_DEPTH) return 'dynamic';
    const rec = this._node(gr, nodeIdx);
    if (!rec) return 'dynamic';
    const m = this._inPortMap(gr, nodeIdx, pinIdx);
    if (m) {
      if (!frames.length) return 'dynamic';
      const fr = frames[frames.length - 1];
      return this._bool(fr.gr, fr.nodeIdx, m.ext.index, frames.slice(0, -1), depth + 1);
    }
    const pin = rec.n.pins.find((p) => p.kind === 3 && p.index === pinIdx);
    if (!pin) return null;
    if (pin.conns.length) return 'dynamic';
    const v = plain(pin.value);
    if (v && v.k === 'enum' && (v.v === 0 || v.v === 1)) return v.v === 1 ? 'true' : 'false';
    return 'dynamic';
  }

  _resolve(inst, nodeIdx, pinIdx, sym) {
    const r = this._trace(inst, nodeIdx, pinIdx, sym, 0);
    return r.kind === 'var' ? this._collect(r, sym) : r;
  }

  // Follows the one wire of an input pin back to what produces the value: a literal, the symbol, something dynamic, or a variable read
  // ({ kind: 'var', ref, via }), which _collect looks into.
  _trace(inst, nodeIdx, pinIdx, sym, depth) {
    if (depth > MAX_DEPTH) return dyn('wire chain too deep (cyclic?)');
    const { gr } = inst;
    const rec = this._node(gr, nodeIdx);
    if (!rec) return dyn(`node [${nodeIdx}] not found`);
    // A pin exposed as a composite input port takes its value from the call site, wired or not.
    const m = this._inPortMap(gr, nodeIdx, pinIdx);
    if (m) {
      const port = this._declName(gr, 3, m.ext.index);
      const step = T`composite input${port ? T` ${S('pinName', port)}` : ` #${m.ext.index}`}`;
      if (!inst.parent) return dyn(`${step} is supplied by the caller (differs per call site)`, [step]);
      return prefixed(this._trace(inst.parent, inst.call, m.ext.index, sym, depth + 1), step);
    }
    const pin = rec.n.pins.find((p) => p.kind === 3 && p.index === pinIdx);
    if (!pin) return { kind: 'unset', via: [] };
    if (pin.conns.length > 1) return dyn('pin has several incoming wires');
    if (pin.conns.length === 1) return this._output(inst, pin.conns[0].node, pin.conns[0].index, sym, depth + 1);
    const v = plain(pin.value);
    if (v && v.k === 'str' && v.v !== '') return { kind: 'value', v: v.v, via: [] };
    return { kind: 'unset', via: [] };
  }

  _output(inst, nodeIdx, pinIdx, sym, depth) {
    if (depth > MAX_DEPTH) return dyn('wire chain too deep (cyclic?)');
    const { gr } = inst;
    if (sym && sym.gr === gr && sym.nodeIdx === nodeIdx && sym.pinIdx === pinIdx) return { kind: 'symbol', id: sym.id, via: [] };
    const rec = this._node(gr, nodeIdx);
    if (!rec) return dyn(`node [${nodeIdx}] not found`);
    const { info } = rec;
    const step = (extra) => this._lbl(gr, nodeIdx, info, extra);

    if (!info.user && info.shellId === N.GET_LOCAL && pinIdx === 1) {
      return { kind: 'var', ref: { type: 'local', key: `local:${inst.key}${nodeIdx}`, inst, idx: nodeIdx, label: step() }, via: [step()] };
    }
    if (!info.user && ((info.shellId === N.GET_GRAPH_VAR && pinIdx === 0) || (info.shellId === N.CLIENT_GET_LOCAL && pinIdx === 0))) {
      const client = info.shellId === N.CLIENT_GET_LOCAL;
      const what = client ? 'local variable' : 'graph variable';
      const name = this._name(inst, nodeIdx, sym);
      if (name.kind !== 'value') return prefixed(dyn(`${what} name is not static (${name.kind === 'dynamic' ? name.reason : name.kind === 'symbol' ? 'it is the event name' : 'empty'})`, name.via), step());
      // Composite bodies cannot own variables of this kind: it belongs to the outermost real graph on the call stack.
      const root = inst.root;
      if (root.gr.graph.kind === BODY_KIND) return prefixed(dyn(T`${what} ${S('key', name.v)} read inside a composite body with unknown caller`, name.via), step(T` ${S('key', name.v)}`));
      const s = step(T` ${what} ${S('key', name.v)}`);
      return { kind: 'var', ref: { type: client ? 'client' : 'graph', key: `${client ? 'client' : 'graph'}:${name.v}`, root, name: name.v, label: s, nameVia: name.via }, via: [] };
    }
    if (this._isComposite(info)) {
      const child = this._child(inst, nodeIdx);
      if (!child) return dyn(T`composite ${S('key', info.name)} has no body in the scanned files`);
      const m = child.gr.graph.portMappings.find((x) => x.ext.kind === 4 && x.ext.index === pinIdx);
      const port = this._declName(child.gr, 4, pinIdx);
      const s = step(T` (composite) output${port ? T` ${S('pinName', port)}` : ` #${pinIdx}`}`);
      if (!m) return prefixed(dyn(T`composite ${S('key', info.name)} output is not mapped to an inner node`), s);
      return prefixed(this._output(child, m.node, m.int.index, sym, depth + 1), s);
    }
    const on = this._outName(info, pinIdx);
    return dyn(T`${info.name}${on ? T` output ${S('pinName', on)}` : ''} is computed at runtime`);
  }

  // The name a variable node of instance `inst` works on (its pin #0).
  _name(inst, nodeIdx, sym) {
    const key = `${inst.root.gr.gkey ?? inst.root.gr.guid}/${inst.key}${nodeIdx}`;
    if (this._naming.has(key)) return dyn('the variable name depends on itself');
    this._naming.add(key);
    try { return this._resolve(inst, nodeIdx, 0, sym); } finally { this._naming.delete(key); }
  }

  // ---- variables ----
  /**
   * The value of a variable read: every variable that can flow into it (a Set whose new value is another read adds that variable) is visited once,
   * and what their initial values and Set nodes give is put together.
   */
  _collect(read, sym) {
    const queue = [read], seen = new Set([read.ref.key]); // one root graph, so the keys are unique
    const found = new Map(); // value or symbol -> the first result that gives it
    const holds = new Map(); // variable key -> { own: it is given a non-empty value or the symbol, copies: keys of the variables copied into it }
    const copied = []; // the reads whose value a Set node writes into another variable
    let empty = null;
    while (queue.length) {
      const { ref, via } = queue.shift();
      const sources = ref.type === 'local' ? this._localSources(ref, sym) : this._namedSources(ref, sym);
      empty ??= ref.type === 'local' ? T`${ref.label} holds only empty values` : T`${ref.type === 'graph' ? 'graph' : 'local'} variable ${S('key', ref.name)} holds only empty values`;
      const h = { own: false, copies: [] };
      holds.set(ref.key, h);
      for (const src of sources) {
        const r = prefixed(src, ...via);
        if (r.kind === 'dynamic') return r;
        if (r.kind === 'var') {
          h.copies.push(r.ref.key);
          if (r.written) copied.push(r);
          if (!seen.has(r.ref.key)) { seen.add(r.ref.key); queue.push(r); }
        } else if (r.kind === 'value' || r.kind === 'symbol') {
          const k = r.kind === 'value' ? `v${r.v}` : `s${r.id}`;
          if (k !== 'v') h.own = true;
          if (!found.has(k)) found.set(k, r);
        }
      }
    }
    // a Set node that copies a variable which is never given anything writes an empty string
    const gives = (key, done) => !done.has(key) && !!done.add(key) && (holds.get(key).own || holds.get(key).copies.some((k) => gives(k, done)));
    for (const r of copied) if (!found.has('v') && !gives(r.ref.key, new Set())) found.set('v', { kind: 'value', v: '', via: r.via });
    if (found.size === 1 && !found.has('v')) return [...found.values()][0];
    if (found.size <= 1) return { kind: 'unset', reason: empty, via: read.via };
    const values = [...found.values()].map((r) => (r.kind === 'value' ? T`${S('string', r.v)}` : 'the event name'));
    return dyn(T`${read.ref.label} may hold different values: ${Tjoin(values, ', ')}`, read.via);
  }

  // What a source of a variable contributes, told with the Set node it comes from; a dynamic one says which Set made it so.
  _setSource({ inst, idx }, sym) {
    const rec = this._node(inst.gr, idx);
    const s = this._lbl(inst.gr, idx, rec.info);
    const r = this._trace(inst, idx, 1, sym, 0);
    if (r.kind === 'dynamic') return dyn(T`value set by ${s} is not static: ${r.reason}`, [s, ...r.via]);
    if (r.kind === 'unset') return { kind: 'value', v: '', via: [s, ...r.via] };
    return prefixed(r.kind === 'var' ? { ...r, written: true } : r, s);
  }

  _localSources(ref, sym) {
    const { inst, idx, label } = ref;
    const acc = { sets: [], escape: null };
    this._followLocal(inst, idx, 0, acc, 0);
    if (acc.escape) return [dyn(T`${label}: the local variable ${acc.escape}, so not every value it gets is known`)];
    return [this._trace(inst, idx, 0, sym, 0), ...acc.sets.map((x) => this._setSource(x, sym))];
  }

  // Where the "Local Variable" output (node, out) of instance `inst` leads: the Set Local Variable nodes, through composite ports both ways.
  _followLocal(inst, node, out, acc, depth) {
    if (depth > MAX_DEPTH) { acc.escape = 'is passed around too deeply'; return; }
    for (const to of this._targets(inst.gr, node, out)) this._useLocal(inst, to.node, to.index, acc, depth + 1);
    if (inst.gr.graph.kind !== BODY_KIND) return;
    for (const m of inst.gr.graph.portMappings) {
      if (m.ext.kind !== 4 || m.node !== node || m.int.index !== out) continue;
      if (inst.parent) this._followLocal(inst.parent, inst.call, m.ext.index, acc, depth + 1);
      else acc.escape = 'leaves the composite through an output';
    }
  }
  _useLocal(inst, node, pin, acc, depth) {
    const rec = this._node(inst.gr, node);
    if (!rec) return;
    if (!rec.info.user && rec.info.shellId === N.SET_LOCAL && pin === 0) { acc.sets.push({ inst, idx: node }); return; }
    const child = this._child(inst, node);
    if (!child || depth > MAX_DEPTH) { acc.escape = T`is passed to ${this._lbl(inst.gr, node, rec.info)}`; return; }
    for (const m of child.gr.graph.portMappings) if (m.ext.kind === 3 && m.ext.index === pin) this._useLocal(child, m.node, m.int.index, acc, depth + 1);
  }

  // Every Set node of a variable told by name in the graph `root`, composites included: { byName: Map(name -> [{ inst, idx }]), unknown: reason|null }.
  _sets(root) {
    if (root.sets) return root.sets;
    // a Set node whose name is read from a variable of this kind could write the very variable that names it
    if (root.collecting) return { byName: new Map(), unknown: 'the name of a Set node is read from a variable' };
    root.collecting = true;
    const out = { byName: new Map(), unknown: null };
    const walk = (inst, inside) => {
      for (const n of inst.gr.graph.nodes) {
        const { info } = this._node(inst.gr, n.index);
        if (this._isComposite(info)) {
          const child = this._child(inst, n.index);
          if (!child) out.unknown ??= T`composite ${S('key', info.name)} has no body in the scanned files, it may set the variable`;
          else if (!inside.has(child.gr)) walk(child, new Set([...inside, child.gr]));
          continue;
        }
        if (info.user || (info.shellId !== N.SET_GRAPH_VAR && info.shellId !== N.CLIENT_SET_LOCAL)) continue;
        const name = this._name(inst, n.index, null);
        if (name.kind === 'dynamic' || name.kind === 'symbol') out.unknown ??= T`${this._lbl(inst.gr, n.index, info)} sets a variable whose name is not static`;
        else if (name.kind === 'value') { if (!out.byName.has(name.v)) out.byName.set(name.v, []); out.byName.get(name.v).push({ inst, idx: n.index }); }
      }
    };
    try { walk(root, new Set([root.gr])); } finally { root.collecting = false; }
    root.sets = out;
    return out;
  }

  // What the published or private variable `decl` of graph `gr` holds before anything runs: one entry per mount of the graph ({ value, host }, `host`:
  // the host that sets the value, null where it is the declared one), or the declared value alone when nothing mounts the graph.
  _startValues(gr, decl) {
    this._mounts ??= mountsOf(this.bundle);
    const declared = { value: plain(decl.value), host: null };
    const starts = this._mounts.filter((m) => m.graph === gr).map((m) => {
      const own = decl.isPublic ? m.edits.find((v) => v.name === decl.name) : undefined;
      return own ? { value: plain(own.value), host: m.host } : declared;
    });
    return starts.length ? starts : [declared];
  }

  _namedSources(ref, sym) {
    const { root, name, label, nameVia } = ref;
    const sources = [];
    if (ref.type === 'graph') {
      const decl = root.gr.graph.variables.find((x) => x.name === name);
      if (!decl) return [dyn(T`graph variable ${S('key', name)} is not declared in the graph`, [label, ...nameVia])];
      const starts = this._startValues(root.gr, decl);
      if (starts.some((x) => x.value?.k !== 'str')) return [dyn(T`graph variable ${S('key', name)} is not a String variable`, [label, ...nameVia])];
      // an empty string every mount agrees on is the placeholder of a variable that is filled in later
      if (starts.some((x) => x.value.v !== '')) {
        for (const { value, host } of starts) {
          const via = host ? [label, T`${S('className', host.className)} ${S('key', host.name ?? '')} sets ${JSON.stringify(value.v)}`] : [`${label} = ${JSON.stringify(value.v)}`];
          sources.push({ kind: 'value', v: value.v, via: [...via, ...nameVia] });
        }
      }
    }
    const sets = this._sets(root);
    if (sets.unknown) return [dyn(T`${ref.type === 'graph' ? 'graph' : 'local'} variable ${S('key', name)} may be set by an unknown Set: ${sets.unknown}`, [label, ...nameVia])];
    for (const x of sets.byName.get(name) ?? []) sources.push(prefixed(this._setSource(x, sym), label, ...nameVia));
    return sources;
  }

  // ---------------------------------------------------------------------------------------------------------------
  // Listener analysis
  // ---------------------------------------------------------------------------------------------------------------
  // Execution-flow successors of node `nodeIdx`'s out-flow pin `outFlowIdx`, crossing composite boundaries in
  // *either* direction so a listener whose nodes were each individually wrapped in their own composite
  // (Miliastra's "wrap in composite" applied node-by-node) analyses exactly like the unwrapped one: entering a
  // composite call mid-chain (its body has exactly one relevant entry node, found via its in-flow PORTMAP) is the
  // mirror of resolvePin's composite-output handling; leaving a body via its own out-flow PORTMAP (only possible
  // with a caller on `frames`) is the mirror of resolvePin's composite-input handling. Returns continuation points
  // `{ gr, idx, frames }` – `frames` is what's valid for resolving *data* pins (_in) on `idx` from here on.
  _flowNext(gr, nodeIdx, outFlowIdx, frames) {
    const rec = this._node(gr, nodeIdx);
    const pin = rec?.n.pins.find((p) => p.kind === 2 && p.index === outFlowIdx);
    if (pin && pin.conns.length) {
      const out = [];
      for (const c of pin.conns) {
        const trec = this._node(gr, c.node);
        const body = trec && trec.info.user?.iface?.category === 1000 ? this.bodyByDecl.get(trec.info.user.res.guid) : null;
        const m = body?.graph.portMappings.find((x) => x.ext.kind === 1 && x.ext.index === c.index && x.int.kind === 1);
        if (body && m) out.push({ gr: body, idx: m.node, frames: [...frames, { gr, nodeIdx: c.node }] });
        else out.push({ gr, idx: c.node, frames }); // plain node, or a composite whose entry point we can't map (falls through to "other node" below)
      }
      return out;
    }
    if (gr.graph.kind === BODY_KIND) {
      const m = gr.graph.portMappings.find((x) => x.ext.kind === 2 && x.node === nodeIdx && x.int.kind === 2 && x.int.index === outFlowIdx);
      if (m && frames.length) { const fr = frames[frames.length - 1]; return this._flowNext(fr.gr, fr.nodeIdx, m.ext.index, frames.slice(0, -1)); }
    }
    return []; // a genuine dead end (or a boundary we have no caller context to cross, e.g. the `raw` perspective)
  }

  /**
   * Which names does the event node `nodeIdx` (a "When … Changes/Triggered" whose output pin #namePin is the name)
   * actually handle? Follows the first out-flow, as long as it is a compare-and-branch name switch:
   *   - Multiple Branches whose Control Expression is the name -> every entry of its valid_pin_list is a handler, then continue via "Default";
   *   - Double Branch whose condition is Equal(name, X)         -> X is a handler, then continue via "No" (out-flow #1).
   * Any other node (or a switch we can't confirm is on the name) means the listener also has a catch-all path that runs for every name.
   * @returns {{ handlers: {name: string|null, node: number, nodeName: string, detail: string, via: string[]}[], catchAll: null|{node:number, reason:string} }}
   *   handler.name === null: a compare against a value that could not be resolved statically (reason in detail).
   */
  analyzeListener(gr, nodeIdx, namePin, frames = []) {
    const sym = { gr, nodeIdx, pinIdx: namePin, id: 'event-name' };
    const handlers = []; let catchAll = null;
    const seen = new Set();
    const queue = this._flowNext(gr, nodeIdx, 0, frames);
    const stop = (node, reason) => { catchAll = catchAll || { node, reason }; };
    while (queue.length) {
      const { gr: cg, idx, frames: cf } = queue.shift();
      const seenKey = cg.guid + ':' + idx;
      if (seen.has(seenKey)) continue; seen.add(seenKey);
      const rec = this._node(cg, idx);
      if (!rec) { stop(idx, `execution reaches missing node [${idx}]`); continue; }
      const { info } = rec;
      const where = this._lbl(cg, idx, info);
      if (info.user || (info.shellId !== N.MULTI_BRANCH && info.shellId !== N.DOUBLE_BRANCH)) { stop(idx, T`${where} runs for every name (not a name switch)`); continue; }

      if (info.shellId === N.MULTI_BRANCH) {
        const ctrl = this._in(cg, idx, 0, cf, sym, 0);
        if (ctrl.kind !== 'symbol') { stop(idx, T`${where}: Control Expression is not the event's name`); continue; }
        const listPin = rec.n.pins.find((p) => p.kind === 3 && p.index === 1);
        if (listPin?.conns.length) { handlers.push({ name: null, node: idx, nodeName: info.name, detail: T`${where} case list is wired (not a static list)`, via: [] }); }
        else {
          const items = plain(listPin?.value)?.items || [];
          items.forEach((it, i) => {
            const s = plain(it);
            if (s?.k === 'str' && s.v !== '') handlers.push({ name: s.v, node: idx, nodeName: info.name, detail: T`${where} case ${i + 1}`, via: [] });
            else handlers.push({ name: null, node: idx, nodeName: info.name, detail: T`${where} case ${i + 1} is empty`, via: [] });
          });
        }
        queue.push(...this._flowNext(cg, idx, 0, cf)); // "Default"
        continue;
      }

      // Double Branch: condition must be Equal(name, X). Note: only the branch node itself is followed through a
      // composite wrapper here (via _flowNext, above) – if the Equal node was *separately* wrapped in its own
      // composite, it shows up here as a plain composite call and is (conservatively) treated as catch-all.
      const cond = rec.n.pins.find((p) => p.kind === 3 && p.index === 0);
      const src = cond?.conns.length === 1 ? cond.conns[0] : null;
      const eq = src && this._node(cg, src.node);
      if (!eq || eq.info.user || eq.info.shellId !== N.EQUAL || src.index !== 0) { stop(idx, T`${where}: condition is not an Equal comparison`); continue; }
      const a = this._in(cg, src.node, 0, cf, sym, 0), b = this._in(cg, src.node, 1, cf, sym, 0);
      const aIs = a.kind === 'symbol', bIs = b.kind === 'symbol';
      if (aIs === bIs) { stop(idx, T`${where}: ${aIs ? 'compares the name with itself' : "Equal does not compare the event's name"} (${this._lbl(cg, src.node, eq.info)})`); continue; }
      const other = aIs ? b : a;
      const eqLbl = this._lbl(cg, src.node, eq.info);
      if (other.kind === 'value') handlers.push({ name: other.v, node: idx, nodeName: info.name, detail: T`${where} compares via ${eqLbl}`, via: other.via });
      else handlers.push({ name: null, node: idx, nodeName: info.name, detail: T`${where} compares via ${eqLbl} with a value that is ${other.kind === 'dynamic' ? T`not static: ${other.reason}` : 'empty'}`, via: other.via });
      queue.push(...this._flowNext(cg, idx, 1, cf)); // "No"
    }
    return { handlers, catchAll };
  }
}
