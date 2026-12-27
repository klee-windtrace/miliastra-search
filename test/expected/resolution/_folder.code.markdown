# File `string_resolution.gil`

## Graph '*Badwired*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741835`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **Var\_1** | *Str* | false |   | '`Correct_1`' |
| **Var\_2** | *Str* | false |   | '' |

### Nodes

\[1\] **Stop Global Timer** (313) @(322,-302) – COMMENT '`1`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Multiple Branches** (3) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[2\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[2\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-245,-251)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | \<- | \[8\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[3\] **Stop Global Timer** (313) @(331,27.666666) – COMMENT '`2`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Multiple Branches** (3) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[4\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[4\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-215,19)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`Var_2`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[7\] **Multiple Branches** (3) @(824,-34)

\[8\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-786.8571,-299.85715)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | \<- | \[9\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#0` | "Initial Value" | = | '' | *Str* | also wired |
| `out#1` | "Value" | = | '' | *Str* |   |

\[9\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1275.1904,-353.90475)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[10\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-769.7143,-654.1429)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[9\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | \<- | \[16\] **Get Corresponding Value From List** (128/129) `out#0` "Value" | *Str* |   |
| `in#1` | "Value" | = | '`Var_1`' | *Str* | also wired |

\[11\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(-607.3333,173.2381)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | \<- | \[12\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#1` | "Variable Value" | = | '`Correct_2`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[12\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1126.381,451.57144)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | \<- | \[13\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#0` | "Initial Value" | = | '' | *Str* | also wired |
| `out#1` | "Value" | = | '' | *Str* |   |

\[13\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1108.0476,242.5238)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[14\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-1129.238,-79.38095)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[13\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | \<- | \[17\] **Get Corresponding Value From List** (128/129) `out#0` "Value" | *Str* |   |
| `in#1` | "Value" | = | '`1`' | *Str* | also wired |

\[15\] **Assembly List** (169/170) variant=C\<T:Str\> @(-1029.4286,-962.8571)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Count" | = | 2 | *Int* |   |
| `in#1` | "0" | = | '`Var_1`' | *Str* |   |
| `in#2` | "1" | = | '`Var_2`' | *Str* |   |
| `out#0` | "List" | = | \[\] | *L\<Str\>* |   |

\[16\] **Get Corresponding Value From List** (128/129) variant=C\<T:Str\> @(-518,-935.7143)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "List" | \<- | \[15\] **Assembly List** (169/170) `out#0` "List" | *L\<Str\>* |   |
| `in#0` | "List" | = | \[\] | *L\<Str\>* | also wired |
| `in#1` | "ID" | = | 0 | *Int* |   |
| `out#0` | "Value" | = | '' | *Str* |   |

\[17\] **Get Corresponding Value From List** (128/129) variant=C\<T:Str\> @(-1522.2858,-28.571428)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "List" | \<- | \[15\] **Assembly List** (169/170) `out#0` "List" | *L\<Str\>* |   |
| `in#0` | "List" | = | \[\] | *L\<Str\>* | also wired |
| `in#1` | "ID" | = | 1 | *Int* |   |
| `out#0` | "Value" | = | '' | *Str* |   |

## Graph '*Chain*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741828`'

### Nodes

\[1\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-357.0833,9.666667)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[9\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | \<- | \[2\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#1` | "Value" | = | '`Changed`' | *Str* | also wired |

\[2\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-370.5,-443.83334)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`Name`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[3\] **Start Timer** (79) @(355.09525,-880.7381)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[5\] **Print String** (1) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[17\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[5\] **Print String** (1) @(924.381,-816.9286)

\[9\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-374.61353,-195.34283)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-460.6007,486.67343)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[18\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-431.0705,755.683)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | \<- | \[9\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#1` | "Value" | = | '`Agree`' | *Str* | also wired |

\[19\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-14.282959,749.62024)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | = | '`Name`' | *Str* |   |

## Graph '*Compose*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741826`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **G\_Const** | *Str* | false |   | '`Init`' |
| **G\_Empty** | *Str* | false |   | '' |
| **G\_Set** | *Str* | false |   | '' |
| **G\_Disagree** | *Str* | false |   | '`One`' |
| **G\_Same** | *Str* | false |   | '' |
| **G\_Diff** | *Str* | false |   | '' |

### Nodes

\[2\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-528,-428)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`Initial`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[4\] **When Entity Is Created** (71) @(-943.03015,-723.7595)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[11\] **Reads** (1610612737) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[11\] **Reads** (1610612737) `in.flow#1` |   |   |
| `out.flow#0` |   | -\> | \[11\] **Reads** (1610612737) `in.flow#2` |   |   |
| `out.flow#0` |   | -\> | \[11\] **Reads** (1610612737) `in.flow#3` |   |   |
| `out.flow#0` |   | -\> | \[11\] **Reads** (1610612737) `in.flow#4` |   |   |
| `out.flow#0` |   | -\> | \[11\] **Reads** (1610612737) `in.flow#5` |   |   |
| `out.flow#0` |   | -\> | \[11\] **Reads** (1610612737) `in.flow#6` |   |   |

\[6\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-522.03015,-173.7595)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[7\] **Settle Stage** (77) @(643.96985,-436.75952)

\[8\] **Sets** (1610612739) user=COMPOSITE @(643.51544,511.17487)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[12\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Local Variable" | \<- | \[9\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#2` | "Local Variable" | \<- | \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#3` | "Local Variable" | \<- | \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#4` | "Local Variable" | \<- | \[44\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#5` | "Local Variable" | \<- | \[44\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |

\[9\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-934.6135,-22.009506)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[10\] **Gets** (1610612738) user=COMPOSITE @(1547.919,113.86646)

\[11\] **Reads** (1610612737) user=COMPOSITE @(65.62181,-500.12265)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `out.flow#1` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `out.flow#2` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `out.flow#3` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `out.flow#4` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `out.flow#5` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `out.flow#6` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#0` | "Timer Name" | \<- | \[2\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#1` | "Timer Name" | \<- | \[6\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#2` | "Timer Name" | \<- | \[9\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#3` | "Timer Name" | \<- | \[17\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#4` | "Timer Name" | \<- | \[12\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#5` | "Timer Name" | \<- | \[44\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[12\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-496.63547,343.83255)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`Src`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1178.6007,657.3401)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[21\] **When Entity Is Destroyed** (373) @(1069.7429,-548.54266)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[22\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[26\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[27\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[29\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[33\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[35\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[38\] **Pause Timer** (80) `in.flow#0` |   |   |

\[22\] **Pause Timer** (80) @(2108.3142,-852.82837) – COMMENT '`"Init"`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[10\] **Gets** (1610612738) `out#2` "Variable Value" | *Str* |   |

\[24\] **Break Loop** (6) @(2804.2666,-536.876)

\[26\] **Pause Timer** (80) @(2130.8738,-544.79266) – COMMENT '`no value`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[10\] **Gets** (1610612738) `out#0` "Variable Value" | *Str* |   |

\[27\] **Pause Timer** (80) @(2159.3857,-229.01884) – COMMENT '`no var`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[10\] **Gets** (1610612738) `out#1` "Variable Value" | *Str* |   |

\[29\] **Pause Timer** (80) @(2159.0525,96.98116) – COMMENT '`"Change"`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[10\] **Gets** (1610612738) `out#6` "Variable Value" | *Str* |   |

\[33\] **Pause Timer** (80) @(2158.5525,421.31448) – COMMENT '`disagree`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[10\] **Gets** (1610612738) `out#5` "Variable Value" | *Str* |   |

\[35\] **Pause Timer** (80) @(2204.8857,732.98114) – COMMENT '`"Correct"`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[10\] **Gets** (1610612738) `out#4` "Variable Value" | *Str* |   |

\[38\] **Pause Timer** (80) @(2231.5242,1075.5337) – COMMENT '`different`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[10\] **Gets** (1610612738) `out#3` "Variable Value" | *Str* |   |

\[44\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1499.7849,1182.7832)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

## Graph '*Custom*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741834`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **Var** | *Str* | false |   | '' |

### Nodes

\[11\] **Test2** (1610612741) user=COMPOSITE @(-82.85714,-96.42857)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[13\] **Send Signal** (300000) `in.flow#0` |   |   |
| `in#0` | "Condition" | = | true | *Bol* |   |
| `in#1` | "String" | = | '`C`' | *Str* |   |

\[12\] **Test1** (1610612740) user=COMPOSITE @(-75.90476,-537.7381)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[13\] **Send Signal** (300000) `in.flow#0` |   |   |
| `in#0` | "Str1" | = | '`A`' | *Str* |   |
| `in#1` | "Str2" | = | '`B`' | *Str* |   |
| `in#2` | "Int3" | = | 0 | *Int* |   |

\[13\] **Send Signal** (300000) @(351.42856,-361.7857)

\[15\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(-464.2857,299.64285)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[19\] **Test4** (1610612742) `in.flow#0` |   |   |
| `in#0` | "Variable Name" | \<- | \[17\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#1` | "Variable Value" | = | '`D`' | *Str* |   |

\[16\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-485.7143,719.6429)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | \<- | \[17\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-968.5714,548.2143)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`Var`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[19\] **Test4** (1610612742) user=COMPOSITE @(-48.57143,303.92856)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[13\] **Send Signal** (300000) `in.flow#0` |   |   |
| `in#0` | "String" | \<- | \[16\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[25\] **Test5** (1610612743) user=COMPOSITE @(354.1905,519.24603)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[13\] **Send Signal** (300000) `in.flow#0` |   |   |
| `in#1` | "Variable Name" | = | '`E`' | *Str* |   |
| `in#2` | "Variable Value" | = | '`F`' | *Str* |   |

## Graph '*Mount\_1*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741829`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **G\_Over** | *Str* | true |   | '`Older`' |

### Nodes

\[1\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-17,-206)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Over`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[2\] **Resume Timer** (81) @(488.5,-273.75) – COMMENT '`not mounted`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[3\] **Forwarding Event** (190) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[1\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[3\] **Forwarding Event** (190) @(971,-245)

## Graph '*Mount\_2*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741831`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **G\_Over** | *Str* | true |   | '`Older`' |

### Nodes

\[1\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-17,-206)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Over`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[2\] **Resume Timer** (81) @(488.5,-273.75) – COMMENT '`one edited mount`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[3\] **Forwarding Event** (190) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[1\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[3\] **Forwarding Event** (190) @(1012.8571,-277.14285)

## Graph '*Mount\_3*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741832`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **G\_Over** | *Str* | true |   | '`Older`' |

### Nodes

\[1\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-17,-206)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Over`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[2\] **Resume Timer** (81) @(488.5,-273.75) – COMMENT '`two different edits`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[3\] **Forwarding Event** (190) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[1\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[3\] **Forwarding Event** (190) @(983,-262)

## Graph '*Source*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741825`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **G\_Const** | *Str* | false |   | '`Init`' |
| **G\_Empty** | *Str* | false |   | '' |
| **G\_Set** | *Str* | false |   | '' |
| **G\_Disagree** | *Str* | false |   | '`One`' |
| **G\_Same** | *Str* | false |   | '' |
| **G\_Diff** | *Str* | false |   | '' |

### Nodes

\[1\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-917.0833,183)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[9\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | = | '`Changed`' | *Str* |   |

\[2\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-528,-428)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`Initial`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[3\] **Stop Timer** (82) @(37,-534) – COMMENT '`"Initial"`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[2\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[4\] **When Entity Is Created** (71) @(-943.03015,-723.7595)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[3\] **Stop Timer** (82) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[5\] **Stop Timer** (82) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[8\] **Stop Timer** (82) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[11\] **Stop Timer** (82) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[14\] **Stop Timer** (82) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[16\] **Stop Timer** (82) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[45\] **Stop Timer** (82) `in.flow#0` |   |   |

\[5\] **Stop Timer** (82) @(35.96982,-215.7595) – COMMENT '`no set value`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[6\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[6\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-522.03015,-173.7595)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[7\] **Settle Stage** (77) @(643.96985,-436.75952)

\[8\] **Stop Timer** (82) @(64.96982,-845.7595) – COMMENT '`"Const"`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | = | '`Const`' | *Str* |   |

\[9\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-934.6135,-22.009506)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[10\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1640.6666,-475.66666)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Empty`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[11\] **Stop Timer** (82) @(27.96982,79.74049) – COMMENT '`"Changed"`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[9\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[12\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-496.63547,343.83255)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`Src`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[13\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-494.81958,557.4135)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[12\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | = | '`Dst`' | *Str* |   |

\[14\] **Stop Timer** (82) @(36.18595,382.24924) – COMMENT '`contradicting`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[12\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[16\] **Stop Timer** (82) @(54.22074,748.6139) – COMMENT '`"Agree"`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[17\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1008.6007,724.0068)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[18\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-991.0705,929.0163)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | = | '`Agree`' | *Str* |   |

\[19\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-574.28296,922.95355)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | = | '`Agree`' | *Str* |   |

\[21\] **When Entity Is Destroyed** (373) @(1069.7429,-548.54266)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[22\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[26\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[27\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[29\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[33\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[35\] **Pause Timer** (80) `in.flow#0` |   |   |
| `out.flow#0` |   | -\> | \[38\] **Pause Timer** (80) `in.flow#0` |   |   |

\[22\] **Pause Timer** (80) @(2108.3142,-852.82837) – COMMENT '`"Init"`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[23\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[23\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1570.3381,-1011.28076)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Const`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[24\] **Break Loop** (6) @(2804.2666,-536.876)

\[25\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1599.5643,-233.24504)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Unknown`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[26\] **Pause Timer** (80) @(2130.8738,-544.79266) – COMMENT '`no value`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[10\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[27\] **Pause Timer** (80) @(2159.3857,-229.01884) – COMMENT '`no var`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[25\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[28\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1137.7191,34.31449)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Set`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`Change`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[29\] **Pause Timer** (80) @(2159.0525,96.98116) – COMMENT '`"Change"`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[30\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[30\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1657.7191,137.64783)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Set`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[31\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1142.5524,439.31448)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Disagree`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`Two`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[32\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1636.5524,385.31448)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Disagree`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[33\] **Pause Timer** (80) @(2158.5525,421.31448) – COMMENT '`disagree`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[32\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[34\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1660.8857,616.98114)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Same`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[35\] **Pause Timer** (80) @(2204.8857,732.98114) – COMMENT '`"Correct"`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[34\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[36\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1103.1715,884.98114)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Same`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`Correct`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[37\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1540.0286,913.26685)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Same`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`Correct`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[38\] **Pause Timer** (80) @(2231.5242,1075.5337) – COMMENT '`different`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[24\] **Break Loop** (6) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[41\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[39\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1559.9529,1331.6765)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Diff`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`2`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[40\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1157.0957,1349.3907)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Diff`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`1`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[41\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(2025.7872,1392.7811)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Diff`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[42\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-565.46716,1421.73)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[44\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | = | '`New`' | *Str* |   |

\[43\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-982.2547,1427.7926)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[44\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | = | '`Old`' | *Str* |   |

\[44\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-999.7849,1222.7832)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[45\] **Stop Timer** (82) @(63.036533,1247.3903) – COMMENT '`replaced`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[44\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

## Graph '*Wired*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741833`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **Var\_1** | *Str* | false |   | '`Correct_1`' |
| **Var\_2** | *Str* | false |   | '' |

### Nodes

\[1\] **Stop Global Timer** (313) @(322,-302) – COMMENT '`1`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Multiple Branches** (3) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[2\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[2\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-245,-251)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | \<- | \[8\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[3\] **Stop Global Timer** (313) @(331,27.666666) – COMMENT '`2`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Multiple Branches** (3) `in.flow#0` |   |   |
| `in#1` | "Timer Name" | \<- | \[4\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[4\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-215,19)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`Var_2`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[7\] **Multiple Branches** (3) @(824,-34)

\[8\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-786.8571,-299.85715)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | \<- | \[9\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#0` | "Initial Value" | = | '' | *Str* | also wired |
| `out#1` | "Value" | = | '' | *Str* |   |

\[9\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1275.1904,-353.90475)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[10\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-769.7143,-654.1429)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[9\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | = | '`Var_1`' | *Str* |   |

\[11\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(-607.3333,173.2381)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | \<- | \[12\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#1` | "Variable Value" | = | '`Correct_2`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[12\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1126.381,451.57144)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | \<- | \[13\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#0` | "Initial Value" | = | '' | *Str* | also wired |
| `out#1` | "Value" | = | '' | *Str* |   |

\[13\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1108.0476,242.5238)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[14\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-1129.238,-79.38095)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Local Variable" | \<- | \[13\] **Get Local Variable** (18/2656) `out#0` "Local Variable" | *Loc* |   |
| `in#1` | "Value" | = | '`Var_2`' | *Str* |   |

## Graph '<u>\<composite\></u>*Gets*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612738`'
- **declaration guid**: '`1610612738`'

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.out#0` | "Variable Value" | \[1\] **Get Node Graph Variable** (337/342) | `out#0` | "Variable Value" |
| `ext.out#1` | "Variable Value" | \[25\] **Get Node Graph Variable** (337/342) | `out#0` | "Variable Value" |
| `ext.out#2` | "Variable Value" | \[23\] **Get Node Graph Variable** (337/342) | `out#0` | "Variable Value" |
| `ext.out#3` | "Variable Value" | \[41\] **Get Node Graph Variable** (337/342) | `out#0` | "Variable Value" |
| `ext.out#4` | "Variable Value" | \[34\] **Get Node Graph Variable** (337/342) | `out#0` | "Variable Value" |
| `ext.out#5` | "Variable Value" | \[32\] **Get Node Graph Variable** (337/342) | `out#0` | "Variable Value" |
| `ext.out#6` | "Variable Value" | \[30\] **Get Node Graph Variable** (337/342) | `out#0` | "Variable Value" |

### Nodes

\[1\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(0,-828)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Empty`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[23\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-50.91413,-1135.1472)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Const`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[25\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-41.687935,-535.4448)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Unknown`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[30\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(36.46685,13.7813635)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Set`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[32\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(15.300103,261.44803)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Disagree`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[34\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(39.633476,493.1147)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Same`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[41\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1.201633,902.248)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Diff`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

## Graph '<u>\<composite\></u>*Reads*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612737`'
- **declaration guid**: '`1610612737`'

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.in.flow#0` |   | \[45\] **Stop Timer** (82) | `in.flow#0` |   |
| `ext.in.flow#1` |   | \[16\] **Stop Timer** (82) | `in.flow#0` |   |
| `ext.in.flow#2` |   | \[14\] **Stop Timer** (82) | `in.flow#0` |   |
| `ext.in.flow#3` |   | \[3\] **Stop Timer** (82) | `in.flow#0` |   |
| `ext.in.flow#4` |   | \[11\] **Stop Timer** (82) | `in.flow#0` |   |
| `ext.in.flow#5` |   | \[8\] **Stop Timer** (82) | `in.flow#0` |   |
| `ext.in.flow#6` |   | \[5\] **Stop Timer** (82) | `in.flow#0` |   |
| `ext.out.flow#0` |   | \[11\] **Stop Timer** (82) | `out.flow#0` |   |
| `ext.out.flow#1` |   | \[3\] **Stop Timer** (82) | `out.flow#0` |   |
| `ext.out.flow#2` |   | \[16\] **Stop Timer** (82) | `out.flow#0` |   |
| `ext.out.flow#3` |   | \[5\] **Stop Timer** (82) | `out.flow#0` |   |
| `ext.out.flow#4` |   | \[14\] **Stop Timer** (82) | `out.flow#0` |   |
| `ext.out.flow#5` |   | \[8\] **Stop Timer** (82) | `out.flow#0` |   |
| `ext.out.flow#6` |   | \[45\] **Stop Timer** (82) | `out.flow#0` |   |
| `ext.in#0` | "Timer Name" | \[3\] **Stop Timer** (82) | `in#1` | "Timer Name" |
| `ext.in#1` | "Timer Name" | \[5\] **Stop Timer** (82) | `in#1` | "Timer Name" |
| `ext.in#2` | "Timer Name" | \[11\] **Stop Timer** (82) | `in#1` | "Timer Name" |
| `ext.in#3` | "Timer Name" | \[16\] **Stop Timer** (82) | `in#1` | "Timer Name" |
| `ext.in#4` | "Timer Name" | \[14\] **Stop Timer** (82) | `in#1` | "Timer Name" |
| `ext.in#5` | "Timer Name" | \[45\] **Stop Timer** (82) | `in#1` | "Timer Name" |

### Nodes

\[3\] **Stop Timer** (82) @(-8.621812,-657.2107) – COMMENT '`"Initial"`'

\[5\] **Stop Timer** (82) @(-9.651994,-338.9702) – COMMENT '`no set value`'

\[8\] **Stop Timer** (82) @(19.348007,-968.9702) – COMMENT '`"Const"`'

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#1` | "Timer Name" | = | '`Const`' | *Str* |   |

\[11\] **Stop Timer** (82) @(-17.65199,-43.4702) – COMMENT '`"Changed"`'

\[14\] **Stop Timer** (82) @(-9.435861,259.03854) – COMMENT '`contradicting`'

\[16\] **Stop Timer** (82) @(8.598929,625.4032) – COMMENT '`"Agree"`'

\[45\] **Stop Timer** (82) @(17.414722,1124.1796) – COMMENT '`replaced`'

## Graph '<u>\<composite\></u>*Sets*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612739`'
- **declaration guid**: '`1610612739`'

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.in#0` | "Local Variable" | \[13\] **Set Local Variable** (19/2674) | `in#0` | "Local Variable" |
| `ext.in#1` | "Local Variable" | \[1\] **Set Local Variable** (19/2674) | `in#0` | "Local Variable" |
| `ext.in#2` | "Local Variable" | \[19\] **Set Local Variable** (19/2674) | `in#0` | "Local Variable" |
| `ext.in#3` | "Local Variable" | \[18\] **Set Local Variable** (19/2674) | `in#0` | "Local Variable" |
| `ext.in#4` | "Local Variable" | \[42\] **Set Local Variable** (19/2674) | `in#0` | "Local Variable" |
| `ext.in#5` | "Local Variable" | \[43\] **Set Local Variable** (19/2674) | `in#0` | "Local Variable" |

### Nodes

\[1\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-337.82483,253.92206)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#1` | "Value" | = | '`Changed`' | *Str* |   |

\[13\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(244.43889,428.33557)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#1` | "Value" | = | '`Dst`' | *Str* |   |

\[18\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-628.4787,633.27167)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#1` | "Value" | = | '`Agree`' | *Str* |   |

\[19\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-258.35782,603.8756)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#1` | "Value" | = | '`Agree`' | *Str* |   |

\[28\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(234.20366,-1491.8604)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Set`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`Change`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[31\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(239.03691,-1086.8604)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Disagree`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`Two`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[36\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(-100.343956,-634.52704)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Same`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`Correct`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[37\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(336.5131,-606.24133)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Same`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`Correct`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[39\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(356.4374,-187.8317)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Diff`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`2`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[40\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(-46.41976,-170.11746)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`G_Diff`' | *Str* |   |
| `in#1` | "Variable Value" | = | '`1`' | *Str* |   |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[42\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(240.45798,1172.6521)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#1` | "Value" | = | '`New`' | *Str* |   |

\[43\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-279.6629,1085.3813)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#1` | "Value" | = | '`Old`' | *Str* |   |

## Graph '<u>\<composite\></u>*Test1*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612740`'
- **declaration guid**: '`1610612740`'

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.out.flow#0` |   | \[4\] **Monitor Signal** (300001) | `out.flow#0` |   |
| `ext.in#0` | "Str1" | \[1\] **Get Local Variable** (18/2656) | `in#0` | "Initial Value" |
| `ext.in#1` | "Str2" | \[2\] **Get Local Variable** (18/2656) | `in#0` | "Initial Value" |
| `ext.in#2` | "Int3" | \[3\] **Get Local Variable** (18/20) | `in#0` | "Initial Value" |

### Nodes

\[1\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-8.761905,-199.5238)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[2\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-2.7619047,0.47619048)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[3\] **Get Local Variable** (18/20) variant=C\<T:Int\> @(11.523809,199.04762)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | 0 | *Int* |   |
| `out#1` | "Value" | = | 0 | *Int* |   |

\[4\] **Monitor Signal** (300001) @(461,-23)

## Graph '<u>\<composite\></u>*Test2*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612741`'
- **declaration guid**: '`1610612741`'

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.in.flow#0` |   | \[6\] **Print String** (1) | `in.flow#0` |   |
| `ext.out.flow#0` | "Yes" | \[9\] **Double Branch** (2) | `out.flow#0` | "Yes" |
| `ext.out.flow#1` | "No" | \[9\] **Double Branch** (2) | `out.flow#1` | "No" |
| `ext.in#0` | "Condition" | \[9\] **Double Branch** (2) | `in#0` | "Condition" |
| `ext.in#1` | "String" | \[6\] **Print String** (1) | `in#0` | "String" |

### Nodes

\[6\] **Print String** (1) @(-178.57143,-5)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[9\] **Double Branch** (2) `in.flow#0` |   |   |

\[9\] **Double Branch** (2) @(178.57143,5)

## Graph '<u>\<composite\></u>*Test4*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612742`'
- **declaration guid**: '`1610612742`'

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.in.flow#0` |   | \[14\] **Print String** (1) | `in.flow#0` |   |
| `ext.out.flow#0` |   | \[14\] **Print String** (1) | `out.flow#0` |   |
| `ext.in#0` | "String" | \[14\] **Print String** (1) | `in#0` | "String" |

### Nodes

\[14\] **Print String** (1) @(0,0)

## Graph '<u>\<composite\></u>*Test5*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612743`'
- **declaration guid**: '`1610612743`'

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.in.flow#0` |   | \[23\] **Set Custom Variable** (22/23) | `in.flow#0` |   |
| `ext.out.flow#0` |   | \[23\] **Set Custom Variable** (22/23) | `out.flow#0` |   |
| `ext.in#0` | "Target Entity" | \[23\] **Set Custom Variable** (22/23) | `in#0` | "Target Entity" |
| `ext.in#1` | "Variable Name" | \[23\] **Set Custom Variable** (22/23) | `in#1` | "Variable Name" |
| `ext.in#2` | "Variable Value" | \[23\] **Set Custom Variable** (22/23) | `in#2` | "Variable Value" |

### Nodes

\[1\] **3D Vector Modulo Operation \_sic\_ Magnitude** (220) @(61,136)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "3D Vector" | \<- | \[20\] **3D Vector Zoom \_sic\_ Scaling** (12) `out#0` "Result" | *Vec* |   |

\[2\] **Equal** (14/371) variant=C\<T:Flt\> @(-1,316)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Input 1" | \<- | \[1\] **3D Vector Modulo Operation \_sic\_ Magnitude** (220) `out#0` "Result" | *Flt* |   |
| `in#0` | "Input 1" | = | 0.00 | *Flt* | also wired |
| `in#1` | "Input 2" | = | 0.00 | *Flt* |   |

\[20\] **3D Vector Zoom \_sic\_ Scaling** (12) @(-10.333333,-137.22223)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "3D Vector" | = | (1, 1, 1) | *Vec* |   |
| `in#1` | "Zoom Multiplier" | = | 2.00 | *Flt* |   |

\[23\] **Set Custom Variable** (22/23) variant=C\<T:Str\> @(110.333336,614.2222)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#2` | "Variable Value" | = | '' | *Str* |   |
| `in#4` | "Trigger Event" | \<- | \[2\] **Equal** (14/371) `out#0` "Result" | *Bol* |   |

# File `test_All_Static.gia`

## Decl "**Static\_1**"

- **type**: SIGNAL\_NODE\_DECL
- **guid**: '`1610612737`'
- **role**: dependency

- SEND\_SIGNAL name='`Static_1`' server\_node=1610612738 client\_node=1610612739

| Pin | Name | Type | Details |
| --- | --- | --- | --- |
| `in.flow#0` |   |   |  uid=1 |
| `out.flow#0` |   |   |  uid=2 |
| `meta#0` | "Signal Name" |   |  uid=3 |

## Decl "**Static\_2**"

- **type**: SIGNAL\_NODE\_DECL
- **guid**: '`1610612741`'
- **role**: dependency

- SEND\_SIGNAL name='`Static_2`' server\_node=1610612742 client\_node=1610612743

| Pin | Name | Type | Details |
| --- | --- | --- | --- |
| `in.flow#0` |   |   |  uid=17 |
| `out.flow#0` |   |   |  uid=18 |
| `meta#0` | "Signal Name" |   |  uid=19 |

## Graph '*All\_Static*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741825`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **Static\_Graph** | *L\<Gid\>* | false |   | \[\] |

### Nodes

\[1\] **When Custom Variable Changes** (36/40) variant=C\<T:Flt\> @(-335,-156)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[2\] **Multiple Branches** (3/4) `in.flow#0` |   |   |
| `out#3` | "Pre-Change Value" | = | 0.00 | *Flt* |   |
| `out#4` | "Post-Change Value" | = | 0.00 | *Flt* |   |

\[2\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(117,-156)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#1` | "Static\_Var" | -\> | \[37\] **Set Custom Variable** (22/26) `in.flow#0` |   |   |
| `in#0` | "Control Expression" | \<- | \[1\] **When Custom Variable Changes** (36/40) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Control Expression" | = | '' | *Str* | also wired |

\[4\] **When Node Graph Variable Changes** (351/357) variant=C\<T:L\<Gid\>\> @(-361.8095,352.38095)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[7\] **Multiple Branches** (3/4) `in.flow#0` |   |   |
| `out#3` | "Pre-Change Value" | = | \[\] | *L\<Gid\>* |   |
| `out#4` | "Post-Change Value" | = | \[\] | *L\<Gid\>* |   |

\[6\] **When Timer Is Triggered** (83) @(-311.2381,-664.2857)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[10\] **Multiple Branches** (3/4) `in.flow#0` |   |   |

\[7\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(127.690475,351.83334)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#1` | "Static\_Graph" | -\> | \[41\] **Set Node Graph Variable** (323) `in.flow#0` |   |   |
| `in#0` | "Control Expression" | \<- | \[4\] **When Node Graph Variable Changes** (351/357) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Control Expression" | = | '' | *Str* | also wired |

\[10\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(131.0238,-663.1667)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#1` | "Static\_Timer" | -\> | \[34\] **Start Timer** (79) `in.flow#0` |   |   |
| `in#0` | "Control Expression" | \<- | \[6\] **When Timer Is Triggered** (83) `out#2` "Timer Name" | *Str* |   |
| `in#0` | "Control Expression" | = | '' | *Str* | also wired |

\[11\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(145.46825,-1135.3889)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#1` | "Static\_Global" | -\> | \[31\] **Start Global Timer** (311) `in.flow#0` |   |   |
| `in#0` | "Control Expression" | \<- | \[14\] **When Global Timer Is Triggered** (315) `out#2` "Timer Name" | *Str* |   |
| `in#0` | "Control Expression" | = | '' | *Str* | also wired |

\[14\] **When Global Timer Is Triggered** (315) @(-349.57144,-1134.2858)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[11\] **Multiple Branches** (3/4) `in.flow#0` |   |   |

\[27\] **Monitor Signal** (1610612738) user=LISTEN\_SIGNAL signal='`Static_1`' @(-331.2381,827.381) sigver=2

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[29\] **Send Signal** (1610612741) `in.flow#0` |   |   |
| `meta.rpc#0` | "Signal Name" | = | '`Static_1`' |   |   |

\[28\] **Monitor Signal** (1610612742) user=LISTEN\_SIGNAL signal='`Static_2`' @(-317.90475,1112.381) sigver=2

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[30\] **Send Signal** (1610612737) `in.flow#0` |   |   |
| `meta.rpc#0` | "Signal Name" | = | '`Static_2`' |   |   |

\[29\] **Send Signal** (1610612741) user=SEND\_SIGNAL signal='`Static_2`' @(161.2619,822.7976) sigver=2

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `meta.rpc#0` | "Signal Name" | = | '`Static_2`' |   |   |

\[30\] **Send Signal** (1610612737) user=SEND\_SIGNAL signal='`Static_1`' @(173.7619,1110.2976) sigver=2

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `meta.rpc#0` | "Signal Name" | = | '`Static_1`' |   |   |

\[31\] **Start Global Timer** (311) @(724.48413,-957.6746)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[32\] **Stop Global Timer** (313) `in.flow#0` |   |   |
| `in#0` | "Target Entity" | \<- | \[14\] **When Global Timer Is Triggered** (315) `out#0` "Event Source Entity" | *Ety* |   |
| `in#1` | "Timer Name" | = | '`Static_Global`' | *Str* |   |

\[32\] **Stop Global Timer** (313) @(1300.5952,-955.59125)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[14\] **When Global Timer Is Triggered** (315) `out#0` "Event Source Entity" | *Ety* |   |
| `in#1` | "Timer Name" | \<- | \[33\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[33\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1335.5952,-1168.0913)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`Static_Global`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[34\] **Start Timer** (79) @(622.4008,-488.64682)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[35\] **Stop Timer** (82) `in.flow#0` |   |   |
| `in#0` | "Target Entity" | \<- | \[6\] **When Timer Is Triggered** (83) `out#0` "Event Source Entity" | *Ety* |   |
| `in#1` | "Timer Name" | = | '`Static_Timer`' | *Str* |   |
| `in#2` | "Loop" | = | false | *Bol* |   |

\[35\] **Stop Timer** (82) @(1113.0952,-488.09128)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[6\] **When Timer Is Triggered** (83) `out#0` "Event Source Entity" | *Ety* |   |
| `in#1` | "Timer Name" | \<- | \[36\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[36\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1130.7738,-650.76984)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`Static_Timer`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[37\] **Set Custom Variable** (22/26) variant=C\<T:Flt\> @(687.2024,21.015873)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[38\] **Set Custom Variable** (22/26) `in.flow#0` |   |   |
| `in#0` | "Target Entity" | \<- | \[1\] **When Custom Variable Changes** (36/40) `out#0` "Event Source Entity" | *Ety* |   |
| `in#1` | "Variable Name" | = | '`Static_Var`' | *Str* |   |
| `in#2` | "Variable Value" | = | 0.00 | *Flt* |   |

\[38\] **Set Custom Variable** (22/26) variant=C\<T:Flt\> @(1238.631,19.587301)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[1\] **When Custom Variable Changes** (36/40) `out#0` "Event Source Entity" | *Ety* |   |
| `in#1` | "Variable Name" | \<- | \[39\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#1` | "Variable Name" | = | '`Static_Var`' | *Str* | also wired |
| `in#2` | "Variable Value" | \<- | \[40\] **Get Custom Variable** (50/54) `out#0` "Variable Value" | *Flt* |   |
| `in#2` | "Variable Value" | = | 0.00 | *Flt* | also wired |
| `in#4` | "Trigger Event" | = | false | *Bol* |   |

\[39\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1241.488,-193.26984)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`Static_Var`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[40\] **Get Custom Variable** (50/54) variant=C\<T:Flt\> @(1822.9166,-171.84126)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[1\] **When Custom Variable Changes** (36/40) `out#0` "Event Source Entity" | *Ety* |   |
| `in#1` | "Variable Name" | \<- | \[39\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#1` | "Variable Name" | = | '`Static_Var`' | *Str* | also wired |
| `out#0` | "Variable Value" | = | 0.00 | *Flt* |   |

\[41\] **Set Node Graph Variable** (323) @(716.1427,526.788)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[42\] **Set Node Graph Variable** (323/329) `in.flow#0` |   |   |
| `in#0` | "Variable Name" | = | '`Static_Graph`' | *Str* |   |

\[42\] **Set Node Graph Variable** (323/329) variant=C\<T:L\<Gid\>\> @(1157.5713,529.64514)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | \<- | \[43\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#1` | "Variable Value" | \<- | \[44\] **Get Node Graph Variable** (337/343) `out#0` "Variable Value" | *L\<Gid\>* |   |
| `in#1` | "Variable Value" | = | \[\] | *L\<Gid\>* | also wired |
| `in#2` | "Trigger Event" | = | false | *Bol* |   |

\[43\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1173.4641,895.1809)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`Static_Graph`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[44\] **Get Node Graph Variable** (337/343) variant=C\<T:L\<Gid\>\> @(1635.1427,538.5499)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | \<- | \[43\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#0` | "Variable Name" | = | '`Static_Graph`' | *Str* | also wired |
| `out#0` | "Variable Value" | = | \[\] | *L\<Gid\>* |   |

# File `test_resolution.gia`

## Graph '*Dynamic*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741826`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **name** | *Str* | false |   | '`gvar3`' |

### Nodes

\[1\] **When Custom Variable Changes** (36) @(-527,-416)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[5\] **Multiple Branches** (3/4) `in.flow#0` |   |   |
| `out#3` | "Pre-Change Value" | = | 0 | *Int* |   |
| `out#4` | "Post-Change Value" | = | 0 | *Int* |   |

\[2\] **When Node Graph Variable Changes** (351/356) variant=C\<T:Str\> @(-540,117)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[8\] **Double Branch** (2) `in.flow#0` |   |   |
| `out#3` | "Pre-Change Value" | = | '' | *Str* |   |
| `out#4` | "Post-Change Value" | = | '' | *Str* |   |

\[3\] **When Timer Is Triggered** (83) @(1586,-498)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[19\] **Double Branch** (2) `in.flow#0` |   |   |

\[4\] **When Global Timer Is Triggered** (315) @(1037.3334,-25.666666)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[22\] **Settle Stage** (77) `in.flow#0` |   |   |

\[5\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(-44,-414)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Default" | -\> | \[7\] **Multiple Branches** (3/4) `in.flow#0` |   |   |
| `out.flow#2` | "var2" | -\> | \[6\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#0` | "Control Expression" | \<- | \[1\] **When Custom Variable Changes** (36) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Control Expression" | = | '' | *Str* | also wired |

\[6\] **Settle Stage** (77) @(508,-198)

\[7\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(756,-530)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Default" | -\> | \[21\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#0` | "Control Expression" | \<- | \[1\] **When Custom Variable Changes** (36) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Control Expression" | = | '' | *Str* | also wired |

\[8\] **Double Branch** (2) @(0,112)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[10\] **Settle Stage** (77) `in.flow#0` |   |   |
| `out.flow#1` | "No" | -\> | \[11\] **Double Branch** (2) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[9\] **Equal** (14) `out#0` "Result" | *Bol* |   |

\[9\] **Equal** (14) @(-78,446)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Input 1" | \<- | \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Input 1" | = | '' | *Str* | also wired |
| `in#1` | "Input 2" | = | '`gvar1`' | *Str* |   |

\[10\] **Settle Stage** (77) @(402,32)

\[11\] **Double Branch** (2) @(646,258)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#1` | "No" | -\> | \[14\] **Multiple Branches** (3/4) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[12\] **Equal** (14) `out#0` "Result" | *Bol* |   |

\[12\] **Equal** (14) @(658,544)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Input 1" | \<- | \[13\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#0` | "Input 1" | = | '' | *Str* | also wired |
| `in#1` | "Input 2" | \<- | \[2\] **When Node Graph Variable Changes** (351/356) `out#4` "Post-Change Value" | *Str* |   |
| `in#1` | "Input 2" | = | '' | *Str* | also wired |

\[13\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(222,756)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`gvar1`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[14\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(1414,504)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Default" | -\> | \[15\] **Double Branch** (2) `in.flow#0` |   |   |
| `in#0` | "Control Expression" | \<- | \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Control Expression" | = | '' | *Str* | also wired |

\[15\] **Double Branch** (2) @(2096,540)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[28\] **Settle Stage** (77) `in.flow#0` |   |   |
| `out.flow#1` | "No" | -\> | \[29\] **Double Branch** (2) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[16\] **Equal** (14) `out#0` "Result" | *Bol* |   |

\[16\] **Equal** (14) @(2128,842)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Input 1" | \<- | \[17\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#0` | "Input 1" | = | '' | *Str* | also wired |
| `in#1` | "Input 2" | \<- | \[18\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |
| `in#1` | "Input 2" | = | '' | *Str* | also wired |

\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1159.5,865)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | \<- | \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Initial Value" | = | '' | *Str* | also wired |
| `out#1` | "Value" | = | '' | *Str* |   |

\[18\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1659.5,1100)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`name`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[19\] **Double Branch** (2) @(2022.5,-473)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[26\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[20\] **Equal** (14) `out#0` "Result" | *Bol* |   |

\[20\] **Equal** (14) @(2310.8333,-266.33334)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Input 1" | \<- | \[24\] **Create Composite Node** (1610612737) `out#0` "y" | *Str* |   |
| `in#0` | "Input 1" | = | '' | *Str* | also wired |
| `in#1` | "Input 2" | \<- | \[3\] **When Timer Is Triggered** (83) `out#2` "Timer Name" | *Str* |   |
| `in#1` | "Input 2" | = | '' | *Str* | also wired |

\[21\] **Settle Stage** (77) @(1272.6666,-391.66666)

\[22\] **Settle Stage** (77) @(1432.6666,170)

\[23\] **Get Custom Variable** (50/51) variant=C\<T:Str\> @(1541,-91.666664)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[3\] **When Timer Is Triggered** (83) `out#0` "Event Source Entity" | *Ety* |   |
| `in#1` | "Variable Name" | = | '`test`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[24\] **Create Composite Node** (1610612737) user=COMPOSITE @(2110.8333,37)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "x" | \<- | \[23\] **Get Custom Variable** (50/51) `out#0` "Variable Value" | *Str* |   |

\[26\] **Settle Stage** (77) @(2460.8333,-588)

\[28\] **Settle Stage** (77) @(2457.5,378.66666)

\[29\] **Double Branch** (2) @(2860.8333,622)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Condition" | \<- | \[30\] **Equal** (14) `out#0` "Result" | *Bol* |   |

\[30\] **Equal** (14) @(3040.8333,1015.3333)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Input 1" | \<- | \[31\] **Create Composite Node** (1610612737) `out#0` "y" | *Str* |   |
| `in#0` | "Input 1" | = | '' | *Str* | also wired |
| `in#1` | "Input 2" | \<- | \[17\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#1` | "Input 2" | = | '' | *Str* | also wired |

\[31\] **Create Composite Node** (1610612737) user=COMPOSITE @(2820.8333,1435.3334)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "x" | \<- | \[35\] **Create Composite Node(1)** (1610612738) `out#0` "yy" | *Str* |   |

\[35\] **Create Composite Node(1)** (1610612738) user=COMPOSITE @(2337.5,1442)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "yy" | = | '`gvar4`' | *Str* |   |

## Graph '*Indirect*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741827`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **test2** | *Str* | false |   | '`test4`' |

### Nodes

\[1\] **Get Custom Variable** (50) @(-14,-200)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[10\] **Get Self Entity** (73) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Variable Name" | \<- | \[2\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[2\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-442,-186)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`test1`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[3\] **Get Node Graph Variable** (337) @(8,39)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | \<- | \[4\] **Create Composite Node** (1610612737) `out#0` "y" | *Str* |   |

\[4\] **Create Composite Node** (1610612737) user=COMPOSITE @(-317,36)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "x" | = | '`test2`' | *Str* |   |

\[5\] **Get Current Global Timer Time** (310) @(555,89)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[10\] **Get Self Entity** (73) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Timer Name" | \<- | \[6\] **Create Composite Node(1)** (1610612738) `out#0` "yy" | *Str* |   |

\[6\] **Create Composite Node(1)** (1610612738) user=COMPOSITE @(190,219)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "yy" | \<- | \[7\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[7\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-211.25,207)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`test3`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[9\] **Stop Timer** (82) @(812.5,347)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[10\] **Get Self Entity** (73) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Timer Name" | \<- | \[11\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |

\[10\] **Get Self Entity** (73) @(1022.5,-0.5)

\[11\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(391.25,449.5)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`test2`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

## Graph '*Static*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1073741825`'

### Variables

| Name | Type | Public | Struct | Value |
| --- | --- | --- | --- | --- |
| **name** | *Str* | false |   | '`gvar3`' |

### Nodes

\[1\] **When Custom Variable Changes** (36) @(-527,-416)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[5\] **Multiple Branches** (3/4) `in.flow#0` |   |   |
| `out#3` | "Pre-Change Value" | = | 0 | *Int* |   |
| `out#4` | "Post-Change Value" | = | 0 | *Int* |   |

\[2\] **When Node Graph Variable Changes** (351/356) variant=C\<T:Str\> @(-540,117)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[8\] **Double Branch** (2) `in.flow#0` |   |   |
| `out#3` | "Pre-Change Value" | = | '' | *Str* |   |
| `out#4` | "Post-Change Value" | = | '' | *Str* |   |

\[3\] **When Timer Is Triggered** (83) @(1586,-498)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[19\] **Double Branch** (2) `in.flow#0` |   |   |

\[4\] **When Global Timer Is Triggered** (315) @(1037.3334,-25.666666)

\[5\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(-44,-414)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Default" | -\> | \[7\] **Multiple Branches** (3/4) `in.flow#0` |   |   |
| `out.flow#2` | "var2" | -\> | \[6\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#0` | "Control Expression" | \<- | \[1\] **When Custom Variable Changes** (36) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Control Expression" | = | '' | *Str* | also wired |

\[6\] **Settle Stage** (77) @(508,-198)

\[7\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(756,-530)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Control Expression" | \<- | \[1\] **When Custom Variable Changes** (36) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Control Expression" | = | '' | *Str* | also wired |

\[8\] **Double Branch** (2) @(0,112)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[10\] **Settle Stage** (77) `in.flow#0` |   |   |
| `out.flow#1` | "No" | -\> | \[11\] **Double Branch** (2) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[9\] **Equal** (14) `out#0` "Result" | *Bol* |   |

\[9\] **Equal** (14) @(-78,446)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Input 1" | \<- | \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Input 1" | = | '' | *Str* | also wired |
| `in#1` | "Input 2" | = | '`gvar1`' | *Str* |   |

\[10\] **Settle Stage** (77) @(402,32)

\[11\] **Double Branch** (2) @(646,258)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#1` | "No" | -\> | \[14\] **Multiple Branches** (3/4) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[12\] **Equal** (14) `out#0` "Result" | *Bol* |   |

\[12\] **Equal** (14) @(658,544)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Input 1" | \<- | \[13\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#0` | "Input 1" | = | '' | *Str* | also wired |
| `in#1` | "Input 2" | \<- | \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" | *Str* |   |
| `in#1` | "Input 2" | = | '' | *Str* | also wired |

\[13\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(222,756)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`gvar1`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[14\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(1414,504)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Default" | -\> | \[15\] **Double Branch** (2) `in.flow#0` |   |   |
| `in#0` | "Control Expression" | \<- | \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Control Expression" | = | '' | *Str* | also wired |

\[15\] **Double Branch** (2) @(2096,540)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[28\] **Settle Stage** (77) `in.flow#0` |   |   |
| `out.flow#1` | "No" | -\> | \[29\] **Double Branch** (2) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[16\] **Equal** (14) `out#0` "Result" | *Bol* |   |

\[16\] **Equal** (14) @(2128,842)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Input 1" | \<- | \[17\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#0` | "Input 1" | = | '' | *Str* | also wired |
| `in#1` | "Input 2" | \<- | \[18\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" | *Str* |   |
| `in#1` | "Input 2" | = | '' | *Str* | also wired |

\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1159.5,865)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | \<- | \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" | *Str* |   |
| `in#0` | "Initial Value" | = | '' | *Str* | also wired |
| `out#1` | "Value" | = | '' | *Str* |   |

\[18\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1659.5,1100)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Variable Name" | = | '`name`' | *Str* |   |
| `out#0` | "Variable Value" | = | '' | *Str* |   |

\[19\] **Double Branch** (2) @(2022.5,-473)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[26\] **Settle Stage** (77) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[20\] **Equal** (14) `out#0` "Result" | *Bol* |   |

\[20\] **Equal** (14) @(2310.8333,-266.33334)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Input 1" | \<- | \[24\] **Create Composite Node** (1610612737) `out#0` "y" | *Str* |   |
| `in#0` | "Input 1" | = | '' | *Str* | also wired |
| `in#1` | "Input 2" | \<- | \[3\] **When Timer Is Triggered** (83) `out#2` "Timer Name" | *Str* |   |
| `in#1` | "Input 2" | = | '' | *Str* | also wired |

\[24\] **Create Composite Node** (1610612737) user=COMPOSITE @(2110.8333,37)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "x" | \<- | \[25\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |

\[25\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1635.8334,27)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '`tm`' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[26\] **Settle Stage** (77) @(2460.8333,-588)

\[28\] **Settle Stage** (77) @(2457.5,378.66666)

\[29\] **Double Branch** (2) @(2860.8333,622)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Condition" | \<- | \[30\] **Equal** (14) `out#0` "Result" | *Bol* |   |

\[30\] **Equal** (14) @(3040.8333,1015.3333)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Input 1" | \<- | \[31\] **Create Composite Node** (1610612737) `out#0` "y" | *Str* |   |
| `in#0` | "Input 1" | = | '' | *Str* | also wired |
| `in#1` | "Input 2" | \<- | \[17\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#1` | "Input 2" | = | '' | *Str* | also wired |

\[31\] **Create Composite Node** (1610612737) user=COMPOSITE @(2820.8333,1435.3334)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "x" | \<- | \[35\] **Create Composite Node(1)** (1610612738) `out#0` "yy" | *Str* |   |

\[35\] **Create Composite Node(1)** (1610612738) user=COMPOSITE @(2337.5,1442)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "yy" | = | '`gvar4`' | *Str* |   |

## Graph '<u>\<composite\></u>*Create Composite Node*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612737`'
- **declaration guid**: '`1610612737`'
- **role**: dependency

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.in#0` | "x" | \[1\] **Get Local Variable** (18/2656) | `in#0` | "Initial Value" |
| `ext.out#0` | "y" | \[21\] **Get Local Variable** (18/2656) | `out#1` | "Value" |

### Nodes

\[1\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-27,-189)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | = | '' | *Str* |   |
| `out#1` | "Value" | = | '' | *Str* |   |

\[21\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1,5)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Initial Value" | \<- | \[1\] **Get Local Variable** (18/2656) `out#1` "Value" | *Str* |   |
| `in#0` | "Initial Value" | = | '' | *Str* | also wired |
| `out#1` | "Value" | = | '' | *Str* |   |

## Graph '<u>\<composite\></u>*Create Composite Node(1)*'

- **type**: ENTITY\_NODE\_GRAPH
- **guid**: '`1610612738`'
- **declaration guid**: '`1610612738`'
- **role**: dependency

### Port mappings

| External pin | Name | Internal node | Internal pin | Name |
| --- | --- | --- | --- | --- |
| `ext.in#0` | "yy" | \[32\] **Create Composite Node** (1610612737) | `in#0` | "x" |
| `ext.out#0` | "yy" | \[32\] **Create Composite Node** (1610612737) | `out#0` | "y" |

### Nodes

\[32\] **Create Composite Node** (1610612737) user=COMPOSITE @(0,0)
