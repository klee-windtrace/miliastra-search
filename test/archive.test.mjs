// `llm --tar`: the report as an archive of small text files.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { casesDir } from './helpers.mjs';
import { main } from '../src/cli.mjs';
import { safeName, fileNames } from '../src/present/archive.mjs';
import { readTar } from './tar-reader.mjs';

function cli(argv) {
  let out = '', err = '';
  const code = main(argv, { out: (t) => { out += t; }, err: (t) => { err += t; }, isTTY: false, env: {} });
  return { code, out, err };
}

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'archive-'));
test.after(() => fs.rmSync(dir, { recursive: true, force: true }));

/** The run of `llm --tar` over `inputs`: its result and the archive as Map path -> text. */
function archive(...inputs) {
  const file = path.join(dir, 'out.tar');
  const r = cli(['llm', ...inputs, '--tar', file]);
  assert.equal(r.code, 0, r.err);
  return { ...r, files: new Map([...readTar(fs.readFileSync(file))].map(([n, b]) => [n, b.toString('utf8')])) };
}
const fixture = (f) => path.join(casesDir, f);
const lines = (text) => text.split('\n').slice(0, -1);

test('llm --tar: the layout, per input file, and the list of files on stdout and in files.log', () => {
  const { out, err, files } = archive(fixture('gil/stage_1.gil'), fixture('gia/sample_1.gia'));
  assert.equal(err, '');
  assert.deepEqual([...files.keys()].slice(0, 2), ['llm.md', 'files.log']);
  for (const stage of ['stage_1', 'sample_1']) for (const n of [`info/${stage}.txt`, `dump/graphs.${stage}.txt`, `dump/resources.${stage}.txt`, `dump/variables.${stage}.txt`]) assert.ok(files.has(n), n);
  for (const n of ['warns/findings.txt', 'warns/unused.txt', 'warns/limits.txt', 'code/readme.txt', 'code/contents.txt', 'refs/composite.txt']) assert.ok(files.has(n), n);
  assert.equal(out, files.get('files.log'));
  assert.deepEqual(lines(out), [...files].map(([name, text]) => `"/${name}" (${lines(text).length} lines) ${(Buffer.byteLength(text) / 1024).toFixed(2)} kb`));
});

test('llm --tar: llm.md names every file but the graphs, which it covers by a pattern', () => {
  const { files } = archive(fixture('composites'));
  const named = [...files.get('llm.md').matchAll(/^- \/(.*?\.(?:md|log|txt|js))(?= \(|$)/gm)].map((m) => m[1]).sort();
  assert.deepEqual(named, [...[...files.keys()].filter((n) => !/^code\/.*\.js$/.test(n)), 'code/*/*.js'].sort());
});

test('llm --tar: every line of the one text of llm is in some file, and the files hold the warns sections as well', () => {
  for (const input of [['gil/stage_1.gil', 'gia/sample_1.gia'], ['composites'], ['variables72'], ['mounts']]) {
    const inputs = input.map(fixture);
    const { files } = archive(...inputs);
    const have = new Map();
    for (const [name, text] of files) if (name !== 'llm.md' && name !== 'files.log') for (const l of lines(text)) have.set(l, (have.get(l) ?? 0) + 1);
    // left aside: blank lines, the headings (a file of the archive is named for what it holds) and the end mark
    const missing = lines(cli(['llm', ...inputs]).out).filter((l) => {
      if (l === '' || /^#{1,4} |^# END$/.test(l)) return false;
      const n = have.get(l) ?? 0;
      have.set(l, n - 1);
      return n <= 0;
    });
    assert.deepEqual(missing, [], input.join(' '));
    const warns = cli(['warns', ...inputs, '--lenient', '--tab']);
    const sections = ['findings', 'unused', 'limits'].map((n) => files.get(`warns/${n}.txt`)).join('');
    assert.deepEqual(lines(sections), lines(warns.out).filter((l) => l !== '' && !/^## /.test(l)));
  }
});

test('llm --tar: one file per graph, listed in contents.txt by tag, folder and name', () => {
  const { files } = archive(fixture('mounts/composite_folders.gil'), fixture('skills/skill_graphs.gia'));
  const contents = lines(files.get('code/contents.txt'));
  const js = [...files.keys()].filter((n) => n.endsWith('.js')).sort();
  assert.deepEqual(contents.map((l) => `code/${JSON.parse(/^"(?:[^"\\]|\\.)*"/.exec(l)[0])}`).sort(), js);
  assert.ok(contents.includes(`"composite/A1.js": /A/'<composite>A1' [composite_folders.gil]`), contents.join('\n'));
  assert.ok(contents.includes(`"skill/1.js": '<skill>1' [skill_graphs.gia]`));
  assert.equal(contents[0], `"composite/01.js": /(default)/'<composite>01' [composite_folders.gil]`);
  assert.match(files.get('code/skill/1.js'), /^File\['skill_graphs\.gia'\]\./);
});

test('llm --tar: one input has no file marks, and untagged graphs are in entity/', () => {
  const { files } = archive(fixture('gil/stage_1.gil'));
  assert.ok(files.has('code/entity/New Node Graph.js'));
  assert.ok(lines(files.get('code/contents.txt')).includes(`"entity/New Node Graph.js": /(default)/'New Node Graph'`));
  assert.match(files.get('code/readme.txt'), /^\/\*\nJS-alike pseudocode/);
});

test('llm --tar: usage errors, and nothing is written for a run that fails', () => {
  const file = path.join(dir, 'never.tar');
  const stage = fixture('gil/stage_1.gil');
  assert.match(cli(['dump', stage, '--tar', file]).err, /--tar is an option of llm/);
  assert.match(cli(['llm', stage, '--tar', file, '-o', file]).err, /cannot be combined/);
  assert.match(cli(['llm', stage, '--tar']).err, /--tar needs a value/);
  assert.equal(cli(['llm', path.join(dir, 'missing.gil'), '--tar', file]).code, 2);
  assert.ok(!fs.existsSync(file));
  assert.match(cli(['--help']).out, /--tar FILE/);
});

test('safeName makes names that NTFS takes', () => {
  assert.equal(safeName('5* character'), '5_ character');
  assert.equal(safeName('a<b>c:d"e/f\\g|h?i*j\nk'), 'a_b_c_d_e_f_g_h_i_j_k');
  assert.equal(safeName('  spaced  '), 'spaced');
  assert.equal(safeName('dots. . .'), 'dots');
  for (const n of ['', '   ', '.', '..']) assert.equal(safeName(n), '_', JSON.stringify(n));
  for (const n of ['CON', 'nul.backup', 'Com1', 'lpt9']) assert.equal(safeName(n), '_' + n);
  for (const n of ['console', 'com10', '.hidden']) assert.equal(safeName(n), n);
  assert.equal(safeName('x'.repeat(300)), 'x'.repeat(80));
  assert.equal(safeName('长'.repeat(50)), '长'.repeat(26)); // 80 bytes of UTF-8, whole characters only
  assert.equal(safeName('x'.repeat(78) + '🎮'), 'x'.repeat(78));
  assert.equal(safeName('x'.repeat(79) + ' tail'), 'x'.repeat(79));
});

test('names that differ in case or only after sanitizing get a number', () => {
  const name = fileNames();
  assert.deepEqual(['Graph', 'graph', 'GRAPH (2)', 'a*', 'a?', 'y'.repeat(90), 'y'.repeat(95)].map(name),
    ['Graph', 'graph (2)', 'GRAPH (2) (2)', 'a_', 'a_ (2)', 'y'.repeat(80), 'y'.repeat(80) + ' (2)']);
});

test('llm --tar leaves out the section headings, apart from the notes of attr', () => {
  const { files } = archive(fixture('attr/attr_status_fix2.gil'));
  for (const [name, text] of files) {
    if (name.startsWith('code/') || name === 'llm.md' || name === 'files.log') continue;
    const heads = text.split('\n').filter((l) => /^##+ |^# (?!FILE\t)/.test(l)); // the line naming the input file is its title
    assert.deepEqual(heads, name.startsWith('attr/') ? ['# notes'] : [], name);
  }
});
