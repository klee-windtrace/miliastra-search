# FILE `attr_status_fix2.gia`

## Graphs

**GRAPH** '<u>\<status\></u>*Status Graph*' STATUS\_NODE\_GRAPH guid='`1073741825`' nodes=0<br>
**GRAPH** '<u>\<filter\></u>*F1*' BOOLEAN\_FILTER\_GRAPH guid='`1082130433`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*F2*' BOOLEAN\_FILTER\_GRAPH guid='`1082130434`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*F3*' BOOLEAN\_FILTER\_GRAPH guid='`1082130435`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*F4*' BOOLEAN\_FILTER\_GRAPH guid='`1082130436`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*F5*' BOOLEAN\_FILTER\_GRAPH guid='`1082130437`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*F6*' BOOLEAN\_FILTER\_GRAPH guid='`1082130438`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*F7*' BOOLEAN\_FILTER\_GRAPH guid='`1082130439`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*F8*' BOOLEAN\_FILTER\_GRAPH guid='`1082130440`' nodes=1<br>
**GRAPH** '<u>\<filter\></u>*F9*' BOOLEAN\_FILTER\_GRAPH guid='`1082130441`' nodes=1

## Resources

**RESOURCE** "**Default Template**" PLAYER\_TEMPLATE guid='`1086324737`'<br>
**RESOURCE** "**Default Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519041`'<br>
**RESOURCE** "**Custom Class**" CLASS guid='`1090519041`'<br>
**RESOURCE** "**Custom Skill**" SKILL guid='`1098907649`' parent=\[normal\]<br>
**RESOURCE** "**Custom Skill\_1**" SKILL guid='`1098907650`' parent=\[instant\]<br>
**RESOURCE** "**0:Default**" UNIT\_STATUS guid='`1077936129`'<br>
**RESOURCE** "**1:0+Maximun Stack = 2**" UNIT\_STATUS guid='`1077936130`'<br>
**RESOURCE** "**2:0+Overlapping Update = false**" UNIT\_STATUS guid='`1077936131`'<br>
**RESOURCE** "**3:0+Infinite Duration = true**" UNIT\_STATUS guid='`1077936132`'<br>
**RESOURCE** "**4:0+Runtime Duration = 2.00**" UNIT\_STATUS guid='`1077936133`'<br>
**RESOURCE** "**5:0+Shared Duration = true**" UNIT\_STATUS guid='`1077936134`'<br>
**RESOURCE** "**6:5+Extended Duration = 1.00**" UNIT\_STATUS guid='`1077936135`'<br>
**RESOURCE** "**7:6+Maximum Limit = true**" UNIT\_STATUS guid='`1077936136`'<br>
**RESOURCE** "**8:7+Maximum Duration = 2.0**" UNIT\_STATUS guid='`1077936137`'<br>
**RESOURCE** "**9:0+Sources Stack = false**" UNIT\_STATUS guid='`1077936138`'<br>
**RESOURCE** "**10:9+Coexistence Limit = 2**" UNIT\_STATUS guid='`1077936140`'<br>
**RESOURCE** "**11:9+Update = Minimum Time**" UNIT\_STATUS guid='`1077936141`'<br>
**RESOURCE** "**12:9+Update = Earliest Update**" UNIT\_STATUS guid='`1077936142`'<br>
**RESOURCE** "**13:9+Update = Earliest Appl**" UNIT\_STATUS guid='`1077936143`'<br>
**RESOURCE** "**14:0+Record Applier = false**" UNIT\_STATUS guid='`1077936144`'<br>
**RESOURCE** "**15:0+Yielding 1**" UNIT\_STATUS guid='`1077936145`'<br>
**RESOURCE** "**16:15+Yielding 2**" UNIT\_STATUS guid='`1077936146`'<br>
**RESOURCE** "**17:0+Replacement 3+10+5**" UNIT\_STATUS guid='`1077936147`'<br>
**RESOURCE** "**18:Everything(+1.11)**" UNIT\_STATUS guid='`1077936148`'<br>
**RESOURCE** "**A**" UNIT\_STATUS guid='`1077936149`'<br>
**RESOURCE** "**B**" UNIT\_STATUS guid='`1077936150`'<br>
MOUNT '<u>\<filter\></u>*F9*' -\> UNIT\_STATUS "**B**" filter<br>
**RESOURCE** "**C**" UNIT\_STATUS guid='`1077936151`'<br>
MOUNT '<u>\<filter\></u>*F1*' -\> UNIT\_STATUS "**C**" filter<br>
MOUNT '<u>\<filter\></u>*F2*' -\> UNIT\_STATUS "**C**" filter<br>
MOUNT '<u>\<filter\></u>*F3*' -\> UNIT\_STATUS "**C**" filter<br>
MOUNT '<u>\<filter\></u>*F4*' -\> UNIT\_STATUS "**C**" filter<br>
**RESOURCE** "**D**" UNIT\_STATUS guid='`1077936152`'<br>
MOUNT '<u>\<filter\></u>*F5*' -\> UNIT\_STATUS "**D**" filter<br>
MOUNT '<u>\<filter\></u>*F6*' -\> UNIT\_STATUS "**D**" filter<br>
MOUNT '<u>\<filter\></u>*F7*' -\> UNIT\_STATUS "**D**" filter<br>
**RESOURCE** "**E**" UNIT\_STATUS guid='`1077936153`'<br>
MOUNT '<u>\<filter\></u>*F8*' -\> UNIT\_STATUS "**E**" filter<br>
**RESOURCE** "**F**" UNIT\_STATUS guid='`1077936154`'<br>
**RESOURCE** "**A\_Def**" UNIT\_STATUS guid='`1077936155`'<br>
**RESOURCE** "**B\_Def**" UNIT\_STATUS guid='`1077936156`'<br>
**RESOURCE** "**C\_Def**" UNIT\_STATUS guid='`1077936157`'<br>
**RESOURCE** "**E\_Def**" UNIT\_STATUS guid='`1077936158`'<br>
**RESOURCE** "**F\_Def**" UNIT\_STATUS guid='`1077936159`'<br>
**RESOURCE** "**Dyn\_1**" UNIT\_STATUS guid='`1077936160`'<br>
**RESOURCE** "**Dyn\_2**" UNIT\_STATUS guid='`1077936161`'<br>
**RESOURCE** "**D\_Def**" UNIT\_STATUS guid='`1077936162`'<br>
**RESOURCE** "**19:0+Status Graph**" UNIT\_STATUS guid='`1077936163`'<br>
MOUNT '<u>\<status\></u>*Status Graph*' -\> UNIT\_STATUS "**19:0+Status Graph**" status<br>
**RESOURCE** "**G**" UNIT\_STATUS guid='`1077936164`'<br>
**RESOURCE** "**H**" UNIT\_STATUS guid='`1077936165`'<br>
**RESOURCE** "**I**" UNIT\_STATUS guid='`1077936166`'<br>
**RESOURCE** "**Scan Tag Template**" SCAN\_TAG guid='`1161822209`'<br>
**RESOURCE** "**Custom Camera**" CAMERA guid='`1073741825`'<br>
**RESOURCE** "**Terrain01**" TERRAIN\_ENTITY guid='`1073741825`'<br>
**RESOURCE** "**Default Layout**" INTERFACE\_LAYOUT guid='`1073741825`'<br>
**RESOURCE** "**Environment Configuration**" ENVIRONMENT\_CONFIGURATION guid='`1186988033`'<br>
**RESOURCE** "**Shield**" SHIELD guid='`1157627905`'<br>
**RESOURCE** "**Create Preset Point**" PRESET\_POINT guid='`1073741825`'<br>
**RESOURCE** "**Attribute Group**" class#59 guid='`1203765249`'<br>
**RESOURCE** "**Attribute Group\_1**" class#59 guid='`1203765250`'<br>
**RESOURCE** "**Manage Peripheral System**" class#66 guid='`1073741825`'<br>
**RESOURCE** "**Manage Background Music**" class#67 guid='`1073741825`'<br>
**RESOURCE** "**Stage Settings**" class#68 guid='`1073741825`'<br>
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
**RESOURCE** "**Status Display Area**" UI\_CONTROL guid='`1073741846`'

# FILE `attr_status_fix2.gil`

## Graphs

**GRAPH** /(default)/'<u>\<status\></u>*Status Graph*' STATUS\_NODE\_GRAPH guid='`1073741825`' nodes=0<br>
**GRAPH** /(default)/'<u>\<filter\></u>*F1*' BOOLEAN\_FILTER\_GRAPH guid='`1082130433`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*F2*' BOOLEAN\_FILTER\_GRAPH guid='`1082130434`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*F3*' BOOLEAN\_FILTER\_GRAPH guid='`1082130435`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*F4*' BOOLEAN\_FILTER\_GRAPH guid='`1082130436`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*F5*' BOOLEAN\_FILTER\_GRAPH guid='`1082130437`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*F6*' BOOLEAN\_FILTER\_GRAPH guid='`1082130438`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*F7*' BOOLEAN\_FILTER\_GRAPH guid='`1082130439`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*F8*' BOOLEAN\_FILTER\_GRAPH guid='`1082130440`' nodes=1<br>
**GRAPH** /(default)/'<u>\<filter\></u>*F9*' BOOLEAN\_FILTER\_GRAPH guid='`1082130441`' nodes=1

## Resources

**RESOURCE** "**Stage Entity**" GIL\_LEVEL\_ENTITY guid='`1094713345`'<br>
**RESOURCE** "**Default Template**" PLAYER\_TEMPLATE guid='`1086324737`'<br>
**RESOURCE** "**Default Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519041`'<br>
**RESOURCE** "**Custom Class**" CLASS guid='`1090519041`'<br>
**RESOURCE** /(default)/"**Custom Skill**" SKILL guid='`1098907649`' parent=\[normal\]<br>
**RESOURCE** /(default)/"**Custom Skill\_1**" SKILL guid='`1098907650`' parent=\[instant\]<br>
**RESOURCE** /Properties/"**0:Default**" UNIT\_STATUS guid='`1077936129`'<br>
**RESOURCE** /Properties/"**1:0+Maximun Stack = 2**" UNIT\_STATUS guid='`1077936130`'<br>
**RESOURCE** /Properties/"**2:0+Overlapping Update = false**" UNIT\_STATUS guid='`1077936131`'<br>
**RESOURCE** /Properties/"**3:0+Infinite Duration = true**" UNIT\_STATUS guid='`1077936132`'<br>
**RESOURCE** /Properties/"**4:0+Runtime Duration = 2.00**" UNIT\_STATUS guid='`1077936133`'<br>
**RESOURCE** /Properties/"**5:0+Shared Duration = true**" UNIT\_STATUS guid='`1077936134`'<br>
**RESOURCE** /Properties/"**6:5+Extended Duration = 1.00**" UNIT\_STATUS guid='`1077936135`'<br>
**RESOURCE** /Properties/"**7:6+Maximum Limit = true**" UNIT\_STATUS guid='`1077936136`'<br>
**RESOURCE** /Properties/"**8:7+Maximum Duration = 2.0**" UNIT\_STATUS guid='`1077936137`'<br>
**RESOURCE** /Properties/"**9:0+Sources Stack = false**" UNIT\_STATUS guid='`1077936138`'<br>
**RESOURCE** /Properties/"**10:9+Coexistence Limit = 2**" UNIT\_STATUS guid='`1077936140`'<br>
**RESOURCE** /Properties/"**11:9+Update = Minimum Time**" UNIT\_STATUS guid='`1077936141`'<br>
**RESOURCE** /Properties/"**12:9+Update = Earliest Update**" UNIT\_STATUS guid='`1077936142`'<br>
**RESOURCE** /Properties/"**13:9+Update = Earliest Appl**" UNIT\_STATUS guid='`1077936143`'<br>
**RESOURCE** /Properties/"**14:0+Record Applier = false**" UNIT\_STATUS guid='`1077936144`'<br>
**RESOURCE** /Properties/"**15:0+Yielding 1**" UNIT\_STATUS guid='`1077936145`'<br>
**RESOURCE** /Properties/"**16:15+Yielding 2**" UNIT\_STATUS guid='`1077936146`'<br>
**RESOURCE** /Properties/"**17:0+Replacement 3+10+5**" UNIT\_STATUS guid='`1077936147`'<br>
**RESOURCE** /Properties/"**18:Everything(+1.11)**" UNIT\_STATUS guid='`1077936148`'<br>
**RESOURCE** /Properties/"**19:0+Status Graph**" UNIT\_STATUS guid='`1077936163`'<br>
MOUNT '<u>\<status\></u>*Status Graph*' -\> UNIT\_STATUS "**19:0+Status Graph**" status<br>
**RESOURCE** /Effects/"**A**" UNIT\_STATUS guid='`1077936149`'<br>
**RESOURCE** /Effects/"**B**" UNIT\_STATUS guid='`1077936150`'<br>
MOUNT '<u>\<filter\></u>*F9*' -\> UNIT\_STATUS "**B**" filter<br>
**RESOURCE** /Effects/"**C**" UNIT\_STATUS guid='`1077936151`'<br>
MOUNT '<u>\<filter\></u>*F1*' -\> UNIT\_STATUS "**C**" filter<br>
MOUNT '<u>\<filter\></u>*F2*' -\> UNIT\_STATUS "**C**" filter<br>
MOUNT '<u>\<filter\></u>*F3*' -\> UNIT\_STATUS "**C**" filter<br>
MOUNT '<u>\<filter\></u>*F4*' -\> UNIT\_STATUS "**C**" filter<br>
**RESOURCE** /Effects/"**D**" UNIT\_STATUS guid='`1077936152`'<br>
MOUNT '<u>\<filter\></u>*F5*' -\> UNIT\_STATUS "**D**" filter<br>
MOUNT '<u>\<filter\></u>*F6*' -\> UNIT\_STATUS "**D**" filter<br>
MOUNT '<u>\<filter\></u>*F7*' -\> UNIT\_STATUS "**D**" filter<br>
**RESOURCE** /Effects/"**E**" UNIT\_STATUS guid='`1077936153`'<br>
MOUNT '<u>\<filter\></u>*F8*' -\> UNIT\_STATUS "**E**" filter<br>
**RESOURCE** /Effects/"**F**" UNIT\_STATUS guid='`1077936154`'<br>
**RESOURCE** /Effects/"**A\_Def**" UNIT\_STATUS guid='`1077936155`'<br>
**RESOURCE** /Effects/"**B\_Def**" UNIT\_STATUS guid='`1077936156`'<br>
**RESOURCE** /Effects/"**C\_Def**" UNIT\_STATUS guid='`1077936157`'<br>
**RESOURCE** /Effects/"**E\_Def**" UNIT\_STATUS guid='`1077936158`'<br>
**RESOURCE** /Effects/"**F\_Def**" UNIT\_STATUS guid='`1077936159`'<br>
**RESOURCE** /Effects/"**Dyn\_1**" UNIT\_STATUS guid='`1077936160`'<br>
**RESOURCE** /Effects/"**Dyn\_2**" UNIT\_STATUS guid='`1077936161`'<br>
**RESOURCE** /Effects/"**D\_Def**" UNIT\_STATUS guid='`1077936162`'<br>
**RESOURCE** /Types/"**G**" UNIT\_STATUS guid='`1077936164`'<br>
**RESOURCE** /Types/"**H**" UNIT\_STATUS guid='`1077936165`'<br>
**RESOURCE** /Types/"**I**" UNIT\_STATUS guid='`1077936166`'<br>
**RESOURCE** "**Inventory Template**" GIL\_INVENTORY\_TEMPLATE guid='`1119879169`'<br>
**RESOURCE** "**Scan Tag Template**" SCAN\_TAG guid='`1161822209`'<br>
**RESOURCE** "**Custom Camera**" CAMERA guid='`1073741825`'<br>
**RESOURCE** "**Terrain01**" TERRAIN\_ENTITY guid='`1073741825`'<br>
**RESOURCE** "**Default Layout**" INTERFACE\_LAYOUT guid='`1073741825`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741841`'<br>
**RESOURCE** "**HierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741842`'<br>
**RESOURCE** "**ExclusiveEleGroupHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741843`'<br>
**RESOURCE** "**ClientUIRootHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741844`'<br>
**RESOURCE** "**ClientUIPrototypeHierarchyRoot**" INTERFACE\_LAYOUT guid='`1073741845`'<br>
**RESOURCE** "**Environment Configuration**" ENVIRONMENT\_CONFIGURATION guid='`1186988033`'<br>
**RESOURCE** "**Shield**" SHIELD guid='`1157627905`'<br>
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
**RESOURCE** "**Attribute Group**" GIL\_CONFIG\_31 guid='`1203765249`'<br>
**RESOURCE** "**Attribute Group\_1**" GIL\_CONFIG\_31 guid='`1203765250`'<br>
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
**RESOURCE** "**Status Display Area**" UI\_CONTROL guid='`1073741846`'
