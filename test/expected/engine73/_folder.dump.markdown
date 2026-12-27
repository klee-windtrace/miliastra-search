# File `classic_normal.gil`

## Resources (51)

| Name | Class | Guid |
| --- | --- | --- |
| "**Stage Entity**" | GIL\_LEVEL\_ENTITY | '`1094713345`' |
| "**Default Template**" | PLAYER\_TEMPLATE | '`1086324737`' |
| "**Default Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519041`' |
| "**Inventory Template**" | GIL\_INVENTORY\_TEMPLATE | '`1119879169`' |
| "**Character Camera**" | CAMERA | '`1073741825`' |
| "**Terrain01**" | TERRAIN\_ENTITY | '`1073741825`' |
| "**Default Layout**" | INTERFACE\_LAYOUT | '`1073741825`' |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741844`' |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741845`' |
| "**ExclusiveEleGroupHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741846`' |
| "**ClientUIRootHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741847`' |
| "**ClientUIPrototypeHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741848`' |
| "**Environment Configuration**" | ENVIRONMENT\_CONFIGURATION | '`1186988033`' |
| "**Create Preset Point**" | PRESET\_POINT | '`1073741825`' |
| "**Spawn Point1**" | GIL\_RESPAWN\_POINT | '`1073741825`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324737`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324738`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324739`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324740`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324741`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324742`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324743`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324744`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324745`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324746`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324747`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324748`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324749`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324750`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324751`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324752`' |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324753`' |
| "**Default Template(Edit Character)**" | GIL\_CHARACTER\_ENTITY | '`1090519041`' |
| "**Mini-Map**" | UI\_CONTROL | '`1073741826`' |
| "**Custom Button 1**" | UI\_CONTROL | '`1073741827`' |
| "**Custom Button 2**" | UI\_CONTROL | '`1073741828`' |
| "**Skill Area**" | UI\_CONTROL | '`1073741829`' |
| "**Team Information**" | UI\_CONTROL | '`1073741830`' |
| "**Character HP Bar**" | UI\_CONTROL | '`1073741831`' |
| "**Joystick**" | UI\_CONTROL | '`1073741832`' |
| "**Creation HP Bar**" | UI\_CONTROL | '`1073741833`' |
| "**Exit Button**" | UI\_CONTROL | '`1073741834`' |
| "**Voice-Over**" | UI\_CONTROL | '`1073741835`' |
| "**Tab**" | UI\_CONTROL | '`1073741836`' |
| "**Chat Button**" | UI\_CONTROL | '`1073741837`' |
| "**Network Status**" | UI\_CONTROL | '`1073741838`' |
| "**Struggle Button**" | UI\_CONTROL | '`1073741839`' |
| "**Elemental Sight**" | UI\_CONTROL | '`1073741840`' |
| "**Voice Chat Button**" | UI\_CONTROL | '`1073741841`' |
| "**Voice Chat Hint Queue**" | UI\_CONTROL | '`1073741842`' |
| "**Function Button Area**" | UI\_CONTROL | '`1073741843`' |

## Variables

| Prefab | Variable | Type | Value |
| --- | --- | --- | --- |
| Player 1086324737:"**Default Template**" | '**Creds**' | *L\<Cred\>* | \[null\] |

# File `nested_signals.gia`

## Declarations (2)

| Name | Class | Guid | Role |
| --- | --- | --- | --- |
| "**S\_Outer**" | SIGNAL\_NODE\_DECL | '`1610612738`' | dependency |
| "**S\_Inner**" | SIGNAL\_NODE\_DECL | '`1610612742`' | dependency |

## Graphs (5)

| Name | Class | Guid | Nodes | Role |
| --- | --- | --- | ---: | --- |
| '*Graph*' | ENTITY\_NODE\_GRAPH | '`1073741825`' | **4** |   |
| '<u>\<composite\></u>*Double*' | ENTITY\_NODE\_GRAPH | '`1610612739`' | **2** | dependency |
| '<u>\<composite\></u>*Outer*' | ENTITY\_NODE\_GRAPH | '`1610612737`' | **6** | dependency |
| '<u>\<composite\></u>*Unused*' | ENTITY\_NODE\_GRAPH | '`1610612740`' | **2** | dependency |
| '<u>\<composite\></u>*Wrap*' | ENTITY\_NODE\_GRAPH | '`1610612738`' | **2** | dependency |

# File `save_mirror.gil`

## Graphs (1)

| Name | Class | Guid | Nodes | Folder |
| --- | --- | --- | ---: | --- |
| '*New Node Graph*' | ENTITY\_NODE\_GRAPH | '`1073741825`' | **20** | /(default)/ |

## Resources (54)

| Name | Class | Guid | Mounted graphs |
| --- | --- | --- | --- |
| "**Stage Entity**" | GIL\_LEVEL\_ENTITY | '`1094713345`' |   |
| "**Default Template**" | PLAYER\_TEMPLATE | '`1086324737`' | player: '*New Node Graph*' |
| "**Default Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519041`' |   |
| "**Custom Class**" | CLASS | '`1090519041`' |   |
| "**Inventory Template**" | GIL\_INVENTORY\_TEMPLATE | '`1119879169`' |   |
| "**Custom Camera**" | CAMERA | '`1073741825`' |   |
| "**Terrain01**" | TERRAIN\_ENTITY | '`1073741825`' |   |
| "**Default Layout**" | INTERFACE\_LAYOUT | '`1073741825`' |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741841`' |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741842`' |   |
| "**ExclusiveEleGroupHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741843`' |   |
| "**ClientUIRootHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741844`' |   |
| "**ClientUIPrototypeHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741845`' |   |
| "**Environment Configuration**" | ENVIRONMENT\_CONFIGURATION | '`1186988033`' |   |
| "**Create Preset Point**" | PRESET\_POINT | '`1073741825`' |   |
| "**Spawn Point1**" | GIL\_RESPAWN\_POINT | '`1073741825`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324737`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324738`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324739`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324740`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324741`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324742`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324743`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324744`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324745`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324746`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324747`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324748`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324749`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324750`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324751`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324752`' |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324753`' |   |
| "**Default Template(Edit Character)**" | GIL\_CHARACTER\_ENTITY | '`1090519041`' |   |
| "**Custom Growth Curve**" | GIL\_GROWTH\_CURVE | '`1094713345`' |   |
| "**In-game Save**" | class#41 | '`1073741825`' |   |
| "**In-game Save\_1**" | class#41 | '`1073741826`' |   |
| "**Mirrored Save**" | class#41 | '`1073741825`' |   |
| "**Mirrored Save\_1**" | class#41 | '`1073741826`' |   |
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
| "**Function Button Area**" | UI\_CONTROL | '`1073741840`' |   |

## Variables

| Graph | Variable | Type | Value |
| --- | --- | --- | --- |
| '*New Node Graph*' | '**PlayerCred**' | *Cred* | null |
| '*New Node Graph*' | '**PlayerCredList**' | *L\<Cred\>* | \[\] |

| Prefab | Variable | Type | Value |
| --- | --- | --- | --- |
| Player 1086324737:"**Default Template**" | '**cred\_list**' | *L\<Cred\>* | \[null, null, null, null, null, null, null, null, null, null\] |
| Player 1086324737:"**Default Template**" | '**1\_chip\_1**' | *L\<Struct\>* struct=Structure | \[\] |
| Player 1086324737:"**Default Template**" | '**1\_chip\_1**' | *L\<Struct\>* struct=Structure\_1 | \[\] |
| Player 1086324737:"**Default Template**" | '**2\_mirror\_1**' | *Struct* struct=Mirrored Save | struct{} |
| Player 1086324737:"**Default Template**" | '**2\_mirror\_1**' | *Struct* struct=Mirrored Save\_1 | struct{} |

| Entity | Prefab | Variable | Change | Value |
| --- | --- | --- | --- | --- |
| 1086324737:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324737:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324738:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324738:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324739:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324739:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324740:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324740:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324741:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324741:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324742:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324742:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324743:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324743:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324744:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324744:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324745:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324745:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324746:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324746:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324747:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324747:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324748:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324748:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324749:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324749:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324750:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324750:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324751:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324751:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324752:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324752:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |
| 1086324753:"**Default Template**" | (1086324737:"**Default Template**") | '**1\_chip\_1**' | newtype: *L\<Struct\>* struct=Structure\_1 | \[\] |
| 1086324753:"**Default Template**" | (1086324737:"**Default Template**") | '**2\_mirror\_1**' | newtype: *Struct* struct=Mirrored Save\_1 | struct{} |

# File `sharedmode_after.gil`

## Graphs (1)

| Name | Class | Guid | Nodes | Folder |
| --- | --- | --- | ---: | --- |
| '*Graph*' | ENTITY\_NODE\_GRAPH | '`1073741825`' | **0** | /(default)/ |

## Resources (148)

| Name | Class | Guid | Parent | Folder | Mounted graphs |
| --- | --- | --- | --- | --- | --- |
| "**Stage Entity**" | GIL\_LEVEL\_ENTITY | '`1094713345`' |   |   | entity: '*Graph*' |
| "**Default Template**" | PLAYER\_TEMPLATE | '`1086324737`' |   |   | player: '*Graph*' |
| "**Custom Player Template**" | PLAYER\_TEMPLATE | '`1086324738`' |   |   |   |
| "**Default Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519041`' |   |   |   |
| "**Custom Player Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519042`' |   |   |   |
| "**Custom Class**" | CLASS | '`1090519041`' |   |   |   |
| "**Custom Class\_1**" | CLASS | '`1090519042`' |   |   |   |
| "**Custom Skill**" | SKILL | '`1098907649`' | \[instant\] | /(default)/ |   |
| "**Control Skill**" | CONTROL\_SKILL | '`1228931073`' | \[control\_normal\] | /(default)/ |   |
| "**Skill Variable**" | SKILL\_VARIABLE | '`1207959553`' |   |   |   |
| "**New Status**" | UNIT\_STATUS | '`1077936129`' |   | /(default)/ |   |
| "**New Status\_1**" | UNIT\_STATUS | '`1077936130`' |   | /(default)/ |   |
| "**Global Timer1**" | GLOBAL\_TIMER | '`null`' |   |   |   |
| "**Global Timer2**" | GLOBAL\_TIMER | '`null`' |   |   |   |
| "**New Projectile**" | PROJECTILE | '`1077936129`' |   |   |   |
| "**Inventory Template**" | GIL\_INVENTORY\_TEMPLATE | '`1119879169`' |   |   |   |
| "**Custom Template**" | SHOP\_TEMPLATE | '`1136656385`' |   |   |   |
| "**New Item**" | ITEM | '`1107296257`' |   |   |   |
| "**New Item\_1**" | ITEM | '`1107296258`' |   |   |   |
| "**Unit Tags**" | UNIT\_TAG | '`1073741825`' |   |   |   |
| "**Scan Tag Template**" | SCAN\_TAG | '`1161822209`' |   |   |   |
| "**Entity Deployment Group**" | ENTITY\_DEPLOYMENT\_GROUP | '`1073741825`' |   |   |   |
| "**Entity Deployment Group\_1**" | ENTITY\_DEPLOYMENT\_GROUP | '`1073741826`' |   |   |   |
| "**Light Source**" | LIGHT\_SOURCE | '`1182793729`' |   |   |   |
| "**Light Source\_1**" | LIGHT\_SOURCE | '`1182793730`' |   |   |   |
| "**VFX Tool**" | VFX\_TOOL | '`1199570945`' |   |   |   |
| "**VFX Tool\_1**" | VFX\_TOOL | '`1199570946`' |   |   |   |
| "**Custom Camera**" | CAMERA | '`1073741825`' |   |   |   |
| "**Custom Camera\_1**" | CAMERA | '`1073741826`' |   |   |   |
| "**Cuboid**" | OBJECT | '`1077936130`' | (entities: **0**) | /(default)/ |   |
| "**Teen Male**" | OBJECT | '`1077936131`' | (entities: **0**) | /(default)/ |   |
| "**Challenge Coin Loot**" | OBJECT | '`1077936132`' | (entities: **0**) |   |   |
| "**Prefab Group**" | OBJECT | '`1077936133`' | (entities: **0**) |   |   |
| "**Cryo Abyss Mage**" | CREATION | '`1082130433`' |   |   |   |
| "**Stone Functional Platform**" | OBJECT\_ENTITY | '`1077936129`' | (20001221) |   |   |
| "**Elemental Torch**" | OBJECT\_ENTITY | '`1077936130`' | (20001219) |   |   |
| "**Adult Female**" | OBJECT\_ENTITY | '`1077936131`' | (10014021) |   |   |
| "**Chubby Adult Male**" | OBJECT\_ENTITY | '`1077936132`' | (10010010) |   |   |
| "**Cylinder-Shaped Water Body**" | OBJECT\_ENTITY | '`1077936133`' | (10005107) |   |   |
| "**Cylinder**" | OBJECT\_ENTITY | '`1077936134`' | (10009008) |   |   |
| "**Challenge Coin Loot**" | OBJECT\_ENTITY | '`1077936138`' | (10007002) |   |   |
| "**Large Anemo Slime**" | CREATION\_ENTITY | '`1082130433`' | (30001003) |   |   |
| "**Treasure Hoarder Scout**" | CREATION\_ENTITY | '`1082130434`' | (30006009) |   |   |
| "**Stone Slope**" | STATIC\_ENTITY | '`1077936135`' | (20001028) |   |   |
| "**Polearm**" | STATIC\_ENTITY | '`1077936136`' | (20002270) |   |   |
| "**Hammer**" | STATIC\_ENTITY | '`1077936137`' | (20001942) |   |   |
| "**Terrain01**" | TERRAIN\_ENTITY | '`1073741825`' |   |   |   |
| "**Terrain02**" | TERRAIN\_ENTITY | '`1073741826`' |   |   |   |
| "**Terrain03**" | TERRAIN\_ENTITY | '`1073741827`' |   |   |   |
| "**Special Number**" | INTERFACE\_LAYOUT | '`1073741863`' |   |   |   |
| "**PresetButton**" | INTERFACE\_LAYOUT | '`1073741865`' |   |   |   |
| "**Asset Group**" | INTERFACE\_LAYOUT | '`1073741868`' |   |   |   |
| "**Default Layout**" | INTERFACE\_LAYOUT | '`1073741825`' |   |   |   |
| "**Custom Layout**" | INTERFACE\_LAYOUT | '`1073741846`' |   |   |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741841`' |   |   |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741842`' |   |   |   |
| "**ExclusiveEleGroupHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741843`' |   |   |   |
| "**ClientUIRootHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741844`' |   |   |   |
| "**ClientUIPrototypeHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741845`' |   |   |   |
| "**Environment Configuration**" | ENVIRONMENT\_CONFIGURATION | '`1186988033`' |   |   |   |
| "**Environment Configuration\_1**" | ENVIRONMENT\_CONFIGURATION | '`1186988034`' |   |   |   |
| "**Path**" | PATH | '`1073741825`' |   |   |   |
| "**Path\_1**" | PATH | '`1073741826`' |   |   |   |
| "**Shield**" | SHIELD | '`1157627905`' |   |   |   |
| "**Shield\_1**" | SHIELD | '`1157627906`' |   |   |   |
| "**Create Preset Point**" | PRESET\_POINT | '`1073741825`' |   |   |   |
| "**Create Preset Point1**" | PRESET\_POINT | '`1073741826`' |   |   |   |
| "**Spawn Point1**" | GIL\_RESPAWN\_POINT | '`1073741825`' |   |   |   |
| "**Spawn Point2**" | GIL\_RESPAWN\_POINT | '`1073741825`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324737`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324738`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324739`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324740`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324741`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324742`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324743`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324744`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324745`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324746`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324747`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324748`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324749`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324750`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324751`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324752`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324753`' |   |   |   |
| "**Custom Player Template**" | GIL\_PLAYER\_ENTITY | '`1086324754`' |   |   |   |
| "**Default Template(Edit Character)**" | GIL\_CHARACTER\_ENTITY | '`1090519041`' |   |   |   |
| "**Custom Player Template(Edit Character)**" | GIL\_CHARACTER\_ENTITY | '`1090519042`' |   |   |   |
| "**Custom Growth Curve**" | GIL\_GROWTH\_CURVE | '`1094713345`' |   |   |   |
| "**Custom Growth Curve\_1**" | GIL\_GROWTH\_CURVE | '`1094713346`' |   |   |   |
| "**Temporary In-game Save Data**" | class#41 | '`1073741825`' |   |   |   |
| "" | class#41 | '`1073741825`' |   |   |   |
| "" | class#41 | '`1073741826`' |   |   |   |
| "" | class#41 | '`1073741825`' |   |   |   |
| "" | class#41 | '`1073741826`' |   |   |   |
| "" | class#41 | '`1073741825`' |   |   |   |
| "" | class#41 | '`1073741826`' |   |   |   |
| "**Mirrored Save Playtest Data**" | class#41 | '`1073741825`' |   |   |   |
| "**Create Currency**" | GIL\_CONFIG\_11 | '`1115684865`' |   |   |   |
| "**Equipment Slot Template**" | GIL\_CONFIG\_13 | '`1153433601`' |   |   |   |
| "**Type Name**" | GIL\_CONFIG\_14 | '`1124073473`' |   |   |   |
| "**Tag Name**" | GIL\_CONFIG\_15 | '`1128267777`' |   |   |   |
| "**Affix Name**" | GIL\_CONFIG\_16 | '`1132462081`' |   |   |   |
| "**Gorgeous Performance Box**" | GIL\_CONFIG\_24 | '`1178599425`' |   |   |   |
| "**Wonderland Commendation**" | GIL\_CONFIG\_33 | '`1212153857`' |   |   |   |
| "**Wonderland Task**" | GIL\_CONFIG\_34 | '`1216348161`' |   |   |   |
| "**Wonderland Task\_1**" | GIL\_CONFIG\_34 | '`1216348162`' |   |   |   |
| "**Player Notification**" | GIL\_PLAYER\_NOTIFICATION | '`1073741825`' |   |   |   |
| "**New Scene Generation Template**" | SCENE\_GENERATION\_TEMPLATE\_A | '`1073741825`' |   |   |   |
| "**New Scene Generation Template\_1**" | SCENE\_GENERATION\_TEMPLATE\_B | '`1073741826`' |   |   |   |
| "**New Scene Generation Template\_2**" | SCENE\_GENERATION\_TEMPLATE\_B | '`1073741827`' |   |   |   |
| "**Image**" | UI\_CONTROL | '`1073741869`' |   |   |   |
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
| "**Function Button Area**" | UI\_CONTROL | '`1073741840`' |   |   |   |
| "**Mini-Map**" | UI\_CONTROL | '`1073741847`' |   |   |   |
| "**Skill Area**" | UI\_CONTROL | '`1073741848`' |   |   |   |
| "**Team Information**" | UI\_CONTROL | '`1073741849`' |   |   |   |
| "**Character HP Bar**" | UI\_CONTROL | '`1073741850`' |   |   |   |
| "**Joystick**" | UI\_CONTROL | '`1073741851`' |   |   |   |
| "**Creation HP Bar**" | UI\_CONTROL | '`1073741852`' |   |   |   |
| "**Exit Button**" | UI\_CONTROL | '`1073741853`' |   |   |   |
| "**Voice-Over**" | UI\_CONTROL | '`1073741854`' |   |   |   |
| "**Tab**" | UI\_CONTROL | '`1073741855`' |   |   |   |
| "**Chat Button**" | UI\_CONTROL | '`1073741856`' |   |   |   |
| "**Network Status**" | UI\_CONTROL | '`1073741857`' |   |   |   |
| "**Struggle Button**" | UI\_CONTROL | '`1073741858`' |   |   |   |
| "**Voice Chat Button**" | UI\_CONTROL | '`1073741859`' |   |   |   |
| "**Voice Chat Hint Queue**" | UI\_CONTROL | '`1073741860`' |   |   |   |
| "**Function Button Area**" | UI\_CONTROL | '`1073741861`' |   |   |   |
| "**Interactive Button**" | UI\_CONTROL | '`1073741870`' |   |   |   |
| "**Special Number**" | UI\_CONTROL | '`1073741862`' |   |   |   |
| "**Asset Group**" | UI\_CONTROL | '`1073741867`' |   |   |   |
| "**Image**" | UI\_CONTROL | '`1073741866`' |   |   |   |
| "**PresetButton**" | UI\_CONTROL | '`1073741864`' |   |   |   |

# File `sharedmode_before.gia`

## Graphs (1)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '*Graph*' | ENTITY\_NODE\_GRAPH | '`1073741825`' | **0** |

## Resources (101)

| Name | Class | Guid | Parent | Mounted graphs |
| --- | --- | --- | --- | --- |
| "**Default Template**" | PLAYER\_TEMPLATE | '`1086324737`' |   | player: '*Graph*' |
| "**Custom Player Template**" | PLAYER\_TEMPLATE | '`1086324738`' |   |   |
| "**Default Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519041`' |   |   |
| "**Custom Player Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519042`' |   |   |
| "**Custom Class**" | CLASS | '`1090519041`' |   |   |
| "**Custom Class\_1**" | CLASS | '`1090519042`' |   |   |
| "**Custom Skill**" | SKILL | '`1098907649`' | \[instant\] |   |
| "**Control Skill**" | CONTROL\_SKILL | '`1228931073`' | \[control\_normal\] |   |
| "**Skill Variable**" | SKILL\_VARIABLE | '`1207959553`' |   |   |
| "**New Status**" | UNIT\_STATUS | '`1077936129`' |   |   |
| "**New Status\_1**" | UNIT\_STATUS | '`1077936130`' |   |   |
| "**New Projectile**" | PROJECTILE | '`1077936129`' |   |   |
| "**Custom Template**" | SHOP\_TEMPLATE | '`1136656385`' |   |   |
| "**New Item**" | ITEM | '`1107296257`' |   |   |
| "**New Item\_1**" | ITEM | '`1107296258`' |   |   |
| "**Unit Tags**" | UNIT\_TAG | '`1073741825`' |   |   |
| "**Scan Tag Template**" | SCAN\_TAG | '`1161822209`' |   |   |
| "**Entity Deployment Group**" | ENTITY\_DEPLOYMENT\_GROUP | '`1073741825`' |   |   |
| "**Entity Deployment Group\_1**" | ENTITY\_DEPLOYMENT\_GROUP | '`1073741826`' |   |   |
| "**Light Source**" | LIGHT\_SOURCE | '`1182793729`' |   |   |
| "**Light Source\_1**" | LIGHT\_SOURCE | '`1182793730`' |   |   |
| "**VFX Tool**" | VFX\_TOOL | '`1199570945`' |   |   |
| "**VFX Tool\_1**" | VFX\_TOOL | '`1199570946`' |   |   |
| "**Custom Camera**" | CAMERA | '`1073741825`' |   |   |
| "**Custom Camera\_1**" | CAMERA | '`1073741826`' |   |   |
| "**Cuboid**" | OBJECT | '`1077936130`' | (entities: **0**) |   |
| "**Teen Male**" | OBJECT | '`1077936131`' | (entities: **0**) |   |
| "**Challenge Coin Loot**" | OBJECT | '`1077936132`' | (entities: **0**) |   |
| "**Prefab Group**" | OBJECT | '`1077936133`' | (entities: **0**) |   |
| "**Cryo Abyss Mage**" | CREATION | '`1082130433`' |   |   |
| "**Stone Functional Platform**" | OBJECT\_ENTITY | '`1077936129`' | (20001221) |   |
| "**Elemental Torch**" | OBJECT\_ENTITY | '`1077936130`' | (20001219) |   |
| "**Adult Female**" | OBJECT\_ENTITY | '`1077936131`' | (10014021) |   |
| "**Chubby Adult Male**" | OBJECT\_ENTITY | '`1077936132`' | (10010010) |   |
| "**Cylinder-Shaped Water Body**" | OBJECT\_ENTITY | '`1077936133`' | (10005107) |   |
| "**Cylinder**" | OBJECT\_ENTITY | '`1077936134`' | (10009008) |   |
| "**Challenge Coin Loot**" | OBJECT\_ENTITY | '`1077936138`' | (10007002) |   |
| "**Large Anemo Slime**" | CREATION\_ENTITY | '`1082130433`' | (30001003) |   |
| "**Treasure Hoarder Scout**" | CREATION\_ENTITY | '`1082130434`' | (30006009) |   |
| "**Stone Slope**" | STATIC\_ENTITY | '`1077936135`' | (20001028) |   |
| "**Polearm**" | STATIC\_ENTITY | '`1077936136`' | (20002270) |   |
| "**Hammer**" | STATIC\_ENTITY | '`1077936137`' | (20001942) |   |
| "**Terrain01**" | TERRAIN\_ENTITY | '`1073741825`' |   |   |
| "**Terrain02**" | TERRAIN\_ENTITY | '`1073741826`' |   |   |
| "**Terrain03**" | TERRAIN\_ENTITY | '`1073741827`' |   |   |
| "**Default Layout**" | INTERFACE\_LAYOUT | '`1073741825`' |   |   |
| "**Custom Layout**" | INTERFACE\_LAYOUT | '`1073741846`' |   |   |
| "**Special Number**" | UI\_CONTROL\_GROUP | '`1073741863`' |   |   |
| "**Environment Configuration**" | ENVIRONMENT\_CONFIGURATION | '`1186988033`' |   |   |
| "**Environment Configuration\_1**" | ENVIRONMENT\_CONFIGURATION | '`1186988034`' |   |   |
| "**Path**" | PATH | '`1073741825`' |   |   |
| "**Path\_1**" | PATH | '`1073741826`' |   |   |
| "**Shield**" | SHIELD | '`1157627905`' |   |   |
| "**Shield\_1**" | SHIELD | '`1157627906`' |   |   |
| "**Create Preset Point**" | PRESET\_POINT | '`1073741825`' |   |   |
| "**Create Preset Point1**" | PRESET\_POINT | '`1073741826`' |   |   |
| "" | class#41 | '`1073741825`' |   |   |
| "**Gorgeous Performance Box**" | class#50 | '`1178599425`' |   |   |
| "**Asset Group**" | class#61 | '`1073741868`' |   |   |
| "**Manage Peripheral System**" | class#66 | '`1073741825`' |   |   |
| "**Manage Background Music**" | class#67 | '`1073741825`' |   |   |
| "**Stage Settings**" | class#68 | '`1073741825`' |   |   |
| "**PresetButton**" | class#70 | '`1073741865`' |   |   |
| "" | class#72 | '`1073741825`' |   |   |
| "" | class#73 | '`1073741825`' |   |   |
| "**Create Currency**" | CURRENCY | '`1115684865`' |   |   |
| "**New Scene Generation Template**" | SCENE\_GENERATION\_TEMPLATE\_A | '`1073741825`' |   |   |
| "**New Scene Generation Template\_1**" | SCENE\_GENERATION\_TEMPLATE\_B | '`1073741826`' |   |   |
| "**New Scene Generation Template\_2**" | SCENE\_GENERATION\_TEMPLATE\_B | '`1073741827`' |   |   |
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
| "**Function Button Area**" | UI\_CONTROL | '`1073741840`' |   |   |
| "**Mini-Map**" | UI\_CONTROL | '`1073741847`' |   |   |
| "**Skill Area**" | UI\_CONTROL | '`1073741848`' |   |   |
| "**Team Information**" | UI\_CONTROL | '`1073741849`' |   |   |
| "**Character HP Bar**" | UI\_CONTROL | '`1073741850`' |   |   |
| "**Joystick**" | UI\_CONTROL | '`1073741851`' |   |   |
| "**Creation HP Bar**" | UI\_CONTROL | '`1073741852`' |   |   |
| "**Exit Button**" | UI\_CONTROL | '`1073741853`' |   |   |
| "**Voice-Over**" | UI\_CONTROL | '`1073741854`' |   |   |
| "**Tab**" | UI\_CONTROL | '`1073741855`' |   |   |
| "**Chat Button**" | UI\_CONTROL | '`1073741856`' |   |   |
| "**Network Status**" | UI\_CONTROL | '`1073741857`' |   |   |
| "**Struggle Button**" | UI\_CONTROL | '`1073741858`' |   |   |
| "**Voice Chat Button**" | UI\_CONTROL | '`1073741859`' |   |   |
| "**Voice Chat Hint Queue**" | UI\_CONTROL | '`1073741860`' |   |   |
| "**Function Button Area**" | UI\_CONTROL | '`1073741861`' |   |   |
| "**Interactive Button**" | UI\_CONTROL | '`1073741870`' |   |   |
| "**Image**" | UI\_CONTROL | '`1073741869`' |   |   |

# File `sharedmode_before.gil`

## Graphs (1)

| Name | Class | Guid | Nodes | Folder |
| --- | --- | --- | ---: | --- |
| '*Graph*' | ENTITY\_NODE\_GRAPH | '`1073741825`' | **0** | /(default)/ |

## Resources (148)

| Name | Class | Guid | Parent | Folder | Mounted graphs |
| --- | --- | --- | --- | --- | --- |
| "**Stage Entity**" | GIL\_LEVEL\_ENTITY | '`1094713345`' |   |   | entity: '*Graph*' |
| "**Default Template**" | PLAYER\_TEMPLATE | '`1086324737`' |   |   | player: '*Graph*' |
| "**Custom Player Template**" | PLAYER\_TEMPLATE | '`1086324738`' |   |   |   |
| "**Default Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519041`' |   |   |   |
| "**Custom Player Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519042`' |   |   |   |
| "**Custom Class**" | CLASS | '`1090519041`' |   |   |   |
| "**Custom Class\_1**" | CLASS | '`1090519042`' |   |   |   |
| "**Custom Skill**" | SKILL | '`1098907649`' | \[instant\] | /(default)/ |   |
| "**Control Skill**" | CONTROL\_SKILL | '`1228931073`' | \[control\_normal\] | /(default)/ |   |
| "**Skill Variable**" | SKILL\_VARIABLE | '`1207959553`' |   |   |   |
| "**New Status**" | UNIT\_STATUS | '`1077936129`' |   | /(default)/ |   |
| "**New Status\_1**" | UNIT\_STATUS | '`1077936130`' |   | /(default)/ |   |
| "**Global Timer1**" | GLOBAL\_TIMER | '`null`' |   |   |   |
| "**Global Timer2**" | GLOBAL\_TIMER | '`null`' |   |   |   |
| "**New Projectile**" | PROJECTILE | '`1077936129`' |   |   |   |
| "**Inventory Template**" | GIL\_INVENTORY\_TEMPLATE | '`1119879169`' |   |   |   |
| "**Custom Template**" | SHOP\_TEMPLATE | '`1136656385`' |   |   |   |
| "**New Item**" | ITEM | '`1107296257`' |   |   |   |
| "**New Item\_1**" | ITEM | '`1107296258`' |   |   |   |
| "**Unit Tags**" | UNIT\_TAG | '`1073741825`' |   |   |   |
| "**Scan Tag Template**" | SCAN\_TAG | '`1161822209`' |   |   |   |
| "**Entity Deployment Group**" | ENTITY\_DEPLOYMENT\_GROUP | '`1073741825`' |   |   |   |
| "**Entity Deployment Group\_1**" | ENTITY\_DEPLOYMENT\_GROUP | '`1073741826`' |   |   |   |
| "**Light Source**" | LIGHT\_SOURCE | '`1182793729`' |   |   |   |
| "**Light Source\_1**" | LIGHT\_SOURCE | '`1182793730`' |   |   |   |
| "**VFX Tool**" | VFX\_TOOL | '`1199570945`' |   |   |   |
| "**VFX Tool\_1**" | VFX\_TOOL | '`1199570946`' |   |   |   |
| "**Custom Camera**" | CAMERA | '`1073741825`' |   |   |   |
| "**Custom Camera\_1**" | CAMERA | '`1073741826`' |   |   |   |
| "**Cuboid**" | OBJECT | '`1077936130`' | (entities: **0**) | /(default)/ |   |
| "**Teen Male**" | OBJECT | '`1077936131`' | (entities: **0**) | /(default)/ |   |
| "**Challenge Coin Loot**" | OBJECT | '`1077936132`' | (entities: **0**) |   |   |
| "**Prefab Group**" | OBJECT | '`1077936133`' | (entities: **0**) |   |   |
| "**Cryo Abyss Mage**" | CREATION | '`1082130433`' |   |   |   |
| "**Stone Functional Platform**" | OBJECT\_ENTITY | '`1077936129`' | (20001221) |   |   |
| "**Elemental Torch**" | OBJECT\_ENTITY | '`1077936130`' | (20001219) |   |   |
| "**Adult Female**" | OBJECT\_ENTITY | '`1077936131`' | (10014021) |   |   |
| "**Chubby Adult Male**" | OBJECT\_ENTITY | '`1077936132`' | (10010010) |   |   |
| "**Cylinder-Shaped Water Body**" | OBJECT\_ENTITY | '`1077936133`' | (10005107) |   |   |
| "**Cylinder**" | OBJECT\_ENTITY | '`1077936134`' | (10009008) |   |   |
| "**Challenge Coin Loot**" | OBJECT\_ENTITY | '`1077936138`' | (10007002) |   |   |
| "**Large Anemo Slime**" | CREATION\_ENTITY | '`1082130433`' | (30001003) |   |   |
| "**Treasure Hoarder Scout**" | CREATION\_ENTITY | '`1082130434`' | (30006009) |   |   |
| "**Stone Slope**" | STATIC\_ENTITY | '`1077936135`' | (20001028) |   |   |
| "**Polearm**" | STATIC\_ENTITY | '`1077936136`' | (20002270) |   |   |
| "**Hammer**" | STATIC\_ENTITY | '`1077936137`' | (20001942) |   |   |
| "**Terrain01**" | TERRAIN\_ENTITY | '`1073741825`' |   |   |   |
| "**Terrain02**" | TERRAIN\_ENTITY | '`1073741826`' |   |   |   |
| "**Terrain03**" | TERRAIN\_ENTITY | '`1073741827`' |   |   |   |
| "**Special Number**" | INTERFACE\_LAYOUT | '`1073741863`' |   |   |   |
| "**PresetButton**" | INTERFACE\_LAYOUT | '`1073741865`' |   |   |   |
| "**Asset Group**" | INTERFACE\_LAYOUT | '`1073741868`' |   |   |   |
| "**Default Layout**" | INTERFACE\_LAYOUT | '`1073741825`' |   |   |   |
| "**Custom Layout**" | INTERFACE\_LAYOUT | '`1073741846`' |   |   |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741841`' |   |   |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741842`' |   |   |   |
| "**ExclusiveEleGroupHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741843`' |   |   |   |
| "**ClientUIRootHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741844`' |   |   |   |
| "**ClientUIPrototypeHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741845`' |   |   |   |
| "**Environment Configuration**" | ENVIRONMENT\_CONFIGURATION | '`1186988033`' |   |   |   |
| "**Environment Configuration\_1**" | ENVIRONMENT\_CONFIGURATION | '`1186988034`' |   |   |   |
| "**Path**" | PATH | '`1073741825`' |   |   |   |
| "**Path\_1**" | PATH | '`1073741826`' |   |   |   |
| "**Shield**" | SHIELD | '`1157627905`' |   |   |   |
| "**Shield\_1**" | SHIELD | '`1157627906`' |   |   |   |
| "**Create Preset Point**" | PRESET\_POINT | '`1073741825`' |   |   |   |
| "**Create Preset Point1**" | PRESET\_POINT | '`1073741826`' |   |   |   |
| "**Spawn Point1**" | GIL\_RESPAWN\_POINT | '`1073741825`' |   |   |   |
| "**Spawn Point2**" | GIL\_RESPAWN\_POINT | '`1073741825`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324737`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324738`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324739`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324740`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324741`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324742`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324743`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324744`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324745`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324746`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324747`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324748`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324749`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324750`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324751`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324752`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324753`' |   |   |   |
| "**Custom Player Template**" | GIL\_PLAYER\_ENTITY | '`1086324754`' |   |   |   |
| "**Default Template(Edit Character)**" | GIL\_CHARACTER\_ENTITY | '`1090519041`' |   |   |   |
| "**Custom Player Template(Edit Character)**" | GIL\_CHARACTER\_ENTITY | '`1090519042`' |   |   |   |
| "**Custom Growth Curve**" | GIL\_GROWTH\_CURVE | '`1094713345`' |   |   |   |
| "**Custom Growth Curve\_1**" | GIL\_GROWTH\_CURVE | '`1094713346`' |   |   |   |
| "**Temporary In-game Save Data**" | class#41 | '`1073741825`' |   |   |   |
| "" | class#41 | '`1073741825`' |   |   |   |
| "" | class#41 | '`1073741826`' |   |   |   |
| "" | class#41 | '`1073741825`' |   |   |   |
| "" | class#41 | '`1073741826`' |   |   |   |
| "" | class#41 | '`1073741825`' |   |   |   |
| "" | class#41 | '`1073741826`' |   |   |   |
| "**Mirrored Save Playtest Data**" | class#41 | '`1073741825`' |   |   |   |
| "**Create Currency**" | GIL\_CONFIG\_11 | '`1115684865`' |   |   |   |
| "**Equipment Slot Template**" | GIL\_CONFIG\_13 | '`1153433601`' |   |   |   |
| "**Type Name**" | GIL\_CONFIG\_14 | '`1124073473`' |   |   |   |
| "**Tag Name**" | GIL\_CONFIG\_15 | '`1128267777`' |   |   |   |
| "**Affix Name**" | GIL\_CONFIG\_16 | '`1132462081`' |   |   |   |
| "**Gorgeous Performance Box**" | GIL\_CONFIG\_24 | '`1178599425`' |   |   |   |
| "**Wonderland Commendation**" | GIL\_CONFIG\_33 | '`1212153857`' |   |   |   |
| "**Wonderland Task**" | GIL\_CONFIG\_34 | '`1216348161`' |   |   |   |
| "**Wonderland Task\_1**" | GIL\_CONFIG\_34 | '`1216348162`' |   |   |   |
| "**Player Notification**" | GIL\_PLAYER\_NOTIFICATION | '`1073741825`' |   |   |   |
| "**New Scene Generation Template**" | SCENE\_GENERATION\_TEMPLATE\_A | '`1073741825`' |   |   |   |
| "**New Scene Generation Template\_1**" | SCENE\_GENERATION\_TEMPLATE\_B | '`1073741826`' |   |   |   |
| "**New Scene Generation Template\_2**" | SCENE\_GENERATION\_TEMPLATE\_B | '`1073741827`' |   |   |   |
| "**Image**" | UI\_CONTROL | '`1073741869`' |   |   |   |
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
| "**Function Button Area**" | UI\_CONTROL | '`1073741840`' |   |   |   |
| "**Mini-Map**" | UI\_CONTROL | '`1073741847`' |   |   |   |
| "**Skill Area**" | UI\_CONTROL | '`1073741848`' |   |   |   |
| "**Team Information**" | UI\_CONTROL | '`1073741849`' |   |   |   |
| "**Character HP Bar**" | UI\_CONTROL | '`1073741850`' |   |   |   |
| "**Joystick**" | UI\_CONTROL | '`1073741851`' |   |   |   |
| "**Creation HP Bar**" | UI\_CONTROL | '`1073741852`' |   |   |   |
| "**Exit Button**" | UI\_CONTROL | '`1073741853`' |   |   |   |
| "**Voice-Over**" | UI\_CONTROL | '`1073741854`' |   |   |   |
| "**Tab**" | UI\_CONTROL | '`1073741855`' |   |   |   |
| "**Chat Button**" | UI\_CONTROL | '`1073741856`' |   |   |   |
| "**Network Status**" | UI\_CONTROL | '`1073741857`' |   |   |   |
| "**Struggle Button**" | UI\_CONTROL | '`1073741858`' |   |   |   |
| "**Voice Chat Button**" | UI\_CONTROL | '`1073741859`' |   |   |   |
| "**Voice Chat Hint Queue**" | UI\_CONTROL | '`1073741860`' |   |   |   |
| "**Function Button Area**" | UI\_CONTROL | '`1073741861`' |   |   |   |
| "**Interactive Button**" | UI\_CONTROL | '`1073741870`' |   |   |   |
| "**Special Number**" | UI\_CONTROL | '`1073741862`' |   |   |   |
| "**Asset Group**" | UI\_CONTROL | '`1073741867`' |   |   |   |
| "**Image**" | UI\_CONTROL | '`1073741866`' |   |   |   |
| "**PresetButton**" | UI\_CONTROL | '`1073741864`' |   |   |   |

# File `status_vfx.gia`

## Graphs (4)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '<u>\<filter\></u>*0*' | BOOLEAN\_FILTER\_GRAPH | '`1082130437`' | **1** |
| '<u>\<filter\></u>*1*' | BOOLEAN\_FILTER\_GRAPH | '`1082130434`' | **1** |
| '<u>\<filter\></u>*2*' | BOOLEAN\_FILTER\_GRAPH | '`1082130435`' | **1** |
| '<u>\<filter\></u>*3*' | BOOLEAN\_FILTER\_GRAPH | '`1082130436`' | **1** |

## Resources (4)

| Name | Class | Guid | Parent | Mounted graphs |
| --- | --- | --- | --- | --- |
| "**Custom Skill**" | SKILL | '`1098907649`' | \[instant\] |   |
| "**Ref\_bare**" | UNIT\_STATUS | '`1077936129`' |   |   |
| "**Ref\_filtered**" | UNIT\_STATUS | '`1077936130`' |   | filter: '<u>\<filter\></u>*1*'<br>filter: '<u>\<filter\></u>*2*'<br>filter: '<u>\<filter\></u>*3*' |
| "**VFX Tool**" | VFX\_TOOL | '`1199570946`' |   | filter: '<u>\<filter\></u>*0*' |
