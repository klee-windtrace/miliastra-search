// The attr report as a document (see doc.mjs). Input: the `attr` list of an attr report (JSON.md), one item per file. Each file has the table of
// its unit statuses and, below it, what the property flags mean. In the line formats a status is one line: the columns are padded (or separated
// by tabs); in the document formats a cell breaks into lines (the name of the status, each status of a list, each effect).
// A setting that another setting switches off (the durations of an infinite status, the coexistence limit of a status that stacks across
// appliers, ...) is not written.
import { S, graph, graphLabelOf, join, plain, marker, pad, sep } from './doc.mjs';
import { flt, qd } from './values.mjs';
import { openingBlocks } from './notes.mjs';
import { printFileDocs } from './files.mjs';

/** The property flags in the order they are written, each standing for a setting away from its default: [flag, meaning]. */
export const PROPERTY_FLAGS = [
  ['stack=N', 'Maximum Stack Layers (default 1)'],
  ['no-upd', 'a stack over the maximum is discarded (no Overlapping Data Update)'],
  ['shared(ext=S,max=M)', 'Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on'],
  ['no-mix(limit=N,strategy)', 'different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time)'],
  ['no-record', 'first applier is not overwritten (Record Latest Applier is off; without no-mix)'],
];
const STRATEGY_WORDS = { cannot_update: 'no-update', minimum_time_remaining: 'min-time', earliest_update_time: 'oldest-update', earliest_application_time: 'oldest-apply' };
/** Parameters written by their value alone; every other one is `name=value`. */
const BARE = new Set(['value', 'vfx', 'shield', 'scan_tag', 'reactions', 'seat']);
const COMPARISONS = { 100: '=', 101: '<', 102: '<=', 103: '>', 104: '>=' };
const COLS = ['Status', 'Graph', 'Duration', 'Lists', 'Properties', 'Effects'];
const COLUMNS_NOTE = 'Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values';

const none = () => S('flag', '-');
const number = (v) => S('number', v);
const keyword = (word) => [S('keyword', word), ':'];
/** The two parts of the status column: what identifies the status, and its name. */
const statusParts = (s) => [[S('metaValue', s.guid), s.folder == null ? '' : [' ', S('folderName', s.folder)]], S('declName', s.name)];
/** A line writes folder and name as one path. */
const statusLine = (s) => [S('metaValue', s.guid), ' ', s.folder == null ? '' : S('folderName', s.folder), S('declName', s.name)];
const missingGraph = (guid) => [S('flag', '<missing graph'), ' ', S('guid', guid), S('flag', '>')];

/** The status graph (or null) and the list of the filter graphs (or null). */
function graphParts(s) {
  const main = s.graph ? graph(graphLabelOf(s.graph)) : s.graph_guid != null ? missingGraph(s.graph_guid) : null;
  const filters = s.filters.map((f) => (f.graph ? graph(graphLabelOf(f.graph)) : missingGraph(f.guid)));
  return { main, filters };
}

/** The non-empty status lists: [word, names]. */
const statusLists = (s) => [['Replace', s.replaces], ['Yield', s.yields]].filter(([, list]) => list.length)
  .map(([word, list]) => [word, list.map((x) => (x.name == null ? S('guid', x.guid) : S('listName', x.name)))]);

function propertyFlags(s) {
  const flag = (name, args) => (args?.length ? [S('metaKey', name), '(', join(args, ','), ')'] : S('metaKey', name));
  const arg = (name, value) => [S('metaKey', name), '=', value];
  const out = [];
  if (s.max_stacks !== 1) out.push(arg('stack', number(s.max_stacks)));
  if (!s.overlap_update) out.push(flag('no-upd'));
  if (!s.infinite && s.shared_duration) {
    out.push(flag('shared', [
      arg('ext', number(flt(s.extended_duration))),
      ...(s.limit_extended ? [arg('max', number(flt(s.max_duration)))] : []),
    ]));
  }
  if (!s.stack_sources) out.push(flag('no-mix', [arg('limit', number(s.coexistence_limit)), S('enumValue', STRATEGY_WORDS[s.update_strategy] ?? s.update_strategy)]));
  else if (!s.record_applier) out.push(flag('no-record'));
  return out.length ? join(out, ' ') : none();
}

function valueSpans(v) {
  if (!v) return S('flag', 'none');
  switch (v.kind) {
    case 'int': return number(v.value);
    case 'float': return number(flt(v.value));
    case 'bool': return S('bool', v.value ? 'true' : 'false');
    case 'str': return S('jsString', qd(v.value));
    case 'enum': return S('enumValue', v.names.length ? v.names.join(' | ') : `#${v.value}`);
    case 'id': return v.value === 0 ? S('flag', 'none') : [S('idValue', v.value), v.resource ? [' ', S('key', v.resource.name)] : ''];
    case 'list': return v.items.length ? join(v.items.map(valueSpans), '+') : S('flag', 'none');
    default: return S('flag', v.kind);
  }
}

/** The entries of an effect between the parentheses. */
function effectArgs(e) {
  const out = [];
  if (e.option) {
    const { name, number: n, value } = e.option;
    if (value == null) out.push(S('enumValue', `${name} #${n}`));
    else if (value !== '') out.push(name === 'target' ? [S('metaKey', name), '=', S('enumValue', value)] : S('enumValue', value));
  }
  for (let i = 0; i < e.params.length; i++) {
    const p = e.params[i];
    if (p.name === 'compare' && p.value) { // `speed<=1.23`: the comparison and the speed it is made with
      const speed = e.params[i + 1];
      out.push([S('metaKey', 'speed'), ' ', S('arrow', COMPARISONS[p.value.value] ?? '?'), ' ', valueSpans(speed?.value)]);
      i++;
      continue;
    }
    if (p.name === 'filter') {
      if (p.value) out.push([S('metaKey', 'filter'), '=', p.graph ? graph(graphLabelOf(p.graph)) : [S('flag', '<missing graph'), ' ', S('guid', p.value.value), S('flag', '>')]]);
      continue;
    }
    if (p.name === 'tags' && !p.value?.items.length) continue;
    const key = p.key == null ? '' : [S('metaKey', 'key'), '=', S('jsString', qd(p.key))];
    if (p.value == null) { if (p.key != null) out.push([S('metaKey', p.name), ' ', key]); continue; }
    out.push([BARE.has(p.name) ? '' : [S('metaKey', p.name), '='], valueSpans(p.value), key ? [' ', key] : '']);
  }
  return out;
}

function effectSpans(e) {
  const args = effectArgs(e);
  return [e.title == null ? S('flag', `<unknown effect ${e.id}>`) : S('effectName', e.title), args.length ? [' (', join(args, ', '), ')'] : ''];
}

const duration = (s) => number(s.infinite ? 'Inf' : `${flt(s.duration)}s`);
const effectEntries = (s) => (s.effects.length ? s.effects.map(effectSpans) : [none()]);

/** The cells of a row of the table (documents), each a list of the lines of the cell. */
function rowOf(s) {
  const { main, filters } = graphParts(s);
  const graphLines = [...(main ? [main] : []), ...(filters.length ? [keyword('Filters'), ...filters] : [])];
  const listLines = statusLists(s).flatMap(([word, names]) => [keyword(word), ...names]);
  return [statusParts(s), graphLines.length ? graphLines : [none()], [duration(s)], listLines.length ? listLines : [none()], [propertyFlags(s)], effectEntries(s)];
}

/** The cells of a status as a line writes them. */
function lineCells(s) {
  const { main, filters } = graphParts(s);
  const graphText = [main, filters.length ? [keyword('Filters'), ' ', join(filters, ', ')] : null].filter(Boolean);
  const lists = statusLists(s).map(([word, names]) => [keyword(word), ' ', join(names, ', ')]);
  return [statusLine(s), graphText.length ? join(graphText, '; ') : none(), duration(s), lists.length ? join(lists, '; ') : none(), propertyFlags(s), join(effectEntries(s), '; ')];
}

/** The statuses as lines: each column but the last is as wide as its widest cell. */
function lines(statuses) {
  const rows = statuses.map(lineCells);
  const widths = COLS.slice(0, -1).map((_, i) => rows.reduce((w, cells) => Math.max(w, plain(cells[i]).length), 0));
  return rows.map((cells) => cells.map((text, i) => (i === cells.length - 1 ? text : [text, pad(widths[i] - plain(text).length), sep(i < 3 ? ' ' : '  ')])));
}

function statusBlocks(statuses) {
  const heading = { t: 'heading', level: 2, spans: `Statuses (${statuses.length})`, recount: (n) => `Statuses (${n})`, text: [[marker('# '), S('section', 'Statuses')]] };
  if (!statuses.length) return [heading, { t: 'para', spans: '(none)', text: [['(none)']] }];
  const width = Math.max(...PROPERTY_FLAGS.map(([flag]) => flag.length));
  return [
    heading,
    { t: 'table', cols: COLS.map((title) => ({ title })), rows: statuses.map((s) => rowOf(s).map((entries) => ({ lines: entries }))), text: lines(statuses) },
    // `keep`: the archive files of `llm --tar` have this heading
    { t: 'heading', level: 3, keep: true, spans: 'notes', text: [[marker('# '), S('section', 'notes')]] },
    { t: 'para', spans: COLUMNS_NOTE, text: [[COLUMNS_NOTE]] },
    {
      t: 'table', cols: [{ title: 'Property' }, { title: 'Meaning' }],
      rows: PROPERTY_FLAGS.map(([flag, meaning]) => [S('metaKey', flag), meaning]),
      text: PROPERTY_FLAGS.map(([flag, meaning]) => [S('metaKey', flag), pad(width - flag.length), sep(), meaning]),
    },
  ];
}

/** The attr document of one file. */
export function attrBlocks(item, { fileLine = false } = {}) {
  return [...openingBlocks({ ...item, unresolved_nodes: [] }, { fileLine }), ...statusBlocks(item.statuses)];
}

/** The attr report as documents, one per file: [{ file, blocks }]. */
export function attrDocs(report) {
  const fileLine = report.header.files.length > 1;
  return report.attr.map((a) => ({ file: a.file, blocks: attrBlocks(a, { fileLine }) }));
}

/** Print the attr report: the whole document, or only the lines matching --search / --match. */
export function printAttr(report, printer, { noFilePrefix = false } = {}) {
  return printFileDocs(attrDocs(report), printer, { multi: report.header.files.length > 1, noFilePrefix, title: `attr ${report.header.files.join(', ')}` });
}
