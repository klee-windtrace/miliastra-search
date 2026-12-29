# FILE `classic_normal.gil`

## Resources

**RESOURCE** "**Stage Entity**" GIL\_LEVEL\_ENTITY guid='`1094713345`'<br>
**RESOURCE** "**Default Template**" PLAYER\_TEMPLATE guid='`1086324737`'<br>
**RESOURCE** "**Default Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519041`'<br>
**RESOURCE** "**Inventory Template**" GIL\_INVENTORY\_TEMPLATE guid='`1119879169`'<br>
**RESOURCE** "**Character Camera**" CAMERA guid='`1073741825`'<br>
**RESOURCE** "**Terrain01**" TERRAIN\_ENTITY guid='`1073741825`'<br>
**RESOURCE** "**Default Layout**" INTERFACE\_LAYOUT guid='`1073741825`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741844`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741845`'<br>
**RESOURCE** "**ExclusiveEleGroupHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741846`'<br>
**RESOURCE** "**ClientUIRootHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741847`'<br>
**RESOURCE** "**ClientUIPrototypeHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741848`'<br>
**RESOURCE** "**Environment Configuration**" ENVIRONMENT\_CONFIGURATION guid='`1186988033`'<br>
**RESOURCE** "**Create Preset Point**" PRESET\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Spawn Point1**" GIL\_RESPAWN\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324737`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324738`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324739`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324740`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324741`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324742`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324743`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324744`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324745`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324746`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324747`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324748`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324749`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324750`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324751`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324752`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324753`'<br>
**RESOURCE** "**Default Template(Edit Character)**" GIL\_CHARACTER\_ENTITY guid='`1090519041`'<br>
**RESOURCE** "**Mini-Map**" UI\_CONTROL guid='`1073741826`'<br>
**RESOURCE** "**Custom Button 1**" UI\_CONTROL guid='`1073741827`'<br>
**RESOURCE** "**Custom Button 2**" UI\_CONTROL guid='`1073741828`'<br>
**RESOURCE** "**Skill Area**" UI\_CONTROL guid='`1073741829`'<br>
**RESOURCE** "**Team Information**" UI\_CONTROL guid='`1073741830`'<br>
**RESOURCE** "**Character HP Bar**" UI\_CONTROL guid='`1073741831`'<br>
**RESOURCE** "**Joystick**" UI\_CONTROL guid='`1073741832`'<br>
**RESOURCE** "**Creation HP Bar**" UI\_CONTROL guid='`1073741833`'<br>
**RESOURCE** "**Exit Button**" UI\_CONTROL guid='`1073741834`'<br>
**RESOURCE** "**Voice-Over**" UI\_CONTROL guid='`1073741835`'<br>
**RESOURCE** "**Tab**" UI\_CONTROL guid='`1073741836`'<br>
**RESOURCE** "**Chat Button**" UI\_CONTROL guid='`1073741837`'<br>
**RESOURCE** "**Network Status**" UI\_CONTROL guid='`1073741838`'<br>
**RESOURCE** "**Struggle Button**" UI\_CONTROL guid='`1073741839`'<br>
**RESOURCE** "**Elemental Sight**" UI\_CONTROL guid='`1073741840`'<br>
**RESOURCE** "**Voice Chat Button**" UI\_CONTROL guid='`1073741841`'<br>
**RESOURCE** "**Voice Chat Hint Queue**" UI\_CONTROL guid='`1073741842`'<br>
**RESOURCE** "**Function Button Area**" UI\_CONTROL guid='`1073741843`'

## Variables

**VARIABLE** Player 1086324737:"**Default Template**" '**Creds**' : *L\<Cred\>* = \[null\]

# FILE `nested_signals.gia`

## Declarations

**DECL** "**S\_Outer**" SIGNAL\_NODE\_DECL guid='`1610612738`' role=dependency<br>
**DECL** "**S\_Inner**" SIGNAL\_NODE\_DECL guid='`1610612742`' role=dependency

## Graphs

**GRAPH** '*Graph*' ENTITY\_NODE\_GRAPH guid='`1073741825`' nodes=4<br>
**GRAPH** '<u>\<composite\></u>*Double*' ENTITY\_NODE\_GRAPH guid='`1610612739`' nodes=2 role=dependency<br>
**GRAPH** '<u>\<composite\></u>*Outer*' ENTITY\_NODE\_GRAPH guid='`1610612737`' nodes=6 role=dependency<br>
**GRAPH** '<u>\<composite\></u>*Unused*' ENTITY\_NODE\_GRAPH guid='`1610612740`' nodes=2 role=dependency<br>
**GRAPH** '<u>\<composite\></u>*Wrap*' ENTITY\_NODE\_GRAPH guid='`1610612738`' nodes=2 role=dependency

# FILE `save_mirror.gil`

## Graphs

**GRAPH** /(default)/'*New Node Graph*' ENTITY\_NODE\_GRAPH guid='`1073741825`' nodes=20

## Resources

**RESOURCE** "**Stage Entity**" GIL\_LEVEL\_ENTITY guid='`1094713345`'<br>
**RESOURCE** "**Default Template**" PLAYER\_TEMPLATE guid='`1086324737`'<br>
MOUNT '*New Node Graph*' -\> PLAYER\_TEMPLATE "**Default Template**" player<br>
**RESOURCE** "**Default Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519041`'<br>
**RESOURCE** "**Custom Class**" CLASS guid='`1090519041`'<br>
**RESOURCE** "**Inventory Template**" GIL\_INVENTORY\_TEMPLATE guid='`1119879169`'<br>
**RESOURCE** "**Custom Camera**" CAMERA guid='`1073741825`'<br>
**RESOURCE** "**Terrain01**" TERRAIN\_ENTITY guid='`1073741825`'<br>
**RESOURCE** "**Default Layout**" INTERFACE\_LAYOUT guid='`1073741825`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741841`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741842`'<br>
**RESOURCE** "**ExclusiveEleGroupHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741843`'<br>
**RESOURCE** "**ClientUIRootHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741844`'<br>
**RESOURCE** "**ClientUIPrototypeHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741845`'<br>
**RESOURCE** "**Environment Configuration**" ENVIRONMENT\_CONFIGURATION guid='`1186988033`'<br>
**RESOURCE** "**Create Preset Point**" PRESET\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Spawn Point1**" GIL\_RESPAWN\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324737`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324738`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324739`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324740`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324741`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324742`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324743`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324744`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324745`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324746`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324747`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324748`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324749`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324750`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324751`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324752`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324753`'<br>
**RESOURCE** "**Default Template(Edit Character)**" GIL\_CHARACTER\_ENTITY guid='`1090519041`'<br>
**RESOURCE** "**Custom Growth Curve**" GIL\_GROWTH\_CURVE guid='`1094713345`'<br>
**RESOURCE** "**In-game Save**" class#41 guid='`1073741825`'<br>
**RESOURCE** "**In-game Save\_1**" class#41 guid='`1073741826`'<br>
**RESOURCE** "**Mirrored Save**" class#41 guid='`1073741825`'<br>
**RESOURCE** "**Mirrored Save\_1**" class#41 guid='`1073741826`'<br>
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
**RESOURCE** "**Voice Chat Hint Queue**" UI\_CONTROL guid='`1073741839`'<br>
**RESOURCE** "**Function Button Area**" UI\_CONTROL guid='`1073741840`'

## Variables

**GRAPH\_VARIABLE** '*New Node Graph*' '**PlayerCred**' : *Cred* = null<br>
**GRAPH\_VARIABLE** '*New Node Graph*' '**PlayerCredList**' : *L\<Cred\>* = \[\]<br>
**VARIABLE** Player 1086324737:"**Default Template**" '**cred\_list**' : *L\<Cred\>* = \[null, null, null, null, null, null, null, null, null, null\]<br>
**VARIABLE** Player 1086324737:"**Default Template**" '**1\_chip\_1**' : *L\<Struct\>* struct=Structure = \[\]<br>
**VARIABLE** Player 1086324737:"**Default Template**" '**1\_chip\_1**' : *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE** Player 1086324737:"**Default Template**" '**2\_mirror\_1**' : *Struct* struct=Mirrored Save = struct{}<br>
**VARIABLE** Player 1086324737:"**Default Template**" '**2\_mirror\_1**' : *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324737:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324737:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324738:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324738:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324739:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324739:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324740:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324740:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324741:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324741:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324742:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324742:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324743:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324743:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324744:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324744:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324745:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324745:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324746:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324746:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324747:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324747:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324748:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324748:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324749:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324749:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324750:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324750:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324751:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324751:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324752:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324752:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}<br>
**VARIABLE\_CHANGE** 1086324753:"**Default Template**" (1086324737:"**Default Template**") '**1\_chip\_1**' newtype: *L\<Struct\>* struct=Structure\_1 = \[\]<br>
**VARIABLE\_CHANGE** 1086324753:"**Default Template**" (1086324737:"**Default Template**") '**2\_mirror\_1**' newtype: *Struct* struct=Mirrored Save\_1 = struct{}

# FILE `sharedmode_after.gil`

## Graphs

**GRAPH** /(default)/'*Graph*' ENTITY\_NODE\_GRAPH guid='`1073741825`' nodes=0

## Resources

**RESOURCE** "**Stage Entity**" GIL\_LEVEL\_ENTITY guid='`1094713345`'<br>
MOUNT '*Graph*' -\> GIL\_LEVEL\_ENTITY "**Stage Entity**" entity<br>
**RESOURCE** "**Default Template**" PLAYER\_TEMPLATE guid='`1086324737`'<br>
MOUNT '*Graph*' -\> PLAYER\_TEMPLATE "**Default Template**" player<br>
**RESOURCE** "**Custom Player Template**" PLAYER\_TEMPLATE guid='`1086324738`'<br>
**RESOURCE** "**Default Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519041`'<br>
**RESOURCE** "**Custom Player Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519042`'<br>
**RESOURCE** "**Custom Class**" CLASS guid='`1090519041`'<br>
**RESOURCE** "**Custom Class\_1**" CLASS guid='`1090519042`'<br>
**RESOURCE** /(default)/"**Custom Skill**" SKILL guid='`1098907649`' parent=\[instant\]<br>
**RESOURCE** /(default)/"**Control Skill**" CONTROL\_SKILL guid='`1228931073`' parent=\[control\_normal\]<br>
**RESOURCE** "**Skill Variable**" SKILL\_VARIABLE guid='`1207959553`'<br>
**RESOURCE** /(default)/"**New Status**" UNIT\_STATUS guid='`1077936129`'<br>
**RESOURCE** /(default)/"**New Status\_1**" UNIT\_STATUS guid='`1077936130`'<br>
**RESOURCE** "**Global Timer1**" GLOBAL\_TIMER guid='`null`'<br>
**RESOURCE** "**Global Timer2**" GLOBAL\_TIMER guid='`null`'<br>
**RESOURCE** "**New Projectile**" PROJECTILE guid='`1077936129`'<br>
**RESOURCE** "**Inventory Template**" GIL\_INVENTORY\_TEMPLATE guid='`1119879169`'<br>
**RESOURCE** "**Custom Template**" SHOP\_TEMPLATE guid='`1136656385`'<br>
**RESOURCE** "**New Item**" ITEM guid='`1107296257`'<br>
**RESOURCE** "**New Item\_1**" ITEM guid='`1107296258`'<br>
**RESOURCE** "**Unit Tags**" UNIT\_TAG guid='`1073741825`'<br>
**RESOURCE** "**Scan Tag Template**" SCAN\_TAG guid='`1161822209`'<br>
**RESOURCE** "**Entity Deployment Group**" ENTITY\_DEPLOYMENT\_GROUP guid='`1073741825`'<br>
**RESOURCE** "**Entity Deployment Group\_1**" ENTITY\_DEPLOYMENT\_GROUP guid='`1073741826`'<br>
**RESOURCE** "**Light Source**" LIGHT\_SOURCE guid='`1182793729`'<br>
**RESOURCE** "**Light Source\_1**" LIGHT\_SOURCE guid='`1182793730`'<br>
**RESOURCE** "**VFX Tool**" VFX\_TOOL guid='`1199570945`'<br>
**RESOURCE** "**VFX Tool\_1**" VFX\_TOOL guid='`1199570946`'<br>
**RESOURCE** "**Custom Camera**" CAMERA guid='`1073741825`'<br>
**RESOURCE** "**Custom Camera\_1**" CAMERA guid='`1073741826`'<br>
**RESOURCE** /(default)/"**Cuboid**" OBJECT guid='`1077936130`' parent=(entities: **0**)<br>
**RESOURCE** /(default)/"**Teen Male**" OBJECT guid='`1077936131`' parent=(entities: **0**)<br>
**RESOURCE** "**Challenge Coin Loot**" OBJECT guid='`1077936132`' parent=(entities: **0**)<br>
**RESOURCE** "**Prefab Group**" OBJECT guid='`1077936133`' parent=(entities: **0**)<br>
**RESOURCE** "**Cryo Abyss Mage**" CREATION guid='`1082130433`'<br>
**RESOURCE** "**Stone Functional Platform**" OBJECT\_ENTITY guid='`1077936129`' parent=(20001221)<br>
**RESOURCE** "**Elemental Torch**" OBJECT\_ENTITY guid='`1077936130`' parent=(20001219)<br>
**RESOURCE** "**Adult Female**" OBJECT\_ENTITY guid='`1077936131`' parent=(10014021)<br>
**RESOURCE** "**Chubby Adult Male**" OBJECT\_ENTITY guid='`1077936132`' parent=(10010010)<br>
**RESOURCE** "**Cylinder-Shaped Water Body**" OBJECT\_ENTITY guid='`1077936133`' parent=(10005107)<br>
**RESOURCE** "**Cylinder**" OBJECT\_ENTITY guid='`1077936134`' parent=(10009008)<br>
**RESOURCE** "**Challenge Coin Loot**" OBJECT\_ENTITY guid='`1077936138`' parent=(10007002)<br>
**RESOURCE** "**Large Anemo Slime**" CREATION\_ENTITY guid='`1082130433`' parent=(30001003)<br>
**RESOURCE** "**Treasure Hoarder Scout**" CREATION\_ENTITY guid='`1082130434`' parent=(30006009)<br>
**RESOURCE** "**Stone Slope**" STATIC\_ENTITY guid='`1077936135`' parent=(20001028)<br>
**RESOURCE** "**Polearm**" STATIC\_ENTITY guid='`1077936136`' parent=(20002270)<br>
**RESOURCE** "**Hammer**" STATIC\_ENTITY guid='`1077936137`' parent=(20001942)<br>
**RESOURCE** "**Terrain01**" TERRAIN\_ENTITY guid='`1073741825`'<br>
**RESOURCE** "**Terrain02**" TERRAIN\_ENTITY guid='`1073741826`'<br>
**RESOURCE** "**Terrain03**" TERRAIN\_ENTITY guid='`1073741827`'<br>
**RESOURCE** "**Special Number**" INTERFACE\_LAYOUT guid='`1073741863`'<br>
**RESOURCE** "**PresetButton**" INTERFACE\_LAYOUT guid='`1073741865`'<br>
**RESOURCE** "**Asset Group**" INTERFACE\_LAYOUT guid='`1073741868`'<br>
**RESOURCE** "**Default Layout**" INTERFACE\_LAYOUT guid='`1073741825`'<br>
**RESOURCE** "**Custom Layout**" INTERFACE\_LAYOUT guid='`1073741846`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741841`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741842`'<br>
**RESOURCE** "**ExclusiveEleGroupHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741843`'<br>
**RESOURCE** "**ClientUIRootHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741844`'<br>
**RESOURCE** "**ClientUIPrototypeHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741845`'<br>
**RESOURCE** "**Environment Configuration**" ENVIRONMENT\_CONFIGURATION guid='`1186988033`'<br>
**RESOURCE** "**Environment Configuration\_1**" ENVIRONMENT\_CONFIGURATION guid='`1186988034`'<br>
**RESOURCE** "**Path**" PATH guid='`1073741825`'<br>
**RESOURCE** "**Path\_1**" PATH guid='`1073741826`'<br>
**RESOURCE** "**Shield**" SHIELD guid='`1157627905`'<br>
**RESOURCE** "**Shield\_1**" SHIELD guid='`1157627906`'<br>
**RESOURCE** "**Create Preset Point**" PRESET\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Create Preset Point1**" PRESET\_POINT guid='`1073741826`'<br>
**RESOURCE** "**Spawn Point1**" GIL\_RESPAWN\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Spawn Point2**" GIL\_RESPAWN\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324737`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324738`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324739`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324740`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324741`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324742`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324743`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324744`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324745`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324746`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324747`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324748`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324749`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324750`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324751`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324752`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324753`'<br>
**RESOURCE** "**Custom Player Template**" GIL\_PLAYER\_ENTITY guid='`1086324754`'<br>
**RESOURCE** "**Default Template(Edit Character)**" GIL\_CHARACTER\_ENTITY guid='`1090519041`'<br>
**RESOURCE** "**Custom Player Template(Edit Character)**" GIL\_CHARACTER\_ENTITY guid='`1090519042`'<br>
**RESOURCE** "**Custom Growth Curve**" GIL\_GROWTH\_CURVE guid='`1094713345`'<br>
**RESOURCE** "**Custom Growth Curve\_1**" GIL\_GROWTH\_CURVE guid='`1094713346`'<br>
**RESOURCE** "**Temporary In-game Save Data**" class#41 guid='`1073741825`'<br>
**RESOURCE** "" class#41 guid='`1073741825`'<br>
**RESOURCE** "" class#41 guid='`1073741826`'<br>
**RESOURCE** "" class#41 guid='`1073741825`'<br>
**RESOURCE** "" class#41 guid='`1073741826`'<br>
**RESOURCE** "" class#41 guid='`1073741825`'<br>
**RESOURCE** "" class#41 guid='`1073741826`'<br>
**RESOURCE** "**Mirrored Save Playtest Data**" class#41 guid='`1073741825`'<br>
**RESOURCE** "**Create Currency**" GIL\_CONFIG\_11 guid='`1115684865`'<br>
**RESOURCE** "**Equipment Slot Template**" GIL\_CONFIG\_13 guid='`1153433601`'<br>
**RESOURCE** "**Type Name**" GIL\_CONFIG\_14 guid='`1124073473`'<br>
**RESOURCE** "**Tag Name**" GIL\_CONFIG\_15 guid='`1128267777`'<br>
**RESOURCE** "**Affix Name**" GIL\_CONFIG\_16 guid='`1132462081`'<br>
**RESOURCE** "**Gorgeous Performance Box**" GIL\_CONFIG\_24 guid='`1178599425`'<br>
**RESOURCE** "**Wonderland Commendation**" GIL\_CONFIG\_33 guid='`1212153857`'<br>
**RESOURCE** "**Wonderland Task**" GIL\_CONFIG\_34 guid='`1216348161`'<br>
**RESOURCE** "**Wonderland Task\_1**" GIL\_CONFIG\_34 guid='`1216348162`'<br>
**RESOURCE** "**Player Notification**" GIL\_PLAYER\_NOTIFICATION guid='`1073741825`'<br>
**RESOURCE** "**New Scene Generation Template**" SCENE\_GENERATION\_TEMPLATE\_A guid='`1073741825`'<br>
**RESOURCE** "**New Scene Generation Template\_1**" SCENE\_GENERATION\_TEMPLATE\_B guid='`1073741826`'<br>
**RESOURCE** "**New Scene Generation Template\_2**" SCENE\_GENERATION\_TEMPLATE\_B guid='`1073741827`'<br>
**RESOURCE** "**Image**" UI\_CONTROL guid='`1073741869`'<br>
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
**RESOURCE** "**Voice Chat Hint Queue**" UI\_CONTROL guid='`1073741839`'<br>
**RESOURCE** "**Function Button Area**" UI\_CONTROL guid='`1073741840`'<br>
**RESOURCE** "**Mini-Map**" UI\_CONTROL guid='`1073741847`'<br>
**RESOURCE** "**Skill Area**" UI\_CONTROL guid='`1073741848`'<br>
**RESOURCE** "**Team Information**" UI\_CONTROL guid='`1073741849`'<br>
**RESOURCE** "**Character HP Bar**" UI\_CONTROL guid='`1073741850`'<br>
**RESOURCE** "**Joystick**" UI\_CONTROL guid='`1073741851`'<br>
**RESOURCE** "**Creation HP Bar**" UI\_CONTROL guid='`1073741852`'<br>
**RESOURCE** "**Exit Button**" UI\_CONTROL guid='`1073741853`'<br>
**RESOURCE** "**Voice-Over**" UI\_CONTROL guid='`1073741854`'<br>
**RESOURCE** "**Tab**" UI\_CONTROL guid='`1073741855`'<br>
**RESOURCE** "**Chat Button**" UI\_CONTROL guid='`1073741856`'<br>
**RESOURCE** "**Network Status**" UI\_CONTROL guid='`1073741857`'<br>
**RESOURCE** "**Struggle Button**" UI\_CONTROL guid='`1073741858`'<br>
**RESOURCE** "**Voice Chat Button**" UI\_CONTROL guid='`1073741859`'<br>
**RESOURCE** "**Voice Chat Hint Queue**" UI\_CONTROL guid='`1073741860`'<br>
**RESOURCE** "**Function Button Area**" UI\_CONTROL guid='`1073741861`'<br>
**RESOURCE** "**Interactive Button**" UI\_CONTROL guid='`1073741870`'<br>
**RESOURCE** "**Special Number**" UI\_CONTROL guid='`1073741862`'<br>
**RESOURCE** "**Asset Group**" UI\_CONTROL guid='`1073741867`'<br>
**RESOURCE** "**Image**" UI\_CONTROL guid='`1073741866`'<br>
**RESOURCE** "**PresetButton**" UI\_CONTROL guid='`1073741864`'

# FILE `sharedmode_before.gia`

## Graphs

**GRAPH** '*Graph*' ENTITY\_NODE\_GRAPH guid='`1073741825`' nodes=0

## Resources

**RESOURCE** "**Default Template**" PLAYER\_TEMPLATE guid='`1086324737`'<br>
MOUNT '*Graph*' -\> PLAYER\_TEMPLATE "**Default Template**" player<br>
**RESOURCE** "**Custom Player Template**" PLAYER\_TEMPLATE guid='`1086324738`'<br>
**RESOURCE** "**Default Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519041`'<br>
**RESOURCE** "**Custom Player Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519042`'<br>
**RESOURCE** "**Custom Class**" CLASS guid='`1090519041`'<br>
**RESOURCE** "**Custom Class\_1**" CLASS guid='`1090519042`'<br>
**RESOURCE** "**Custom Skill**" SKILL guid='`1098907649`' parent=\[instant\]<br>
**RESOURCE** "**Control Skill**" CONTROL\_SKILL guid='`1228931073`' parent=\[control\_normal\]<br>
**RESOURCE** "**Skill Variable**" SKILL\_VARIABLE guid='`1207959553`'<br>
**RESOURCE** "**New Status**" UNIT\_STATUS guid='`1077936129`'<br>
**RESOURCE** "**New Status\_1**" UNIT\_STATUS guid='`1077936130`'<br>
**RESOURCE** "**New Projectile**" PROJECTILE guid='`1077936129`'<br>
**RESOURCE** "**Custom Template**" SHOP\_TEMPLATE guid='`1136656385`'<br>
**RESOURCE** "**New Item**" ITEM guid='`1107296257`'<br>
**RESOURCE** "**New Item\_1**" ITEM guid='`1107296258`'<br>
**RESOURCE** "**Unit Tags**" UNIT\_TAG guid='`1073741825`'<br>
**RESOURCE** "**Scan Tag Template**" SCAN\_TAG guid='`1161822209`'<br>
**RESOURCE** "**Entity Deployment Group**" ENTITY\_DEPLOYMENT\_GROUP guid='`1073741825`'<br>
**RESOURCE** "**Entity Deployment Group\_1**" ENTITY\_DEPLOYMENT\_GROUP guid='`1073741826`'<br>
**RESOURCE** "**Light Source**" LIGHT\_SOURCE guid='`1182793729`'<br>
**RESOURCE** "**Light Source\_1**" LIGHT\_SOURCE guid='`1182793730`'<br>
**RESOURCE** "**VFX Tool**" VFX\_TOOL guid='`1199570945`'<br>
**RESOURCE** "**VFX Tool\_1**" VFX\_TOOL guid='`1199570946`'<br>
**RESOURCE** "**Custom Camera**" CAMERA guid='`1073741825`'<br>
**RESOURCE** "**Custom Camera\_1**" CAMERA guid='`1073741826`'<br>
**RESOURCE** "**Cuboid**" OBJECT guid='`1077936130`' parent=(entities: **0**)<br>
**RESOURCE** "**Teen Male**" OBJECT guid='`1077936131`' parent=(entities: **0**)<br>
**RESOURCE** "**Challenge Coin Loot**" OBJECT guid='`1077936132`' parent=(entities: **0**)<br>
**RESOURCE** "**Prefab Group**" OBJECT guid='`1077936133`' parent=(entities: **0**)<br>
**RESOURCE** "**Cryo Abyss Mage**" CREATION guid='`1082130433`'<br>
**RESOURCE** "**Stone Functional Platform**" OBJECT\_ENTITY guid='`1077936129`' parent=(20001221)<br>
**RESOURCE** "**Elemental Torch**" OBJECT\_ENTITY guid='`1077936130`' parent=(20001219)<br>
**RESOURCE** "**Adult Female**" OBJECT\_ENTITY guid='`1077936131`' parent=(10014021)<br>
**RESOURCE** "**Chubby Adult Male**" OBJECT\_ENTITY guid='`1077936132`' parent=(10010010)<br>
**RESOURCE** "**Cylinder-Shaped Water Body**" OBJECT\_ENTITY guid='`1077936133`' parent=(10005107)<br>
**RESOURCE** "**Cylinder**" OBJECT\_ENTITY guid='`1077936134`' parent=(10009008)<br>
**RESOURCE** "**Challenge Coin Loot**" OBJECT\_ENTITY guid='`1077936138`' parent=(10007002)<br>
**RESOURCE** "**Large Anemo Slime**" CREATION\_ENTITY guid='`1082130433`' parent=(30001003)<br>
**RESOURCE** "**Treasure Hoarder Scout**" CREATION\_ENTITY guid='`1082130434`' parent=(30006009)<br>
**RESOURCE** "**Stone Slope**" STATIC\_ENTITY guid='`1077936135`' parent=(20001028)<br>
**RESOURCE** "**Polearm**" STATIC\_ENTITY guid='`1077936136`' parent=(20002270)<br>
**RESOURCE** "**Hammer**" STATIC\_ENTITY guid='`1077936137`' parent=(20001942)<br>
**RESOURCE** "**Terrain01**" TERRAIN\_ENTITY guid='`1073741825`'<br>
**RESOURCE** "**Terrain02**" TERRAIN\_ENTITY guid='`1073741826`'<br>
**RESOURCE** "**Terrain03**" TERRAIN\_ENTITY guid='`1073741827`'<br>
**RESOURCE** "**Default Layout**" INTERFACE\_LAYOUT guid='`1073741825`'<br>
**RESOURCE** "**Custom Layout**" INTERFACE\_LAYOUT guid='`1073741846`'<br>
**RESOURCE** "**Special Number**" UI\_CONTROL\_GROUP guid='`1073741863`'<br>
**RESOURCE** "**Environment Configuration**" ENVIRONMENT\_CONFIGURATION guid='`1186988033`'<br>
**RESOURCE** "**Environment Configuration\_1**" ENVIRONMENT\_CONFIGURATION guid='`1186988034`'<br>
**RESOURCE** "**Path**" PATH guid='`1073741825`'<br>
**RESOURCE** "**Path\_1**" PATH guid='`1073741826`'<br>
**RESOURCE** "**Shield**" SHIELD guid='`1157627905`'<br>
**RESOURCE** "**Shield\_1**" SHIELD guid='`1157627906`'<br>
**RESOURCE** "**Create Preset Point**" PRESET\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Create Preset Point1**" PRESET\_POINT guid='`1073741826`'<br>
**RESOURCE** "" class#41 guid='`1073741825`'<br>
**RESOURCE** "**Gorgeous Performance Box**" class#50 guid='`1178599425`'<br>
**RESOURCE** "**Asset Group**" class#61 guid='`1073741868`'<br>
**RESOURCE** "**Manage Peripheral System**" class#66 guid='`1073741825`'<br>
**RESOURCE** "**Manage Background Music**" class#67 guid='`1073741825`'<br>
**RESOURCE** "**Stage Settings**" class#68 guid='`1073741825`'<br>
**RESOURCE** "**PresetButton**" class#70 guid='`1073741865`'<br>
**RESOURCE** "" class#72 guid='`1073741825`'<br>
**RESOURCE** "" class#73 guid='`1073741825`'<br>
**RESOURCE** "**Create Currency**" CURRENCY guid='`1115684865`'<br>
**RESOURCE** "**New Scene Generation Template**" SCENE\_GENERATION\_TEMPLATE\_A guid='`1073741825`'<br>
**RESOURCE** "**New Scene Generation Template\_1**" SCENE\_GENERATION\_TEMPLATE\_B guid='`1073741826`'<br>
**RESOURCE** "**New Scene Generation Template\_2**" SCENE\_GENERATION\_TEMPLATE\_B guid='`1073741827`'<br>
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
**RESOURCE** "**Voice Chat Hint Queue**" UI\_CONTROL guid='`1073741839`'<br>
**RESOURCE** "**Function Button Area**" UI\_CONTROL guid='`1073741840`'<br>
**RESOURCE** "**Mini-Map**" UI\_CONTROL guid='`1073741847`'<br>
**RESOURCE** "**Skill Area**" UI\_CONTROL guid='`1073741848`'<br>
**RESOURCE** "**Team Information**" UI\_CONTROL guid='`1073741849`'<br>
**RESOURCE** "**Character HP Bar**" UI\_CONTROL guid='`1073741850`'<br>
**RESOURCE** "**Joystick**" UI\_CONTROL guid='`1073741851`'<br>
**RESOURCE** "**Creation HP Bar**" UI\_CONTROL guid='`1073741852`'<br>
**RESOURCE** "**Exit Button**" UI\_CONTROL guid='`1073741853`'<br>
**RESOURCE** "**Voice-Over**" UI\_CONTROL guid='`1073741854`'<br>
**RESOURCE** "**Tab**" UI\_CONTROL guid='`1073741855`'<br>
**RESOURCE** "**Chat Button**" UI\_CONTROL guid='`1073741856`'<br>
**RESOURCE** "**Network Status**" UI\_CONTROL guid='`1073741857`'<br>
**RESOURCE** "**Struggle Button**" UI\_CONTROL guid='`1073741858`'<br>
**RESOURCE** "**Voice Chat Button**" UI\_CONTROL guid='`1073741859`'<br>
**RESOURCE** "**Voice Chat Hint Queue**" UI\_CONTROL guid='`1073741860`'<br>
**RESOURCE** "**Function Button Area**" UI\_CONTROL guid='`1073741861`'<br>
**RESOURCE** "**Interactive Button**" UI\_CONTROL guid='`1073741870`'<br>
**RESOURCE** "**Image**" UI\_CONTROL guid='`1073741869`'

# FILE `sharedmode_before.gil`

## Graphs

**GRAPH** /(default)/'*Graph*' ENTITY\_NODE\_GRAPH guid='`1073741825`' nodes=0

## Resources

**RESOURCE** "**Stage Entity**" GIL\_LEVEL\_ENTITY guid='`1094713345`'<br>
MOUNT '*Graph*' -\> GIL\_LEVEL\_ENTITY "**Stage Entity**" entity<br>
**RESOURCE** "**Default Template**" PLAYER\_TEMPLATE guid='`1086324737`'<br>
MOUNT '*Graph*' -\> PLAYER\_TEMPLATE "**Default Template**" player<br>
**RESOURCE** "**Custom Player Template**" PLAYER\_TEMPLATE guid='`1086324738`'<br>
**RESOURCE** "**Default Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519041`'<br>
**RESOURCE** "**Custom Player Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519042`'<br>
**RESOURCE** "**Custom Class**" CLASS guid='`1090519041`'<br>
**RESOURCE** "**Custom Class\_1**" CLASS guid='`1090519042`'<br>
**RESOURCE** /(default)/"**Custom Skill**" SKILL guid='`1098907649`' parent=\[instant\]<br>
**RESOURCE** /(default)/"**Control Skill**" CONTROL\_SKILL guid='`1228931073`' parent=\[control\_normal\]<br>
**RESOURCE** "**Skill Variable**" SKILL\_VARIABLE guid='`1207959553`'<br>
**RESOURCE** /(default)/"**New Status**" UNIT\_STATUS guid='`1077936129`'<br>
**RESOURCE** /(default)/"**New Status\_1**" UNIT\_STATUS guid='`1077936130`'<br>
**RESOURCE** "**Global Timer1**" GLOBAL\_TIMER guid='`null`'<br>
**RESOURCE** "**Global Timer2**" GLOBAL\_TIMER guid='`null`'<br>
**RESOURCE** "**New Projectile**" PROJECTILE guid='`1077936129`'<br>
**RESOURCE** "**Inventory Template**" GIL\_INVENTORY\_TEMPLATE guid='`1119879169`'<br>
**RESOURCE** "**Custom Template**" SHOP\_TEMPLATE guid='`1136656385`'<br>
**RESOURCE** "**New Item**" ITEM guid='`1107296257`'<br>
**RESOURCE** "**New Item\_1**" ITEM guid='`1107296258`'<br>
**RESOURCE** "**Unit Tags**" UNIT\_TAG guid='`1073741825`'<br>
**RESOURCE** "**Scan Tag Template**" SCAN\_TAG guid='`1161822209`'<br>
**RESOURCE** "**Entity Deployment Group**" ENTITY\_DEPLOYMENT\_GROUP guid='`1073741825`'<br>
**RESOURCE** "**Entity Deployment Group\_1**" ENTITY\_DEPLOYMENT\_GROUP guid='`1073741826`'<br>
**RESOURCE** "**Light Source**" LIGHT\_SOURCE guid='`1182793729`'<br>
**RESOURCE** "**Light Source\_1**" LIGHT\_SOURCE guid='`1182793730`'<br>
**RESOURCE** "**VFX Tool**" VFX\_TOOL guid='`1199570945`'<br>
**RESOURCE** "**VFX Tool\_1**" VFX\_TOOL guid='`1199570946`'<br>
**RESOURCE** "**Custom Camera**" CAMERA guid='`1073741825`'<br>
**RESOURCE** "**Custom Camera\_1**" CAMERA guid='`1073741826`'<br>
**RESOURCE** /(default)/"**Cuboid**" OBJECT guid='`1077936130`' parent=(entities: **0**)<br>
**RESOURCE** /(default)/"**Teen Male**" OBJECT guid='`1077936131`' parent=(entities: **0**)<br>
**RESOURCE** "**Challenge Coin Loot**" OBJECT guid='`1077936132`' parent=(entities: **0**)<br>
**RESOURCE** "**Prefab Group**" OBJECT guid='`1077936133`' parent=(entities: **0**)<br>
**RESOURCE** "**Cryo Abyss Mage**" CREATION guid='`1082130433`'<br>
**RESOURCE** "**Stone Functional Platform**" OBJECT\_ENTITY guid='`1077936129`' parent=(20001221)<br>
**RESOURCE** "**Elemental Torch**" OBJECT\_ENTITY guid='`1077936130`' parent=(20001219)<br>
**RESOURCE** "**Adult Female**" OBJECT\_ENTITY guid='`1077936131`' parent=(10014021)<br>
**RESOURCE** "**Chubby Adult Male**" OBJECT\_ENTITY guid='`1077936132`' parent=(10010010)<br>
**RESOURCE** "**Cylinder-Shaped Water Body**" OBJECT\_ENTITY guid='`1077936133`' parent=(10005107)<br>
**RESOURCE** "**Cylinder**" OBJECT\_ENTITY guid='`1077936134`' parent=(10009008)<br>
**RESOURCE** "**Challenge Coin Loot**" OBJECT\_ENTITY guid='`1077936138`' parent=(10007002)<br>
**RESOURCE** "**Large Anemo Slime**" CREATION\_ENTITY guid='`1082130433`' parent=(30001003)<br>
**RESOURCE** "**Treasure Hoarder Scout**" CREATION\_ENTITY guid='`1082130434`' parent=(30006009)<br>
**RESOURCE** "**Stone Slope**" STATIC\_ENTITY guid='`1077936135`' parent=(20001028)<br>
**RESOURCE** "**Polearm**" STATIC\_ENTITY guid='`1077936136`' parent=(20002270)<br>
**RESOURCE** "**Hammer**" STATIC\_ENTITY guid='`1077936137`' parent=(20001942)<br>
**RESOURCE** "**Terrain01**" TERRAIN\_ENTITY guid='`1073741825`'<br>
**RESOURCE** "**Terrain02**" TERRAIN\_ENTITY guid='`1073741826`'<br>
**RESOURCE** "**Terrain03**" TERRAIN\_ENTITY guid='`1073741827`'<br>
**RESOURCE** "**Special Number**" INTERFACE\_LAYOUT guid='`1073741863`'<br>
**RESOURCE** "**PresetButton**" INTERFACE\_LAYOUT guid='`1073741865`'<br>
**RESOURCE** "**Asset Group**" INTERFACE\_LAYOUT guid='`1073741868`'<br>
**RESOURCE** "**Default Layout**" INTERFACE\_LAYOUT guid='`1073741825`'<br>
**RESOURCE** "**Custom Layout**" INTERFACE\_LAYOUT guid='`1073741846`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741841`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741842`'<br>
**RESOURCE** "**ExclusiveEleGroupHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741843`'<br>
**RESOURCE** "**ClientUIRootHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741844`'<br>
**RESOURCE** "**ClientUIPrototypeHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741845`'<br>
**RESOURCE** "**Environment Configuration**" ENVIRONMENT\_CONFIGURATION guid='`1186988033`'<br>
**RESOURCE** "**Environment Configuration\_1**" ENVIRONMENT\_CONFIGURATION guid='`1186988034`'<br>
**RESOURCE** "**Path**" PATH guid='`1073741825`'<br>
**RESOURCE** "**Path\_1**" PATH guid='`1073741826`'<br>
**RESOURCE** "**Shield**" SHIELD guid='`1157627905`'<br>
**RESOURCE** "**Shield\_1**" SHIELD guid='`1157627906`'<br>
**RESOURCE** "**Create Preset Point**" PRESET\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Create Preset Point1**" PRESET\_POINT guid='`1073741826`'<br>
**RESOURCE** "**Spawn Point1**" GIL\_RESPAWN\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Spawn Point2**" GIL\_RESPAWN\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324737`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324738`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324739`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324740`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324741`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324742`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324743`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324744`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324745`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324746`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324747`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324748`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324749`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324750`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324751`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324752`'<br>
**RESOURCE** "**Default Template**" GIL\_PLAYER\_ENTITY guid='`1086324753`'<br>
**RESOURCE** "**Custom Player Template**" GIL\_PLAYER\_ENTITY guid='`1086324754`'<br>
**RESOURCE** "**Default Template(Edit Character)**" GIL\_CHARACTER\_ENTITY guid='`1090519041`'<br>
**RESOURCE** "**Custom Player Template(Edit Character)**" GIL\_CHARACTER\_ENTITY guid='`1090519042`'<br>
**RESOURCE** "**Custom Growth Curve**" GIL\_GROWTH\_CURVE guid='`1094713345`'<br>
**RESOURCE** "**Custom Growth Curve\_1**" GIL\_GROWTH\_CURVE guid='`1094713346`'<br>
**RESOURCE** "**Temporary In-game Save Data**" class#41 guid='`1073741825`'<br>
**RESOURCE** "" class#41 guid='`1073741825`'<br>
**RESOURCE** "" class#41 guid='`1073741826`'<br>
**RESOURCE** "" class#41 guid='`1073741825`'<br>
**RESOURCE** "" class#41 guid='`1073741826`'<br>
**RESOURCE** "" class#41 guid='`1073741825`'<br>
**RESOURCE** "" class#41 guid='`1073741826`'<br>
**RESOURCE** "**Mirrored Save Playtest Data**" class#41 guid='`1073741825`'<br>
**RESOURCE** "**Create Currency**" GIL\_CONFIG\_11 guid='`1115684865`'<br>
**RESOURCE** "**Equipment Slot Template**" GIL\_CONFIG\_13 guid='`1153433601`'<br>
**RESOURCE** "**Type Name**" GIL\_CONFIG\_14 guid='`1124073473`'<br>
**RESOURCE** "**Tag Name**" GIL\_CONFIG\_15 guid='`1128267777`'<br>
**RESOURCE** "**Affix Name**" GIL\_CONFIG\_16 guid='`1132462081`'<br>
**RESOURCE** "**Gorgeous Performance Box**" GIL\_CONFIG\_24 guid='`1178599425`'<br>
**RESOURCE** "**Wonderland Commendation**" GIL\_CONFIG\_33 guid='`1212153857`'<br>
**RESOURCE** "**Wonderland Task**" GIL\_CONFIG\_34 guid='`1216348161`'<br>
**RESOURCE** "**Wonderland Task\_1**" GIL\_CONFIG\_34 guid='`1216348162`'<br>
**RESOURCE** "**Player Notification**" GIL\_PLAYER\_NOTIFICATION guid='`1073741825`'<br>
**RESOURCE** "**New Scene Generation Template**" SCENE\_GENERATION\_TEMPLATE\_A guid='`1073741825`'<br>
**RESOURCE** "**New Scene Generation Template\_1**" SCENE\_GENERATION\_TEMPLATE\_B guid='`1073741826`'<br>
**RESOURCE** "**New Scene Generation Template\_2**" SCENE\_GENERATION\_TEMPLATE\_B guid='`1073741827`'<br>
**RESOURCE** "**Image**" UI\_CONTROL guid='`1073741869`'<br>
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
**RESOURCE** "**Voice Chat Hint Queue**" UI\_CONTROL guid='`1073741839`'<br>
**RESOURCE** "**Function Button Area**" UI\_CONTROL guid='`1073741840`'<br>
**RESOURCE** "**Mini-Map**" UI\_CONTROL guid='`1073741847`'<br>
**RESOURCE** "**Skill Area**" UI\_CONTROL guid='`1073741848`'<br>
**RESOURCE** "**Team Information**" UI\_CONTROL guid='`1073741849`'<br>
**RESOURCE** "**Character HP Bar**" UI\_CONTROL guid='`1073741850`'<br>
**RESOURCE** "**Joystick**" UI\_CONTROL guid='`1073741851`'<br>
**RESOURCE** "**Creation HP Bar**" UI\_CONTROL guid='`1073741852`'<br>
**RESOURCE** "**Exit Button**" UI\_CONTROL guid='`1073741853`'<br>
**RESOURCE** "**Voice-Over**" UI\_CONTROL guid='`1073741854`'<br>
**RESOURCE** "**Tab**" UI\_CONTROL guid='`1073741855`'<br>
**RESOURCE** "**Chat Button**" UI\_CONTROL guid='`1073741856`'<br>
**RESOURCE** "**Network Status**" UI\_CONTROL guid='`1073741857`'<br>
**RESOURCE** "**Struggle Button**" UI\_CONTROL guid='`1073741858`'<br>
**RESOURCE** "**Voice Chat Button**" UI\_CONTROL guid='`1073741859`'<br>
**RESOURCE** "**Voice Chat Hint Queue**" UI\_CONTROL guid='`1073741860`'<br>
**RESOURCE** "**Function Button Area**" UI\_CONTROL guid='`1073741861`'<br>
**RESOURCE** "**Interactive Button**" UI\_CONTROL guid='`1073741870`'<br>
**RESOURCE** "**Special Number**" UI\_CONTROL guid='`1073741862`'<br>
**RESOURCE** "**Asset Group**" UI\_CONTROL guid='`1073741867`'<br>
**RESOURCE** "**Image**" UI\_CONTROL guid='`1073741866`'<br>
**RESOURCE** "**PresetButton**" UI\_CONTROL guid='`1073741864`'

# FILE `status_vfx.gia`

## Graphs

**GRAPH** '<u>\<filter\></u>*0*' BOOLEAN\_FILTER\_GRAPH guid='`1082130437`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*1*' BOOLEAN\_FILTER\_GRAPH guid='`1082130434`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*2*' BOOLEAN\_FILTER\_GRAPH guid='`1082130435`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*3*' BOOLEAN\_FILTER\_GRAPH guid='`1082130436`' nodes=1

## Resources

**RESOURCE** "**Custom Skill**" SKILL guid='`1098907649`' parent=\[instant\]<br>
**RESOURCE** "**Ref\_bare**" UNIT\_STATUS guid='`1077936129`'<br>
**RESOURCE** "**Ref\_filtered**" UNIT\_STATUS guid='`1077936130`'<br>
MOUNT '<u>\<filter\></u>*1*' -\> UNIT\_STATUS "**Ref\_filtered**" filter<br>
MOUNT '<u>\<filter\></u>*2*' -\> UNIT\_STATUS "**Ref\_filtered**" filter<br>
MOUNT '<u>\<filter\></u>*3*' -\> UNIT\_STATUS "**Ref\_filtered**" filter<br>
**RESOURCE** "**VFX Tool**" VFX\_TOOL guid='`1199570946`'<br>
MOUNT '<u>\<filter\></u>*0*' -\> VFX\_TOOL "**VFX Tool**" filter
