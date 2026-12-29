// The `info` mode: what the file itself says about itself, independent of the node graphs' contents.
//   fileInfo(bundle, db)  -> plain data object: one item of `info` in the info report (see JSON.md)
// Covered here and nowhere else: container facts (format and how it was detected, size), engine version / mode / names,
// the export tag, how many resources of which class there are, how a .gil is laid out in sections and folders.
// The graph contents themselves are `dump`/`code`, the cross-references `refs`, the lint results `warns`.
import { analyzeBundle } from './analyze.mjs';
import { FILE_TYPES } from './container.mjs';
import { folderLabel } from './model.mjs';

export const modeName = (bundle) => (bundle.modeFlag == null ? 'beyond' : bundle.modeFlag === 1 ? 'classic' : `mode#${bundle.modeFlag}`);

// What each level section of a .gil holds (see gil.mjs / FORMAT.md; the numbers are the root fields of the file).
export const SECTION_DESCRIPTIONS = {
  'root.2': 'level name',
  'root.6': 'folder index',
  'root.8': 'prefab editing area: open prefab drafts and their instances',
  'root.10.3': 'composite palette: the folders of the composites',
  'root.10.5': 'signal table',
  'root.11': 'level settings',
  'root.16': 'config drafts: the editor\'s working copy of configs of root.15; unsaved edits exist only here',
  'root.22': 'component names',
  'root.25': 'peripheral systems: score groups, achievements, leaderboards',
  'root.29': 'editor info',
  'root.36': 'multi-language texts',
  'root.43': 'engine version',
  'root.4': 'templates: prefabs, player and character templates, creation templates',
  'root.5': 'entities placed in the level, plus the stage, player and character entities',
  'root.7': 'terrains',
  'root.9': 'UI: layouts and their controls',
  'root.10.1': 'node graphs (entity, status, class, item, skill, filter, creation graphs)',
  'root.10.2': 'node declarations: signals and composite declarations',
  'root.10.4': 'composite bodies: the graphs inside composite nodes',
  'root.10.6': 'struct definitions',
  'root.11.3': 'respawn points',
  'root.11.5': 'preset points',
  'root.12': 'global timers',
  'root.15': 'configs: unit statuses, classes, skills, items and the like',
  'root.18': 'cameras',
  'root.30': 'unit tags',
  'root.31': 'save data: in-game saves',
  'root.54': 'mirrored saves',
  'root.55': 'player notifications',
  'root.32': 'paths',
  'root.33': 'deployment groups',
  'root.44.1': 'scene templates, first list',
  'root.44.2': 'scene templates, second list',
};

const countBy = (items, keyOf) => { const m = new Map(); for (const x of items) { const k = keyOf(x); m.set(k, (m.get(k) || 0) + 1); } return m; };

/** One row per raw section of a level, in the order of the root fields, with the number of resources listed from it. */
function sectionRows(bundle) {
  const counts = countBy(bundle.resources, (r) => r.section);
  return bundle.sections.map(({ section, size }) => ({
    section, count: counts.get(section) ?? 0, size,
    description: SECTION_DESCRIPTIONS[section] ?? SECTION_DESCRIPTIONS[section.replace(/(root\.\d+)\.\d+$/, '$1')] ?? null,
  })).sort((a, b) => a.section.localeCompare(b.section, undefined, { numeric: true }));
}

/**
 * What `info` reports about one decoded file. Every key is present: a fact that does not apply to this kind of file (the level name of a
 * .gia, the sections of a .gil, ...) is null. The export tag is in the data only with `showTag`; otherwise `export_tag` is null, as for a .gil.
 */
export function fileInfo(bundle, db, { showTag = false, analysis = null } = {}) {
  const { graphs, mounts, R } = analysis ?? analyzeBundle(bundle, db);
  const isGil = bundle.format === 'gil';
  const res = bundle.resources;
  const kinds = countBy(res, (r) => r.kind);
  // one row per resource class, in class-id order (unknown classes last); `size` sums the records of its resources
  const classKey = (r) => `${r.classId ?? ''}\0${r.className}`;
  const classSizes = new Map();
  for (const r of res) classSizes.set(classKey(r), (classSizes.get(classKey(r)) || 0) + r.size);
  const classes = [...countBy(res, classKey)].map(([k, count]) => {
    const [id, name] = k.split('\0'); return { class_name: name, class_id: id === '' ? null : Number(id), count, size: classSizes.get(k) };
  }).sort((a, b) => (a.class_id ?? 1e9) - (b.class_id ?? 1e9) || a.class_name.localeCompare(b.class_name));
  // the editor's resource folders (graphs, composites, prefabs, statuses, skills, ... are filed in them), with the number of graphs and of
  // other resources in each, in the order the resources are listed. Folders of different resource types that share a name are counted together.
  const filed = res.filter((r) => folderLabel(r) != null);
  const sh = bundle.shared;
  return {
    file: bundle.file,
    format: bundle.format,
    detected_by: bundle.formatDetectedBy,
    file_size: bundle.fileSize,
    container_file_type: sh ? [...new Set(sh.parts.map((p) => p.kind))].join('+') : FILE_TYPES[bundle.header?.fileType] ?? null,
    engine_version: bundle.engineVersion,
    mode: modeName(bundle),
    level_name: isGil ? bundle.level.name ?? null : null,
    stage_id: bundle.level?.stageId ?? null,
    origin_id: bundle.level?.originId ?? null,
    created: bundle.level?.created != null ? new Date(bundle.level.created * 1000).toISOString().replace(/\.\d+Z$/, 'Z') : null,
    shared_creation: sharedInfo(bundle),
    export_name: isGil ? null : bundle.exportTag.name ?? null,
    node_db_version: db.version ?? null,
    resources: res.length,
    primary: isGil ? null : res.filter((r) => r.role === 'primary').length,
    dependencies: isGil ? null : res.filter((r) => r.role === 'dependency').length,
    graphs: graphs.length,
    nodes: graphs.reduce((n, r) => n + r.graph.nodes.length, 0),
    composite_bodies: graphs.filter((r) => r.graph.kind === 21002).length,
    declarations: kinds.get('interface') || 0,
    structs: kinds.get('struct') || 0,
    mounts: mounts.length,
    unresolved_node_types: R.unresolved.size,
    container_warnings: bundle.warnings,
    export_tag: isGil || !showTag ? null : { raw: bundle.exportTag.raw ?? null, uid: bundle.exportTag.uid ?? null, time: bundle.exportTag.time ?? null, file_id: bundle.exportTag.fileId ?? null },
    classes,
    sections: isGil ? sectionRows(bundle) : null,
    folders: isGil ? [...countBy(filed, folderLabel)].map(([name, total]) => { const graphs = filed.filter((r) => r.kind === 'graph' && folderLabel(r) === name).length; return { name, graphs, resources: total - graphs }; }) : null,
  };
}

/**
 * What a shared-creation stage is made of, or null for a file that is not (a standard stage, a .gia). `role`: `stage` (the merged files of a stage),
 * `gil` (a .gil of a shared stage), `core` (a .gilh), `section` (one .gis), `settings` (a .gils). `parts` lists the files with the resources each holds on its own. `sections` has one
 * row per section the settings list, or per section file otherwise; `ownership` and `category` are raw flag values of the settings. `editing_section` is
 * the section being edited (null without settings). Sections are numbered as in the file names (1 to 64).
 */
function sharedInfo(bundle) {
  const sh = bundle.shared;
  if (!sh) return bundle.level?.sharedCreation ? { role: 'gil', parts: [], editing_section: null, sections: [] } : null;
  const counts = new Map(sh.parts.filter((p) => p.section != null).map((p) => [p.section, p.resources]));
  const sections = sh.settings
    ? sh.settings.sections.map((x) => ({ section: x.section, name: x.name, used: x.used, ownership: x.flag_3, category: x.category, resources: counts.get(x.section) ?? null }))
    : [...counts].map(([section, resources]) => ({ section, name: null, used: null, ownership: null, category: null, resources }));
  return {
    role: sh.role,
    parts: sh.parts.map((p) => ({ file: p.file, kind: p.kind, section: p.section, resources: p.kind === 'gils' ? null : p.resources })),
    editing_section: sh.settings?.editing ?? null,
    sections,
  };
}
