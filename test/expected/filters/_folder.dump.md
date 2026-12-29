# FILE `filters_a.gil`

## Graphs

**GRAPH** /(default)/'<u>\<filter\></u>*Bubble\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130439`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*CharDis\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130453`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*CreaDis\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130452`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Hit\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130444`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Loot\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130443`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Nameplate\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130440`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Proj\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130447`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Scan\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130435`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Tab\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130433`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*VFX\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130448`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Bubble\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130438`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*CharDis\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130450`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*CreaDis\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130451`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Hit\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130445`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Loot\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130442`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Nameplate\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130441`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Proj\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130446`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Scan\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130436`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Tab\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130434`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*VFX\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130449`' nodes=1

## Resources

**RESOURCE** "**Stage Entity**" GIL\_LEVEL\_ENTITY guid='`1094713345`'<br>
**RESOURCE** "**Default Template**" PLAYER\_TEMPLATE guid='`1086324737`'<br>
**RESOURCE** "**Default Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519041`'<br>
**RESOURCE** "**Custom Class**" CLASS guid='`1090519041`'<br>
**RESOURCE** "**Proj1**" PROJECTILE guid='`1077936140`'<br>
**RESOURCE** "**Proj2**" PROJECTILE guid='`1077936141`'<br>
MOUNT '<u>\<filter\></u>*Proj\_Bool*' -\> PROJECTILE "**Proj2**" filter<br>
**RESOURCE** "**Proj3**" PROJECTILE guid='`1077936142`'<br>
MOUNT '<u>\<filter\></u>*Proj\_Int*' -\> PROJECTILE "**Proj3**" filter<br>
**RESOURCE** "**Inventory Template**" GIL\_INVENTORY\_TEMPLATE guid='`1119879169`'<br>
**RESOURCE** "**Scan1**" SCAN\_TAG guid='`1161822209`'<br>
**RESOURCE** "**Scan2**" SCAN\_TAG guid='`1161822210`'<br>
MOUNT '<u>\<filter\></u>*Scan\_Bool*' -\> SCAN\_TAG "**Scan2**" filter<br>
**RESOURCE** "**Scan3**" SCAN\_TAG guid='`1161822211`'<br>
MOUNT '<u>\<filter\></u>*Scan\_Int*' -\> SCAN\_TAG "**Scan3**" filter<br>
**RESOURCE** "**Custom Camera**" CAMERA guid='`1073741825`'<br>
**RESOURCE** /(default)/"**Tab**" OBJECT guid='`1077936129`' parent=(entities: **0**)<br>
MOUNT '<u>\<filter\></u>*Tab\_Bool*' -\> OBJECT "**Tab**" filter<br>
MOUNT '<u>\<filter\></u>*Tab\_Int*' -\> OBJECT "**Tab**" filter<br>
**RESOURCE** /(default)/"**Nothing**" OBJECT guid='`1077936130`' parent=(entities: **0**)<br>
**RESOURCE** /(default)/"**Scan**" OBJECT guid='`1077936131`' parent=(entities: **0**)<br>
**RESOURCE** /(default)/"**Bubble**" OBJECT guid='`1077936132`' parent=(entities: **0**)<br>
MOUNT '<u>\<filter\></u>*Bubble\_Int*' -\> OBJECT "**Bubble**" filter<br>
MOUNT '<u>\<filter\></u>*Bubble\_Bool*' -\> OBJECT "**Bubble**" filter<br>
**RESOURCE** /(default)/"**Nameplate**" OBJECT guid='`1077936133`' parent=(entities: **0**)<br>
MOUNT '<u>\<filter\></u>*Nameplate\_Int*' -\> OBJECT "**Nameplate**" filter<br>
MOUNT '<u>\<filter\></u>*Nameplate\_Bool*' -\> OBJECT "**Nameplate**" filter<br>
**RESOURCE** /(default)/"**Hit1**" OBJECT guid='`1077936137`' parent=(entities: **0**)<br>
**RESOURCE** /(default)/"**Hit2**" OBJECT guid='`1077936138`' parent=(entities: **0**)<br>
MOUNT '<u>\<filter\></u>*Hit\_Bool*' -\> OBJECT "**Hit2**" filter<br>
**RESOURCE** /(default)/"**Hit3**" OBJECT guid='`1077936139`' parent=(entities: **0**)<br>
MOUNT '<u>\<filter\></u>*Hit\_Int*' -\> OBJECT "**Hit3**" filter<br>
**RESOURCE** /(default)/"**VFX**" OBJECT guid='`1077936143`' parent=(entities: **0**)<br>
MOUNT '<u>\<filter\></u>*VFX\_Bool*' -\> OBJECT "**VFX**" filter<br>
MOUNT '<u>\<filter\></u>*VFX\_Int*' -\> OBJECT "**VFX**" filter<br>
**RESOURCE** /(default)/"**Disruptor**" OBJECT guid='`1077936144`' parent=(entities: **0**)<br>
MOUNT '<u>\<filter\></u>*CreaDis\_Int*' -\> OBJECT "**Disruptor**" filter<br>
MOUNT '<u>\<filter\></u>*CreaDis\_Bool*' -\> OBJECT "**Disruptor**" filter<br>
MOUNT '<u>\<filter\></u>*CharDis\_Int*' -\> OBJECT "**Disruptor**" filter<br>
MOUNT '<u>\<filter\></u>*CharDis\_Bool*' -\> OBJECT "**Disruptor**" filter<br>
**RESOURCE** "**Loot1**" OBJECT guid='`1077936134`' parent=(entities: **0**)<br>
**RESOURCE** "**Loot2**" OBJECT guid='`1077936135`' parent=(entities: **0**)<br>
MOUNT '<u>\<filter\></u>*Loot\_Bool*' -\> OBJECT "**Loot2**" filter<br>
**RESOURCE** "**Loot3**" OBJECT guid='`1077936136`' parent=(entities: **0**)<br>
MOUNT '<u>\<filter\></u>*Loot\_Int*' -\> OBJECT "**Loot3**" filter<br>
**RESOURCE** "**Name**" OBJECT\_ENTITY guid='`1077936146`' parent=(20001010)<br>
MOUNT '<u>\<filter\></u>*Nameplate\_Int*' -\> OBJECT\_ENTITY "**Name**" filter<br>
MOUNT '<u>\<filter\></u>*Nameplate\_Bool*' -\> OBJECT\_ENTITY "**Name**" filter<br>
**RESOURCE** "**Terrain01**" TERRAIN\_ENTITY guid='`1073741825`'<br>
**RESOURCE** "**Default Layout**" INTERFACE\_LAYOUT guid='`1073741825`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741840`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741841`'<br>
**RESOURCE** "**ExclusiveEleGroupHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741842`'<br>
**RESOURCE** "**ClientUIRootHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741843`'<br>
**RESOURCE** "**ClientUIPrototypeHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741844`'<br>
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
**RESOURCE** "**Default Template(Edit Character)**" GIL\_CHARACTER\_ENTITY guid='`1090519041`'<br>
**RESOURCE** "**Custom Growth Curve**" GIL\_GROWTH\_CURVE guid='`1094713345`'<br>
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

# FILE `filters_b.gia`

## Graphs

**GRAPH** '<u>\<filter\></u>*Attack DMG Adjustment*' BOOLEAN\_FILTER\_GRAPH guid='`1082130461`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*Character Hidden*' BOOLEAN\_FILTER\_GRAPH guid='`1082130458`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*Creation Invisible*' BOOLEAN\_FILTER\_GRAPH guid='`1082130456`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*DMG Taken Adjustment*' BOOLEAN\_FILTER\_GRAPH guid='`1082130462`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*Enable Outline Effect*' BOOLEAN\_FILTER\_GRAPH guid='`1082130459`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*Enable Transparency Effect*' BOOLEAN\_FILTER\_GRAPH guid='`1082130460`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*Looped\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130455`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*Object Invisible*' BOOLEAN\_FILTER\_GRAPH guid='`1082130457`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*Scan\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130435`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*Timed\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130454`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*Scan\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130436`' nodes=1

## Resources

**RESOURCE** "**Status\_Crea**" UNIT\_STATUS guid='`1077936129`'<br>
MOUNT '<u>\<filter\></u>*Creation Invisible*' -\> UNIT\_STATUS "**Status\_Crea**" filter<br>
MOUNT '<u>\<filter\></u>*Enable Outline Effect*' -\> UNIT\_STATUS "**Status\_Crea**" filter<br>
MOUNT '<u>\<filter\></u>*Enable Transparency Effect*' -\> UNIT\_STATUS "**Status\_Crea**" filter<br>
MOUNT '<u>\<filter\></u>*Attack DMG Adjustment*' -\> UNIT\_STATUS "**Status\_Crea**" filter<br>
MOUNT '<u>\<filter\></u>*DMG Taken Adjustment*' -\> UNIT\_STATUS "**Status\_Crea**" filter<br>
**RESOURCE** "**Status\_Char**" UNIT\_STATUS guid='`1077936130`'<br>
MOUNT '<u>\<filter\></u>*Character Hidden*' -\> UNIT\_STATUS "**Status\_Char**" filter<br>
**RESOURCE** "**Status\_Obj**" UNIT\_STATUS guid='`1077936131`'<br>
MOUNT '<u>\<filter\></u>*Object Invisible*' -\> UNIT\_STATUS "**Status\_Obj**" filter<br>
**RESOURCE** "**Scan1**" SCAN\_TAG guid='`1161822209`'<br>
**RESOURCE** "**Scan2**" SCAN\_TAG guid='`1161822210`'<br>
MOUNT '<u>\<filter\></u>*Scan\_Bool*' -\> SCAN\_TAG "**Scan2**" filter<br>
**RESOURCE** "**Scan3**" SCAN\_TAG guid='`1161822211`'<br>
MOUNT '<u>\<filter\></u>*Scan\_Int*' -\> SCAN\_TAG "**Scan3**" filter<br>
**RESOURCE** "**Tool\_Timed**" VFX\_TOOL guid='`1199570945`'<br>
MOUNT '<u>\<filter\></u>*Timed\_Bool*' -\> VFX\_TOOL "**Tool\_Timed**" filter<br>
**RESOURCE** "**Tool\_Looped**" VFX\_TOOL guid='`1199570946`'<br>
MOUNT '<u>\<filter\></u>*Looped\_Bool*' -\> VFX\_TOOL "**Tool\_Looped**" filter

# FILE `filters_c.gil`

## Graphs

**GRAPH** /(default)/'<u>\<filter\></u>*Attack DMG Adjustment*' BOOLEAN\_FILTER\_GRAPH guid='`1082130461`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Character Hidden*' BOOLEAN\_FILTER\_GRAPH guid='`1082130458`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Creation Invisible*' BOOLEAN\_FILTER\_GRAPH guid='`1082130456`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*DMG Taken Adjustment*' BOOLEAN\_FILTER\_GRAPH guid='`1082130462`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Enable Outline Effect*' BOOLEAN\_FILTER\_GRAPH guid='`1082130459`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Enable Transparency Effect*' BOOLEAN\_FILTER\_GRAPH guid='`1082130460`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Looped\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130455`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Object Invisible*' BOOLEAN\_FILTER\_GRAPH guid='`1082130457`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Scan\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130435`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Timed\_Bool*' BOOLEAN\_FILTER\_GRAPH guid='`1082130454`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*Scan\_Int*' INTEGER\_FILTER\_GRAPH guid='`1082130436`' nodes=1

## Resources

**RESOURCE** "**Stage Entity**" GIL\_LEVEL\_ENTITY guid='`1094713345`'<br>
**RESOURCE** "**Default Template**" PLAYER\_TEMPLATE guid='`1086324737`'<br>
**RESOURCE** "**Default Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519041`'<br>
**RESOURCE** "**Custom Class**" CLASS guid='`1090519041`'<br>
**RESOURCE** /(default)/"**Status\_Crea**" UNIT\_STATUS guid='`1077936129`'<br>
MOUNT '<u>\<filter\></u>*Creation Invisible*' -\> UNIT\_STATUS "**Status\_Crea**" filter<br>
MOUNT '<u>\<filter\></u>*Enable Outline Effect*' -\> UNIT\_STATUS "**Status\_Crea**" filter<br>
MOUNT '<u>\<filter\></u>*Enable Transparency Effect*' -\> UNIT\_STATUS "**Status\_Crea**" filter<br>
MOUNT '<u>\<filter\></u>*Attack DMG Adjustment*' -\> UNIT\_STATUS "**Status\_Crea**" filter<br>
MOUNT '<u>\<filter\></u>*DMG Taken Adjustment*' -\> UNIT\_STATUS "**Status\_Crea**" filter<br>
**RESOURCE** /(default)/"**Status\_Char**" UNIT\_STATUS guid='`1077936130`'<br>
MOUNT '<u>\<filter\></u>*Character Hidden*' -\> UNIT\_STATUS "**Status\_Char**" filter<br>
**RESOURCE** /(default)/"**Status\_Obj**" UNIT\_STATUS guid='`1077936131`'<br>
MOUNT '<u>\<filter\></u>*Object Invisible*' -\> UNIT\_STATUS "**Status\_Obj**" filter<br>
**RESOURCE** "**Inventory Template**" GIL\_INVENTORY\_TEMPLATE guid='`1119879169`'<br>
**RESOURCE** "**Scan1**" SCAN\_TAG guid='`1161822209`'<br>
**RESOURCE** "**Scan2**" SCAN\_TAG guid='`1161822210`'<br>
MOUNT '<u>\<filter\></u>*Scan\_Bool*' -\> SCAN\_TAG "**Scan2**" filter<br>
**RESOURCE** "**Scan3**" SCAN\_TAG guid='`1161822211`'<br>
MOUNT '<u>\<filter\></u>*Scan\_Int*' -\> SCAN\_TAG "**Scan3**" filter<br>
**RESOURCE** "**Tool\_Timed**" VFX\_TOOL guid='`1199570945`'<br>
MOUNT '<u>\<filter\></u>*Timed\_Bool*' -\> VFX\_TOOL "**Tool\_Timed**" filter<br>
**RESOURCE** "**Tool\_Looped**" VFX\_TOOL guid='`1199570946`'<br>
MOUNT '<u>\<filter\></u>*Looped\_Bool*' -\> VFX\_TOOL "**Tool\_Looped**" filter<br>
**RESOURCE** "**Custom Camera**" CAMERA guid='`1073741825`'<br>
**RESOURCE** "**Terrain01**" TERRAIN\_ENTITY guid='`1073741825`'<br>
**RESOURCE** "**Default Layout**" INTERFACE\_LAYOUT guid='`1073741825`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741840`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741841`'<br>
**RESOURCE** "**ExclusiveEleGroupHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741842`'<br>
**RESOURCE** "**ClientUIRootHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741843`'<br>
**RESOURCE** "**ClientUIPrototypeHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741844`'<br>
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
**RESOURCE** "**Default Template(Edit Character)**" GIL\_CHARACTER\_ENTITY guid='`1090519041`'<br>
**RESOURCE** "**Custom Growth Curve**" GIL\_GROWTH\_CURVE guid='`1094713345`'<br>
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
