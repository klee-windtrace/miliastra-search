# FILE `string_resolution.gil`

## Graphs

**GRAPH** /(default)/'*Badwired*' ENTITY\_NODE\_GRAPH guid='`1073741835`' nodes=15<br>
**GRAPH** /(default)/'*Chain*' ENTITY\_NODE\_GRAPH guid='`1073741828`' nodes=8<br>
**GRAPH** /(default)/'*Compose*' ENTITY\_NODE\_GRAPH guid='`1073741826`' nodes=20<br>
**GRAPH** /(default)/'*Custom*' ENTITY\_NODE\_GRAPH guid='`1073741834`' nodes=8<br>
**GRAPH** /(default)/'*Mount\_1*' ENTITY\_NODE\_GRAPH guid='`1073741829`' nodes=3<br>
**GRAPH** /(default)/'*Mount\_2*' ENTITY\_NODE\_GRAPH guid='`1073741831`' nodes=3<br>
**GRAPH** /(default)/'*Mount\_3*' ENTITY\_NODE\_GRAPH guid='`1073741832`' nodes=3<br>
**GRAPH** /(default)/'*Source*' ENTITY\_NODE\_GRAPH guid='`1073741825`' nodes=43<br>
**GRAPH** /(default)/'*Wired*' ENTITY\_NODE\_GRAPH guid='`1073741833`' nodes=12<br>
**GRAPH** /(default)/'<u>\<composite\></u>*Gets*' ENTITY\_NODE\_GRAPH guid='`1610612738`' nodes=7<br>
**GRAPH** /(default)/'<u>\<composite\></u>*Reads*' ENTITY\_NODE\_GRAPH guid='`1610612737`' nodes=7<br>
**GRAPH** /(default)/'<u>\<composite\></u>*Sets*' ENTITY\_NODE\_GRAPH guid='`1610612739`' nodes=12<br>
**GRAPH** /(default)/'<u>\<composite\></u>*Test1*' ENTITY\_NODE\_GRAPH guid='`1610612740`' nodes=4<br>
**GRAPH** /(default)/'<u>\<composite\></u>*Test2*' ENTITY\_NODE\_GRAPH guid='`1610612741`' nodes=2<br>
**GRAPH** /(default)/'<u>\<composite\></u>*Test4*' ENTITY\_NODE\_GRAPH guid='`1610612742`' nodes=1<br>
**GRAPH** /(default)/'<u>\<composite\></u>*Test5*' ENTITY\_NODE\_GRAPH guid='`1610612743`' nodes=4

## Resources

**RESOURCE** "**Stage Entity**" GIL\_LEVEL\_ENTITY guid='`1094713345`'<br>
MOUNT '*Mount\_2*' -\> GIL\_LEVEL\_ENTITY "**Stage Entity**" entity<br>
**RESOURCE** "**Default Template**" PLAYER\_TEMPLATE guid='`1086324737`'<br>
MOUNT '*Mount\_3*' -\> PLAYER\_TEMPLATE "**Default Template**" player<br>
**RESOURCE** "**Default Template(Edit Character)**" CHARACTER\_TEMPLATE guid='`1090519041`'<br>
**RESOURCE** "**Inventory Template**" GIL\_INVENTORY\_TEMPLATE guid='`1119879169`'<br>
**RESOURCE** "**Character Camera**" CAMERA guid='`1073741825`'<br>
**RESOURCE** /(default)/"**Empty Model**" OBJECT guid='`1077936129`' parent=(entities: **0**)<br>
MOUNT '*Mount\_3*' -\> OBJECT "**Empty Model**" entity<br>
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

**GRAPH\_VARIABLE** '*Badwired*' '**Var\_1**' : *Str* = '`Correct_1`'<br>
**GRAPH\_VARIABLE** '*Badwired*' '**Var\_2**' : *Str* = ''<br>
**GRAPH\_VARIABLE** '*Compose*' '**G\_Const**' : *Str* = '`Init`'<br>
**GRAPH\_VARIABLE** '*Compose*' '**G\_Empty**' : *Str* = ''<br>
**GRAPH\_VARIABLE** '*Compose*' '**G\_Set**' : *Str* = ''<br>
**GRAPH\_VARIABLE** '*Compose*' '**G\_Disagree**' : *Str* = '`One`'<br>
**GRAPH\_VARIABLE** '*Compose*' '**G\_Same**' : *Str* = ''<br>
**GRAPH\_VARIABLE** '*Compose*' '**G\_Diff**' : *Str* = ''<br>
**GRAPH\_VARIABLE** '*Custom*' '**Var**' : *Str* = ''<br>
**GRAPH\_VARIABLE** '*Mount\_1*' '**G\_Over**' : *Str* (public) = '`Older`'<br>
**GRAPH\_VARIABLE** '*Mount\_2*' '**G\_Over**' : *Str* (public) = '`Older`'<br>
**GRAPH\_VARIABLE** '*Mount\_3*' '**G\_Over**' : *Str* (public) = '`Older`'<br>
**GRAPH\_VARIABLE** '*Source*' '**G\_Const**' : *Str* = '`Init`'<br>
**GRAPH\_VARIABLE** '*Source*' '**G\_Empty**' : *Str* = ''<br>
**GRAPH\_VARIABLE** '*Source*' '**G\_Set**' : *Str* = ''<br>
**GRAPH\_VARIABLE** '*Source*' '**G\_Disagree**' : *Str* = '`One`'<br>
**GRAPH\_VARIABLE** '*Source*' '**G\_Same**' : *Str* = ''<br>
**GRAPH\_VARIABLE** '*Source*' '**G\_Diff**' : *Str* = ''<br>
**GRAPH\_VARIABLE** '*Wired*' '**Var\_1**' : *Str* = '`Correct_1`'<br>
**GRAPH\_VARIABLE** '*Wired*' '**Var\_2**' : *Str* = ''<br>
**VARIABLE** Stage 1094713345:"**Stage Entity**" '**G\_Over**' {'*Mount\_2*'} : *Str* = '`Newer`'<br>
**VARIABLE** Player 1086324737:"**Default Template**" '**G\_Over**' {'*Mount\_3*'} : *Str* = '`Player`'<br>
**VARIABLE** 1077936129:"**Empty Model**" '**G\_Over**' {'*Mount\_3*'} : *Str* = '`Prefab`'

# FILE `test_All_Static.gia`

## Declarations

**DECL** "**Static\_1**" SIGNAL\_NODE\_DECL guid='`1610612737`' role=dependency<br>
**DECL** "**Static\_2**" SIGNAL\_NODE\_DECL guid='`1610612741`' role=dependency

## Graphs

**GRAPH** '*All\_Static*' ENTITY\_NODE\_GRAPH guid='`1073741825`' nodes=26

## Variables

**GRAPH\_VARIABLE** '*All\_Static*' '**Static\_Graph**' : *L\<Gid\>* = \[\]

# FILE `test_resolution.gia`

## Graphs

**GRAPH** '*Dynamic*' ENTITY\_NODE\_GRAPH guid='`1073741826`' nodes=30<br>
**GRAPH** '*Indirect*' ENTITY\_NODE\_GRAPH guid='`1073741827`' nodes=10<br>
**GRAPH** '*Static*' ENTITY\_NODE\_GRAPH guid='`1073741825`' nodes=28<br>
**GRAPH** '<u>\<composite\></u>*Create Composite Node*' ENTITY\_NODE\_GRAPH guid='`1610612737`' nodes=2 role=dependency<br>
**GRAPH** '<u>\<composite\></u>*Create Composite Node(1)*' ENTITY\_NODE\_GRAPH guid='`1610612738`' nodes=1 role=dependency

## Variables

**GRAPH\_VARIABLE** '*Dynamic*' '**name**' : *Str* = '`gvar3`'<br>
**GRAPH\_VARIABLE** '*Indirect*' '**test2**' : *Str* = '`test4`'<br>
**GRAPH\_VARIABLE** '*Static*' '**name**' : *Str* = '`gvar3`'
