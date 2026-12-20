// Shared creation files: .gilh, .gis and .gils, and the merge of the files of one stage into the equivalent .gil.
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import fs from 'node:fs';
import { parseBundle, parseSharedStage } from '../src/model.mjs';
import { NodeDb } from '../src/nodedb.mjs';
import { fileInfo } from '../src/info.mjs';
import { casesDir } from './helpers.mjs';
import { run } from './expected.mjs';

const db = new NodeDb();
const dir = path.join(casesDir, 'shared73');
const read = (...p) => fs.readFileSync(path.join(dir, ...p));
const stageFiles = (stage, id) => {
  const slices = path.join(dir, stage, 'beyond_level_slice');
  return fs.readdirSync(slices).map((n) => ({ file: n, bytes: fs.readFileSync(path.join(slices, n)) }));
};
const rel = (...p) => path.posix.join('test', 'cases', 'shared73', ...p);
const plainJson = (x) => JSON.stringify(x, (k, v) => (typeof v === 'bigint' ? String(v) : v));
const sig = (b) => plainJson(b.resources.map((r) => [r.className, r.name, r.guid, r.section, r.role ?? null]));

for (const [stage, id] of [['stage_a', '1073741919'], ['stage_b', '1074331650']]) {
  test(`shared creation: the merged files of ${id} hold the resources of its .gil`, () => {
    const gil = parseBundle(read(stage, `${id}.gil`), { file: `${id}.gil` });
    const merged = parseSharedStage(stageFiles(stage, id), { name: `${id}.gilh+gis` });
    assert.equal(merged.format, 'gil');
    assert.equal(merged.resources.length, gil.resources.length);
    assert.equal(sig(merged), sig(gil), 'same resources in the same order');
    assert.deepEqual(merged.level, gil.level, 'same stage metadata');
    assert.equal(merged.shared.parts.length, 65, 'the core file and the 64 section files');
    assert.equal(merged.shared.parts.filter((p) => p.section != null).reduce((n, p) => n + p.resources, 0) + merged.shared.parts[0].resources, gil.resources.length,
      'every resource lives in exactly one file');
  });

  test(`shared creation: a resource lives in the section its guid names (${id})`, () => {
    const merged = parseSharedStage(stageFiles(stage, id), { name: 'm' });
    const sections = fileInfo(merged, db).shared_creation.sections;
    for (const s of sections) assert.ok(s.section >= 1 && s.section <= 64);
    const slices = stageFiles(stage, id);
    for (const f of slices.filter((x) => x.file.endsWith('.gis'))) {
      const part = parseBundle(f.bytes, { file: f.file });
      const n = (parseBundle(f.bytes, { file: f.file }).shared.parts[0].section - 1);
      for (const r of part.resources) if (typeof r.guid === 'number' || /^\d+$/.test(String(r.guid))) {
        const g = Number(r.guid);
        if (g >= 0x40000000 && g < 0x50000000) assert.equal((g >>> 16) & 63, n, `${f.file}: ${r.name}`);
      }
    }
  });
}

test('shared creation: info of a core file, a section file and the settings', () => {
  const core = fileInfo(parseBundle(read('partial', '1073741918.gilh'), { file: '1073741918.gilh' }), db);
  assert.equal(core.format, 'gil'); assert.equal(core.container_file_type, 'gilh');
  assert.equal(core.shared_creation.role, 'core'); assert.equal(core.stage_id, 1073741918); assert.equal(core.origin_id, 1073741917);
  const sec = fileInfo(parseBundle(read('partial', '1073741918_1.gis'), { file: '1073741918_1.gis' }), db);
  assert.equal(sec.container_file_type, 'gis'); assert.equal(sec.shared_creation.role, 'section');
  assert.deepEqual(sec.shared_creation.parts.map((p) => [p.kind, p.section]), [['gis', 1]]);
  const set = parseBundle(read('partial', 'local_setting.gils'), { file: 'local_setting.gils' });
  assert.equal(set.format, 'gils'); assert.equal(set.resources.length, 0);
  const si = fileInfo(set, db);
  assert.equal(si.shared_creation.role, 'settings'); assert.equal(si.shared_creation.sections.length, 64);
  assert.equal(si.shared_creation.editing_section, 1); assert.equal(si.stage_id, 1073741918);
});

test('shared creation: the files of one stage given together are one report named after the stage; a .gils joins it', () => {
  const out = run(['info', rel('partial'), '--format', 'json']);
  const j = JSON.parse(out);
  assert.deepEqual(j.info.map((i) => i.file), ['1073741918.gilh+gis']);
  assert.equal(j.info[0].shared_creation.role, 'stage'); assert.equal(j.info[0].container_file_type, 'gilh+gis+gils');
  assert.equal(j.info[0].shared_creation.editing_section, 1);
  assert.equal(j.info[0].shared_creation.sections[0].name, 'Shared Creation Section_1');
});

test('shared creation: several stages in one run do not clash on the file names of their parts', () => {
  const out = run(['info', rel('stage_a'), rel('stage_b'), '--format', 'json']);
  const names = JSON.parse(out).info.map((i) => i.file);
  assert.deepEqual(names, ['1073741919.gil', '1073741919.gilh+gis', '1074331650.gil', '1074331650.gilh+gis']);
});

test('shared creation: a section file is a stage by its header, not by its content', () => {
  const b = parseBundle(read('partial', '1073741918_1.gis'), { file: 'x.gis' });
  assert.equal(b.format, 'gil'); assert.equal(b.formatDetectedBy, 'header');
});
