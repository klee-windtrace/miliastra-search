// The calls report as a document (see doc.mjs). Input: the `calls` list of a calls report (JSON.md), one item per file. Each file has five tables
// (signals, composites, native events, execution nodes, data nodes) with one row per node instance. In the line formats a row is one line: the columns
// are padded (or separated by tabs) and the entries of a cell are joined with `; `; in the document formats each entry is a line of its cell.
// A node is written `Name<"subtitle">$0012`, a composite in 'single quotes'; behind composite calls the id is the ids of the calls and of the node
// (`$0005$0012`). `in <= node.Output` is a wire, `in = value` a value, `in(pin) <= node out(pin)` what leads to a flow input.
// Rendering option: `allPins` also shows the inputs a node's title already says or the game hides.
import { S, graph, graphLabelOf, join, plain, marker, pad, sep } from './doc.mjs';
import { f32, flt, qd } from './values.mjs';
import { openingBlocks, unresolvedBlocks } from './notes.mjs';
import { printFileDocs } from './files.mjs';

/** The tables, in the order they are printed: the key in the report (also the name of the archive file, `llm --tar`) and the heading. */
export const CALL_TABLES = [
  { key: 'signals', title: 'Signal calls' },
  { key: 'composites', title: 'Composite calls' },
  { key: 'event_nodes', native: true, title: 'Event nodes' },
  { key: 'exec_nodes', native: true, title: 'Execution nodes' },
  { key: 'data_nodes', native: true, title: 'Data nodes' },
];
// widths of the padded columns of a line
const ROLE_COL = 6, NAME_COL = 40, GRAPH_COL = 40, ID_COL = 6;

const arrow = (t) => S('arrow', t);
/** `$0012`; a node behind composite calls has the ids of the calls in front of its own. */
const nodeId = (...path) => S('callId', path.map((i) => `$${String(i).padStart(4, '0')}`).join(''));
const subtitle = (t) => (t == null ? '' : ['<', S('subtitle', qd(t)), '>']);

// ---- values: no typecasts, except for what a bare value would not say (an enum, a vector) -----------------------------------------------------------
function valueSpans(v, enumName = null) {
  if (!v) return 'undefined';
  switch (v.kind) {
    case 'int': return S('number', v.value);
    case 'float': return S('number', flt(v.value));
    case 'str': return S('jsString', qd(v.value));
    case 'id': return v.value === 0 ? S('bool', 'null') : S('idValue', v.value);
    case 'bool': return S('bool', v.value ? 'true' : 'false');
    case 'vec': return [S('typeName', 'Vec'), '(', join(v.value.map((x) => S('number', f32(x))), ', '), ')'];
    case 'enum': {
      const name = enumName ?? (v.names.length ? v.names.join(' | ') : null);
      return [S('typeName', 'Enum'), '(', S('enumValue', name ?? v.value), ')'];
    }
    case 'list': return ['[', join(v.items.map((x) => valueSpans(x)), ', '), ']'];
    case 'struct': return ['{', join(v.items.map((x) => valueSpans(x)), ', '), '}'];
    case 'pair': return [valueSpans(v.key), ': ', valueSpans(v.value)];
    case 'map': return ['{', join(v.pairs.map((x) => valueSpans(x)), ', '), '}'];
    default: return 'undefined';
  }
}

// ---- the pieces of a row ----------------------------------------------------------------------------------------------------------------------------
/** A node as a wire names it. */
function nodeSpans(n) {
  const id = nodeId(...n.calls, n.index);
  if (n.name == null) return [S('flag', '<missing node>'), id];
  return [n.composite ? S('compositeRef', n.name) : S('jsCall', n.name), subtitle(n.subtitle), id];
}
function inputSpans(a) {
  const name = S('jsKey', a.name);
  if (a.source?.kind === 'node') return [name, ' ', arrow('<='), ' ', nodeSpans(a.source.node), a.source.pin == null ? '' : ['.', S('jsOut', a.source.pin)]];
  if (a.source?.kind === 'port') return [name, ' ', arrow('<='), ' In.', S('jsOut', a.source.name)];
  const res = a.resource ? [' {', S('className', a.resource.class_name), ':', S('key', a.resource.name), '}'] : '';
  // neither wired nor edited: what the pin holds is the game's default
  return [name, ' ', arrow('='), ' ', valueSpans(a.value, a.enum), res, a.value?.set ? '' : [' ', S('defaultNote', '(default)')]];
}
const inputEntries = (row, { allPins }) => row.inputs.filter((a) => allPins || !a.hidden).map(inputSpans);
/** `in(pin) <= node out(pin), ...` for every flow input, `void` when nothing leads to it. */
function flowInEntries(row) {
  return row.flow_inputs.map((i) => {
    const sources = [
      ...i.sources.map((s) => [nodeSpans(s.node), s.output == null ? '' : [' out(', S('flowName', s.output), ')']]),
      ...i.entries.map((x) => ['entry(', S('flowName', x), ')']),
    ];
    return [S('keyword', 'in'), '(', S('flowName', i.name), ') ', arrow('<='), ' ', sources.length ? join(sources, ', ') : S('flag', 'void')];
  });
}
function flowEntries(row) {
  return row.flow_outputs.map((o) => {
    const targets = [
      ...o.targets.map((t) => [nodeSpans(t.node), t.input == null ? '' : [' in(', S('flowName', t.input), ')']]),
      ...o.exits.map((x) => ['exit(', S('flowName', x), ')']),
    ];
    return [S('keyword', 'out'), '(', S('flowName', o.name), ') ', arrow('=>'), ' ', targets.length ? join(targets, ', ') : S('flag', 'void')];
  });
}
/** `used: a, b` and `dropped: c`, each only when it has something to list. */
function usageEntries(row) {
  const list = (word, style, items) => (items.length ? [[S('metaKey', `${word}:`), ' ', join(items.map((o) => S(style, o.name)), ', ')]] : []);
  return [...list('used', 'jsOut', row.outputs.filter((o) => o.used)), ...list('dropped', 'droppedName', row.outputs.filter((o) => !o.used))];
}
/** `[inlined via 'Outer' -> 'Inner']` behind the graph of a signal node that stands in a composite, else nothing. */
const viaSpans = (via) => (via.length ? [' ', S('flag', '[inlined via'), ' ', join(via.map((v) => S('compositeRef', v.name)), ' -> '), S('flag', ']')] : '');

// ---- tables -----------------------------------------------------------------------------------------------------------------------------------------
/**
 * The columns of a table: { title, width (of the padded column in a line; none: not padded), gap (the separator after it), entries(row) }.
 * A signal row has one cell for what it takes (send) or what it gives (listen).
 */
function columns(key, opts) {
  const graphSpans = (r) => [r.unused ? [S('unusedRow', 'UNUSED'), ' '] : '', graph(graphLabelOf(r.graph))];
  const graphCol = { title: 'Graph', width: GRAPH_COL, entries: (r) => [graphSpans(r)] };
  const idCol = { title: 'Node ID', width: ID_COL, entries: (r) => [nodeId(...(r.via ?? []).map((v) => v.node), r.node)] };
  if (key === 'signals') {
    return [
      { title: 'Role', width: ROLE_COL, entries: (r) => [S('role', r.role)] },
      { title: 'Signal', width: NAME_COL, entries: (r) => [r.name === '' ? S('flag', '(no signal)') : S('callName', r.name)] },
      { ...graphCol, entries: (r) => [[graphSpans(r), viaSpans(r.via)]] }, idCol,
      { title: 'Pins', entries: (r) => (r.role === 'listen' ? usageEntries(r) : inputEntries(r, opts)) },
    ];
  }
  const composite = key === 'composites';
  return [
    { title: composite ? 'Composite' : 'Node', width: NAME_COL, entries: (r) => [[S('callName', r.name), subtitle(r.subtitle)]] },
    graphCol, idCol,
    // an event node is where a flow starts: it has no inputs
    ...(key === 'event_nodes' ? [] : [{ title: 'Inputs', gap: '  ', entries: (r) => [...flowInEntries(r), ...inputEntries(r, opts)] }]),
    { title: 'Outputs', entries: (r) => [...flowEntries(r), ...usageEntries(r)] },
  ];
}

/** One row as a line: padded columns; nothing is written behind the last cell that holds something. */
function lineOf(cols, cells) {
  let last = cells.length - 1;
  while (last > 0 && !cells[last].length) last--;
  return cells.slice(0, last + 1).map((entries, i) => {
    const text = join(entries, '; ');
    if (i === last) return text;
    const { width = 0, gap = ' ' } = cols[i];
    return [text, pad(width - plain(text).length), sep(gap)];
  });
}

/** The table of one kind of call, or a note that there is none. `rows` of the report, `opts` the rendering options. */
function callTable(key, rows, opts) {
  const cols = columns(key, opts);
  if (!rows.length) return { t: 'para', spans: '(none)', text: [['(none)']] };
  const cells = rows.map((r) => cols.map((c) => c.entries(r)));
  return {
    t: 'table',
    cols: cols.map((c) => ({ title: c.title })),
    rows: cells.map((row) => row.map((entries) => ({ lines: entries }))),
    text: cells.map((row) => lineOf(cols, row)),
  };
}

/** The section of one of the tables (CALL_TABLES) for the rows of one file: its heading and the table. */
export function callSection({ key, title }, item, opts) {
  const heading = { t: 'heading', level: 2, spans: `${title} (${item[key].length})`, recount: (n) => `${title} (${n})`, text: [[marker('# '), S('section', title.toLowerCase())]] };
  return [heading, callTable(key, item[key], opts)];
}

/** The calls document of one file. */
export function callsBlocks(item, { allPins = false, fileLine = false, natives = true } = {}) {
  const blocks = openingBlocks(item, { fileLine });
  for (const table of CALL_TABLES.filter((t) => natives || !t.native)) blocks.push(...callSection(table, item, { allPins }));
  blocks.push(...unresolvedBlocks(item.unresolved_nodes));
  return blocks;
}

/** The calls report as documents, one per file: [{ file, blocks }]. `allPins` = the rendering option of that name; `natives` false leaves out the tables of native nodes. */
export function callsDocs(report, { allPins = false, natives = true } = {}) {
  const fileLine = report.header.files.length > 1;
  return report.calls.map((c) => ({ file: c.file, blocks: callsBlocks(c, { allPins, fileLine, natives }) }));
}

/** Print the calls report: the whole document, or only the lines matching --search / --match. */
export function printCalls(report, printer, { noFilePrefix = false, allPins = false } = {}) {
  return printFileDocs(callsDocs(report, { allPins }), printer, { multi: report.header.files.length > 1, noFilePrefix, title: `calls ${report.header.files.join(', ')}` });
}
