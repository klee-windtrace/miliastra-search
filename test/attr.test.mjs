// The `attr` mode: the settings and effects of unit statuses, as data and as text.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { main } from '../src/cli.mjs';
import { validate } from '../src/present/validate.mjs';
import { root } from './helpers.mjs';

const GIL = 'test/cases/attr/attr_status_fix2.gil', GIA = 'test/cases/attr/attr_status_fix2.gia';
function cli(args) {
  const prev = process.cwd(); process.chdir(root);
  let out = '', err = '';
  try { return { code: main(args, { out: (t) => { out += t; }, err: (t) => { err += t; }, isTTY: false, env: {} }), out, err }; }
  finally { process.chdir(prev); }
}
const report = JSON.parse(cli(['attr', GIL, '--format', 'json']).out);
const statuses = report.attr[0].statuses;
const byName = (name) => statuses.find((s) => s.name === name);
const effectsOf = (name) => new Map(byName(name).effects.map((e) => [e.title, e]));
const lines = cli(['attr', GIL, '--format', 'text']).out.split('\n');
/** The effects of a status as written: the last column of its line, one entry each. */
const written = (name) => lines.find((l) => new RegExp(`/(Effects|Types)/"${name}" `).test(l)).split(/ {2,}/).at(-1).split('; ');
/** The line of the status whose name starts with `<n>:`. */
const line = (n) => lines.find((l) => l.includes(`/"${n}:`));

test('attr: the report fits the schema and lists the statuses of the file', () => {
  const schema = JSON.parse(fs.readFileSync(path.join(root, 'schema', 'report.schema.json'), 'utf8'));
  assert.deepEqual(validate(report, schema), []);
  assert.equal(statuses.length, 37);
  assert.deepEqual(statuses.filter((s) => s.graph).map((s) => [s.name, s.graph.name]), [['19:0+Status Graph', 'Status Graph']]);
});

test('attr: each setting of a status is read', () => {
  const by = (prefix) => statuses.find((s) => s.name.startsWith(`${prefix}:`));
  const d = by('0');
  assert.deepEqual([d.duration, d.infinite, d.max_stacks, d.overlap_update, d.shared_duration, d.extended_duration, d.limit_extended, d.max_duration], [1, false, 1, true, false, 0, false, 1]);
  assert.deepEqual([d.stack_sources, d.record_applier, d.coexistence_limit, d.update_strategy, d.yields, d.replaces, d.effects], [true, true, 1, 'cannot_update', [], [], []]);
  assert.equal(by('1').max_stacks, 2);
  assert.equal(by('2').overlap_update, false);
  assert.equal(by('3').infinite, true);
  assert.equal(by('4').duration, 2);
  assert.equal(by('5').shared_duration, true);
  assert.equal(by('6').extended_duration, 1);
  assert.equal(by('7').limit_extended, true);
  assert.equal(by('8').max_duration, 2);
  assert.equal(by('9').stack_sources, false);
  assert.equal(by('10').coexistence_limit, 2);
  assert.deepEqual(['11', '12', '13'].map((n) => by(n).update_strategy), ['minimum_time_remaining', 'earliest_update_time', 'earliest_application_time']);
  assert.equal(by('14').record_applier, false);
  assert.deepEqual(by('16').yields.map((x) => x.name), [by('1').name, by('2').name]);
  assert.deepEqual(by('17').replaces.map((x) => x.name), [by('3').name, by('10').name, by('5').name]);
});

test('attr: property flags stand for the settings away from their default', () => {
  const flags = (n) => line(n).split(/ {2,}/).at(-2);
  assert.deepEqual(['0', '1', '2', '5', '6', '7', '8', '9', '10', '11', '14', '18'].map(flags), ['-', 'stack=2', 'no-upd', 'shared(ext=0.00)', 'shared(ext=1.00)',
    'shared(ext=1.00,max=1.00)', 'shared(ext=1.00,max=2.00)', 'no-mix(limit=1,no-update)', 'no-mix(limit=2,no-update)', 'no-mix(limit=1,min-time)', 'no-record',
    'stack=3 no-upd no-mix(limit=3,oldest-apply)']);
});

test('attr: status lists and filter graphs', () => {
  assert.match(line('18'), / Replace: "[^;]+", "[^;]+", "[^;]+"; Yield: "[^;]+", "[^;]+" /);
  assert.match(line('19'), / 'Status Graph' +1\.00s +- +- +-$/);
  assert.match(lines.find((l) => l.includes('/Effects/"C" ')), / Filters: 'F1', 'F2', 'F3', 'F4' +1\.00s /);
  assert.deepEqual(byName('C').filters.map((f) => f.graph.name), ['F1', 'F2', 'F3', 'F4']);
});

test('attr: Rich breaks the status, the lists and the filters into lines', () => {
  const rich = cli(['attr', GIL, '--format', 'html']).out;
  assert.match(rich, /Properties<\/span>\/<br>/);
  assert.match(rich, /<span class="keyword">Replace<\/span>:<br>/);
  assert.match(rich, /<span class="keyword">Filters<\/span>:<br>/);
  assert.match(rich, /<span class="effectName">Shield<\/span>/);
  assert.doesNotMatch(lines.join('\n'), /Filters:$/m);
});

test('attr: the options of a dropdown are numbered in the order of the editor', () => {
  // the value of each of these effects is its position in the dropdown, counted from 0
  const options = (status, title) => byName(status).effects.filter((e) => e.title === title).map((e) => [e.option.value, e.params[0].value.value]);
  const inOrder = (status, title, names) => assert.deepEqual(options(status, title), names.map((n, i) => [n, i]), title);
  const elements = ['Physical', 'Pyro', 'Hydro', 'Dendro', 'Electro', 'Cryo', 'Anemo', 'Geo'];
  inOrder('G', 'Bloom Reaction RES Adjustment Rate', ['Bloom', 'Burgeon', 'Hyperbloom']);
  inOrder('G', 'Elemental DMG Bonus Adjustment Rate', elements);
  inOrder('G', 'Elemental RES Adjustment Rate', elements);
  inOrder('H', 'Transformative Reaction DMG Bonus Adjustment Rate', ['Swirl: Pyro', 'Swirl: Cryo', 'Swirl: Hydro', 'Swirl: Electro', 'Superconduct',
    'Electro-Charged', 'Burning', 'Overloaded', 'Shatter', 'Bloom', 'Burgeon', 'Hyperbloom']);
  inOrder('I', 'Catalyze Reaction DMG Bonus Adjustment Rate', ['Aggravate', 'Spread']);
  assert.deepEqual(byName('H').effects.filter((e) => e.title === 'Elemental DMG Immunity').map((e) => e.option.value), elements);
});

test('attr: effects with edited values', () => {
  assert.deepEqual(written('A').slice(0, 5), ['Interrupt Intake Multiplier (1000)', 'Fall Efficiency Change Value (9000)', 'Fall DMG Adjustment Rate (9900)', 'Max HP Adjustment Rate (900)', 'Max HP Correction Value (9.99)']);
  assert.equal(byName('A').effects.length, 19);
  const b = written('B');
  for (const s of ['Damage Reduction Adjustment Rate (-150)', 'Super Jump (xz=3.33, y=4.44)', 'Monitor Movement Rate (speed <= 1.23, trigger_cd=4.56)',
    'Character Hidden (filter=\'F9\', mute_audio=true, hide_vfx=true)']) assert.ok(b.includes(s), s);
  assert.ok(written('I').includes('Move to designated location (Walk, x=1.11 key="Tag_X", z=2.22 key="Tag_Z", radius=3.33 key="Tag_R")'));
  assert.ok(written('I').includes('Character Hidden (mute_audio=false, hide_vfx=true)'));
  assert.ok(written('D').includes('Elemental Effects (Anemo, 777)'));
  const c = written('C');
  for (const s of ['Creation Invisible (filter=\'F1\')', 'Add Status to Status Display Area (control=1073741846 "Status Display Area")', 'Mount Special Effects (10020158, filter=\'F2\')',
    'Monitor Elemental Reactions (target=Owner, Wet+Shatter)', 'Shield (1157627905 "Shield")', 'Enable Outline Effect (color=1, filter=\'F3\')', 'Enable Transparency Effect (color=15, filter=\'F4\')']) assert.ok(c.includes(s), s);
  assert.ok(written('D').includes('DMG Taken Adjustment (tags="Tag2"+"Tag3", filter=\'F7\')'));
  const e = written('E');
  for (const s of ['Trigger Skill on Timer (skill=1098907649 "Custom Skill", interval=1.00 key="tag", slot=Skill 1: E, check_key=true, filter=\'F8\')',
    'Adjust Cooldown (group=1203765250 "Attribute Group_1", cooldown=6.66 key="t2")', 'Click to Release Skill (slot=Skill 2: Q, skill=1098907650 "Custom Skill_1")']) assert.ok(e.includes(s), s);
  assert.ok(written('F').includes('Fix Mini-Map Orientation (Setting, angle=359)'));
  assert.ok(written('F').includes('Overwrite Scan Tag Data (1161822209 "Scan Tag Template")'));
});

test('attr: untouched effects and dictionary variants', () => {
  assert.ok(written('A_Def').includes('Max HP Correction Value (0.00)'));
  assert.ok(written('C_Def').includes('Shield (none)'));
  assert.ok(written('E_Def').includes('Click to Release Skill (slot=Normal Attack, skill=none)'));
  const dyn = [...byName('Dyn_1').effects, ...byName('Dyn_2').effects];
  assert.equal(dyn.length, 30);
  assert.ok(dyn.every((e) => e.dynamic && e.title && e.params.at(-1).key));
  assert.deepEqual(dyn.map((e) => e.params.at(-1).key).sort(), Array.from({ length: 30 }, (_, i) => `d${i + 1}`).sort());
  assert.ok(statuses.every((s) => s.effects.every((e) => e.title)), 'every effect of the fixture is known');
});

test('attr: references and filters resolve', () => {
  const skill = effectsOf('E').get('Trigger Skill on Timer').params.find((p) => p.name === 'skill');
  assert.equal(skill.value.resource.name, 'Custom Skill');
  const filter = effectsOf('C').get('Creation Invisible').params[0];
  assert.deepEqual(filter.graph, { tag: null, name: 'F1' });
});

test('attr: a .gia holds the same statuses; --lang changes the database names; --search keeps matching lines', () => {
  const gia = JSON.parse(cli(['attr', GIA, '--format', 'json']).out).attr[0].statuses;
  assert.deepEqual(gia.map((s) => s.name).sort(), statuses.map((s) => s.name).sort());
  assert.deepEqual(gia.filter((s) => s.graph).map((s) => s.graph.name), ['Status Graph']);
  assert.match(cli(['attr', GIL, '--lang', 'CHS', '--format', 'text']).out, /target=Owner, 潮湿\+碎冰/);
  const hit = cli(['attr', GIL, '--search', 'Monitor Movement', '--format', 'text']);
  assert.equal(hit.code, 0);
  assert.equal(hit.out.trim().split('\n').length, 3);
});

test('attr: status filters are references of the file, and no other parameter is', () => {
  assert.doesNotMatch(cli(['dump', GIL, '--format', 'text']).out, /missing graph/);
});
