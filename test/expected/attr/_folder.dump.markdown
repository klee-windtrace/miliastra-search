# File `attr_status_fix2.gia`

## Graphs (10)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '<u>\<status\></u>*Status Graph*' | STATUS\_NODE\_GRAPH | '`1073741825`' | **0** |
| '<u>\<filter\></u>*F1*' | BOOLEAN\_FILTER\_GRAPH | '`1082130433`' | **1** |
| '<u>\<filter\></u>*F2*' | BOOLEAN\_FILTER\_GRAPH | '`1082130434`' | **1** |
| '<u>\<filter\></u>*F3*' | BOOLEAN\_FILTER\_GRAPH | '`1082130435`' | **1** |
| '<u>\<filter\></u>*F4*' | BOOLEAN\_FILTER\_GRAPH | '`1082130436`' | **1** |
| '<u>\<filter\></u>*F5*' | BOOLEAN\_FILTER\_GRAPH | '`1082130437`' | **1** |
| '<u>\<filter\></u>*F6*' | BOOLEAN\_FILTER\_GRAPH | '`1082130438`' | **1** |
| '<u>\<filter\></u>*F7*' | BOOLEAN\_FILTER\_GRAPH | '`1082130439`' | **1** |
| '<u>\<filter\></u>*F8*' | BOOLEAN\_FILTER\_GRAPH | '`1082130440`' | **1** |
| '<u>\<filter\></u>*F9*' | BOOLEAN\_FILTER\_GRAPH | '`1082130441`' | **1** |

## Resources (70)

| Name | Class | Guid | Parent | Mounted graphs |
| --- | --- | --- | --- | --- |
| "**Default Template**" | PLAYER\_TEMPLATE | '`1086324737`' |   |   |
| "**Default Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519041`' |   |   |
| "**Custom Class**" | CLASS | '`1090519041`' |   |   |
| "**Custom Skill**" | SKILL | '`1098907649`' | \[normal\] |   |
| "**Custom Skill\_1**" | SKILL | '`1098907650`' | \[instant\] |   |
| "**0:Default**" | UNIT\_STATUS | '`1077936129`' |   |   |
| "**1:0+Maximun Stack = 2**" | UNIT\_STATUS | '`1077936130`' |   |   |
| "**2:0+Overlapping Update = false**" | UNIT\_STATUS | '`1077936131`' |   |   |
| "**3:0+Infinite Duration = true**" | UNIT\_STATUS | '`1077936132`' |   |   |
| "**4:0+Runtime Duration = 2.00**" | UNIT\_STATUS | '`1077936133`' |   |   |
| "**5:0+Shared Duration = true**" | UNIT\_STATUS | '`1077936134`' |   |   |
| "**6:5+Extended Duration = 1.00**" | UNIT\_STATUS | '`1077936135`' |   |   |
| "**7:6+Maximum Limit = true**" | UNIT\_STATUS | '`1077936136`' |   |   |
| "**8:7+Maximum Duration = 2.0**" | UNIT\_STATUS | '`1077936137`' |   |   |
| "**9:0+Sources Stack = false**" | UNIT\_STATUS | '`1077936138`' |   |   |
| "**10:9+Coexistence Limit = 2**" | UNIT\_STATUS | '`1077936140`' |   |   |
| "**11:9+Update = Minimum Time**" | UNIT\_STATUS | '`1077936141`' |   |   |
| "**12:9+Update = Earliest Update**" | UNIT\_STATUS | '`1077936142`' |   |   |
| "**13:9+Update = Earliest Appl**" | UNIT\_STATUS | '`1077936143`' |   |   |
| "**14:0+Record Applier = false**" | UNIT\_STATUS | '`1077936144`' |   |   |
| "**15:0+Yielding 1**" | UNIT\_STATUS | '`1077936145`' |   |   |
| "**16:15+Yielding 2**" | UNIT\_STATUS | '`1077936146`' |   |   |
| "**17:0+Replacement 3+10+5**" | UNIT\_STATUS | '`1077936147`' |   |   |
| "**18:Everything(+1.11)**" | UNIT\_STATUS | '`1077936148`' |   |   |
| "**A**" | UNIT\_STATUS | '`1077936149`' |   |   |
| "**B**" | UNIT\_STATUS | '`1077936150`' |   | filter: '<u>\<filter\></u>*F9*' |
| "**C**" | UNIT\_STATUS | '`1077936151`' |   | filter: '<u>\<filter\></u>*F1*'<br>filter: '<u>\<filter\></u>*F2*'<br>filter: '<u>\<filter\></u>*F3*'<br>filter: '<u>\<filter\></u>*F4*' |
| "**D**" | UNIT\_STATUS | '`1077936152`' |   | filter: '<u>\<filter\></u>*F5*'<br>filter: '<u>\<filter\></u>*F6*'<br>filter: '<u>\<filter\></u>*F7*' |
| "**E**" | UNIT\_STATUS | '`1077936153`' |   | filter: '<u>\<filter\></u>*F8*' |
| "**F**" | UNIT\_STATUS | '`1077936154`' |   |   |
| "**A\_Def**" | UNIT\_STATUS | '`1077936155`' |   |   |
| "**B\_Def**" | UNIT\_STATUS | '`1077936156`' |   |   |
| "**C\_Def**" | UNIT\_STATUS | '`1077936157`' |   |   |
| "**E\_Def**" | UNIT\_STATUS | '`1077936158`' |   |   |
| "**F\_Def**" | UNIT\_STATUS | '`1077936159`' |   |   |
| "**Dyn\_1**" | UNIT\_STATUS | '`1077936160`' |   |   |
| "**Dyn\_2**" | UNIT\_STATUS | '`1077936161`' |   |   |
| "**D\_Def**" | UNIT\_STATUS | '`1077936162`' |   |   |
| "**19:0+Status Graph**" | UNIT\_STATUS | '`1077936163`' |   | status: '<u>\<status\></u>*Status Graph*' |
| "**G**" | UNIT\_STATUS | '`1077936164`' |   |   |
| "**H**" | UNIT\_STATUS | '`1077936165`' |   |   |
| "**I**" | UNIT\_STATUS | '`1077936166`' |   |   |
| "**Scan Tag Template**" | SCAN\_TAG | '`1161822209`' |   |   |
| "**Custom Camera**" | CAMERA | '`1073741825`' |   |   |
| "**Terrain01**" | TERRAIN\_ENTITY | '`1073741825`' |   |   |
| "**Default Layout**" | INTERFACE\_LAYOUT | '`1073741825`' |   |   |
| "**Environment Configuration**" | ENVIRONMENT\_CONFIGURATION | '`1186988033`' |   |   |
| "**Shield**" | SHIELD | '`1157627905`' |   |   |
| "**Create Preset Point**" | PRESET\_POINT | '`1073741825`' |   |   |
| "**Attribute Group**" | class#59 | '`1203765249`' |   |   |
| "**Attribute Group\_1**" | class#59 | '`1203765250`' |   |   |
| "**Manage Peripheral System**" | class#66 | '`1073741825`' |   |   |
| "**Manage Background Music**" | class#67 | '`1073741825`' |   |   |
| "**Stage Settings**" | class#68 | '`1073741825`' |   |   |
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
| "**Status Display Area**" | UI\_CONTROL | '`1073741846`' |   |   |

# File `attr_status_fix2.gil`

## Graphs (10)

| Name | Class | Guid | Nodes | Folder |
| --- | --- | --- | ---: | --- |
| '<u>\<status\></u>*Status Graph*' | STATUS\_NODE\_GRAPH | '`1073741825`' | **0** | /(default)/ |
| '<u>\<filter\></u>*F1*' | BOOLEAN\_FILTER\_GRAPH | '`1082130433`' | **1** | /(default)/ |
| '<u>\<filter\></u>*F2*' | BOOLEAN\_FILTER\_GRAPH | '`1082130434`' | **1** | /(default)/ |
| '<u>\<filter\></u>*F3*' | BOOLEAN\_FILTER\_GRAPH | '`1082130435`' | **1** | /(default)/ |
| '<u>\<filter\></u>*F4*' | BOOLEAN\_FILTER\_GRAPH | '`1082130436`' | **1** | /(default)/ |
| '<u>\<filter\></u>*F5*' | BOOLEAN\_FILTER\_GRAPH | '`1082130437`' | **1** | /(default)/ |
| '<u>\<filter\></u>*F6*' | BOOLEAN\_FILTER\_GRAPH | '`1082130438`' | **1** | /(default)/ |
| '<u>\<filter\></u>*F7*' | BOOLEAN\_FILTER\_GRAPH | '`1082130439`' | **1** | /(default)/ |
| '<u>\<filter\></u>*F8*' | BOOLEAN\_FILTER\_GRAPH | '`1082130440`' | **1** | /(default)/ |
| '<u>\<filter\></u>*F9*' | BOOLEAN\_FILTER\_GRAPH | '`1082130441`' | **1** | /(default)/ |

## Resources (94)

| Name | Class | Guid | Parent | Folder | Mounted graphs |
| --- | --- | --- | --- | --- | --- |
| "**Stage Entity**" | GIL\_LEVEL\_ENTITY | '`1094713345`' |   |   |   |
| "**Default Template**" | PLAYER\_TEMPLATE | '`1086324737`' |   |   |   |
| "**Default Template(Edit Character)**" | CHARACTER\_TEMPLATE | '`1090519041`' |   |   |   |
| "**Custom Class**" | CLASS | '`1090519041`' |   |   |   |
| "**Custom Skill**" | SKILL | '`1098907649`' | \[normal\] | /(default)/ |   |
| "**Custom Skill\_1**" | SKILL | '`1098907650`' | \[instant\] | /(default)/ |   |
| "**0:Default**" | UNIT\_STATUS | '`1077936129`' |   | /Properties/ |   |
| "**1:0+Maximun Stack = 2**" | UNIT\_STATUS | '`1077936130`' |   | /Properties/ |   |
| "**2:0+Overlapping Update = false**" | UNIT\_STATUS | '`1077936131`' |   | /Properties/ |   |
| "**3:0+Infinite Duration = true**" | UNIT\_STATUS | '`1077936132`' |   | /Properties/ |   |
| "**4:0+Runtime Duration = 2.00**" | UNIT\_STATUS | '`1077936133`' |   | /Properties/ |   |
| "**5:0+Shared Duration = true**" | UNIT\_STATUS | '`1077936134`' |   | /Properties/ |   |
| "**6:5+Extended Duration = 1.00**" | UNIT\_STATUS | '`1077936135`' |   | /Properties/ |   |
| "**7:6+Maximum Limit = true**" | UNIT\_STATUS | '`1077936136`' |   | /Properties/ |   |
| "**8:7+Maximum Duration = 2.0**" | UNIT\_STATUS | '`1077936137`' |   | /Properties/ |   |
| "**9:0+Sources Stack = false**" | UNIT\_STATUS | '`1077936138`' |   | /Properties/ |   |
| "**10:9+Coexistence Limit = 2**" | UNIT\_STATUS | '`1077936140`' |   | /Properties/ |   |
| "**11:9+Update = Minimum Time**" | UNIT\_STATUS | '`1077936141`' |   | /Properties/ |   |
| "**12:9+Update = Earliest Update**" | UNIT\_STATUS | '`1077936142`' |   | /Properties/ |   |
| "**13:9+Update = Earliest Appl**" | UNIT\_STATUS | '`1077936143`' |   | /Properties/ |   |
| "**14:0+Record Applier = false**" | UNIT\_STATUS | '`1077936144`' |   | /Properties/ |   |
| "**15:0+Yielding 1**" | UNIT\_STATUS | '`1077936145`' |   | /Properties/ |   |
| "**16:15+Yielding 2**" | UNIT\_STATUS | '`1077936146`' |   | /Properties/ |   |
| "**17:0+Replacement 3+10+5**" | UNIT\_STATUS | '`1077936147`' |   | /Properties/ |   |
| "**18:Everything(+1.11)**" | UNIT\_STATUS | '`1077936148`' |   | /Properties/ |   |
| "**19:0+Status Graph**" | UNIT\_STATUS | '`1077936163`' |   | /Properties/ | status: '<u>\<status\></u>*Status Graph*' |
| "**A**" | UNIT\_STATUS | '`1077936149`' |   | /Effects/ |   |
| "**B**" | UNIT\_STATUS | '`1077936150`' |   | /Effects/ | filter: '<u>\<filter\></u>*F9*' |
| "**C**" | UNIT\_STATUS | '`1077936151`' |   | /Effects/ | filter: '<u>\<filter\></u>*F1*'<br>filter: '<u>\<filter\></u>*F2*'<br>filter: '<u>\<filter\></u>*F3*'<br>filter: '<u>\<filter\></u>*F4*' |
| "**D**" | UNIT\_STATUS | '`1077936152`' |   | /Effects/ | filter: '<u>\<filter\></u>*F5*'<br>filter: '<u>\<filter\></u>*F6*'<br>filter: '<u>\<filter\></u>*F7*' |
| "**E**" | UNIT\_STATUS | '`1077936153`' |   | /Effects/ | filter: '<u>\<filter\></u>*F8*' |
| "**F**" | UNIT\_STATUS | '`1077936154`' |   | /Effects/ |   |
| "**A\_Def**" | UNIT\_STATUS | '`1077936155`' |   | /Effects/ |   |
| "**B\_Def**" | UNIT\_STATUS | '`1077936156`' |   | /Effects/ |   |
| "**C\_Def**" | UNIT\_STATUS | '`1077936157`' |   | /Effects/ |   |
| "**E\_Def**" | UNIT\_STATUS | '`1077936158`' |   | /Effects/ |   |
| "**F\_Def**" | UNIT\_STATUS | '`1077936159`' |   | /Effects/ |   |
| "**Dyn\_1**" | UNIT\_STATUS | '`1077936160`' |   | /Effects/ |   |
| "**Dyn\_2**" | UNIT\_STATUS | '`1077936161`' |   | /Effects/ |   |
| "**D\_Def**" | UNIT\_STATUS | '`1077936162`' |   | /Effects/ |   |
| "**G**" | UNIT\_STATUS | '`1077936164`' |   | /Types/ |   |
| "**H**" | UNIT\_STATUS | '`1077936165`' |   | /Types/ |   |
| "**I**" | UNIT\_STATUS | '`1077936166`' |   | /Types/ |   |
| "**Inventory Template**" | GIL\_INVENTORY\_TEMPLATE | '`1119879169`' |   |   |   |
| "**Scan Tag Template**" | SCAN\_TAG | '`1161822209`' |   |   |   |
| "**Custom Camera**" | CAMERA | '`1073741825`' |   |   |   |
| "**Terrain01**" | TERRAIN\_ENTITY | '`1073741825`' |   |   |   |
| "**Default Layout**" | INTERFACE\_LAYOUT | '`1073741825`' |   |   |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741841`' |   |   |   |
| "**HierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741842`' |   |   |   |
| "**ExclusiveEleGroupHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741843`' |   |   |   |
| "**ClientUIRootHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741844`' |   |   |   |
| "**ClientUIPrototypeHierarchyRoot**" | INTERFACE\_LAYOUT | '`1073741845`' |   |   |   |
| "**Environment Configuration**" | ENVIRONMENT\_CONFIGURATION | '`1186988033`' |   |   |   |
| "**Shield**" | SHIELD | '`1157627905`' |   |   |   |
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
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324746`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324747`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324748`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324749`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324750`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324751`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324752`' |   |   |   |
| "**Default Template**" | GIL\_PLAYER\_ENTITY | '`1086324753`' |   |   |   |
| "**Default Template(Edit Character)**" | GIL\_CHARACTER\_ENTITY | '`1090519041`' |   |   |   |
| "**Custom Growth Curve**" | GIL\_GROWTH\_CURVE | '`1094713345`' |   |   |   |
| "**Attribute Group**" | GIL\_CONFIG\_31 | '`1203765249`' |   |   |   |
| "**Attribute Group\_1**" | GIL\_CONFIG\_31 | '`1203765250`' |   |   |   |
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
| "**Status Display Area**" | UI\_CONTROL | '`1073741846`' |   |   |   |
