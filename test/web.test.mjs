// The browser bundle (web/miliastra-search.bundle.js) must be (1) fresh, (2) free of Node, and (3) produce exactly
// what the CLI prints. The page itself (miliastra-search.htm) only builds a command line and shows the result, so
// "same output as the CLI for the same argv" is the whole contract.
import './helpers.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { buildBundle, bumpVersion } from '../scripts/build-web.mjs';
import { main } from '../src/cli.mjs';
import { readTar } from './tar-reader.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const bundlePath = path.join(root, 'web', 'miliastra-search.bundle.js');

test('bundle is up to date (run: npm run build-web)', () => {
  assert.ok(fs.existsSync(bundlePath), 'web/miliastra-search.bundle.js is missing: npm run build-web');
  assert.equal(fs.readFileSync(bundlePath, 'utf8'), buildBundle(), 'bundle is stale: npm run build-web');
});

// A context that has what every browser has and nothing from Node: no require, process, Buffer, fs.
const ctx = vm.createContext({ TextDecoder, TextEncoder });
vm.runInContext(fs.readFileSync(bundlePath, 'utf8'), ctx);
const web = ctx.MiliastraSearch;

const caseFiles = ['gia/sample_1.gia', 'gil/stage_1.gil', 'composites/test_composite.gia', 'mounts/test_folders.gil'];
const vfs = new Map(caseFiles.map((f) => [path.basename(f), new Uint8Array(fs.readFileSync(path.join(root, 'test', 'cases', f)))]));
vfs.set('notes.txt', new TextEncoder().encode('hello'));

function cli(argv) {
  const prev = process.cwd(); process.chdir(path.join(root, 'test', 'cases'));
  try {
    let out = '', err = '';
    const code = main(argv, { out: (t) => { out += t; }, err: (t) => { err += t; }, isTTY: false, env: {} });
    return { code, out, err };
  } finally { process.chdir(prev); }
}

test('identifyFile tells gia from gil from garbage by content', () => {
  assert.equal(web.identifyFile(vfs.get('sample_1.gia')).format, 'gia');
  assert.equal(web.identifyFile(vfs.get('stage_1.gil')).format, 'gil');
  const bad = web.identifyFile(vfs.get('notes.txt'));
  assert.equal(bad.format, null);
  assert.ok(bad.reason);
});

test('identifyFile recognises a saved report by its header and tells its mode and files', () => {
  const json = new TextEncoder().encode(JSON.stringify({ header: { software: 'miliastra-search', version: '0', mode: 'dump', files: ['a.gia', 'b.gil'], options: {} }, dump: [] }));
  assert.deepEqual(JSON.parse(JSON.stringify(web.identifyFile(json))), { format: 'report', how: 'json', mode: 'dump', files: ['a.gia', 'b.gil'], warnings: [] }); // through JSON: the bundle's arrays come from another realm
  const bom = new Uint8Array([0xEF, 0xBB, 0xBF, ...json]);
  assert.equal(web.identifyFile(bom).format, 'report');
  for (const bad of ['{"header":{"software":"x","mode":"dump","files":[]}}', '{"header":{"software":"miliastra-search","mode":"dump","files":[1]}}', '{"a":', '[1]']) assert.equal(web.identifyFile(new TextEncoder().encode(bad)).format, null, bad);
});

const runs = [
  ['dump', 'sample_1.gia'], ['code', 'stage_1.gil', '--all-pins'], ['refs', 'sample_1.gia', 'test_composite.gia'],
  ['refs', 'sample_1.gia', '--sort-desc'], ['warns', 'sample_1.gia', 'test_composite.gia', '--top-graphs', '2'], ['info', 'sample_1.gia', 'stage_1.gil', '--show-tag', '--lang', 'zh'], ['dump', 'sample_1.gia', 'stage_1.gil', '--search', 'GRAPH'],
  ['code', 'sample_1.gia', '--match', 'set|get', '--context', '1'], ['dump', 'test_folders.gil'], ['refs', 'test_folders.gil'], ['all', 'sample_1.gia', 'stage_1.gil'], ['all', 'sample_1.gia', '--with-code', '--search', 'GRAPH'],
];
for (const fmt of ['text', 'htm', 'html']) for (const args of runs) {
  test(`web run == cli: ${args.join(' ')} --format ${fmt}`, () => {
    const argv = [...args, '--format', fmt];
    const w = web.run(argv, vfs);
    const dirOf = (f) => caseFiles.find((c) => path.basename(c) === f) ?? f;
    const c = cli(argv.map((a) => (/\.(gia|gil)$/.test(a) ? dirOf(a) : a)));
    // The CLI prints the paths it was given; the web run was given bare names. Compare modulo that prefix.
    const strip = (s) => s.replace(/(gia|gil|composites|mounts)\//g, '');
    assert.equal(w.code, c.code);
    assert.equal(w.out, strip(c.out));
    assert.equal(w.err, strip(c.err));
  });
}

test('web run reports errors like the CLI does', () => {
  const r = web.run(['dump', 'notes.txt'], vfs);
  assert.equal(r.code, 1);
  assert.match(r.err, /notes\.txt/);
  assert.equal(web.run(['dump', 'missing.gia'], vfs).code, 2);
});

test('web run == cli: llm, and the page has an LLM tab (last) with a text area, .txt and .tar downloads and --dedup on dump and all', () => {
  {
    const w = web.run(['llm', 'sample_1.gia', 'stage_1.gil'], vfs);
    const c = cli(['llm', 'gia/sample_1.gia', 'gil/stage_1.gil']);
    assert.equal(w.code, 0);
    assert.equal(w.out, c.out.replace(/(gia|gil)\//g, ''));
    assert.ok(w.out.includes('# CODE') && !w.out.includes('# WARNS'));
    const wd = web.run(['llm', 'sample_1.gia', 'stage_1.gil', '--lang', 'DE'], vfs);
    assert.equal(wd.code, 0);
    assert.equal(wd.out, cli(['llm', 'gia/sample_1.gia', 'gil/stage_1.gil', '--lang', 'DE']).out.replace(/(gia|gil)\//g, ''));
  }
  const page = fs.readFileSync(path.join(root, 'miliastra-search.htm'), 'utf8');
  assert.match(page, /\bllm: \[\]/);
  assert.match(page, /globalArgs\(\['lang'\]\)/, 'the LLM tab passes the chosen language and nothing else');
  assert.ok(page.indexOf('  all: [') < page.indexOf('  llm: []'), 'LLM tab comes after All');
  assert.equal(page.match(/opt: 'dedup'/g).length, 2);
  assert.match(page, /createElement|el\('textarea'/);
  assert.match(page, /reportFileName\(mode, 'txt'\)/);
  assert.match(page, /reportFileName\(mode, 'tar'\)/);
  assert.match(page, /'Download TXT'[\s\S]*'Download TAR'/);
  assert.doesNotMatch(page, /opt: 'tar'/);
});

test('web run of llm --tar: the archive comes back in `written`, with the stdout of the CLI, and the files given stay as they are', () => {
  const before = [...vfs.keys()];
  const w = web.run(['llm', 'sample_1.gia', 'stage_1.gil', '--tar', 'out.tar'], vfs);
  assert.equal(w.code, 0, w.err);
  assert.deepEqual([...w.written.keys()], ['out.tar']);
  assert.deepEqual([...vfs.keys()], before);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'web-tar-'));
  try {
    const file = path.join(dir, 'out.tar');
    const c = cli(['llm', 'gia/sample_1.gia', 'gil/stage_1.gil', '--tar', file]);
    assert.equal(w.out, c.out);
    const contents = (bytes) => [...readTar(bytes)].map(([name, data]) => [name, data.toString('utf8')]);
    assert.deepEqual(contents(w.written.get('out.tar')), contents(fs.readFileSync(file)));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('bumpVersion raises the patch, minor or major number', () => {
  assert.equal(bumpVersion('0.8.5'), '0.8.6');
  assert.equal(bumpVersion('0.8.5', 'minor'), '0.9.0');
  assert.equal(bumpVersion('0.8.5', 'major'), '1.0.0');
  assert.equal(bumpVersion('1.9.12', 'patch'), '1.9.13');
  assert.throws(() => bumpVersion('1.2'), /cannot bump/);
});

test('--version prints the version of package.json', () => {
  const version = JSON.parse(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
  let out = '';
  const code = main(['--version'], { out: (t) => { out += t; }, err: () => {}, isTTY: false, env: {} });
  assert.equal(code, 0);
  assert.equal(out, `miliastra-search ${version}\n`);
});
