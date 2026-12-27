#!/usr/bin/env node
// Writes a Markdown table of the pin names of the node database, for reviewing the game's translations.
//
//   npm run list-pins [-- options]          (or: node scripts/list-pin-names.mjs [options])
//
//   --db <file>    node database (default: data/nodes.json; the overlay is not applied, so the titles are the official ones)
//   --out <file>   where the table is written (default: pin-names.md)
//   --help         this text
//
// A row is one distinct set of names: two pins share a row when they are named the same in every language, whatever their node, kind or datatype.
// The row names the first pin that has the set (lowest node id) and the title of its node in Chinese and English. Names that are one and the same
// string in all languages (slot numbers, internal identifiers) hold nothing to translate and are listed after the table.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs, UsageError } from './cli-args.mjs';

const DEFAULT_DB = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'data', 'nodes.json');
const USAGE = `usage: npm run list-pins [-- options]      (node scripts/list-pin-names.mjs [options])

  --db <file>    node database (default: data/nodes.json)
  --out <file>   where the table is written (default: pin-names.md)
  --help         this text
`;

/** The language columns: Chinese and English first, then the rest as the database lists them. */
const columns = (languages) => [...['CHS', 'EN'].filter((l) => languages.includes(l)), ...languages.filter((l) => l !== 'CHS' && l !== 'EN')];

/** `{ languages, rows, constant }`: one entry per distinct set of pin names, `{ id, pin, node, names, uses }`; `constant` are those equal in all languages. */
export function pinNameSets(db) {
  const languages = columns(db.languages);
  const sets = new Map();
  for (const node of Object.values(db.nodes).sort((a, b) => a.id - b.id)) {
    for (const [pin, def] of Object.entries(node.pins)) {
      if (!def.names) continue;
      const names = languages.map((l) => def.names[l] ?? '');
      const key = JSON.stringify(names);
      if (sets.has(key)) sets.get(key).uses++;
      else sets.set(key, { id: node.id, pin, node, names, uses: 1 });
    }
  }
  const all = [...sets.values()];
  const isConstant = (s) => languages.length > 1 && s.names.every((n) => n === s.names[0]);
  return { languages, rows: all.filter((s) => !isConstant(s)), constant: all.filter(isConstant) };
}

const cell = (text) => String(text ?? '').replace(/\\/g, '\\\\').replace(/\|/g, '\\|').replace(/</g, '&lt;').replace(/\r?\n/g, ' ');

export function pinNameTable(db) {
  const { languages, rows, constant } = pinNameSets(db);
  const version = db.sources?.map((s) => s.gameVersion).find(Boolean);
  const head = ['#', 'Node ID', 'Node (CHS)', 'Node (EN)', 'Pin', 'Uses', ...languages];
  const line = (cells) => `| ${cells.join(' | ')} |`;
  return [
    '# Pin names',
    '',
    `${rows.length} distinct sets of pin names${version ? `, game ${version}` : ''}. "Node ID", "Node" and "Pin" name the first pin that has the set; "Uses" counts the pins that have it.`,
    '',
    line(head),
    line(head.map(() => '---')),
    ...rows.map((r, i) => line([i + 1, r.id, cell(r.node.names?.CHS), cell(r.node.names?.EN), r.pin, r.uses, ...r.names.map(cell)])),
    '',
    `## The same in every language (${constant.length})`,
    '',
    constant.map((s) => `\`${s.names[0]}\``).join(', '),
    '',
  ].join('\n');
}

export function run(argv, write = (s) => process.stdout.write(s), warn = (s) => process.stderr.write(s)) {
  let a;
  try { a = parseArgs(argv, { values: ['db', 'out'] }); } catch (e) {
    if (!(e instanceof UsageError)) throw e;
    warn(`error: ${e.message}\n\n${USAGE}`);
    return 2;
  }
  if (a.help) { write(USAGE); return 0; }
  const out = a.opts.out ?? 'pin-names.md';
  try {
    const db = JSON.parse(fs.readFileSync(a.opts.db ?? DEFAULT_DB, 'utf8').replace(/^\uFEFF/, ''));
    const text = pinNameTable(db);
    fs.writeFileSync(out, `\uFEFF${text}`);
    write(`wrote ${out}: ${pinNameSets(db).rows.length} rows\n`);
    return 0;
  } catch (e) {
    warn(`error: ${e.message}\n`);
    return 1;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = run(process.argv.slice(2));
