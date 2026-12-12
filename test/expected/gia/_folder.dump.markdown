# File `sample_0_main.gia`

## Graphs (2)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '*Graph*' | ENTITY\_NODE\_GRAPH | '`1073742366`' | **7** |
| '<u>\<status\></u>*Empty*' | STATUS\_NODE\_GRAPH | '`1073742384`' | **0** |

## Variables

| Graph | Variable | Type | Value |
| --- | --- | --- | --- |
| '*Graph*' | '**Graph\_Var**' | *Ety* | null |

# File `sample_1.gia`

## Graphs (3)

| Name | Class | Guid | Nodes | Role |
| --- | --- | --- | ---: | --- |
| '*New Node Graph*' | ENTITY\_NODE\_GRAPH | '`1073741825`' | **7** |   |
| '<u>\<composite\></u>*Create Composite Node*' | ENTITY\_NODE\_GRAPH | '`1610612737`' | **1** | dependency |
| '<u>\<composite\></u>*Create Composite Node(1)*' | ENTITY\_NODE\_GRAPH | '`1610612738`' | **7** | dependency |

# File `sample_2.gia`

## Declarations (2)

| Name | Class | Guid |
| --- | --- | --- |
| "**Signal\_1**" | SIGNAL\_NODE\_DECL | '`1610612739`' |
| "**Signal\_2**" | SIGNAL\_NODE\_DECL | '`1610612742`' |

## Graphs (3)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '*Both*' | ENTITY\_NODE\_GRAPH | '`1073741828`' | **4** |
| '*Receive*' | ENTITY\_NODE\_GRAPH | '`1073741826`' | **3** |
| '*Send*' | ENTITY\_NODE\_GRAPH | '`1073741827`' | **3** |

# File `sample_3.gia`

## Graphs (1)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '*Structs*' | ENTITY\_NODE\_GRAPH | '`1073741829`' | **7** |

# File `sample_4.gia`

## Graphs (1)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '*Lists*' | ENTITY\_NODE\_GRAPH | '`1073741830`' | **14** |

# File `sample_5.gia`

## Graphs (1)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '*Variables*' | ENTITY\_NODE\_GRAPH | '`1073741831`' | **10** |

## Variables

| Graph | Variable | Type | Value |
| --- | --- | --- | --- |
| '*Variables*' | '**Variable\_1**' | *Bol* | false |

# File `sample_6.gia`

## Graphs (2)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '*New Node Graph*' | ENTITY\_NODE\_GRAPH | '`1073741827`' | **2** |
| '*New Node Graph\_1*' | ITEM\_NODE\_GRAPH | '`1073741828`' | **2** |

# File `sample_7.gia`

## Graphs (7)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '<u>\<skill\></u>*New Character Skill Node Graph*' | SKILL\_NODE\_GRAPH | '`1082130433`' | **5** |
| '<u>\<creation\></u>*New Creation Skill Node Graph*' | CREATION\_SKILL\_GRAPH | '`1082130434`' | **3** |
| '<u>\<creation\></u>*New Creation Status Node Graph*' | CREATION\_STATUS\_GRAPH | '`1082130435`' | **2** |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | CREATION\_STATUS\_DECISION\_GRAPH | '`1082130436`' | **3** |
| '<u>\<skill\></u>*New Character Control Skill Node Graph*' | CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130437`' | **2** |
| '<u>\<filter\></u>*New Filter Node Graph*' | BOOLEAN\_FILTER\_GRAPH | '`1082130438`' | **3** |
| '<u>\<filter\></u>*New Filter Node Graph\_1*' | INTEGER\_FILTER\_GRAPH | '`1082130439`' | **3** |

# File `sample_8.gia`

## Graphs (1)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '*Graph*' | ENTITY\_NODE\_GRAPH | '`1073741832`' | **7** |

## Variables

| Graph | Variable | Type | Value |
| --- | --- | --- | --- |
| '*Graph*' | '**Graph\_Var**' | *Ety* | null |

# File `sample_9.gia`

## Declarations (1)

| Name | Class | Guid |
| --- | --- | --- |
| "**Signal\_1**" | SIGNAL\_NODE\_DECL | '`1610612781`' |

## Graphs (11)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '*New Node Graph*' | ENTITY\_NODE\_GRAPH | '`1073741825`' | **0** |
| '<u>\<status\></u>*New Node Graph\_1*' | STATUS\_NODE\_GRAPH | '`1073741826`' | **0** |
| '<u>\<class\></u>*New Node Graph\_2*' | CLASS\_NODE\_GRAPH | '`1073741827`' | **0** |
| '*New Node Graph\_3*' | ITEM\_NODE\_GRAPH | '`1073741828`' | **0** |
| '<u>\<skill\></u>*New Character Skill Node Graph*' | SKILL\_NODE\_GRAPH | '`1082130433`' | **1** |
| '<u>\<creation\></u>*New Creation Skill Node Graph*' | CREATION\_SKILL\_GRAPH | '`1082130434`' | **1** |
| '<u>\<creation\></u>*New Creation Status Node Graph*' | CREATION\_STATUS\_GRAPH | '`1082130435`' | **1** |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | CREATION\_STATUS\_DECISION\_GRAPH | '`1082130436`' | **1** |
| '<u>\<skill\></u>*New Character Control Skill Node Graph*' | CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130437`' | **1** |
| '<u>\<filter\></u>*New Filter Node Graph*' | BOOLEAN\_FILTER\_GRAPH | '`1082130438`' | **1** |
| '<u>\<filter\></u>*New Filter Node Graph\_1*' | INTEGER\_FILTER\_GRAPH | '`1082130439`' | **1** |

## Resources (56)

| Name | Class | Guid | Parent |
| --- | --- | --- | --- |
| "**Default Template**" | PLAYER\_TEMPLATE | '`1086324737`' |   |
| "**Default Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519041`' |   |
| "**Custom Class**" | CLASS | '`1090519041`' |   |
| "**Custom Skill**" | SKILL | '`1098907649`' | \[normal\] |
| "**Control Skill**" | CONTROL\_SKILL | '`1228931073`' | \[control\_normal\] |
| "**Custom Creation Skill**" | CUSTOM\_CREATION\_SKILL | '`1191182337`' | \[creation\_instant\] |
| "**Skill Variable**" | SKILL\_VARIABLE | '`1207959553`' |   |
| "**New Skill Resource**" | SKILL\_RESOURCE | '`1103101953`' |   |
| "**New Status**" | UNIT\_STATUS | '`1077936129`' |   |
| "**Global Timer1**" | GLOBAL\_TIMER | '`1073741825`' |   |
| "**New Projectile**" | PROJECTILE | '`1077936134`' |   |
| "**Custom Template**" | SHOP\_TEMPLATE | '`1136656385`' |   |
| "**New Item**" | ITEM | '`1107296257`' |   |
| "**Unit Tags**" | UNIT\_TAG | '`1073741825`' |   |
| "**Scan Tag Template**" | SCAN\_TAG | '`1161822209`' |   |
| "**Entity Deployment Group**" | ENTITY\_DEPLOYMENT\_GROUP | '`1073741825`' |   |
| "**Light Source**" | LIGHT\_SOURCE | '`1182793729`' |   |
| "**VFX Tool**" | VFX\_TOOL | '`1199570945`' |   |
| "**Custom Camera**" | CAMERA | '`1073741825`' |   |
| "**Stone Functional Platform**" | OBJECT | '`1077936129`' | (entities: **1**) |
| "**Arrow Sign**" | OBJECT | '`1077936131`' | (entities: **0**) |
| "**Wooden Bridge**" | OBJECT | '`1077936132`' | (entities: **0**) |
| "**Challenge Coin Loot**" | OBJECT | '`1077936133`' | (entities: **0**) |
| "**Prefab Group**" | OBJECT | '`1077936130`' | (entities: **1**) |
| "**Pyro Hilichurl Shooter**" | CREATION | '`1082130433`' |   |
| "**Cryo Abyss Mage**" | CREATION | '`1082130434`' |   |
| "**Stone Functional Platform**" | OBJECT\_ENTITY | '`1077936129`' | (1077936129:"**Stone Functional Platform**") |
| "**Challenge Coin Loot**" | OBJECT\_ENTITY | '`1077936136`' | (10007002) |
| "**Prefab Group**" | OBJECT\_ENTITY | '`1077936132`' | (1077936130:"**Prefab Group**") |
| "**Pyro Slime**" | CREATION\_ENTITY | '`1082130433`' | (30002007) |
| "**Hydro Slime**" | CREATION\_ENTITY | '`1082130434`' | (30007006) |
| "**Fabric-Roof Hut**" | STATIC\_ENTITY | '`1077936135`' | (20001485) |
| "**Terrain01**" | TERRAIN\_ENTITY | '`1073741825`' |   |
| "**Default Layout**" | INTERFACE\_LAYOUT | '`1073741825`' |   |
| "**Environment Configuration**" | ENVIRONMENT\_CONFIGURATION | '`1186988033`' |   |
| "**Path**" | PATH | '`1073741825`' |   |
| "**Shield**" | SHIELD | '`1157627905`' |   |
| "**Create Preset Point**" | PRESET\_POINT | '`1073741825`' |   |
| "" | class#41 | '`1073741825`' |   |
| "**New Scene Generation Template**" | SCENE\_GENERATION\_TEMPLATE\_A | '`1073741825`' |   |
| "**New Scene Generation Template**" | SCENE\_GENERATION\_TEMPLATE\_B | '`1073741826`' |   |
| "**New Scene Generation Template**" | SCENE\_GENERATION\_TEMPLATE\_B | '`1073741827`' |   |
| "**Mini-Map**" | UI\_CONTROL | '`1073741826`' |   |
| "**Skill Area**" | UI\_CONTROL | '`1073741827`' |   |
| "**Team Information**" | UI\_CONTROL | '`1073741828`' |   |
| "**Character HP Bar**" | UI\_CONTROL | '`1073741829`' |   |
| "**Joystick**" | UI\_CONTROL | '`1073741830`' |   |
| "**Creation HP Bar**" | UI\_CONTROL | '`1073741831`' |   |
| "**Exit Button**" | UI\_CONTROL | '`1073741832`' |   |
| "**Voice-Over**" | UI\_CONTROL | '`1073741833`' |   |
| "**Tab**" | UI\_CONTROL | '`1073741834`' |   |
| "**Chat Button**" | UI\_CONTROL | '`1073741835`' |   |
| "**Network Status**" | UI\_CONTROL | '`1073741836`' |   |
| "**Struggle Button**" | UI\_CONTROL | '`1073741837`' |   |
| "**Voice Chat Button**" | UI\_CONTROL | '`1073741838`' |   |
| "**Voice Chat Hint Queue**" | UI\_CONTROL | '`1073741839`' |   |
