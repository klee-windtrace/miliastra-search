# File `classic_normal.gil`

# File `nested_signals.gia`

## Decl "**S\_Outer**"

- **type**: SIGNAL\_NODE\_DECL
- **guid**: '`1610612738`'
- **role**: dependency

- SEND\_SIGNAL name='`S_Outer`' server\_node=1610612739 client\_node=1610612740

| Pin | Name | Type | Details |
| --- | --- | --- | --- |
| `in.flow#0` |   |   |  uid=1 |
| `out.flow#0` |   |   |  uid=2 |
| `in#0` | "Int" | *Int* |  uid=4 |
| `in#1` | "Str" | *Str* |  uid=5 |
| `in#2` | "Cred" | *Cred* |  uid=6 |
| `in#3` | "Bool" | *Bol* |  enum\_family=1 uid=85 |
| `meta#0` | "Signal Name" |   |  uid=3 |

## Decl "**S\_Inner**"

- **type**: SIGNAL\_NODE\_DECL
- **guid**: '`1610612742`'
- **role**: dependency

- SEND\_SIGNAL name='`S_Inner`' server\_node=1610612743 client\_node=1610612744

| Pin | Name | Type | Details |
| --- | --- | --- | --- |
| `in.flow#0` |   |   |  uid=33 |
| `out.flow#0` |   |   |  uid=34 |
| `in#0` | "Int2" | *Int* |  uid=36 |
| `in#1` | "Str2" | *Str* |  uid=37 |
| `in#2` | "Cred2" | *Cred* |  uid=38 |
| `in#3` | "Bool" | *Bol* |  enum\_family=1 uid=81 |
| `meta#0` | "Signal Name" |   |  uid=35 |

## Graph '*Graph*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741825`'

### Nodes

\[3\] **When Entity Is Created** (71) @(-673,-325)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[4\] **Outer** (1610612737) `in.flow#0` |   |   |

\[4\] **Outer** (1610612737) user=COMPOSITE @(-276,-321)

\[5\] **Outer** (1610612737) user=COMPOSITE @(141,-278)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Str2" | \<- | \[4\] **Outer** (1610612737) `out#2` "Str" | *Str* |   |
| `in#1` | "Cred2" | \<- | \[4\] **Outer** (1610612737) `out#3` "Value" | *Cred* |   |
| `in#2` | "Int2" | \<- | \[4\] **Outer** (1610612737) `out#0` "Int" | *Int* |   |

\[13\] **Unused** (1610612748) user=COMPOSITE @(-605.8571,37.714287)

## Graph '<u>\<composite\></u>*Double*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612739`'
- **declaration guid**: '`1610612747`'
- **role**: dependency

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.in.flow#0` |   | \[1\] **Send Signal** (1610612738) | `in.flow#0` |   |
| `ext.in#0` | "Cred" | \[1\] **Send Signal** (1610612738) | `in#2` | "Cred" |
| `ext.in#1` | "Str" | \[1\] **Send Signal** (1610612738) | `in#1` | "Str" |
| `ext.in#2` | "Str2" | \[2\] **Wrap** (1610612746) | `in#1` | "Str2" |
| `ext.in#3` | "Int" | \[1\] **Send Signal** (1610612738) | `in#0` | "Int" |
| `ext.out#0` | "Value" | \[2\] **Wrap** (1610612746) | `out#0` | "Value" |

### Nodes

\[1\] **Send Signal** (1610612738) user=SEND\_SIGNAL signal='`S_Outer`' @(-164.28572,0.71428573) sigver=2

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[2\] **Wrap** (1610612746) `in.flow#0` |   |   |
| `meta.rpc#0` | "Signal Name" | = | '`S_Outer`' |   |   |

\[2\] **Wrap** (1610612746) user=COMPOSITE @(164.28572,-0.71428573)

## Graph '<u>\<composite\></u>*Outer*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612737`'
- **declaration guid**: '`1610612737`'
- **role**: dependency

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.in.flow#0` |   | \[4\] **Print String** (1) | `in.flow#0` |   |
| `ext.out.flow#0` |   | \[21\] **Monitor Signal** (1610612739) | `out.flow#0` |   |
| `ext.out.flow#1` |   | \[22\] **Wrap** (1610612746) | `out.flow#0` |   |
| `ext.in#0` | "Str2" | \[20\] **Send Signal** (1610612742) | `in#1` | "Str2" |
| `ext.in#1` | "Cred2" | \[20\] **Send Signal** (1610612742) | `in#2` | "Cred2" |
| `ext.in#2` | "Int2" | \[22\] **Wrap** (1610612746) | `in#0` | "Int2" |
| `ext.out#0` | "Int" | \[21\] **Monitor Signal** (1610612739) | `out#3` | "Int" |
| `ext.out#1` | "Cred" | \[21\] **Monitor Signal** (1610612739) | `out#5` | "Cred" |
| `ext.out#2` | "Str" | \[21\] **Monitor Signal** (1610612739) | `out#4` | "Str" |
| `ext.out#3` | "Value" | \[19\] **Double** (1610612747) | `out#0` | "Value" |

### Nodes

\[1\] **Get Local Variable** (18/20) variant=C\<T:Int\> @(293.07144,-469.14285)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | \<- | \[21\] **Monitor Signal** (1610612739) `out#3` "Int" | *Int* |   |
| `in#0` | "Initial Value" | = | 0 | *Int* | also wired |
| `out#1` | "Value" | = | 0 | *Int* |   |

\[4\] **Print String** (1) @(332.14285,-206.71428)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[20\] **Send Signal** (1610612742) `in.flow#0` |   |   |
| `in#0` | "String" | \<- | \[21\] **Monitor Signal** (1610612739) `out#4` "Str" | *Str* |   |

\[19\] **Double** (1610612747) user=COMPOSITE @(1435,-42.904762)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Cred" | \<- | \[22\] **Wrap** (1610612746) `out#0` "Value" | *Cred* |   |
| `in#3` | "Int" | \<- | \[1\] **Get Local Variable** (18/20) `out#1` "Value" | *Int* |   |

\[20\] **Send Signal** (1610612742) user=SEND\_SIGNAL signal='`S_Inner`' @(651.4286,-39.57143) sigver=2

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[22\] **Wrap** (1610612746) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[19\] **Double** (1610612747) `in.flow#0` |   |   |
| `in#0` | "Int2" | \<- | \[1\] **Get Local Variable** (18/20) `out#1` "Value" | *Int* |   |
| `in#3` | "Bool" | = | false | *Bol* |   |
| `meta.rpc#0` | "Signal Name" | = | '`S_Inner`' |   |   |

\[21\] **Monitor Signal** (1610612739) user=LISTEN\_SIGNAL signal='`S_Outer`' @(-167.85715,-41) sigver=2

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[4\] **Print String** (1) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[20\] **Send Signal** (1610612742) `in.flow#0` |   |   |
| `meta.rpc#0` | "Signal Name" | = | '`S_Outer`' |   |   |

\[22\] **Wrap** (1610612746) user=COMPOSITE @(1036.6666,-401.9524)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[19\] **Double** (1610612747) `in.flow#0` |   |   |
| `in#1` | "Str2" | \<- | \[21\] **Monitor Signal** (1610612739) `out#4` "Str" | *Str* |   |

## Graph '<u>\<composite\></u>*Unused*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612740`'
- **declaration guid**: '`1610612748`'
- **role**: dependency

### Nodes

\[7\] **Monitor Signal** (1610612743) user=LISTEN\_SIGNAL signal='`S_Inner`' @(-231.5,-0.5) sigver=2

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `meta.rpc#0` | "Signal Name" | = | '`S_Inner`' |   |   |

\[10\] **Send Signal** (1610612742) user=SEND\_SIGNAL signal='`S_Inner`' @(231.5,0.5) sigver=2

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `meta.rpc#0` | "Signal Name" | = | '`S_Inner`' |   |   |

## Graph '<u>\<composite\></u>*Wrap*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612738`'
- **declaration guid**: '`1610612746`'
- **role**: dependency

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.in.flow#0` |   | \[2\] **Send Signal** (1610612742) | `in.flow#0` |   |
| `ext.out.flow#0` |   | \[2\] **Send Signal** (1610612742) | `out.flow#0` |   |
| `ext.in#0` | "Int2" | \[2\] **Send Signal** (1610612742) | `in#0` | "Int2" |
| `ext.in#1` | "Str2" | \[2\] **Send Signal** (1610612742) | `in#1` | "Str2" |
| `ext.in#2` | "Cred2" | \[1\] **Get Local Variable** (18/3802) | `in#0` | "Initial Value" |
| `ext.in#2` | "Cred2" | \[2\] **Send Signal** (1610612742) | `in#2` | "Cred2" |
| `ext.out#0` | "Value" | \[1\] **Get Local Variable** (18/3802) | `out#1` | "Value" |

### Nodes

\[1\] **Get Local Variable** (18/3802) variant=C\<T:Cred\> @(-25,-235)

\[2\] **Send Signal** (1610612742) user=SEND\_SIGNAL signal='`S_Inner`' @(0,0) sigver=2

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#3` | "Bool" | = | true | *Bol* |   |
| `meta.rpc#0` | "Signal Name" | = | '`S_Inner`' |   |   |

# File `save_mirror.gil`

## Struct "**Structure**"

- **guid**: '`1077936129`'
- **id**: 1077936129
- **version**: 3

| # | Field | Type | Struct |
| ---: | --- | --- | --- |
| 1 | "**Add variable 1**" | *Str* |   |
| 2 | "**Add variable 2**" | *Vec* |   |
| 3 | "**Add variable 3**" | *L\<Gid\>* |   |
| 4 | "**Add variable 4**" | *Flt* |   |

## Struct "**Mirrored Save**"

- **guid**: '`1077936130`'
- **id**: 1077936130
- **version**: 5

| # | Field | Type | Struct |
| ---: | --- | --- | --- |
| 1 | "**Primary Key**" | *Int* |   |
| 2 | "**Data Content**" | *L\<Struct\>* | Structure |

## Struct "**Mirrored Save\_1**"

- **guid**: '`1077936131`'
- **id**: 1077936131
- **version**: 5

| # | Field | Type | Struct |
| ---: | --- | --- | --- |
| 1 | "**Primary Key**" | *Int* |   |
| 2 | "**Data Content**" | *L\<Struct\>* | Structure\_1 |

## Struct "**Structure\_1**"

- **guid**: '`1077936132`'
- **id**: 1077936132
- **version**: 2

| # | Field | Type | Struct |
| ---: | --- | --- | --- |
| 1 | "**Add variable 1**" | *Int* |   |

## Struct "**Structure\_2**"

- **guid**: '`1077936133`'
- **id**: 1077936133
- **version**: 2

| # | Field | Type | Struct |
| ---: | --- | --- | --- |
| 1 | "**Add variable 1**" | *Bol* |   |

## Graph '*New Node Graph*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741825`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **PlayerCred** | *Cred* | false |   | null |
| **PlayerCredList** | *L\<Cred\>* | false |   | \[\] |

- AFFIL struct=1077936130 source\_guid=4560
- AFFIL struct=1077936130 source\_guid=22
- AFFIL struct=1077936130 source\_guid=1578
- AFFIL struct=1077936130 source\_guid=128
- AFFIL struct=1077936129 source\_guid=128

### Nodes

\[1\] **When Entity Is Created** (71) @(-176.93651,-359.53967)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[17\] **Set Node Graph Variable** (323/3930) `in.flow#0` |   |   |

\[2\] **Request Specified Player Mirrored Save** (4559) @(1352.9207,-361.39682)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Player Credential List" | \<- | \[20\] **Get Node Graph Variable** (337/3969) `out#0` "Variable Value" | *L\<Cred\>* |   |
| `in#1` | "Mirrored Save Request Event Name" | = | '`req`' | *Str* |   |

\[3\] **Assembly List** (169/3929) variant=C\<T:Cred\> @(770.20636,-585.5397)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#1` | "0" | \<- | \[19\] **Get Node Graph Variable** (337/3968) `out#0` "Variable Value" | *Cred* |   |
| `out#0` | "List" | = | \[\] | *L\<Cred\>* |   |

\[4\] **Get Target Player Credential** (4551) @(156.49207,-591.5397)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Player" | \<- | \[1\] **When Entity Is Created** (71) `out#0` "Event Source Entity" | *Ety* |   |

\[5\] **When Mirrored Save Is Retrieved** (4560) @(-212.42857,286.14285)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[6\] **Multiple Branches** (3/4) `in.flow#0` |   |   |
| `out#2` | "Mirrored Save Dictionary" | = | {} | *Dict* |   |

\[6\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(263.2857,286.14285)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#1` | "req" | -\> | \[8\] **Double Branch** (2) `in.flow#0` |   |   |
| `in#0` | "Control Expression" | \<- | \[5\] **When Mirrored Save Is Retrieved** (4560) `out#0` "Mirrored Save Request Event Name" | *Str* |   |
| `in#0` | "Control Expression" | = | '' | *Str* | also wired |

\[7\] **Enumerations Equal** (475/4546) variant=C\<T:E\<200060\>\> @(934.7143,166.14285)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Enumeration 1" | \<- | \[5\] **When Mirrored Save Is Retrieved** (4560) `out#1` "Mirrored Save Request Result" | *Enum* |   |
| `in#0` | "Enumeration 1" | = | enum:0«No \| Default \| None» | *Enum* | also wired |
| `in#1` | "Enumeration 2" | = | enum:6900«Success \| Sent successfully» | *Enum* |   |

\[8\] **Double Branch** (2) @(1009,463.2857)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[9\] **Set Custom Variable** (22) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[7\] **Enumerations Equal** (475/4546) `out#0` "Result" | *Bol* |   |

\[9\] **Set Custom Variable** (22) @(1574.9524,469)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[16\] **Print String** (1) `in.flow#0` |   |   |
| `in#0` | "Target Entity" | \<- | \[10\] **Get Self Entity** (73) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Variable Name" | = | '`2_mirror_1`' | *Str* |   |
| `in#2` | "Variable Value" | \<- | \[12\] **Get Corresponding Value From List** (128) `out#0` "Value" | *Struct* |   |
| `in#2` | "Variable Value" | = | struct{} | *Struct* | also wired |
| `in#4` | "Trigger Event" | = | false | *Bol* |   |

\[10\] **Get Self Entity** (73) @(1597.8096,290.42856)

\[11\] **Get List of Values From Dictionary** (1578) @(289,784.7143)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Dictionary" | \<- | \[5\] **When Mirrored Save Is Retrieved** (4560) `out#2` "Mirrored Save Dictionary" | *Dict* |   |
| `in#0` | "Dictionary" | = | {} | *Dict* | also wired |
| `out#0` | "Value List" | = | \[\] | *L\<Struct\>* |   |

\[12\] **Get Corresponding Value From List** (128) @(339,1007.5714)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "List" | \<- | \[11\] **Get List of Values From Dictionary** (1578) `out#0` "Value List" | *L\<Struct\>* |   |
| `in#0` | "List" | = | \[\] | *L\<Struct\>* | also wired |
| `in#1` | "ID" | = | 0 | *Int* |   |
| `out#0` | "Value" | = | struct{} | *Struct* |   |

\[13\] **Split Structure** (1610612747) user=STRUCT\_SPLIT struct='`Mirrored Save`' @(983.2857,1033.2858)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Mirrored Save" | \<- | \[12\] **Get Corresponding Value From List** (128) `out#0` "Value" | *Struct* |   |

\[14\] **Get Corresponding Value From List** (128) @(1614.7142,1073.2858)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "List" | \<- | \[13\] **Split Structure** (1610612747) `out#1` "Data Content" | *L\<Struct\>* |   |
| `in#0` | "List" | = | \[\] | *L\<Struct\>* | also wired |
| `in#1` | "ID" | = | 0 | *Int* |   |
| `out#0` | "Value" | = | struct{} | *Struct* |   |

\[15\] **Split Structure** (1610612738) user=STRUCT\_SPLIT struct='`Structure`' @(2193.2856,1080.4286)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Structure" | \<- | \[14\] **Get Corresponding Value From List** (128) `out#0` "Value" | *Struct* |   |

\[16\] **Print String** (1) @(2127.8096,474.7143)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "String" | \<- | \[15\] **Split Structure** (1610612738) `out#0` "Add variable 1" | *Str* |   |

\[17\] **Set Node Graph Variable** (323/3930) variant=C\<T:Cred\> @(196.15874,-359.46033)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[18\] **Set Node Graph Variable** (323/3931) `in.flow#0` |   |   |
| `in#0` | "Variable Name" | = | '`PlayerCred`' | *Str* |   |
| `in#1` | "Variable Value" | \<- | \[4\] **Get Target Player Credential** (4551) `out#0` "Player Credential" | *Cred* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[18\] **Set Node Graph Variable** (323/3931) variant=C\<T:L\<Cred\>\> @(799.01587,-362)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[2\] **Request Specified Player Mirrored Save** (4559) `in.flow#0` |   |   |
| `in#0` | "Variable Name" | = | '`PlayerCredList`' | *Str* |   |
| `in#1` | "Variable Value" | \<- | \[3\] **Assembly List** (169/3929) `out#0` "List" | *L\<Cred\>* |   |
| `in#1` | "Variable Value" | = | \[\] | *L\<Cred\>* | also wired |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[19\] **Get Node Graph Variable** (337/3968) variant=C\<T:Cred\> @(800.44446,-807.39685)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`PlayerCred`' | *Str* |   |

\[20\] **Get Node Graph Variable** (337/3969) variant=C\<T:L\<Cred\>\> @(1352.1904,-599.7778)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`PlayerCredList`' | *Str* |   |
| `out#0` | "Variable Value" | = | \[\] | *L\<Cred\>* |   |

# File `sharedmode_after.gil`

## Struct "**Structure**"

- **guid**: '`1077936129`'
- **id**: 1077936129
- **version**: 2

## Struct "**Structure\_1**"

- **guid**: '`1077936130`'
- **id**: 1077936130
- **version**: 2

## Graph '*Graph*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741825`'

# File `sharedmode_before.gia`

## Struct "**Structure**"

- **guid**: '`1077936129`'
- **id**: 1077936129
- **version**: 2

## Graph '*Graph*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741825`'

# File `sharedmode_before.gil`

## Struct "**Structure**"

- **guid**: '`1077936129`'
- **id**: 1077936129
- **version**: 2

## Struct "**Structure\_1**"

- **guid**: '`1077936130`'
- **id**: 1077936130
- **version**: 2

## Graph '*Graph*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741825`'

# File `status_vfx.gia`

## Graph '<u>\<filter\></u>*0*'

- **type**: BOOLEAN\_FILTER\_GRAPH
- **guid**: '`1082130437`'

### Nodes

\[1\] **Node Graph End (Boolean)** (200000) @(0,0)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Output Result (Boolean)" | = | false | *Bol* | default |
| `in#1` | "Filter Return Type" | = | enum:1000010«Return Boolean» | *Enum* | default |

## Graph '<u>\<filter\></u>*1*'

- **type**: BOOLEAN\_FILTER\_GRAPH
- **guid**: '`1082130434`'

### Nodes

\[1\] **Node Graph End (Boolean)** (200000) @(0,0)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Output Result (Boolean)" | = | false | *Bol* | default |
| `in#1` | "Filter Return Type" | = | enum:1000010«Return Boolean» | *Enum* | default |

## Graph '<u>\<filter\></u>*2*'

- **type**: BOOLEAN\_FILTER\_GRAPH
- **guid**: '`1082130435`'

### Nodes

\[1\] **Node Graph End (Boolean)** (200000) @(0,0)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Output Result (Boolean)" | = | false | *Bol* | default |
| `in#1` | "Filter Return Type" | = | enum:1000010«Return Boolean» | *Enum* | default |

## Graph '<u>\<filter\></u>*3*'

- **type**: BOOLEAN\_FILTER\_GRAPH
- **guid**: '`1082130436`'

### Nodes

\[1\] **Node Graph End (Boolean)** (200000) @(0,0)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Output Result (Boolean)" | = | false | *Bol* | default |
| `in#1` | "Filter Return Type" | = | enum:1000010«Return Boolean» | *Enum* | default |
