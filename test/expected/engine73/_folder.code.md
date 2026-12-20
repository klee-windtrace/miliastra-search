# FILE `classic_normal.gil`

# FILE `save_mirror.gil`

**STRUCT** "**Structure**" guid='`1077936129`' id=1077936129 version=3<br>
STRUCT/**Structure** FIELD#1 "**Add variable 1**" : *Str*<br>
STRUCT/**Structure** FIELD#2 "**Add variable 2**" : *Vec*<br>
STRUCT/**Structure** FIELD#3 "**Add variable 3**" : *L\<Gid\>*<br>
STRUCT/**Structure** FIELD#4 "**Add variable 4**" : *Flt*<br>
**STRUCT** "**Mirrored Save**" guid='`1077936130`' id=1077936130 version=5<br>
STRUCT/**Mirrored Save** FIELD#1 "**Primary Key**" : *Int*<br>
STRUCT/**Mirrored Save** FIELD#2 "**Data Content**" : *L\<Struct\>* struct=Structure<br>
**STRUCT** "**Mirrored Save\_1**" guid='`1077936131`' id=1077936131 version=5<br>
STRUCT/**Mirrored Save\_1** FIELD#1 "**Primary Key**" : *Int*<br>
STRUCT/**Mirrored Save\_1** FIELD#2 "**Data Content**" : *L\<Struct\>* struct=Structure\_1<br>
**STRUCT** "**Structure\_1**" guid='`1077936132`' id=1077936132 version=2<br>
STRUCT/**Structure\_1** FIELD#1 "**Add variable 1**" : *Int*<br>
**STRUCT** "**Structure\_2**" guid='`1077936133`' id=1077936133 version=2<br>
STRUCT/**Structure\_2** FIELD#1 "**Add variable 1**" : *Bol*<br>
**GRAPH** '*New Node Graph*' ENTITY\_NODE\_GRAPH (guid 1073741825)<br>
'*New Node Graph*'/VAR **PlayerCred** : *Cred* public=false = null<br>
'*New Node Graph*'/VAR **PlayerCredList** : *L\<Cred\>* public=false = \[\]<br>
'*New Node Graph*'/AFFIL struct=1077936130 source\_guid=4560<br>
'*New Node Graph*'/AFFIL struct=1077936130 source\_guid=22<br>
'*New Node Graph*'/AFFIL struct=1077936130 source\_guid=1578<br>
'*New Node Graph*'/AFFIL struct=1077936130 source\_guid=128<br>
'*New Node Graph*'/AFFIL struct=1077936129 source\_guid=128<br>
'*New Node Graph*'/\[1\] **When Entity Is Created** (71) @(-176.93651,-359.53967)<br>
'*New Node Graph*'/\[1\] **When Entity Is Created** (71) `out.flow#0` -\> \[17\] **Set Node Graph Variable** (323/3930) `in.flow#0`<br>
'*New Node Graph*'/\[2\] **Request Specified Player Mirrored Save** (4559) @(1352.9207,-361.39682)<br>
'*New Node Graph*'/\[2\] **Request Specified Player Mirrored Save** (4559) `in#0` "Player Credential List" \<- \[20\] **Get Node Graph Variable** (337/3969) `out#0` "Variable Value" : *L\<Cred\>*<br>
'*New Node Graph*'/\[2\] **Request Specified Player Mirrored Save** (4559) `in#1` "Mirrored Save Request Event Name" = '`req`' : *Str*<br>
'*New Node Graph*'/\[3\] **Assembly List** (169/3929) variant=C\<T:Cred\> @(770.20636,-585.5397)<br>
'*New Node Graph*'/\[3\] **Assembly List** (169/3929) `in#1` "0" \<- \[19\] **Get Node Graph Variable** (337/3968) `out#0` "Variable Value" : *Cred*<br>
'*New Node Graph*'/\[3\] **Assembly List** (169/3929) `out#0` "List" = \[\] : *L\<Cred\>*<br>
'*New Node Graph*'/\[4\] **Get Target Player Credential** (4551) @(156.49207,-591.5397)<br>
'*New Node Graph*'/\[4\] **Get Target Player Credential** (4551) `in#0` "Target Player" \<- \[1\] **When Entity Is Created** (71) `out#0` "Event Source Entity" : *Ety*<br>
'*New Node Graph*'/\[5\] **When Mirrored Save Is Retrieved** (4560) @(-212.42857,286.14285)<br>
'*New Node Graph*'/\[5\] **When Mirrored Save Is Retrieved** (4560) `out.flow#0` -\> \[6\] **Multiple Branches** (3/4) `in.flow#0`<br>
'*New Node Graph*'/\[5\] **When Mirrored Save Is Retrieved** (4560) `out#2` "Mirrored Save Dictionary" = {} : *Dict*<br>
'*New Node Graph*'/\[6\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(263.2857,286.14285)<br>
'*New Node Graph*'/\[6\] **Multiple Branches** (3/4) `out.flow#1` "req" -\> \[8\] **Double Branch** (2) `in.flow#0`<br>
'*New Node Graph*'/\[6\] **Multiple Branches** (3/4) `in#0` "Control Expression" \<- \[5\] **When Mirrored Save Is Retrieved** (4560) `out#0` "Mirrored Save Request Event Name" : *Str*<br>
'*New Node Graph*'/\[6\] **Multiple Branches** (3/4) `in#0` "Control Expression" = '' : *Str* *(also wired)*<br>
'*New Node Graph*'/\[7\] **Enumerations Equal** (475/4546) variant=C\<T:E\<200060\>\> @(934.7143,166.14285)<br>
'*New Node Graph*'/\[7\] **Enumerations Equal** (475/4546) `in#0` "Enumeration 1" \<- \[5\] **When Mirrored Save Is Retrieved** (4560) `out#1` "Mirrored Save Request Result" : *Enum*<br>
'*New Node Graph*'/\[7\] **Enumerations Equal** (475/4546) `in#0` "Enumeration 1" = enum:0«No \| Default \| None» : *Enum* *(also wired)*<br>
'*New Node Graph*'/\[7\] **Enumerations Equal** (475/4546) `in#1` "Enumeration 2" = enum:6900«Success \| Sent successfully» : *Enum*<br>
'*New Node Graph*'/\[8\] **Double Branch** (2) @(1009,463.2857)<br>
'*New Node Graph*'/\[8\] **Double Branch** (2) `out.flow#0` "Yes" -\> \[9\] **Set Custom Variable** (22) `in.flow#0`<br>
'*New Node Graph*'/\[8\] **Double Branch** (2) `in#0` "Condition" \<- \[7\] **Enumerations Equal** (475/4546) `out#0` "Result" : *Bol*<br>
'*New Node Graph*'/\[9\] **Set Custom Variable** (22) @(1574.9524,469)<br>
'*New Node Graph*'/\[9\] **Set Custom Variable** (22) `out.flow#0` -\> \[16\] **Print String** (1) `in.flow#0`<br>
'*New Node Graph*'/\[9\] **Set Custom Variable** (22) `in#0` "Target Entity" \<- \[10\] **Get Self Entity** (73) `out#0` "Self Entity" : *Ety*<br>
'*New Node Graph*'/\[9\] **Set Custom Variable** (22) `in#1` "Variable Name" = '`2_mirror_1`' : *Str*<br>
'*New Node Graph*'/\[9\] **Set Custom Variable** (22) `in#2` "Variable Value" \<- \[12\] **Get Corresponding Value From List** (128) `out#0` "Value" : *Struct*<br>
'*New Node Graph*'/\[9\] **Set Custom Variable** (22) `in#2` "Variable Value" = struct{} : *Struct* *(also wired)*<br>
'*New Node Graph*'/\[9\] **Set Custom Variable** (22) `in#4` "Trigger Event" = false : *Bol*<br>
'*New Node Graph*'/\[10\] **Get Self Entity** (73) @(1597.8096,290.42856)<br>
'*New Node Graph*'/\[11\] **Get List of Values From Dictionary** (1578) @(289,784.7143)<br>
'*New Node Graph*'/\[11\] **Get List of Values From Dictionary** (1578) `in#0` "Dictionary" \<- \[5\] **When Mirrored Save Is Retrieved** (4560) `out#2` "Mirrored Save Dictionary" : *Dict*<br>
'*New Node Graph*'/\[11\] **Get List of Values From Dictionary** (1578) `in#0` "Dictionary" = {} : *Dict* *(also wired)*<br>
'*New Node Graph*'/\[11\] **Get List of Values From Dictionary** (1578) `out#0` "Value List" = \[\] : *L\<Struct\>*<br>
'*New Node Graph*'/\[12\] **Get Corresponding Value From List** (128) @(339,1007.5714)<br>
'*New Node Graph*'/\[12\] **Get Corresponding Value From List** (128) `in#0` "List" \<- \[11\] **Get List of Values From Dictionary** (1578) `out#0` "Value List" : *L\<Struct\>*<br>
'*New Node Graph*'/\[12\] **Get Corresponding Value From List** (128) `in#0` "List" = \[\] : *L\<Struct\>* *(also wired)*<br>
'*New Node Graph*'/\[12\] **Get Corresponding Value From List** (128) `in#1` "ID" = 0 : *Int*<br>
'*New Node Graph*'/\[12\] **Get Corresponding Value From List** (128) `out#0` "Value" = struct{} : *Struct*<br>
'*New Node Graph*'/\[13\] **Split Structure** (1610612747) user=STRUCT\_SPLIT struct='`Mirrored Save`' @(983.2857,1033.2858)<br>
'*New Node Graph*'/\[13\] **Split Structure** (1610612747) `in#0` "Mirrored Save" \<- \[12\] **Get Corresponding Value From List** (128) `out#0` "Value" : *Struct*<br>
'*New Node Graph*'/\[14\] **Get Corresponding Value From List** (128) @(1614.7142,1073.2858)<br>
'*New Node Graph*'/\[14\] **Get Corresponding Value From List** (128) `in#0` "List" \<- \[13\] **Split Structure** (1610612747) `out#1` "Data Content" : *L\<Struct\>*<br>
'*New Node Graph*'/\[14\] **Get Corresponding Value From List** (128) `in#0` "List" = \[\] : *L\<Struct\>* *(also wired)*<br>
'*New Node Graph*'/\[14\] **Get Corresponding Value From List** (128) `in#1` "ID" = 0 : *Int*<br>
'*New Node Graph*'/\[14\] **Get Corresponding Value From List** (128) `out#0` "Value" = struct{} : *Struct*<br>
'*New Node Graph*'/\[15\] **Split Structure** (1610612738) user=STRUCT\_SPLIT struct='`Structure`' @(2193.2856,1080.4286)<br>
'*New Node Graph*'/\[15\] **Split Structure** (1610612738) `in#0` "Structure" \<- \[14\] **Get Corresponding Value From List** (128) `out#0` "Value" : *Struct*<br>
'*New Node Graph*'/\[16\] **Print String** (1) @(2127.8096,474.7143)<br>
'*New Node Graph*'/\[16\] **Print String** (1) `in#0` "String" \<- \[15\] **Split Structure** (1610612738) `out#0` "Add variable 1" : *Str*<br>
'*New Node Graph*'/\[17\] **Set Node Graph Variable** (323/3930) variant=C\<T:Cred\> @(196.15874,-359.46033)<br>
'*New Node Graph*'/\[17\] **Set Node Graph Variable** (323/3930) `out.flow#0` -\> \[18\] **Set Node Graph Variable** (323/3931) `in.flow#0`<br>
'*New Node Graph*'/\[17\] **Set Node Graph Variable** (323/3930) `in#0` "Variable Name" = '`PlayerCred`' : *Str*<br>
'*New Node Graph*'/\[17\] **Set Node Graph Variable** (323/3930) `in#1` "Variable Value" \<- \[4\] **Get Target Player Credential** (4551) `out#0` "Player Credential" : *Cred*<br>
'*New Node Graph*'/\[17\] **Set Node Graph Variable** (323/3930) `in#2` "Trigger Event" = false : *Bol*<br>
'*New Node Graph*'/\[18\] **Set Node Graph Variable** (323/3931) variant=C\<T:L\<Cred\>\> @(799.01587,-362)<br>
'*New Node Graph*'/\[18\] **Set Node Graph Variable** (323/3931) `out.flow#0` -\> \[2\] **Request Specified Player Mirrored Save** (4559) `in.flow#0`<br>
'*New Node Graph*'/\[18\] **Set Node Graph Variable** (323/3931) `in#0` "Variable Name" = '`PlayerCredList`' : *Str*<br>
'*New Node Graph*'/\[18\] **Set Node Graph Variable** (323/3931) `in#1` "Variable Value" \<- \[3\] **Assembly List** (169/3929) `out#0` "List" : *L\<Cred\>*<br>
'*New Node Graph*'/\[18\] **Set Node Graph Variable** (323/3931) `in#1` "Variable Value" = \[\] : *L\<Cred\>* *(also wired)*<br>
'*New Node Graph*'/\[18\] **Set Node Graph Variable** (323/3931) `in#2` "Trigger Event" = false : *Bol*<br>
'*New Node Graph*'/\[19\] **Get Node Graph Variable** (337/3968) variant=C\<T:Cred\> @(800.44446,-807.39685)<br>
'*New Node Graph*'/\[19\] **Get Node Graph Variable** (337/3968) `in#0` "Variable Name" = '`PlayerCred`' : *Str*<br>
'*New Node Graph*'/\[20\] **Get Node Graph Variable** (337/3969) variant=C\<T:L\<Cred\>\> @(1352.1904,-599.7778)<br>
'*New Node Graph*'/\[20\] **Get Node Graph Variable** (337/3969) `in#0` "Variable Name" = '`PlayerCredList`' : *Str*<br>
'*New Node Graph*'/\[20\] **Get Node Graph Variable** (337/3969) `out#0` "Variable Value" = \[\] : *L\<Cred\>*

# FILE `sharedmode_after.gil`

**STRUCT** "**Structure**" guid='`1077936129`' id=1077936129 version=2<br>
**STRUCT** "**Structure\_1**" guid='`1077936130`' id=1077936130 version=2<br>
**GRAPH** '*Graph*' ENTITY\_NODE\_GRAPH (guid 1073741825)

# FILE `sharedmode_before.gia`

**STRUCT** "**Structure**" guid='`1077936129`' id=1077936129 version=2<br>
**GRAPH** '*Graph*' ENTITY\_NODE\_GRAPH (guid 1073741825)

# FILE `sharedmode_before.gil`

**STRUCT** "**Structure**" guid='`1077936129`' id=1077936129 version=2<br>
**STRUCT** "**Structure\_1**" guid='`1077936130`' id=1077936130 version=2<br>
**GRAPH** '*Graph*' ENTITY\_NODE\_GRAPH (guid 1073741825)

# FILE `status_vfx.gia`

**GRAPH** '<u>\<filter\></u>*0*' BOOLEAN\_FILTER\_GRAPH (guid 1082130437)<br>
'<u>\<filter\></u>*0*'/\[1\] **Node Graph End (Boolean)** (200000) @(0,0)<br>
'<u>\<filter\></u>*0*'/\[1\] **Node Graph End (Boolean)** (200000) `in#0` "Output Result (Boolean)" = false : *Bol* *(default)*<br>
'<u>\<filter\></u>*0*'/\[1\] **Node Graph End (Boolean)** (200000) `in#1` "Filter Return Type" = enum:1000010«Return Boolean» : *Enum* *(default)*<br>
**GRAPH** '<u>\<filter\></u>*1*' BOOLEAN\_FILTER\_GRAPH (guid 1082130434)<br>
'<u>\<filter\></u>*1*'/\[1\] **Node Graph End (Boolean)** (200000) @(0,0)<br>
'<u>\<filter\></u>*1*'/\[1\] **Node Graph End (Boolean)** (200000) `in#0` "Output Result (Boolean)" = false : *Bol* *(default)*<br>
'<u>\<filter\></u>*1*'/\[1\] **Node Graph End (Boolean)** (200000) `in#1` "Filter Return Type" = enum:1000010«Return Boolean» : *Enum* *(default)*<br>
**GRAPH** '<u>\<filter\></u>*2*' BOOLEAN\_FILTER\_GRAPH (guid 1082130435)<br>
'<u>\<filter\></u>*2*'/\[1\] **Node Graph End (Boolean)** (200000) @(0,0)<br>
'<u>\<filter\></u>*2*'/\[1\] **Node Graph End (Boolean)** (200000) `in#0` "Output Result (Boolean)" = false : *Bol* *(default)*<br>
'<u>\<filter\></u>*2*'/\[1\] **Node Graph End (Boolean)** (200000) `in#1` "Filter Return Type" = enum:1000010«Return Boolean» : *Enum* *(default)*<br>
**GRAPH** '<u>\<filter\></u>*3*' BOOLEAN\_FILTER\_GRAPH (guid 1082130436)<br>
'<u>\<filter\></u>*3*'/\[1\] **Node Graph End (Boolean)** (200000) @(0,0)<br>
'<u>\<filter\></u>*3*'/\[1\] **Node Graph End (Boolean)** (200000) `in#0` "Output Result (Boolean)" = false : *Bol* *(default)*<br>
'<u>\<filter\></u>*3*'/\[1\] **Node Graph End (Boolean)** (200000) `in#1` "Filter Return Type" = enum:1000010«Return Boolean» : *Enum* *(default)*
