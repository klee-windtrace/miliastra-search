# FILE `sample_0_main.gia`

## Graphs

**GRAPH** '*Graph*' ENTITY\_NODE\_GRAPH guid='`1073742366`' nodes=7<br>
**GRAPH** '<u>\<status\></u>*Empty*' STATUS\_NODE\_GRAPH guid='`1073742384`' nodes=0

## Variables

**GRAPH\_VARIABLE** '*Graph*' '**Graph\_Var**' : *Ety* = null

# FILE `sample_1.gia`

## Graphs

**GRAPH** '*New Node Graph*' ENTITY\_NODE\_GRAPH guid='`1073741825`' nodes=7<br>
**GRAPH** '<u>\<composite\></u>*Create Composite Node*' ENTITY\_NODE\_GRAPH guid='`1610612737`' nodes=1 role=dependency<br>
**GRAPH** '<u>\<composite\></u>*Create Composite Node(1)*' ENTITY\_NODE\_GRAPH guid='`1610612738`' nodes=7 role=dependency

# FILE `sample_2.gia`

## Declarations

**DECL** "**Signal\_1**" SIGNAL\_NODE\_DECL guid='`1610612739`'<br>
**DECL** "**Signal\_2**" SIGNAL\_NODE\_DECL guid='`1610612742`'

## Graphs

**GRAPH** '*Both*' ENTITY\_NODE\_GRAPH guid='`1073741828`' nodes=4<br>
**GRAPH** '*Receive*' ENTITY\_NODE\_GRAPH guid='`1073741826`' nodes=3<br>
**GRAPH** '*Send*' ENTITY\_NODE\_GRAPH guid='`1073741827`' nodes=3

# FILE `sample_3.gia`

## Graphs

**GRAPH** '*Structs*' ENTITY\_NODE\_GRAPH guid='`1073741829`' nodes=7

# FILE `sample_4.gia`

## Graphs

**GRAPH** '*Lists*' ENTITY\_NODE\_GRAPH guid='`1073741830`' nodes=14

# FILE `sample_5.gia`

## Graphs

**GRAPH** '*Variables*' ENTITY\_NODE\_GRAPH guid='`1073741831`' nodes=10

## Variables

**GRAPH\_VARIABLE** '*Variables*' '**Variable\_1**' : *Bol* = false

# FILE `sample_6.gia`

## Graphs

**GRAPH** '*New Node Graph*' ENTITY\_NODE\_GRAPH guid='`1073741827`' nodes=2<br>
**GRAPH** '*New Node Graph\_1*' ITEM\_NODE\_GRAPH guid='`1073741828`' nodes=2

# FILE `sample_7.gia`

## Graphs

**GRAPH** '<u>\<skill\></u>*New Character Skill Node Graph*' SKILL\_NODE\_GRAPH guid='`1082130433`' nodes=5<br>
**GRAPH** '<u>\<creation\></u>*New Creation Skill Node Graph*' CREATION\_SKILL\_GRAPH guid='`1082130434`' nodes=3<br>
**GRAPH** '<u>\<creation\></u>*New Creation Status Node Graph*' CREATION\_STATUS\_GRAPH guid='`1082130435`' nodes=2<br>
**GRAPH** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' CREATION\_STATUS\_DECISION\_GRAPH guid='`1082130436`' nodes=3<br>
**GRAPH** '<u>\<skill\></u>*New Character Control Skill Node Graph*' CHARACTER\_CONTROL\_SKILL\_GRAPH guid='`1082130437`' nodes=2<br>
**GRAPH** '<u>\<filter\></u>*New Filter Node Graph*' BOOLEAN\_FILTER\_GRAPH guid='`1082130438`' nodes=3<br>
**GRAPH** '<u>\<filter\></u>*New Filter Node Graph\_1*' INTEGER\_FILTER\_GRAPH guid='`1082130439`' nodes=3

# FILE `sample_8.gia`

## Graphs

**GRAPH** '*Graph*' ENTITY\_NODE\_GRAPH guid='`1073741832`' nodes=7

## Variables

**GRAPH\_VARIABLE** '*Graph*' '**Graph\_Var**' : *Ety* = null

# FILE `sample_9.gia`

## Declarations

**DECL** "**Signal\_1**" SIGNAL\_NODE\_DECL guid='`1610612781`'

## Graphs

**GRAPH** '*New Node Graph*' ENTITY\_NODE\_GRAPH guid='`1073741825`' nodes=0<br>
**GRAPH** '<u>\<status\></u>*New Node Graph\_1*' STATUS\_NODE\_GRAPH guid='`1073741826`' nodes=0<br>
**GRAPH** '<u>\<class\></u>*New Node Graph\_2*' CLASS\_NODE\_GRAPH guid='`1073741827`' nodes=0<br>
**GRAPH** '*New Node Graph\_3*' ITEM\_NODE\_GRAPH guid='`1073741828`' nodes=0<br>
**GRAPH** '<u>\<skill\></u>*New Character Skill Node Graph*' SKILL\_NODE\_GRAPH guid='`1082130433`' nodes=1<br>
**GRAPH** '<u>\<creation\></u>*New Creation Skill Node Graph*' CREATION\_SKILL\_GRAPH guid='`1082130434`' nodes=1<br>
**GRAPH** '<u>\<creation\></u>*New Creation Status Node Graph*' CREATION\_STATUS\_GRAPH guid='`1082130435`' nodes=1<br>
**GRAPH** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' CREATION\_STATUS\_DECISION\_GRAPH guid='`1082130436`' nodes=1<br>
**GRAPH** '<u>\<skill\></u>*New Character Control Skill Node Graph*' CHARACTER\_CONTROL\_SKILL\_GRAPH guid='`1082130437`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*New Filter Node Graph*' BOOLEAN\_FILTER\_GRAPH guid='`1082130438`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*New Filter Node Graph\_1*' INTEGER\_FILTER\_GRAPH guid='`1082130439`' nodes=1

## Resources

**RESOURCE** "**Default Template**" PLAYER\_TEMPLATE guid='`1086324737`'<br>
**RESOURCE** "**Default Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519041`'<br>
**RESOURCE** "**Custom Class**" CLASS guid='`1090519041`'<br>
**RESOURCE** "**Custom Skill**" SKILL guid='`1098907649`' parent=\[normal\]<br>
**RESOURCE** "**Control Skill**" CONTROL\_SKILL guid='`1228931073`' parent=\[control\_normal\]<br>
**RESOURCE** "**Custom Creation Skill**" CUSTOM\_CREATION\_SKILL guid='`1191182337`' parent=\[creation\_instant\]<br>
**RESOURCE** "**Skill Variable**" SKILL\_VARIABLE guid='`1207959553`'<br>
**RESOURCE** "**New Skill Resource**" SKILL\_RESOURCE guid='`1103101953`'<br>
**RESOURCE** "**New Status**" UNIT\_STATUS guid='`1077936129`'<br>
**RESOURCE** "**Global Timer1**" GLOBAL\_TIMER guid='`1073741825`'<br>
**RESOURCE** "**New Projectile**" PROJECTILE guid='`1077936134`'<br>
**RESOURCE** "**Custom Template**" SHOP\_TEMPLATE guid='`1136656385`'<br>
**RESOURCE** "**New Item**" ITEM guid='`1107296257`'<br>
**RESOURCE** "**Unit Tags**" UNIT\_TAG guid='`1073741825`'<br>
**RESOURCE** "**Scan Tag Template**" SCAN\_TAG guid='`1161822209`'<br>
**RESOURCE** "**Entity Deployment Group**" ENTITY\_DEPLOYMENT\_GROUP guid='`1073741825`'<br>
**RESOURCE** "**Light Source**" LIGHT\_SOURCE guid='`1182793729`'<br>
**RESOURCE** "**VFX Tool**" VFX\_TOOL guid='`1199570945`'<br>
**RESOURCE** "**Custom Camera**" CAMERA guid='`1073741825`'<br>
**RESOURCE** "**Stone Functional Platform**" OBJECT guid='`1077936129`' parent=(entities: **1**)<br>
**RESOURCE** "**Arrow Sign**" OBJECT guid='`1077936131`' parent=(entities: **0**)<br>
**RESOURCE** "**Wooden Bridge**" OBJECT guid='`1077936132`' parent=(entities: **0**)<br>
**RESOURCE** "**Challenge Coin Loot**" OBJECT guid='`1077936133`' parent=(entities: **0**)<br>
**RESOURCE** "**Prefab Group**" OBJECT guid='`1077936130`' parent=(entities: **1**)<br>
**RESOURCE** "**Pyro Hilichurl Shooter**" CREATION guid='`1082130433`'<br>
**RESOURCE** "**Cryo Abyss Mage**" CREATION guid='`1082130434`'<br>
**RESOURCE** "**Stone Functional Platform**" OBJECT\_ENTITY guid='`1077936129`' parent=(1077936129:"**Stone Functional Platform**")<br>
**RESOURCE** "**Challenge Coin Loot**" OBJECT\_ENTITY guid='`1077936136`' parent=(10007002)<br>
**RESOURCE** "**Prefab Group**" OBJECT\_ENTITY guid='`1077936132`' parent=(1077936130:"**Prefab Group**")<br>
**RESOURCE** "**Pyro Slime**" CREATION\_ENTITY guid='`1082130433`' parent=(30002007)<br>
**RESOURCE** "**Hydro Slime**" CREATION\_ENTITY guid='`1082130434`' parent=(30007006)<br>
**RESOURCE** "**Fabric-Roof Hut**" STATIC\_ENTITY guid='`1077936135`' parent=(20001485)<br>
**RESOURCE** "**Terrain01**" TERRAIN\_ENTITY guid='`1073741825`'<br>
**RESOURCE** "**Default Layout**" INTERFACE\_LAYOUT guid='`1073741825`'<br>
**RESOURCE** "**Environment Configuration**" ENVIRONMENT\_CONFIGURATION guid='`1186988033`'<br>
**RESOURCE** "**Path**" PATH guid='`1073741825`'<br>
**RESOURCE** "**Shield**" SHIELD guid='`1157627905`'<br>
**RESOURCE** "**Create Preset Point**" PRESET\_POINT guid='`1073741825`'<br>
**RESOURCE** "" class#41 guid='`1073741825`'<br>
**RESOURCE** "**New Scene Generation Template**" SCENE\_GENERATION\_TEMPLATE\_A guid='`1073741825`'<br>
**RESOURCE** "**New Scene Generation Template**" SCENE\_GENERATION\_TEMPLATE\_B guid='`1073741826`'<br>
**RESOURCE** "**New Scene Generation Template**" SCENE\_GENERATION\_TEMPLATE\_B guid='`1073741827`'<br>
**RESOURCE** "**Mini-Map**" UI\_CONTROL guid='`1073741826`'<br>
**RESOURCE** "**Skill Area**" UI\_CONTROL guid='`1073741827`'<br>
**RESOURCE** "**Team Information**" UI\_CONTROL guid='`1073741828`'<br>
**RESOURCE** "**Character HP Bar**" UI\_CONTROL guid='`1073741829`'<br>
**RESOURCE** "**Joystick**" UI\_CONTROL guid='`1073741830`'<br>
**RESOURCE** "**Creation HP Bar**" UI\_CONTROL guid='`1073741831`'<br>
**RESOURCE** "**Exit Button**" UI\_CONTROL guid='`1073741832`'<br>
**RESOURCE** "**Voice-Over**" UI\_CONTROL guid='`1073741833`'<br>
**RESOURCE** "**Tab**" UI\_CONTROL guid='`1073741834`'<br>
**RESOURCE** "**Chat Button**" UI\_CONTROL guid='`1073741835`'<br>
**RESOURCE** "**Network Status**" UI\_CONTROL guid='`1073741836`'<br>
**RESOURCE** "**Struggle Button**" UI\_CONTROL guid='`1073741837`'<br>
**RESOURCE** "**Voice Chat Button**" UI\_CONTROL guid='`1073741838`'<br>
**RESOURCE** "**Voice Chat Hint Queue**" UI\_CONTROL guid='`1073741839`'
