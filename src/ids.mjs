// The numbering of editable ids (see FORMAT.md, "Id numbers"): an id the editor shows and lets a person edit is a 32-bit number with bit 31 = 0, bit 30 = 1,
// bit 29 = 0, bits 22-28 the type, bits 16-21 the section of the shared creation mode and bits 0-15 a counter. The type has one table for configs and one for entities.

export const EDITOR_ID_MIN = 0x40000000, EDITOR_ID_MAX = 0x5fffffff;

/** Config types (bits 22-28 of a configuration id) by number. */
export const CONFIG_ID_TYPES = {
  0: 'Invalid', 1: 'Unit Status', 2: 'Client Node Graph', 4: 'Class', 5: 'Class Growth Curve', 6: 'Custom Skill', 7: 'Energy', 8: 'Normal Item / Equipment Item',
  10: 'Resource and Currency', 11: 'Item Inventory', 12: 'Equipment Type', 13: 'Equipment Tag', 14: 'Equipment Affix', 15: 'Shop Template', 19: 'Equipment Template',
  20: 'Shield', 21: 'Scan Template', 24: 'Paid DLC', 25: 'Free DLC', 26: 'Ambient Light Source', 27: 'Environment', 28: 'Creation Skill', 30: 'VFX Tool',
  31: 'Skill Attribute Group', 32: 'Skill Variable', 33: 'Reward DLC', 34: 'Stage Objective', 35: 'Custom Mini-Map', 36: 'Custom Mini-Map Image Resource', 37: 'Character Control Skill',
};
/** Entity types (bits 22-28 of an entity guid) by number. */
export const ENTITY_ID_TYPES = { 0: 'Invalid', 1: 'Object (prefab)', 2: 'Creation', 5: 'Stage' };

/** Whether a number has the shape of an editable id (bit 31 = 0, bit 30 = 1, bit 29 = 0). */
export const isEditorId = (v) => Number.isInteger(v) && v >= EDITOR_ID_MIN && v <= EDITOR_ID_MAX;

/** The type number of an editable id (bits 22-28). */
export const idTypeNumber = (v) => (v >>> 22) & 0x7f;

/** The name of the type of an editable id in the table of its id space (`'config'` or `'entity'`), or null when the table has none for that number. */
export const idTypeName = (space, v) => (space === 'entity' ? ENTITY_ID_TYPES : CONFIG_ID_TYPES)[idTypeNumber(v)] ?? null;
