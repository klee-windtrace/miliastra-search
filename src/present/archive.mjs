// An `all` report (with its warns and code parts) as a set of small text files for a language model (`llm --tar`): the same lines the text format prints,
// split by mode, input file, reference kind and graph. Returns the files; writing them into an archive is up to the caller.
//
//   llm.md                     what the archive holds
//   files.log                  every file with its lines and size
//   info/<stage>.txt           per input file
//   dump/graphs.<stage>.txt    per input file: graphs and declarations (also resources.<stage>.txt and variables.<stage>.txt)
//   attr/statuses.<stage>.txt  per input file: unit statuses with their settings and effects
//   refs/<kind>.txt            per kind that has references
//   calls/<table>.<stage>.txt  per input file: signals, composites, event_nodes, exec_nodes and data_nodes
//   warns/findings.txt         also unused.txt and limits.txt (with the biggest graphs)
//   code/readme.txt            the conventions of the pseudocode
//   code/contents.txt          which file holds which graph
//   code/<tag>/<graph>.js      one graph each
//
// <stage> and <graph> are names made safe as file names (see `fileNames`); <tag> is the tag of the graph, `entity` for a graph without one.
import { createPrinter } from './emit.mjs';
import { graph, graphLabelOf, plain, flat, S } from './doc.mjs';
import { partOf } from './parts.mjs';
import { infoBlocks } from './info.mjs';
import { dumpBlocks } from './dump.mjs';
import { attrBlocks } from './attr.mjs';
import { entryLines } from './refs.mjs';
import { warnsSections } from './warns.mjs';
import { callSection, CALL_TABLES } from './calls.mjs';
import { pseudocodeParts, introLines, helperLines, graphKeyOf } from './pseudocode.mjs';
import { extname } from '../paths.mjs';

const enc = new TextEncoder();

// ---- file names -------------------------------------------------------------------------------------------------------------------------------------
const MAX_NAME_BYTES = 80; // of a name before its suffix and extension: keeps paths short enough for Windows
const FORBIDDEN = /[<>:"/\\|?*\x00-\x1f\x7f]/g; // what NTFS (and the Win32 API) does not take in a name
const DEVICE = /^(con|prn|aux|nul|com[0-9¹²³]|lpt[0-9¹²³]|conin\$|conout\$) *(\.|$)/i; // Windows devices, whatever the extension

/** `name` as a file name (without extension) that every common file system takes. */
export function safeName(name) {
  let out = '', size = 0;
  for (const ch of String(name).replace(FORBIDDEN, '_').trim()) {
    size += enc.encode(ch).length;
    if (size > MAX_NAME_BYTES) break;
    out += ch;
  }
  out = out.replace(/[\s.]+$/, ''); // Windows drops trailing dots and spaces
  if (!out) return '_';
  return DEVICE.test(out) ? '_' + out : out;
}

/** A namer for one folder: safe names that differ even without regard to case; a name that is taken gets " (2)", " (3)", ... */
export function fileNames() {
  const taken = new Set();
  return (name) => {
    const base = safeName(name);
    let out = base;
    for (let n = 2; taken.has(out.toUpperCase()); n++) out = `${base} (${n})`;
    taken.add(out.toUpperCase());
    return out;
  };
}

// ---- llm.md -----------------------------------------------------------------------------------------------------------------------------------------
const REF_HELP = {
  graph_variable: 'node graph variables: which graphs get, set and listen to each one',
  custom_variable: 'custom variables of entities: which graphs get, set, trigger and listen to each one',
  timer: 'timers: which graphs start, stop, pause, resume and listen to each one',
  global_timer: 'global timers: which graphs start, stop, modify, read and listen to each one',
  signal: 'signals: which graphs send and listen to each one',
  composite: 'composite nodes: which graphs call each one',
  struct: 'structs: the definition of each one and where it is used',
  mount: 'which entities, prefabs, players, characters, statuses, skills and filters each graph is attached to',
  node_type: 'node types: which graphs use each one',
  literal_id: 'IDs written into pins and variables, the resource each one points at, and where they are used',
};

function llmDocument({ info, graphs, resources, variables, attrs, refs, calls }) {
  const list = (paths) => paths.map((p) => `- /${p}`);
  return [
    '# Miliastra Wonderland parsed stage report',
    'Node graphs, resources and variables of the stage (or export) files of a Genshin Impact Miliastra Wonderland level, as plain UTF-8 text made for searching:',
    "one fact per line, columns separated by tabs. Graph names are in 'single quotes', with a <tag> for composites and special kinds of graphs; other names are",
    'in "double quotes". /name/ before a name is its folder in the editor. A GUID is only unique within one stage file and one kind of resource.',
    '',
    '- /llm.md (this document)',
    '- /files.log (all files with their line counts and sizes; read it before anything else, and search the large ones instead of reading them whole)',
    '## General information about the stage: format, game version, mode, resource counts and sizes, folders',
    ...list(info),
    '## List of all node graphs and declarations: folder, name, class, GUID, node count',
    ...list(graphs),
    '## List of all resources defined in the editor, and the graphs mounted on them',
    ...list(resources),
    '## List of all declared variables: of graphs, of prefabs, and what placed entities change',
    ...list(variables),
    '## Attributes set in the editor: unit statuses with their settings and effects',
    ...list(attrs),
    '## Cross-references and usages, one file per kind (a kind without a file has no references)',
    ...(refs.length ? refs.map((r) => `- /${r.path} (${REF_HELP[r.kind] ?? r.kind})`) : ['(no references found)']),
    '## Every node instance with its wires, values and flow, one per line; signals also as each graph sends and listens to them',
    ...list(calls),
    '## Autogenerated warnings, unused resources, editor limits',
    '- /warns/findings.txt (likely mistakes, found by static analysis)',
    '- /warns/unused.txt (graphs, composites and prefabs that nothing uses)',
    '- /warns/limits.txt (how much of each editor limit is used, and the biggest graphs)',
    '## Node graphs printed as pseudocode',
    '- /code/readme.txt (conventions of the pseudocode; read it before the code)',
    "- /code/contents.txt (which file holds the code of which node graph, as \"file\": /folder/'<tag>graph name')",
    '- /code/*/*.js (one node graph per file, in a folder named after its tag; find the file in the contents list)',
  ].join('\n') + '\n';
}

// ---- files.log --------------------------------------------------------------------------------------------------------------------------------------
const lineCount = (text) => text.split('\n').length - 1;
const logLine = (path, lines, bytes) => `"/${path}" (${lines} lines) ${(bytes / 1024).toFixed(2)} kb\n`;

/** The list of `files` ([{ path, text }]) with the list itself at `at`: its own size is part of its text, so it is found by repeating until it holds. */
function fileList(files, at, path) {
  const lines = files.map((f) => logLine(f.path, lineCount(f.text), enc.encode(f.text).length));
  let size = 0, text = '';
  for (;;) {
    text = [...lines.slice(0, at), logLine(path, files.length + 1, size), ...lines.slice(at)].join('');
    const next = enc.encode(text).length;
    if (next === size) return text;
    size = next;
  }
}

// ---- the files --------------------------------------------------------------------------------------------------------------------------------------
// a file holds one thing, which its name says: the section headings of the report are left out (not a heading that only reads as a label)
const isSection = (b) => b.t === 'heading' && !!b.text?.length && flat(b.text[0]).some((x) => typeof x !== 'string' && x.s === 'marker');
const unsectioned = (blocks) => blocks.map((b) => (isSection(b) && !b.keep ? { ...b, text: null } : b.keep ? { ...b, level: 1 } : b));

const oneLine = (t) => t.replace(/[\x00-\x1f]/g, (c) => (c === '\n' ? '\\n' : ' '));
const byText = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

function codeFiles(report, { allPins, optimize, lazy }, render) {
  const multi = report.header.files.length > 1;
  const folderNames = new Map(); // tag -> namer
  const graphs = [], openings = [], files = [];
  let needsHelpers = false;
  // the folder of a graph is a fact of the dump part
  const folders = report.dump.map((d) => new Map(d.items.filter((x) => x.type === 'graph').map((x) => [graphKeyOf(x), x.folder])));
  for (const p of pseudocodeParts(partOf(report, 'code'), { allPins, optimize, lazy })) {
    if (p.blocks) {
      const text = render(p.blocks);
      if (text) openings.push(multi ? render([{ t: 'lines', lines: [S('jsComment', `// FILE ${p.file}`)] }]) + text : text);
      continue;
    }
    const tag = p.x.name.tag ?? '';
    const dir = tag || 'entity';
    if (!folderNames.has(dir)) folderNames.set(dir, fileNames());
    const name = `${dir}/${folderNames.get(dir)(p.x.name.name)}.js`;
    needsHelpers ||= p.used.lazy || p.used.unlz;
    files.push({ path: `code/${name}`, text: render([{ t: 'lines', lines: p.lines }]) });
    graphs.push({ name, tag, folder: folders[p.fileIndex].get(graphKeyOf(p.x)) ?? '', label: graphLabelOf(p.x.name), title: p.x.name.name, file: p.file });
  }
  graphs.sort((a, b) => byText(a.tag, b.tag) || byText(a.folder, b.folder) || byText(a.title, b.title) || byText(a.file, b.file) || byText(a.name, b.name));
  const contents = graphs.map((g) => oneLine(`${JSON.stringify(g.name)}: ${g.folder ? `/${g.folder}/` : ''}${plain(graph(g.label))}${multi ? ` [${g.file}]` : ''}`) + '\n').join('');
  const readme = [render([{ t: 'lines', lines: introLines() }]), ...(needsHelpers ? [render([{ t: 'lines', lines: helperLines() }])] : []), ...openings].join('\n');
  return [{ path: 'code/readme.txt', text: readme }, { path: 'code/contents.txt', text: contents }, ...files];
}

/**
 * The files of the archive of an `all` report that holds every part, code included: [{ path, text }], `llm.md` and `files.log` first.
 * `options` are the rendering options of renderReport (tab, short, dedup, allPins, optimize, lazy, noDetails); the code is always pseudocode.
 */
export function archiveFiles(report, { tab = false, short = false, dedup = false, allPins = false, optimize = false, lazy = false, noDetails = false } = {}) {
  const printer = createPrinter({ format: 'text', tab });
  const render = (blocks) => printer.doc(blocks);
  const multi = report.header.files.length > 1;
  const stageName = fileNames();
  const stages = report.header.files.map((f) => stageName(f.slice(0, f.length - extname(f).length)));
  const files = [];
  const add = (path, blocks) => { files.push({ path, text: render(unsectioned(blocks)) }); return path; };

  const info = report.info.map((item, i) => add(`info/${stages[i]}.txt`, infoBlocks(item, { showTag: report.header.options.show_tag, short })));

  const graphs = [], resources = [], variables = [];
  const noVariables = { graphs: [], prefabs: [], entities: [] };
  report.dump.forEach((dump, i) => {
    const blocks = (items, more) => dumpBlocks({ ...dump, items, variables: noVariables, unresolved_nodes: [], container_warnings: [], ...more }, { details: !noDetails, fileLine: multi, dedup });
    graphs.push(add(`dump/graphs.${stages[i]}.txt`, blocks(dump.items.filter((x) => x.type !== 'resource'), { unresolved_nodes: dump.unresolved_nodes, container_warnings: dump.container_warnings })));
    resources.push(add(`dump/resources.${stages[i]}.txt`, blocks(dump.items.filter((x) => x.type === 'resource'))));
    variables.push(add(`dump/variables.${stages[i]}.txt`, blocks([], { variables: dump.variables })));
  });

  const attrs = report.attr.map((item, i) => add(`attr/statuses.${stages[i]}.txt`, attrBlocks(item)));

  const { entries } = report.refs;
  const refs = [...new Set(entries.map((e) => e.kind))].map((kind) => ({ kind, path: add(`refs/${kind}.txt`, [{ t: 'lines', lines: entries.filter((e) => e.kind === kind).flatMap(entryLines) }]) }));

  const calls = [];
  for (const table of CALL_TABLES) report.calls.forEach((item, i) => calls.push(add(`calls/${table.key}.${stages[i]}.txt`, callSection(table, item, { allPins }))));

  const { findings, unused, limits } = report.warns;
  for (const [name, blocks] of Object.entries(warnsSections({ findings, unused, limits, multi }))) add(`warns/${name}.txt`, blocks.filter((b) => b.t !== 'hr'));

  files.push(...codeFiles(report, { allPins, optimize, lazy }, render));

  const all = [{ path: 'llm.md', text: llmDocument({ info, graphs, resources, variables, attrs, refs, calls }) }, ...files];
  all.splice(1, 0, { path: 'files.log', text: fileList(all, 1, 'files.log') });
  return all;
}
