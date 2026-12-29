// The warns report as a document (see doc.mjs): findings, unused resources, limits, top graphs by effective node count (blocks separated by <hr>).
// Input: the `warns` object of a warns report (JSON.md). Like the refs report, each block carries the console lines (`text`) and the structure.
import { S, marker, graph, graphLabelOf, level, frac, fromRich, sep, pad } from './doc.mjs';
import { scannedBlocks } from './refs.mjs';

const G = (ref) => graph(graphLabelOf(ref));

/** The findings table of the `warns` report (its text lines are the `# findings` section). */
function findingsBlocks(findings, multi) {
  const blocks = [];
  blocks.push({ t: 'heading', level: 2, spans: 'Findings', text: [[marker('# '), S('section', 'findings')]] });
  if (!findings.length) { blocks.push({ t: 'para', spans: '(no findings)', text: [['(no findings)']] }); return blocks; }
  const fr = findings.map((f) => ({ f, lvl: level(f.level === 'warn' ? 'warn' : 'info', f.level.toUpperCase()), pad: [pad(5 - f.level.length), sep()] })); // the level column is 5 wide
  blocks.push({
    t: 'table',
    cols: [{ title: 'Level' }, { title: 'Type' }, { title: 'Message' }, ...(multi ? [{ title: 'File' }] : [])],
    rows: fr.map(({ f, lvl }) => [lvl, S('findingType', f.type), fromRich(f.message), ...(multi ? [S('fileName', f.file)] : [])]),
    text: fr.map(({ f, lvl, pad }) => [lvl, pad, S('findingType', f.type), ':', sep(), fromRich(f.message), multi ? [sep(), '[', S('fileName', f.file), ']'] : '']),
  });
  return blocks;
}

/** The prefabs, graphs and composites nothing uses: a table of resource (plain text), guid and name (a graph or a prefab name). */
function unusedBlocks(unused, multi) {
  const blocks = [{ t: 'heading', level: 2, spans: 'Unused resources', text: [[marker('# '), S('section', 'unused resources')]] }];
  if (!unused.length) { blocks.push({ t: 'para', spans: '(no unused graphs or prefabs)', text: [['(no unused graphs or prefabs)']] }); return blocks; }
  const nameOf = (u) => (u.graph ? G(u.graph) : S('declName', u.name));
  blocks.push({
    t: 'table',
    cols: [{ title: 'Resource' }, { title: 'Guid' }, { title: 'Name' }, ...(multi ? [{ title: 'File' }] : [])],
    rows: unused.map((u) => [u.resource, S('guid', u.guid), nameOf(u), ...(multi ? [S('fileName', u.file)] : [])]),
    text: unused.map((u) => [u.resource, sep(), S('metaKey', 'guid'), '=', S('guid', u.guid), sep(), nameOf(u), multi ? [sep(), '[', S('fileName', u.file), ']'] : '']),
  });
  return blocks;
}

/** The sections of the full report: { findings, unused, limits } as blocks; `limits` ends with the top graphs by effective node count. */
export function warnsSections({ findings, unused, limits, multi }) {
  return { findings: findingsBlocks(findings, multi), unused: unusedBlocks(unused, multi), limits: limitsBlocks(limits, multi) };
}

/** The default `warns` report: findings, unused resources, limits, top graphs by effective node count. */
export function warnsReport({ findings, unused, limits, files, multi }) {
  const sections = warnsSections({ findings, unused, limits, multi });
  return [{ t: 'title', report: true, spans: 'Warnings and limits', text: null }, ...scannedBlocks(files), ...sections.findings, { t: 'hr' }, ...sections.unused, { t: 'hr' }, ...sections.limits];
}

function limitsBlocks(limits, multi) {
  const blocks = [];
  blocks.push({ t: 'heading', level: 2, spans: 'Limits', text: [[marker('# '), S('section', 'limits')]] });
  const limitRows = []; // [label spans, fraction span, text-mode line]
  if (limits.composites.used) limitRows.push(['composites (declared)', frac(limits.composites.used, limits.composites.max), (f) => ['composites:', sep(), f, ' declared']]);
  if (limits.signals.used) limitRows.push(['signals (declared)', frac(limits.signals.used, limits.signals.max), (f) => ['signals:', sep(), f, ' declared']]);
  for (const rl of limits.resources) if (rl.used) limitRows.push([rl.label, frac(rl.used, rl.max), (f) => [`${rl.label}:`, sep(), f]]);
  // static entities have no limit ("Unlimited"): just the count, last
  if (limits.static_entities) limitRows.push(['static entities (unlimited)', S('count', limits.static_entities), (f) => ['static entities:', sep(), f]]);
  if (limitRows.length) blocks.push({ t: 'table', cols: [{ title: 'Resource' }, { title: 'Used / max', align: 'right' }], rows: limitRows.map(([l, f]) => [l, f]), text: limitRows.map(([, f, line]) => line(f)) });
  else blocks.push({ t: 'para', spans: '(nothing counted against a limit)', text: [] });

  blocks.push({ t: 'hr' });
  const top = limits.graph_sizes;
  blocks.push({ t: 'heading', level: 3, spans: 'Top graphs by node count', text: [[S('section', 'top graphs by node count'), ':']] });
  if (!top.length) blocks.push({ t: 'para', spans: '(no graphs in the scanned files)' });
  else {
    blocks.push({
      t: 'table',
      cols: [{ title: 'Graph' }, { title: 'Effective nodes', align: 'right' }, ...(multi ? [{ title: 'File' }] : [])],
      rows: top.map((gs) => [G(gs.graph), frac(gs.nodes, limits.graph_node_max), ...(multi ? [S('fileName', gs.file)] : [])]),
      text: top.map((gs) => [G(gs.graph), ':', sep(), frac(gs.nodes, limits.graph_node_max), ' nodes', multi ? [sep(), '[', S('fileName', gs.file), ']'] : '']),
    });
  }
  return blocks;
}

/** `warns --kind/--name`: only the findings for that selection (limits are not about a key). */
export function warnsDetailReport(findings, { multi, files, what }) {
  return [
    { t: 'title', report: true, spans: `Findings matching ${what}`, text: null },
    ...scannedBlocks(files),
    ...findingsBlocks(findings, multi),
  ];
}

/** The warns report as the blocks of one document: the full report, or with --kind / --name only the matching findings. */
export function warnsDocument(report) {
  const { files, options } = report.header;
  const { view, findings, unused, limits } = report.warns;
  const multi = files.length > 1;
  if (view === 'findings') {
    const what = [options.kind ? `kind ${options.kind}` : null, options.name != null ? `name ${JSON.stringify(options.name)}` : null].filter(Boolean).join(' and ');
    return warnsDetailReport(findings, { multi, files, what });
  }
  return warnsReport({ findings, unused, limits, files, multi });
}

/** Print the warns report; whole or only the lines matching --search / --match. */
export const printWarns = (report, printer) => printer.present(warnsDocument(report), `warns ${report.header.files.join(', ')}`);
