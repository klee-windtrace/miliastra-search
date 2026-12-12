# File `filters_a.gil`

## Graphs (20)

| Name | Class | Guid | Nodes | Folder |
| --- | --- | --- | ---: | --- |
| '<u>\<filter\></u>*Bubble\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130439`' | **1** | /(default)/ |
| '<u>\<filter\></u>*CharDis\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130453`' | **1** | /(default)/ |
| '<u>\<filter\></u>*CreaDis\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130452`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Hit\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130444`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Loot\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130443`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Nameplate\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130440`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Proj\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130447`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Scan\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130435`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Tab\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130433`' | **1** | /(default)/ |
| '<u>\<filter\></u>*VFX\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130448`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Bubble\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130438`' | **1** | /(default)/ |
| '<u>\<filter\></u>*CharDis\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130450`' | **1** | /(default)/ |
| '<u>\<filter\></u>*CreaDis\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130451`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Hit\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130445`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Loot\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130442`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Nameplate\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130441`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Proj\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130446`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Scan\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130436`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Tab\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130434`' | **1** | /(default)/ |
| '<u>\<filter\></u>*VFX\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130449`' | **1** | /(default)/ |

## Resources (61)

| Name | Class | Guid | Parent | Folder | Mounted graphs |
| --- | --- | --- | --- | --- | --- |
| "**Stage Entity**" | GIL\_LEVEL\_ENTITY | '`1094713345`' |   |   |   |
| "**Default Template**" | PLAYER\_TEMPLATE | '`1086324737`' |   |   |   |
| "**Default Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519041`' |   |   |   |
| "**Custom Class**" | CLASS | '`1090519041`' |   |   |   |
| "**Proj1**" | PROJECTILE | '`1077936140`' |   |   |   |
| "**Proj2**" | PROJECTILE | '`1077936141`' |   |   | filter: '<u>\<filter\></u>*Proj\_Bool*' |
| "**Proj3**" | PROJECTILE | '`1077936142`' |   |   | filter: '<u>\<filter\></u>*Proj\_Int*' |
| "**Inventory Template**" | GIL\_INVENTORY\_TEMPLATE | '`1119879169`' |   |   |   |
| "**Scan1**" | SCAN\_TAG | '`1161822209`' |   |   |   |
| "**Scan2**" | SCAN\_TAG | '`1161822210`' |   |   | filter: '<u>\<filter\></u>*Scan\_Bool*' |
| "**Scan3**" | SCAN\_TAG | '`1161822211`' |   |   | filter: '<u>\<filter\></u>*Scan\_Int*' |
| "**Custom Camera**" | CAMERA | '`1073741825`' |   |   |   |
| "**Tab**" | OBJECT | '`1077936129`' | (entities: **0**) | /(default)/ | filter: '<u>\<filter\></u>*Tab\_Bool*'<br>filter: '<u>\<filter\></u>*Tab\_Int*' |
| "**Nothing**" | OBJECT | '`1077936130`' | (entities: **0**) | /(default)/ |   |
| "**Scan**" | OBJECT | '`1077936131`' | (entities: **0**) | /(default)/ |   |
| "**Bubble**" | OBJECT | '`1077936132`' | (entities: **0**) | /(default)/ | filter: '<u>\<filter\></u>*Bubble\_Int*'<br>filter: '<u>\<filter\></u>*Bubble\_Bool*' |
| "**Nameplate**" | OBJECT | '`1077936133`' | (entities: **0**) | /(default)/ | filter: '<u>\<filter\></u>*Nameplate\_Int*'<br>filter: '<u>\<filter\></u>*Nameplate\_Bool*' |
| "**Hit1**" | OBJECT | '`1077936137`' | (entities: **0**) | /(default)/ |   |
| "**Hit2**" | OBJECT | '`1077936138`' | (entities: **0**) | /(default)/ | filter: '<u>\<filter\></u>*Hit\_Bool*' |
| "**Hit3**" | OBJECT | '`1077936139`' | (entities: **0**) | /(default)/ | filter: '<u>\<filter\></u>*Hit\_Int*' |
| "**VFX**" | OBJECT | '`1077936143`' | (entities: **0**) | /(default)/ | filter: '<u>\<filter\></u>*VFX\_Bool*'<br>filter: '<u>\<filter\></u>*VFX\_Int*' |
| "**Disruptor**" | OBJECT | '`1077936144`' | (entities: **0**) | /(default)/ | filter: '<u>\<filter\></u>*CreaDis\_Int*'<br>filter: '<u>\<filter\></u>*CreaDis\_Bool*'<br>filter: '<u>\<filter\></u>*CharDis\_Int*'<br>filter: '<u>\<filter\></u>*CharDis\_Bool*' |
| "**Loot1**" | OBJECT | '`1077936134`' | (entities: **0**) |   |   |
| "**Loot2**" | OBJECT | '`1077936135`' | (entities: **0**) |   | filter: '<u>\<filter\></u>*Loot\_Bool*' |
| "**Loot3**" | OBJECT | '`1077936136`' | (entities: **0**) |   | filter: '<u>\<filter\></u>*Loot\_Int*' |
| "**Name**" | OBJECT\_ENTITY | '`1077936146`' | (20001010) |   | filter: '<u>\<filter\></u>*Nameplate\_Int*'<br>filter: '<u>\<filter\></u>*Nameplate\_Bool*' |
| "**Terrain01**" | TERRAIN\_ENTITY | '`1073741825`' |   |   |   |
| "**Default Layout**" | INTERFACE\_LAYOUT | '`1073741825`' |   |   |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741840`' |   |   |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741841`' |   |   |   |
| "**ExclusiveEleGroupHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741842`' |   |   |   |
| "**ClientUIRootHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741843`' |   |   |   |
| "**ClientUIPrototypeHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741844`' |   |   |   |
| "**Environment Configuration**" | ENVIRONMENT\_CONFIGURATION | '`1186988033`' |   |   |   |
| "**Create Preset Point**" | PRESET\_POINT | '`1073741825`' |   |   |   |
| "**Spawn Point1**" | GIL\_RESPAWN\_POINT | '`1073741825`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324737`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324738`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324739`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324740`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324741`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324742`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324743`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324744`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324745`' |   |   |   |
| "**Default Template(Edit Character)**" | GIL\_CHARACTER\_ENTITY | '`1090519041`' |   |   |   |
| "**Custom Growth Curve**" | GIL\_GROWTH\_CURVE | '`1094713345`' |   |   |   |
| "**Mini-Map**" | UI\_CONTROL | '`1073741826`' |   |   |   |
| "**Skill Area**" | UI\_CONTROL | '`1073741827`' |   |   |   |
| "**Team Information**" | UI\_CONTROL | '`1073741828`' |   |   |   |
| "**Character HP Bar**" | UI\_CONTROL | '`1073741829`' |   |   |   |
| "**Joystick**" | UI\_CONTROL | '`1073741830`' |   |   |   |
| "**Creation HP Bar**" | UI\_CONTROL | '`1073741831`' |   |   |   |
| "**Exit Button**" | UI\_CONTROL | '`1073741832`' |   |   |   |
| "**Voice-Over**" | UI\_CONTROL | '`1073741833`' |   |   |   |
| "**Tab**" | UI\_CONTROL | '`1073741834`' |   |   |   |
| "**Chat Button**" | UI\_CONTROL | '`1073741835`' |   |   |   |
| "**Network Status**" | UI\_CONTROL | '`1073741836`' |   |   |   |
| "**Struggle Button**" | UI\_CONTROL | '`1073741837`' |   |   |   |
| "**Voice Chat Button**" | UI\_CONTROL | '`1073741838`' |   |   |   |
| "**Voice Chat Hint Queue**" | UI\_CONTROL | '`1073741839`' |   |   |   |

# File `filters_b.gia`

## Graphs (11)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '<u>\<filter\></u>*Attack DMG Adjustment*' | BOOLEAN\_FILTER\_GRAPH | '`1082130461`' | **1** |
| '<u>\<filter\></u>*Character Hidden*' | BOOLEAN\_FILTER\_GRAPH | '`1082130458`' | **1** |
| '<u>\<filter\></u>*Creation Invisible*' | BOOLEAN\_FILTER\_GRAPH | '`1082130456`' | **1** |
| '<u>\<filter\></u>*DMG Taken Adjustment*' | BOOLEAN\_FILTER\_GRAPH | '`1082130462`' | **1** |
| '<u>\<filter\></u>*Enable Outline Effect*' | BOOLEAN\_FILTER\_GRAPH | '`1082130459`' | **1** |
| '<u>\<filter\></u>*Enable Transparency Effect*' | BOOLEAN\_FILTER\_GRAPH | '`1082130460`' | **1** |
| '<u>\<filter\></u>*Looped\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130455`' | **1** |
| '<u>\<filter\></u>*Object Invisible*' | BOOLEAN\_FILTER\_GRAPH | '`1082130457`' | **1** |
| '<u>\<filter\></u>*Scan\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130435`' | **1** |
| '<u>\<filter\></u>*Timed\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130454`' | **1** |
| '<u>\<filter\></u>*Scan\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130436`' | **1** |

## Resources (8)

| Name | Class | Guid | Mounted graphs |
| --- | --- | --- | --- |
| "**Status\_Crea**" | UNIT\_STATUS | '`1077936129`' | filter: '<u>\<filter\></u>*Creation Invisible*'<br>filter: '<u>\<filter\></u>*Enable Outline Effect*'<br>filter: '<u>\<filter\></u>*Enable Transparency Effect*'<br>filter: '<u>\<filter\></u>*Attack DMG Adjustment*'<br>filter: '<u>\<filter\></u>*DMG Taken Adjustment*' |
| "**Status\_Char**" | UNIT\_STATUS | '`1077936130`' | filter: '<u>\<filter\></u>*Character Hidden*' |
| "**Status\_Obj**" | UNIT\_STATUS | '`1077936131`' | filter: '<u>\<filter\></u>*Object Invisible*' |
| "**Scan1**" | SCAN\_TAG | '`1161822209`' |   |
| "**Scan2**" | SCAN\_TAG | '`1161822210`' | filter: '<u>\<filter\></u>*Scan\_Bool*' |
| "**Scan3**" | SCAN\_TAG | '`1161822211`' | filter: '<u>\<filter\></u>*Scan\_Int*' |
| "**Tool\_Timed**" | VFX\_TOOL | '`1199570945`' | filter: '<u>\<filter\></u>*Timed\_Bool*' |
| "**Tool\_Looped**" | VFX\_TOOL | '`1199570946`' | filter: '<u>\<filter\></u>*Looped\_Bool*' |

# File `filters_c.gil`

## Graphs (11)

| Name | Class | Guid | Nodes | Folder |
| --- | --- | --- | ---: | --- |
| '<u>\<filter\></u>*Attack DMG Adjustment*' | BOOLEAN\_FILTER\_GRAPH | '`1082130461`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Character Hidden*' | BOOLEAN\_FILTER\_GRAPH | '`1082130458`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Creation Invisible*' | BOOLEAN\_FILTER\_GRAPH | '`1082130456`' | **1** | /(default)/ |
| '<u>\<filter\></u>*DMG Taken Adjustment*' | BOOLEAN\_FILTER\_GRAPH | '`1082130462`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Enable Outline Effect*' | BOOLEAN\_FILTER\_GRAPH | '`1082130459`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Enable Transparency Effect*' | BOOLEAN\_FILTER\_GRAPH | '`1082130460`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Looped\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130455`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Object Invisible*' | BOOLEAN\_FILTER\_GRAPH | '`1082130457`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Scan\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130435`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Timed\_Bool*' | BOOLEAN\_FILTER\_GRAPH | '`1082130454`' | **1** | /(default)/ |
| '<u>\<filter\></u>*Scan\_Int*' | INTEGER\_FILTER\_GRAPH | '`1082130436`' | **1** | /(default)/ |

## Resources (49)

| Name | Class | Guid | Folder | Mounted graphs |
| --- | --- | --- | --- | --- |
| "**Stage Entity**" | GIL\_LEVEL\_ENTITY | '`1094713345`' |   |   |
| "**Default Template**" | PLAYER\_TEMPLATE | '`1086324737`' |   |   |
| "**Default Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519041`' |   |   |
| "**Custom Class**" | CLASS | '`1090519041`' |   |   |
| "**Status\_Crea**" | UNIT\_STATUS | '`1077936129`' | /(default)/ | filter: '<u>\<filter\></u>*Creation Invisible*'<br>filter: '<u>\<filter\></u>*Enable Outline Effect*'<br>filter: '<u>\<filter\></u>*Enable Transparency Effect*'<br>filter: '<u>\<filter\></u>*Attack DMG Adjustment*'<br>filter: '<u>\<filter\></u>*DMG Taken Adjustment*' |
| "**Status\_Char**" | UNIT\_STATUS | '`1077936130`' | /(default)/ | filter: '<u>\<filter\></u>*Character Hidden*' |
| "**Status\_Obj**" | UNIT\_STATUS | '`1077936131`' | /(default)/ | filter: '<u>\<filter\></u>*Object Invisible*' |
| "**Inventory Template**" | GIL\_INVENTORY\_TEMPLATE | '`1119879169`' |   |   |
| "**Scan1**" | SCAN\_TAG | '`1161822209`' |   |   |
| "**Scan2**" | SCAN\_TAG | '`1161822210`' |   | filter: '<u>\<filter\></u>*Scan\_Bool*' |
| "**Scan3**" | SCAN\_TAG | '`1161822211`' |   | filter: '<u>\<filter\></u>*Scan\_Int*' |
| "**Tool\_Timed**" | VFX\_TOOL | '`1199570945`' |   | filter: '<u>\<filter\></u>*Timed\_Bool*' |
| "**Tool\_Looped**" | VFX\_TOOL | '`1199570946`' |   | filter: '<u>\<filter\></u>*Looped\_Bool*' |
| "**Custom Camera**" | CAMERA | '`1073741825`' |   |   |
| "**Terrain01**" | TERRAIN\_ENTITY | '`1073741825`' |   |   |
| "**Default Layout**" | INTERFACE\_LAYOUT | '`1073741825`' |   |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741840`' |   |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741841`' |   |   |
| "**ExclusiveEleGroupHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741842`' |   |   |
| "**ClientUIRootHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741843`' |   |   |
| "**ClientUIPrototypeHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741844`' |   |   |
| "**Environment Configuration**" | ENVIRONMENT\_CONFIGURATION | '`1186988033`' |   |   |
| "**Create Preset Point**" | PRESET\_POINT | '`1073741825`' |   |   |
| "**Spawn Point1**" | GIL\_RESPAWN\_POINT | '`1073741825`' |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324737`' |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324738`' |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324739`' |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324740`' |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324741`' |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324742`' |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324743`' |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324744`' |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324745`' |   |   |
| "**Default Template(Edit Character)**" | GIL\_CHARACTER\_ENTITY | '`1090519041`' |   |   |
| "**Custom Growth Curve**" | GIL\_GROWTH\_CURVE | '`1094713345`' |   |   |
| "**Mini-Map**" | UI\_CONTROL | '`1073741826`' |   |   |
| "**Skill Area**" | UI\_CONTROL | '`1073741827`' |   |   |
| "**Team Information**" | UI\_CONTROL | '`1073741828`' |   |   |
| "**Character HP Bar**" | UI\_CONTROL | '`1073741829`' |   |   |
| "**Joystick**" | UI\_CONTROL | '`1073741830`' |   |   |
| "**Creation HP Bar**" | UI\_CONTROL | '`1073741831`' |   |   |
| "**Exit Button**" | UI\_CONTROL | '`1073741832`' |   |   |
| "**Voice-Over**" | UI\_CONTROL | '`1073741833`' |   |   |
| "**Tab**" | UI\_CONTROL | '`1073741834`' |   |   |
| "**Chat Button**" | UI\_CONTROL | '`1073741835`' |   |   |
| "**Network Status**" | UI\_CONTROL | '`1073741836`' |   |   |
| "**Struggle Button**" | UI\_CONTROL | '`1073741837`' |   |   |
| "**Voice Chat Button**" | UI\_CONTROL | '`1073741838`' |   |   |
| "**Voice Chat Hint Queue**" | UI\_CONTROL | '`1073741839`' |   |   |
