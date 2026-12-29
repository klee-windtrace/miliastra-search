# Info

## File `assembly_pins.gil`

### File

| Property | Value |
| --- | --- |
| format | gil |
| detected\_by | header |
| file\_size | 68307 |
| container\_file\_type | gil |
| engine\_version | 7.1.0 |
| mode | beyond |
| level\_name | empty\_pins |
| node\_db\_version | 7.3.0 |
| stage\_id | 1073741855 |
| origin\_id | 1073741855 |
| created | 2026-10-16T16:55:21Z |

### Contents

| Property | Value |
| --- | --- |
| resources | 46 |
| graphs | 5 |
| nodes | 63 |
| composite\_bodies | 0 |
| declarations | 0 |
| structs | 0 |
| mounts | 0 |
| unresolved\_node\_types | 0 |

### Resources

| Class | Class id | Count | Size |
| --- | ---: | ---: | ---: |
| TERRAIN\_ENTITY | 5 | **1** | 3.56 kb (5.33%) |
| PRESET\_POINT | 6 | **1** | 0.04 kb (0.05%) |
| ENTITY\_NODE\_GRAPH | 9 | **1** | 1.61 kb (2.42%) |
| SKILL\_NODE\_GRAPH | 11 | **1** | 2.95 kb (4.43%) |
| CAMERA | 13 | **1** | 0.08 kb (0.12%) |
| UI\_CONTROL | 15 | **14** | 2.15 kb (3.22%) |
| CLASS | 17 | **1** | 1.66 kb (2.49%) |
| PLAYER\_TEMPLATE | 18 | **1** | 0.21 kb (0.31%) |
| CHARACTER\_TEMPLATE | 19 | **1** | 1.00 kb (1.51%) |
| INTERFACE\_LAYOUT | 20 | **6** | 0.82 kb (1.23%) |
| STATUS\_NODE\_GRAPH | 22 | **1** | 35.13 kb (52.67%) |
| ENVIRONMENT\_CONFIGURATION | 49 | **1** | 2.61 kb (3.91%) |
| CREATION\_STATUS\_DECISION\_GRAPH | 51 | **1** | 1.31 kb (1.97%) |
| CREATION\_STATUS\_GRAPH | 53 | **1** | 3.92 kb (5.88%) |
| GIL\_CHARACTER\_ENTITY | - | **1** | 1.02 kb (1.53%) |
| GIL\_GROWTH\_CURVE | - | **1** | 3.83 kb (5.74%) |
| GIL\_INVENTORY\_TEMPLATE | - | **1** | 0.05 kb (0.08%) |
| GIL\_LEVEL\_ENTITY | - | **1** | 0.19 kb (0.28%) |
| GIL\_PLAYER\_ENTITY | - | **9** | 1.98 kb (2.96%) |
| GIL\_RESPAWN\_POINT | - | **1** | 0.03 kb (0.05%) |

### Sections

| Section | Resources | Size | Description |
| --- | ---: | ---: | --- |
| root.2 | **0** | 0.01 kb (0.02%) | level name |
| root.4 | **2** | 1.21 kb (1.82%) | templates: prefabs, player and character templates, creation templates |
| root.5 | **11** | 3.19 kb (4.78%) | entities placed in the level, plus the stage, player and character entities |
| root.6 | **0** | 1.64 kb (2.46%) | folder index |
| root.7 | **1** | 3.56 kb (5.34%) | terrains |
| root.9 | **20** | 3.00 kb (4.50%) | UI: layouts and their controls |
| root.10.1 | **5** | 44.94 kb (67.37%) | node graphs (entity, status, class, item, skill, filter, creation graphs) |
| root.10.3 | **0** | 0.02 kb (0.03%) | composite palette: the folders of the composites |
| root.11.1 | **0** | 0.05 kb (0.08%) | level settings |
| root.11.2 | **0** | 0.18 kb (0.27%) | level settings |
| root.11.3 | **1** | 0.04 kb (0.05%) | respawn points |
| root.11.5 | **1** | 0.04 kb (0.06%) | preset points |
| root.11.6 | **0** | 0.02 kb (0.04%) | level settings |
| root.11.7 | **0** | 0.00 kb (0.01%) | level settings |
| root.11.8 | **0** | 0.01 kb (0.01%) | level settings |
| root.11.9 | **0** | 0.00 kb (0.01%) | level settings |
| root.14 | **0** | 0.08 kb (0.12%) |   |
| root.15 | **4** | 8.16 kb (12.23%) | configs: unit statuses, classes, skills, items and the like |
| root.18 | **1** | 0.08 kb (0.12%) | cameras |
| root.23 | **0** | 0.01 kb (0.01%) |   |
| root.25 | **0** | 0.16 kb (0.24%) | peripheral systems: score groups, achievements, leaderboards |
| root.29 | **0** | 0.06 kb (0.08%) | editor info |
| root.35 | **0** | 0.01 kb (0.02%) |   |
| root.36 | **0** | 0.06 kb (0.09%) | multi-language texts |
| root.38 | **0** | 0.01 kb (0.01%) |   |
| root.43 | **0** | 0.01 kb (0.01%) | engine version |
| root.46 | **0** | 0.02 kb (0.04%) |   |
| root.50 | **0** | 0.00 kb (0.01%) |   |

### Folders

| Folder | Graphs | Resources |
| --- | ---: | ---: |
| /(default)/ | **5** |   |

---

# Dump

## File `assembly_pins.gil`

### Graphs (5)

| Name | Class | Class id | Guid | Kind | Service | Nodes | Entry slot | Folder |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: | --- |
| '*New Node Graph*' | ENTITY\_NODE\_GRAPH | 9 | '`1073741825`' | 21001 | 20000 | **14** |   | /(default)/ |
| '<u>\<status\></u>*New Node Graph\_1*' | STATUS\_NODE\_GRAPH | 22 | '`1073741826`' | 21001 | 20003 | **11** |   | /(default)/ |
| '<u>\<skill\></u>*New Character Skill Node Graph*' | SKILL\_NODE\_GRAPH | 11 | '`1082130433`' | 21001 | 20002 | **15** | 1 | /(default)/ |
| '<u>\<creation\></u>*New Creation Status Node Graph*' | CREATION\_STATUS\_GRAPH | 53 | '`1082130435`' | 21001 | 20009 | **17** | 1 | /(default)/ |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | CREATION\_STATUS\_DECISION\_GRAPH | 51 | '`1082130434`' | 21001 | 20007 | **6** | 1 | /(default)/ |

### Resources (41)

| Name | Class | Class id | Guid | Section |
| --- | --- | ---: | --- | --- |
| "**Stage Entity**" | GIL\_LEVEL\_ENTITY | - | '`1094713345`' | root.5 |
| "**Default Template**" | PLAYER\_TEMPLATE | 18 | '`1086324737`' | root.4 |
| "**Default Template(Edit Character)**" | CHARACTER\_TEMPLATE | 19 | '`1090519041`' | root.4 |
| "**Custom Class**" | CLASS | 17 | '`1090519041`' | root.15 |
| "**Inventory Template**" | GIL\_INVENTORY\_TEMPLATE | - | '`1119879169`' | root.15 |
| "**Custom Camera**" | CAMERA | 13 | '`1073741825`' | root.18 |
| "**Terrain01**" | TERRAIN\_ENTITY | 5 | '`1073741825`' | root.7 |
| "**Default Layout**" | INTERFACE\_LAYOUT | 20 | '`1073741825`' | root.9 |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | 20 | '`1073741840`' | root.9 |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | 20 | '`1073741841`' | root.9 |
| "**ExclusiveEleGroupHierarchyRoot**" | INTERFACE\_LAYOUT | 20 | '`1073741842`' | root.9 |
| "**ClientUIRootHierarchyRoot**" | INTERFACE\_LAYOUT | 20 | '`1073741843`' | root.9 |
| "**ClientUIPrototypeHierarchyRoot**" | INTERFACE\_LAYOUT | 20 | '`1073741844`' | root.9 |
| "**Environment Configuration**" | ENVIRONMENT\_CONFIGURATION | 49 | '`1186988033`' | root.15 |
| "**Create Preset Point**" | PRESET\_POINT | 6 | '`1073741825`' | root.11.5 |
| "**Spawn Point1**" | GIL\_RESPAWN\_POINT | - | '`1073741825`' | root.11.3 |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | - | '`1086324737`' | root.5 |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | - | '`1086324738`' | root.5 |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | - | '`1086324739`' | root.5 |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | - | '`1086324740`' | root.5 |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | - | '`1086324741`' | root.5 |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | - | '`1086324742`' | root.5 |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | - | '`1086324743`' | root.5 |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | - | '`1086324744`' | root.5 |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | - | '`1086324745`' | root.5 |
| "**Default Template(Edit Character)**" | GIL\_CHARACTER\_ENTITY | - | '`1090519041`' | root.5 |
| "**Custom Growth Curve**" | GIL\_GROWTH\_CURVE | - | '`1094713345`' | root.15 |
| "**Mini-Map**" | UI\_CONTROL | 15 | '`1073741826`' | root.9 |
| "**Skill Area**" | UI\_CONTROL | 15 | '`1073741827`' | root.9 |
| "**Team Information**" | UI\_CONTROL | 15 | '`1073741828`' | root.9 |
| "**Character HP Bar**" | UI\_CONTROL | 15 | '`1073741829`' | root.9 |
| "**Joystick**" | UI\_CONTROL | 15 | '`1073741830`' | root.9 |
| "**Creation HP Bar**" | UI\_CONTROL | 15 | '`1073741831`' | root.9 |
| "**Exit Button**" | UI\_CONTROL | 15 | '`1073741832`' | root.9 |
| "**Voice-Over**" | UI\_CONTROL | 15 | '`1073741833`' | root.9 |
| "**Tab**" | UI\_CONTROL | 15 | '`1073741834`' | root.9 |
| "**Chat Button**" | UI\_CONTROL | 15 | '`1073741835`' | root.9 |
| "**Network Status**" | UI\_CONTROL | 15 | '`1073741836`' | root.9 |
| "**Struggle Button**" | UI\_CONTROL | 15 | '`1073741837`' | root.9 |
| "**Voice Chat Button**" | UI\_CONTROL | 15 | '`1073741838`' | root.9 |
| "**Voice Chat Hint Queue**" | UI\_CONTROL | 15 | '`1073741839`' | root.9 |

---

# Attr

## File `assembly_pins.gil`

### Statuses (0)

(none)

---

# Refs

Scanned 1 file:

- `assembly_pins.gil`

### `graph_variable` (6)

| graph\_variable | Type | Graph | get | set |
| --- | --- | --- | --- | --- |
| "**\<unset\>**" | *Bol* | '*New Node Graph*' | **3** | **0** |
| "**\<unset\>**" | *Cfg* | '*New Node Graph*' | **1** | **0** |
| "**\<unset\>**" | *Ety* | '*New Node Graph*' | **1** | **0** |
| "**\<unset\>**" | *Flt* | '*New Node Graph*' | **1** | **0** |
| "**\<unset\>**" | *Str* | '*New Node Graph*' | **1** | **0** |
| "**\<unset\>**" | *Vec* | '*New Node Graph*' | **2** | **0** |

### `literal_id` (1)

| literal\_id | Ref |
| --- | --- |
| "**Cfg:2**" | **1**<br>'*New Node Graph*' |

---

# Calls

## File `assembly_pins.gil`

### Signal calls (0)

(none)

### Composite calls (0)

(none)

---

# Warns

Scanned 1 file:

- `assembly_pins.gil`

### Findings

(no findings)

---

### Unused resources

| Resource | Guid | Name |
| --- | --- | --- |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*New Node Graph*' |
| STATUS\_NODE\_GRAPH | '`1073741826`' | '<u>\<status\></u>*New Node Graph\_1*' |
| SKILL\_NODE\_GRAPH | '`1082130433`' | '<u>\<skill\></u>*New Character Skill Node Graph*' |

---

### Limits

| Resource | Used / max |
| --- | ---: |
| PRESET\_POINT | 1/2000 |
| ENVIRONMENT\_CONFIGURATION | 1/50 |
| CLASS | 1/100 |
| TERRAIN\_ENTITY | 1/1200 |

---

#### Top graphs by node count

| Graph | Effective nodes |
| --- | ---: |
| '<u>\<creation\></u>*New Creation Status Node Graph*' | 17/3000 |
| '<u>\<skill\></u>*New Character Skill Node Graph*' | 15/3000 |
| '*New Node Graph*' | 14/3000 |
| '<u>\<status\></u>*New Node Graph\_1*' | 11/3000 |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | 6/3000 |
