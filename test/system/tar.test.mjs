// The archives against the system's `tar`. Not part of `npm test`, which has to run where there is none: `npm run test:tar`.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { casesDir } from '../helpers.mjs';
import { makeTar } from '../../src/tar.mjs';
import { main } from '../../src/cli.mjs';
import { readTar } from '../tar-reader.mjs';

/** Extract `bytes` with the system tar and compare every file with `expected` (Map path -> Buffer). */
function extracts(bytes, expected) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tar-system-'));
  try {
    const out = path.join(dir, 'out');
    fs.writeFileSync(path.join(dir, 'a.tar'), bytes);
    fs.mkdirSync(out);
    execFileSync('tar', ['-xf', '../a.tar'], { cwd: out, env: { ...process.env, LC_ALL: 'C.UTF-8' }, stdio: ['ignore', 'pipe', 'pipe'] });
    const found = fs.readdirSync(out, { recursive: true }).map((p) => p.replace(/\\/g, '/')).filter((p) => fs.statSync(path.join(out, p)).isFile());
    assert.deepEqual(found.sort(), [...expected.keys()].sort());
    for (const [name, data] of expected) assert.ok(fs.readFileSync(path.join(out, name)).equals(data), name);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

test('tar extracts names of every kind and sizes around the block size', () => {
  const names = ['a.txt', 'deep/er/path with space (2).js', 'code/entity/Ünïcode 图表 🎮.js', `long/${'n'.repeat(100)}.txt`, `long/${'长'.repeat(60)}.txt`, 'empty.txt', 'x'.repeat(100)];
  const sizes = [1, 511, 512, 513, 20000, 0, 7];
  const files = names.map((p, i) => ({ path: p, data: Buffer.alloc(sizes[i], `${i}`) }));
  extracts(makeTar(files, { mtime: 1700000000 }), new Map(files.map((f) => [f.path, f.data])));
});

test('tar extracts what llm --tar writes', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tar-llm-'));
  try {
    const file = path.join(dir, 'a.tar');
    const code = main(['llm', path.join(casesDir, 'composites'), '--tar', file], { out: () => {}, err: () => {}, isTTY: false, env: {} });
    assert.equal(code, 0);
    const bytes = fs.readFileSync(file);
    extracts(bytes, readTar(bytes));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
