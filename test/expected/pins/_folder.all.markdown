# Info

## File `assembly_pins.gil`

## File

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

## Contents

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

### Resources by class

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

### Level sections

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

### Resource folders

| Folder | Graphs | Resources |
| --- | ---: | ---: |
| /(default)/ | **5** |   |

---

# Dump

## File `assembly_pins.gil`

## Graphs (5)

| Name | Class | Class id | Guid | Kind | Service | Nodes | Entry slot | Folder |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: | --- |
| '*New Node Graph*' | ENTITY\_NODE\_GRAPH | 9 | '`1073741825`' | 21001 | 20000 | **14** |   | /(default)/ |
| '<u>\<status\></u>*New Node Graph\_1*' | STATUS\_NODE\_GRAPH | 22 | '`1073741826`' | 21001 | 20003 | **11** |   | /(default)/ |
| '<u>\<skill\></u>*New Character Skill Node Graph*' | SKILL\_NODE\_GRAPH | 11 | '`1082130433`' | 21001 | 20002 | **15** | 1 | /(default)/ |
| '<u>\<creation\></u>*New Creation Status Node Graph*' | CREATION\_STATUS\_GRAPH | 53 | '`1082130435`' | 21001 | 20009 | **17** | 1 | /(default)/ |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | CREATION\_STATUS\_DECISION\_GRAPH | 51 | '`1082130434`' | 21001 | 20007 | **6** | 1 | /(default)/ |

## Resources (41)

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

# Refs

## Reference index

Scanned 1 file:

- `assembly_pins.gil`

## References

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

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (3)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0001 |   |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0001 | out(0) =\> *void* |

## Execution node calls (17)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Double\_Branch** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0004 | in(0) \<= *void*<br>Condition = false (default) | out(Yes) =\> *void*<br>out(No) =\> Tactic\_Ground\_Escape\$0003 |
| **Double\_Branch** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0005 | in(0) \<= Tactic\_Ground\_Escape\$0003<br>Condition = false (default) | out(Yes) =\> *void*<br>out(No) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0002 | in(0) \<= *void*<br>Control\_Expression = undefined (default)<br>valid\_pin\_list = undefined (default) | out(Default) =\> *void*<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0003 | in(0) \<= *void*<br>Control\_Expression = 0 (default)<br>valid\_pin\_list = \[\] (default) | out(Default) =\> *void*<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0004 | in(0) \<= *void*<br>Control\_Expression = "" (default)<br>valid\_pin\_list = \[\] (default) | out(Default) =\> *void*<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0005 | in(0) \<= Multiple\_Branches\$0006 out(Default), Multiple\_Branches\$0006 out(1), Multiple\_Branches\$0006 out(2), Multiple\_Branches\$0006 out(3), Multiple\_Branches\$0006 out(4), Multiple\_Branches\$0006 out(5), Multiple\_Branches\$0006 out(6), Multiple\_Branches\$0006 out(7), Multiple\_Branches\$0006 out(8), Multiple\_Branches\$0006 out(9), Multiple\_Branches\$0006 out(10)<br>Control\_Expression = 0 (default)<br>valid\_pin\_list = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0\] | out(Default) =\> *void*<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0006 | in(0) \<= *void*<br>Control\_Expression = 0<br>valid\_pin\_list = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0\] | out(Default) =\> Multiple\_Branches\$0005<br>out(1) =\> Multiple\_Branches\$0005<br>out(2) =\> Multiple\_Branches\$0005<br>out(3) =\> Multiple\_Branches\$0005<br>out(4) =\> Multiple\_Branches\$0005<br>out(5) =\> Multiple\_Branches\$0005<br>out(6) =\> Multiple\_Branches\$0005<br>out(7) =\> Multiple\_Branches\$0005<br>out(8) =\> Multiple\_Branches\$0005<br>out(9) =\> Multiple\_Branches\$0005<br>out(10) =\> Multiple\_Branches\$0005 |
| **Play\_Timed\_Effects** | **UNUSED** '*New Node Graph*' | \$0001 | in(0) \<= *void*<br>Special\_Effects\_Asset = null (default)<br>Target\_Entity = null (default)<br>Attachment\_Point\_Name = "" (default)<br>Move\_With\_the\_Target = true (default)<br>Rotate\_With\_the\_Target = true (default)<br>Location\_Offset = *Vec*(0, 0, 0) (default)<br>Rotation\_Offset = *Vec*(0, 0, 0) (default)<br>Zoom\_Multiplier = 0.00 (default)<br>Play\_Built\_In\_Sound\_Effect = true (default) | out(0) =\> *void* |
| **Play\_Timed\_Effects** | **UNUSED** '*New Node Graph*' | \$0002 | in(0) \<= *void*<br>Special\_Effects\_Asset = 2<br>Target\_Entity = null (default)<br>Attachment\_Point\_Name = "`GI_RootNode`"<br>Move\_With\_the\_Target = false<br>Rotate\_With\_the\_Target = false<br>Location\_Offset = *Vec*(0, 0, 0)<br>Rotation\_Offset = *Vec*(1, 1, 1)<br>Zoom\_Multiplier = 2.00<br>Play\_Built\_In\_Sound\_Effect = false | out(0) =\> *void* |
| **Play\_Timed\_Effects** | **UNUSED** '*New Node Graph*' | \$0003 | in(0) \<= Settle\_Stage\$0004<br>Special\_Effects\_Asset \<= Get\_Node\_Graph\_Variable\$0009<br>Target\_Entity \<= Get\_Node\_Graph\_Variable\$0012<br>Attachment\_Point\_Name \<= Get\_Node\_Graph\_Variable\$0010<br>Move\_With\_the\_Target \<= Get\_Node\_Graph\_Variable\$0011<br>Rotate\_With\_the\_Target \<= Get\_Node\_Graph\_Variable\$0013<br>Location\_Offset \<= Get\_Node\_Graph\_Variable\$0014<br>Rotation\_Offset \<= Get\_Node\_Graph\_Variable\$0015<br>Zoom\_Multiplier \<= Get\_Node\_Graph\_Variable\$0016<br>Play\_Built\_In\_Sound\_Effect \<= Get\_Node\_Graph\_Variable\$0017 | out(0) =\> Settle\_Stage\$0005 |
| **Settle\_Stage** | **UNUSED** '*New Node Graph*' | \$0004 | in(0) \<= *void*<br>Success = false (default) | out(0) =\> Play\_Timed\_Effects\$0003 |
| **Settle\_Stage** | **UNUSED** '*New Node Graph*' | \$0005 | in(0) \<= Play\_Timed\_Effects\$0003<br>Success = false (default) | out(0) =\> *void* |
| **Tactic\_Ground\_Escape** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0002 | in(0) \<= *void*<br>Execute = true (default)<br>Escape\_Trigger\_Distance = 0.00 (default)<br>Movement\_Speed = *Enum*(Walk) (default)<br>Maximum\_Escape\_Angle = 0.00 (default)<br>Minimum\_Escape\_Segments = 0 (default)<br>Maximum\_Escape\_Segments = 0 (default)<br>Minimum\_Escape\_Distance = 0.00 (default)<br>Maximum\_Escape\_Distance = 0.00 (default)<br>Escape\_Trigger\_CD = 1.00 (default)<br>Clear\_aggro\_and\_cancel\_tactic\_after\_countdown = 0.00 (default)<br>Whether\_restricted\_by\_territory = true (default)<br>Tactical\_Context = "" (default)<br>Can\_skill\_be\_interrupted = false (default) | out(Failed\_Execution) =\> *void* |
| **Tactic\_Ground\_Escape** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0003 | in(0) \<= Double\_Branch\$0004 out(No)<br>Execute \<= Equal\$0007<br>Escape\_Trigger\_Distance \<= Addition\$0008<br>Movement\_Speed = *Enum*(Run)<br>Maximum\_Escape\_Angle \<= Addition\$0009<br>Minimum\_Escape\_Segments \<= Addition\$0010<br>Maximum\_Escape\_Segments \<= Addition\$0011<br>Minimum\_Escape\_Distance \<= Addition\$0012<br>Maximum\_Escape\_Distance \<= Addition\$0013<br>Escape\_Trigger\_CD \<= Addition\$0014<br>Clear\_aggro\_and\_cancel\_tactic\_after\_countdown \<= Addition\$0015<br>Whether\_restricted\_by\_territory \<= Equal\$0016<br>Tactical\_Context = "` `"<br>Can\_skill\_be\_interrupted \<= Equal\$0017 | out(Failed\_Execution) =\> Double\_Branch\$0005 |
| **Tactic\_Ground\_Escape** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0006 | in(0) \<= *void*<br>Execute = false<br>Escape\_Trigger\_Distance = 1.00<br>Movement\_Speed = *Enum*(Run)<br>Maximum\_Escape\_Angle = 2.00<br>Minimum\_Escape\_Segments = 3<br>Maximum\_Escape\_Segments = 4<br>Minimum\_Escape\_Distance = 5.00<br>Maximum\_Escape\_Distance = 6.00<br>Escape\_Trigger\_CD = 7.00<br>Clear\_aggro\_and\_cancel\_tactic\_after\_countdown = 8.00<br>Whether\_restricted\_by\_territory = false<br>Tactical\_Context = "`9`"<br>Can\_skill\_be\_interrupted = true | out(Failed\_Execution) =\> *void* |
| **Taunt\_Target** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0013 | in(0) \<= *void*<br>Taunter\_Entity = null (default)<br>Target\_Entity = null (default) | out(0) =\> *void* |
| **Taunt\_Target** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0014 | in(0) \<= *void*<br>Taunter\_Entity \<= Get\_Self\_Entity\$0015<br>Target\_Entity \<= Get\_Self\_Entity\$0016 | out(0) =\> *void* |

## Data node reads (43)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0008 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0009 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0010 | \_1 = 0 (default)<br>\_2 = 0 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0011 | \_1 = 0 (default)<br>\_2 = 0 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0012 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0013 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0014 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0015 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0013 | \_0 = 0 (default)<br>\_1 = 0 (default) | used: Result |
| **Assembly\_Dictionary** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0002 | Key\_0 = undefined (default)<br>Value\_0 = undefined (default) | dropped: Dictionary |
| **Assembly\_Dictionary** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0004 | Key\_0 = 0 (default)<br>Value\_0 = 0 (default) | dropped: Dictionary |
| **Assembly\_Dictionary** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0005 | Key\_0 = 0 (default)<br>Value\_0 = 0 (default)<br>Key\_1 = 0 (default)<br>Value\_1 = 0 (default)<br>Key\_2 = 0 (default)<br>Value\_2 = 0 (default)<br>Key\_3 = 0 (default)<br>Value\_3 = 0 (default)<br>Key\_4 = 0 (default)<br>Value\_4 = 0 (default)<br>Key\_5 = 0 (default)<br>Value\_5 = 0 (default) | dropped: Dictionary |
| **Assembly\_Dictionary** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0007 | Key\_0 = 0<br>Value\_0 = 0<br>Key\_1 = 1<br>Value\_1 = 1<br>Key\_2 = 2<br>Value\_2 = 2<br>Key\_3 = 3<br>Value\_3 = 3<br>Key\_4 = 4<br>Value\_4 = 4<br>Key\_5 = 5<br>Value\_5 = 5 | dropped: Dictionary |
| **Assembly\_Dictionary** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0012 | Key\_0 \<= Addition\$0013<br>Value\_0 \<= Addition\$0013<br>Key\_1 \<= Addition\$0013<br>Value\_1 \<= Addition\$0013<br>Key\_2 \<= Addition\$0013<br>Value\_2 \<= Addition\$0013<br>Key\_3 \<= Addition\$0013<br>Value\_3 \<= Addition\$0013<br>Key\_4 \<= Addition\$0013<br>Value\_4 \<= Addition\$0013<br>Key\_5 \<= Addition\$0013<br>Value\_5 \<= Addition\$0013 | dropped: Dictionary |
| **Assembly\_List** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0001 | \_0 = undefined (default) | dropped: List |
| **Assembly\_List** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0003 | \_0 = 0 (default) | dropped: List |
| **Assembly\_List** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0006 | \_0 = 0 (default)<br>\_1 = 0 (default)<br>\_2 = 0 (default)<br>\_3 = 0 (default)<br>\_4 = 0 (default)<br>\_5 = 0 (default) | dropped: List |
| **Assembly\_List** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0008 | \_0 = 0<br>\_1 = 1<br>\_2 = 2<br>\_3 = 3<br>\_4 = 4<br>\_5 = 5 | dropped: List |
| **Assembly\_List** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0011 | \_0 \<= Addition\$0013<br>\_1 \<= Addition\$0013<br>\_2 \<= Addition\$0013<br>\_3 \<= Addition\$0013<br>\_4 \<= Addition\$0013<br>\_5 \<= Addition\$0013 | dropped: List |
| **Equal** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0007 | \_1 = undefined (default)<br>\_2 = undefined (default) | used: Result |
| **Equal** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0016 | \_1 = undefined (default)<br>\_2 = undefined (default) | used: Result |
| **Equal** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0017 | \_1 = undefined (default)<br>\_2 = undefined (default) | used: Result |
| **Get\_Entity\_Type\_List** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0011 | Count = 1 (default)<br>\_0 = *Enum*(No \| Default \| None) (default) | used: List |
| **Get\_Local\_Variable** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0005 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Local\_Variable** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0006 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Local\_Variable** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0007 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Local\_Variable** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0010 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0009 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0010 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0011 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0012 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0013 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0014 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0015 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0016 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0017 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Ray\_Detection\_Result** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0002 | Detect\_Initiator\_Entity = null (default)<br>Launch\_Location = *Vec*(0, 0, 0) (default)<br>Launch\_Direction = *Vec*(0, 0, 0) (default)<br>Max\_Ray\_Length = 0.00 (default)<br>Faction\_Filter = *Enum*(No \| Default \| None) (default)<br>Entity\_Type\_Filter = \[\] (default)<br>Hit\_Layer\_Filter = \[\] (default) | dropped: On\_Hit\_Location, On\_Hit\_Entity |
| **Get\_Ray\_Detection\_Result** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0003 | Detect\_Initiator\_Entity = null (default)<br>Launch\_Location = *Vec*(0, 0, 0)<br>Launch\_Direction = *Vec*(1, 1, 1)<br>Max\_Ray\_Length = 2.00<br>Faction\_Filter = *Enum*(All)<br>Entity\_Type\_Filter = \[\] (default)<br>Hit\_Layer\_Filter = \[\] (default) | dropped: On\_Hit\_Location, On\_Hit\_Entity |
| **Get\_Ray\_Detection\_Result** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0009 | Detect\_Initiator\_Entity \<= Get\_Local\_Variable\$0005<br>Launch\_Location \<= Get\_Local\_Variable\$0006<br>Launch\_Direction \<= Get\_Local\_Variable\$0007<br>Max\_Ray\_Length \<= Get\_Local\_Variable\$0010<br>Faction\_Filter = *Enum*(Don't Find Target)<br>Entity\_Type\_Filter \<= Get\_Entity\_Type\_List\$0011<br>Hit\_Layer\_Filter \<= Get\_Ray\_Filter\_Type\_List\$0012 | dropped: On\_Hit\_Location, On\_Hit\_Entity |
| **Get\_Ray\_Filter\_Type\_List** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0012 | Count = 0 (default)<br>\_0 = *Enum*(No \| Default \| None) (default)<br>\_1 = *Enum*(No \| Default \| None) (default)<br>\_2 = *Enum*(No \| Default \| None) (default)<br>\_3 = *Enum*(No \| Default \| None) (default)<br>\_4 = *Enum*(No \| Default \| None) (default)<br>\_5 = *Enum*(No \| Default \| None) (default)<br>\_6 = *Enum*(No \| Default \| None) (default)<br>\_7 = *Enum*(No \| Default \| None) (default)<br>\_8 = *Enum*(No \| Default \| None) (default)<br>\_9 = *Enum*(No \| Default \| None) (default) | used: List |
| **Get\_Self\_Entity** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0015 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0016 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0017 |   | dropped: Self\_Entity |

---

# Warns

## Warnings and limits

Scanned 1 file:

- `assembly_pins.gil`

## Findings

(no findings)

---

## Unused resources

| Resource | Guid | Name |
| --- | --- | --- |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*New Node Graph*' |
| STATUS\_NODE\_GRAPH | '`1073741826`' | '<u>\<status\></u>*New Node Graph\_1*' |
| SKILL\_NODE\_GRAPH | '`1082130433`' | '<u>\<skill\></u>*New Character Skill Node Graph*' |

---

## Limits

| Resource | Used / max |
| --- | ---: |
| PRESET\_POINT | 1/2000 |
| ENVIRONMENT\_CONFIGURATION | 1/50 |
| CLASS | 1/100 |
| TERRAIN\_ENTITY | 1/1200 |

---

## Top graphs by node count

| Graph | Effective nodes |
| --- | ---: |
| '<u>\<creation\></u>*New Creation Status Node Graph*' | 17/3000 |
| '<u>\<skill\></u>*New Character Skill Node Graph*' | 15/3000 |
| '*New Node Graph*' | 14/3000 |
| '<u>\<status\></u>*New Node Graph\_1*' | 11/3000 |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | 6/3000 |
