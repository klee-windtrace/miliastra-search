# File `composite_order.gia`

## Signal calls (0)

(none)

## Composite calls (7)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **C1** | '*Flows*' | \$0021 | in(0) \<= When\_Entity\_Is\_Removed\_Destroyed\$0023 | out(0) =\> '*C2*'\$0010, '*C3*'\$0012 |
| **C2** | '*Flows*' | \$0010 | in(0) \<= '*C1*'\$0021 | out(0) =\> '*C4*'\$0014 |
| **C3** | '*Flows*' | \$0012 | in(0) \<= '*C1*'\$0021 | out(0) =\> '*C4*'\$0014 |
| **C4** | '*Flows*' | \$0014 | in(0) \<= '*C2*'\$0010, '*C3*'\$0012 | out(0) =\> '*C5*'\$0026, '*C6*'\$0025 |
| **C5** | '*Flows*' | \$0026 | in(0) \<= '*C4*'\$0014 | out(0) =\> '*C7*'\$0022 |
| **C6** | '*Flows*' | \$0025 | in(0) \<= '*C4*'\$0014 | out(0) =\> '*C7*'\$0022 |
| **C7** | '*Flows*' | \$0022 | in(0) \<= '*C6*'\$0025, '*C5*'\$0026 | out(0) =\> *void* |

## Event nodes (1)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Entity\_Is\_Removed\_Destroyed** | '*Flows*' | \$0023 | out(0) =\> '*C1*'\$0021<br>dropped: Event\_Source\_GUID |

## Execution node calls (7)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Print\_String** | '<u>\<composite\></u>*C1*' | \$0001 | in(0) \<= entry(0)<br>String = "`1`" | out(0) =\> exit(0) |
| **Print\_String** | '<u>\<composite\></u>*C2*' | \$0002 | in(0) \<= entry(0)<br>String = "`2`" | out(0) =\> exit(0) |
| **Print\_String** | '<u>\<composite\></u>*C3*' | \$0003 | in(0) \<= entry(0)<br>String = "`3`" | out(0) =\> exit(0) |
| **Print\_String** | '<u>\<composite\></u>*C4*' | \$0004 | in(0) \<= entry(0)<br>String = "`4`" | out(0) =\> exit(0) |
| **Print\_String** | '<u>\<composite\></u>*C5*' | \$0006 | in(0) \<= entry(0)<br>String = "`5`" | out(0) =\> exit(0) |
| **Print\_String** | '<u>\<composite\></u>*C6*' | \$0005 | in(0) \<= entry(0)<br>String = "`6`" | out(0) =\> exit(0) |
| **Print\_String** | '<u>\<composite\></u>*C7*' | \$0007 | in(0) \<= entry(0)<br>String = "`7`" | out(0) =\> exit(0) |

## Data node reads (0)

(none)

# File `test_All_Composite.gia`

## Signal calls (4)

| Role | Signal | Graph | Node ID | Pins |
| --- | --- | --- | --- | --- |
| send | **Static\_1** | '*All\_Composite*' *\[inlined via* '*Create Composite Node(24)*'*\]* | \$0027\$0030 |   |
| listen | **Static\_1** | '*All\_Composite*' *\[inlined via* '*Create Composite Node(20)*'*\]* | \$0023\$0027 | dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| send | **Static\_2** | '*All\_Composite*' *\[inlined via* '*Create Composite Node(19)*'*\]* | \$0022\$0029 |   |
| listen | **Static\_2** | '*All\_Composite*' *\[inlined via* '*Create Composite Node(25)*'*\]* | \$0028\$0028 | dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |

## Composite calls (26)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Create Composite Node** | '*All\_Composite*' | \$0001 |   | out(0) =\> '*Create Composite Node(1)*'\$0002<br>used: Event\_Source\_Entity, Variable\_Name |
| **Create Composite Node(1)** | '*All\_Composite*' | \$0002 | in(0) \<= '*Create Composite Node*'\$0001<br>Control\_Expression \<= '*Create Composite Node*'\$0001.Variable\_Name | out(1) =\> '*Create Composite Node(15)*'\$0018 |
| **Create Composite Node(10)** | '*All\_Composite*' | \$0013 |   | used: Value |
| **Create Composite Node(11)**\<"Static\_Timer"\> | '*All\_Composite*' | \$0014 | in(0) \<= '*Create Composite Node(4)*'\$0006<br>Timer\_Name \<= '*Create Composite Node(10)*'\$0013<br>Target\_Entity \<= '*Create Composite Node(2)*'\$0003.Event\_Source\_Entity |   |
| **Create Composite Node(12)** | '*All\_Composite*' | \$0015 |   | used: Value |
| **Create Composite Node(13)**\<"Static\_Var"\> | '*All\_Composite*' | \$0016 | Target\_Entity \<= '*Create Composite Node*'\$0001.Event\_Source\_Entity<br>Variable\_Name \<= '*Create Composite Node(12)*'\$0015 | used: Variable\_Value |
| **Create Composite Node(14)**\<"Static\_Var"\> | '*All\_Composite*' | \$0017 | in(0) \<= '*Create Composite Node(15)*'\$0018<br>Variable\_Value \<= '*Create Composite Node(13)*'\<"Static\_Var"\>\$0016<br>Variable\_Name \<= '*Create Composite Node(12)*'\$0015<br>Target\_Entity \<= '*Create Composite Node*'\$0001.Event\_Source\_Entity |   |
| **Create Composite Node(15)** | '*All\_Composite*' | \$0018 | in(0) \<= '*Create Composite Node(1)*'\$0002<br>Target\_Entity \<= '*Create Composite Node*'\$0001.Event\_Source\_Entity | out(0) =\> '*Create Composite Node(14)*'\<"Static\_Var"\>\$0017 |
| **Create Composite Node(16)** | '*All\_Composite*' | \$0019 |   | out(0) =\> '*Create Composite Node(17)*'\$0020<br>used: Variable\_Name |
| **Create Composite Node(17)** | '*All\_Composite*' | \$0020 | in(0) \<= '*Create Composite Node(16)*'\$0019<br>Control\_Expression \<= '*Create Composite Node(16)*'\$0019 | out(1) =\> '*Create Composite Node(18)*'\$0021 |
| **Create Composite Node(18)** | '*All\_Composite*' | \$0021 | in(0) \<= '*Create Composite Node(17)*'\$0020 | out(0) =\> '*Create Composite Node(21)*'\<"Static\_Graph"\>\$0024 |
| **Create Composite Node(19)** | '*All\_Composite*' | \$0022 | in(0) \<= '*Create Composite Node(20)*'\$0023 |   |
| **Create Composite Node(2)** | '*All\_Composite*' | \$0003 |   | out(0) =\> '*Create Composite Node(3)*'\$0005<br>used: Event\_Source\_Entity, Timer\_Name |
| **Create Composite Node(20)** | '*All\_Composite*' | \$0023 |   | out(0) =\> '*Create Composite Node(19)*'\$0022 |
| **Create Composite Node(21)**\<"Static\_Graph"\> | '*All\_Composite*' | \$0024 | in(0) \<= '*Create Composite Node(18)*'\$0021<br>Variable\_Name \<= '*Create Composite Node(23)*'\$0026<br>Variable\_Value \<= '*Create Composite Node(22)*'\<"Static\_Graph"\>\$0025 |   |
| **Create Composite Node(22)**\<"Static\_Graph"\> | '*All\_Composite*' | \$0025 | Variable\_Name \<= '*Create Composite Node(23)*'\$0026 | used: Variable\_Value |
| **Create Composite Node(23)** | '*All\_Composite*' | \$0026 |   | used: Value |
| **Create Composite Node(24)** | '*All\_Composite*' | \$0027 | in(0) \<= '*Create Composite Node(25)*'\$0028 |   |
| **Create Composite Node(25)** | '*All\_Composite*' | \$0028 |   | out(0) =\> '*Create Composite Node(24)*'\$0027 |
| **Create Composite Node(3)** | '*All\_Composite*' | \$0005 | in(0) \<= '*Create Composite Node(2)*'\$0003<br>Control\_Expression \<= '*Create Composite Node(2)*'\$0003.Timer\_Name | out(1) =\> '*Create Composite Node(4)*'\$0006 |
| **Create Composite Node(4)** | '*All\_Composite*' | \$0006 | in(0) \<= '*Create Composite Node(3)*'\$0005<br>Target\_Entity \<= '*Create Composite Node(2)*'\$0003.Event\_Source\_Entity | out(0) =\> '*Create Composite Node(11)*'\<"Static\_Timer"\>\$0014 |
| **Create Composite Node(5)** | '*All\_Composite*' | \$0008 | in(0) \<= '*Create Composite Node(6)*'\$0009<br>Target\_Entity \<= '*Create Composite Node(7)*'\$0010.Event\_Source\_Entity | out(0) =\> '*Create Composite Node(9)*'\<"Static\_Global"\>\$0012 |
| **Create Composite Node(6)** | '*All\_Composite*' | \$0009 | in(0) \<= '*Create Composite Node(7)*'\$0010<br>Control\_Expression \<= '*Create Composite Node(7)*'\$0010.Timer\_Name | out(1) =\> '*Create Composite Node(5)*'\$0008 |
| **Create Composite Node(7)** | '*All\_Composite*' | \$0010 |   | out(0) =\> '*Create Composite Node(6)*'\$0009<br>used: Event\_Source\_Entity, Timer\_Name |
| **Create Composite Node(8)** | '*All\_Composite*' | \$0011 |   | used: Value |
| **Create Composite Node(9)**\<"Static\_Global"\> | '*All\_Composite*' | \$0012 | in(0) \<= '*Create Composite Node(5)*'\$0008<br>Timer\_Name \<= '*Create Composite Node(8)*'\$0011<br>Target\_Entity \<= '*Create Composite Node(7)*'\$0010.Event\_Source\_Entity |   |

## Event nodes (6)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Monitor\_Signal**\<"Static\_1"\> | '<u>\<composite\></u>*Create Composite Node(20)*' | \$0027 | out(0) =\> exit(0)<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| **Monitor\_Signal**\<"Static\_2"\> | '<u>\<composite\></u>*Create Composite Node(25)*' | \$0028 | out(0) =\> exit(0)<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| **When\_Custom\_Variable\_Changes** | '<u>\<composite\></u>*Create Composite Node*' | \$0001 | out(0) =\> exit(0)<br>used: Event\_Source\_Entity, Variable\_Name<br>dropped: Event\_Source\_GUID, Pre\_Change\_Value, Post\_Change\_Value |
| **When\_Global\_Timer\_Is\_Triggered** | '<u>\<composite\></u>*Create Composite Node(7)*' | \$0014 | out(0) =\> exit(0)<br>used: Event\_Source\_Entity, Timer\_Name<br>dropped: Event\_Source\_GUID |
| **When\_Node\_Graph\_Variable\_Changes** | '<u>\<composite\></u>*Create Composite Node(16)*' | \$0004 | out(0) =\> exit(0)<br>used: Variable\_Name<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Pre\_Change\_Value, Post\_Change\_Value |
| **When\_Timer\_Is\_Triggered** | '<u>\<composite\></u>*Create Composite Node(2)*' | \$0006 | out(0) =\> exit(0)<br>used: Event\_Source\_Entity, Timer\_Name<br>dropped: Event\_Source\_GUID, Timer\_Sequence\_ID, Number\_of\_Loops, context\_GUID |

## Execution node calls (14)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Multiple\_Branches** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0002 | in(0) \<= entry(0)<br>Control\_Expression \<= In.Control\_Expression | out(Default) =\> *void*<br>out(Static\_Var) =\> exit(1) |
| **Multiple\_Branches** | '<u>\<composite\></u>*Create Composite Node(17)*' | \$0007 | in(0) \<= entry(0)<br>Control\_Expression \<= In.Control\_Expression | out(Default) =\> *void*<br>out(Static\_Graph) =\> exit(1) |
| **Multiple\_Branches** | '<u>\<composite\></u>*Create Composite Node(3)*' | \$0010 | in(0) \<= entry(0)<br>Control\_Expression \<= In.Control\_Expression | out(Default) =\> *void*<br>out(Static\_Timer) =\> exit(1) |
| **Multiple\_Branches** | '<u>\<composite\></u>*Create Composite Node(6)*' | \$0011 | in(0) \<= entry(0)<br>Control\_Expression \<= In.Control\_Expression | out(Default) =\> *void*<br>out(Static\_Global) =\> exit(1) |
| **Send\_Signal**\<"Static\_1"\> | '<u>\<composite\></u>*Create Composite Node(24)*' | \$0030 | in(0) \<= entry(0) | out(0) =\> *void* |
| **Send\_Signal**\<"Static\_2"\> | '<u>\<composite\></u>*Create Composite Node(19)*' | \$0029 | in(0) \<= entry(0) | out(0) =\> *void* |
| **Set\_Custom\_Variable** | '<u>\<composite\></u>*Create Composite Node(14)*' | \$0038 | in(0) \<= entry(0)<br>Target\_Entity \<= In.Target\_Entity<br>Variable\_Name \<= In.Variable\_Name<br>Variable\_Value \<= In.Variable\_Value<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Custom\_Variable**\<"Static\_Var"\> | '<u>\<composite\></u>*Create Composite Node(15)*' | \$0037 | in(0) \<= entry(0)<br>Target\_Entity \<= In.Target\_Entity<br>Variable\_Name = "`Static_Var`"<br>Variable\_Value = 0.00<br>Trigger\_Event = true (default) | out(0) =\> exit(0) |
| **Set\_Node\_Graph\_Variable** | '<u>\<composite\></u>*Create Composite Node(21)*' | \$0042 | in(0) \<= entry(0)<br>Variable\_Name \<= In.Variable\_Name<br>Variable\_Value \<= In.Variable\_Value<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"Static\_Graph"\> | '<u>\<composite\></u>*Create Composite Node(18)*' | \$0041 | in(0) \<= entry(0)<br>Variable\_Name = "`Static_Graph`"<br>Variable\_Value = undefined (default)<br>Trigger\_Event = true (default) | out(0) =\> exit(0) |
| **Start\_Global\_Timer**\<"Static\_Global"\> | '<u>\<composite\></u>*Create Composite Node(5)*' | \$0031 | in(0) \<= entry(0)<br>Target\_Entity \<= In.Target\_Entity<br>Timer\_Name = "`Static_Global`" | out(0) =\> exit(0) |
| **Start\_Timer**\<"Static\_Timer"\> | '<u>\<composite\></u>*Create Composite Node(4)*' | \$0034 | in(0) \<= entry(0)<br>Target\_Entity \<= In.Target\_Entity<br>Timer\_Name = "`Static_Timer`"<br>Loop = false<br>Timer\_Sequence = undefined (default) | out(0) =\> exit(0) |
| **Stop\_Global\_Timer** | '<u>\<composite\></u>*Create Composite Node(9)*' | \$0032 | in(0) \<= entry(0)<br>Target\_Entity \<= In.Target\_Entity<br>Timer\_Name \<= In.Timer\_Name | out(0) =\> *void* |
| **Stop\_Timer** | '<u>\<composite\></u>*Create Composite Node(11)*' | \$0035 | in(0) \<= entry(0)<br>Target\_Entity \<= In.Target\_Entity<br>Timer\_Name \<= In.Timer\_Name | out(0) =\> *void* |

## Data node reads (6)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Get\_Custom\_Variable** | '<u>\<composite\></u>*Create Composite Node(13)*' | \$0040 | Target\_Entity \<= In.Target\_Entity<br>Variable\_Name \<= In.Variable\_Name | used: Variable\_Value |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Create Composite Node(10)*' | \$0036 | Initial\_Value = "`Static_Timer`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Create Composite Node(12)*' | \$0039 | Initial\_Value = "`Static_Var`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Create Composite Node(23)*' | \$0043 | Initial\_Value = "`Static_Graph`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Create Composite Node(8)*' | \$0033 | Initial\_Value = "`Static_Global`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Node\_Graph\_Variable** | '<u>\<composite\></u>*Create Composite Node(22)*' | \$0044 | Variable\_Name \<= In.Variable\_Name | used: Variable\_Value |

# File `test_composite.gia`

## Signal calls (0)

(none)

## Composite calls (3)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Create Composite Node** | '*New Node Graph*' | \$0014 | in(0) \<= '*Create Composite Node*'\$0015 | out(Yes) =\> Switch\_Current\_Interface\_Layout\$0018 |
| **Create Composite Node** | '*New Node Graph*' | \$0015 | in(0) \<= When\_Entity\_Is\_Created\$0001 | out(Yes) =\> '*Create Composite Node*'\$0014 |
| **Create Composite Node(1)** | '<u>\<composite\></u>*Create Composite Node*' | \$0007 | in(0) \<= Double\_Branch\$0002 out(No) |   |

## Event nodes (1)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Entity\_Is\_Created** | '*New Node Graph*' | \$0001 | out(0) =\> '*Create Composite Node*'\$0015<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID |

## Execution node calls (3)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Double\_Branch** | '<u>\<composite\></u>*Create Composite Node*' | \$0002 | in(0) \<= entry(0)<br>Condition \<= Equal\$0004 | out(Yes) =\> exit(Yes)<br>out(No) =\> '*Create Composite Node(1)*'\$0007 |
| **Set\_Node\_Graph\_Variable**\<"Var\_1"\> | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0001 | in(0) \<= entry(0)<br>Variable\_Name = "`Var_1`"<br>Variable\_Value = 0<br>Trigger\_Event = false | out(0) =\> *void* |
| **Switch\_Current\_Interface\_Layout** | '*New Node Graph*' | \$0018 | in(0) \<= '*Create Composite Node*'\$0014<br>Target\_Player = null (default)<br>Layout\_Index = 1073741825 {INTERFACE\_LAYOUT:"**Default Layout**"} | out(0) =\> *void* |

## Data node reads (5)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Equal** | '<u>\<composite\></u>*Create Composite Node*' | \$0004 | Input\_1 \<= Get\_Node\_Graph\_Variable\<"Var\_1"\>\$0003<br>Input\_2 = 0 | used: Result |
| **Get\_Entity\_With\_Specified\_Prefab\_ID\_on\_the\_Field** | **UNUSED** '*New Node Graph*' | \$0021 | Prefab\_ID = 10005018 | dropped: Entity\_List |
| **Get\_Node\_Graph\_Variable**\<"Var\_1"\> | '<u>\<composite\></u>*Create Composite Node*' | \$0003 | Variable\_Name = "`Var_1`" | used: Variable\_Value |
| **Query\_All\_Skill\_Instance\_IDs\_by\_Skill\_Config\_ID** | **UNUSED** '*New Node Graph*' | \$0017 | Character\_Entity = null (default)<br>Skill\_Config\_ID = 1098907649 {SKILL:"**test\_skill**"} | dropped: Skill\_Instance\_ID\_List |
| **Query\_Entity\_by\_GUID** | **UNUSED** '*New Node Graph*' | \$0022 | GUID = 1077936131 {OBJECT\_ENTITY:"**entity\_test**"} | dropped: Entity |

# File `test_composite.gil`

## Signal calls (0)

(none)

## Composite calls (3)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Create Composite Node** | '*New Node Graph*' | \$0014 | in(0) \<= '*Create Composite Node*'\$0015 | out(Yes) =\> Switch\_Current\_Interface\_Layout\$0018 |
| **Create Composite Node** | '*New Node Graph*' | \$0015 | in(0) \<= When\_Entity\_Is\_Created\$0001 | out(Yes) =\> '*Create Composite Node*'\$0014 |
| **Create Composite Node(1)** | '<u>\<composite\></u>*Create Composite Node*' | \$0007 | in(0) \<= Double\_Branch\$0002 out(No) |   |

## Event nodes (1)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Entity\_Is\_Created** | '*New Node Graph*' | \$0001 | out(0) =\> '*Create Composite Node*'\$0015<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID |

## Execution node calls (3)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Double\_Branch** | '<u>\<composite\></u>*Create Composite Node*' | \$0002 | in(0) \<= entry(0)<br>Condition \<= Equal\$0004 | out(Yes) =\> exit(Yes)<br>out(No) =\> '*Create Composite Node(1)*'\$0007 |
| **Set\_Node\_Graph\_Variable**\<"Var\_1"\> | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0001 | in(0) \<= entry(0)<br>Variable\_Name = "`Var_1`"<br>Variable\_Value = 0<br>Trigger\_Event = false | out(0) =\> *void* |
| **Switch\_Current\_Interface\_Layout** | '*New Node Graph*' | \$0018 | in(0) \<= '*Create Composite Node*'\$0014<br>Target\_Player = null (default)<br>Layout\_Index = 1073741825 {INTERFACE\_LAYOUT:"**Default Layout**"} | out(0) =\> *void* |

## Data node reads (5)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Equal** | '<u>\<composite\></u>*Create Composite Node*' | \$0004 | Input\_1 \<= Get\_Node\_Graph\_Variable\<"Var\_1"\>\$0003<br>Input\_2 = 0 | used: Result |
| **Get\_Entity\_With\_Specified\_Prefab\_ID\_on\_the\_Field** | **UNUSED** '*New Node Graph*' | \$0021 | Prefab\_ID = 10005018 | dropped: Entity\_List |
| **Get\_Node\_Graph\_Variable**\<"Var\_1"\> | '<u>\<composite\></u>*Create Composite Node*' | \$0003 | Variable\_Name = "`Var_1`" | used: Variable\_Value |
| **Query\_All\_Skill\_Instance\_IDs\_by\_Skill\_Config\_ID** | **UNUSED** '*New Node Graph*' | \$0017 | Character\_Entity = null (default)<br>Skill\_Config\_ID = 1098907649 {SKILL:"**test\_skill**"} | dropped: Skill\_Instance\_ID\_List |
| **Query\_Entity\_by\_GUID** | **UNUSED** '*New Node Graph*' | \$0022 | GUID = 1077936131 {OBJECT\_ENTITY:"**entity\_test**"} | dropped: Entity |

# File `test_remap.gia`

## Signal calls (0)

(none)

## Composite calls (3)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Test\_Double** | **UNUSED** '<u>\<composite\></u>*Test\_Remap*' | \$0009 | in(0) \<= Finite\_Loop\$0001 out(Loop\_Body)<br>in(Break\_Loop) \<= Finite\_Loop\$0001 out(Loop\_Body)<br>in(2) \<= Finite\_Loop\$0001 out(Loop\_Body)<br>in(3) \<= Finite\_Loop\$0001 out(Loop\_Body), entry(2)<br>in(4) \<= Finite\_Loop\$0001 out(Loop\_Body)<br>in(5) \<= Finite\_Loop\$0001 out(Loop\_Body)<br>in(6) \<= Finite\_Loop\$0001 out(Loop\_Body) |   |
| **Test\_Triple** | **UNUSED** '<u>\<composite\></u>*Test\_Double*' | \$0001 | in(0) \<= entry(5)<br>in(1) \<= entry(6)<br>in(2) \<= entry(5)<br>Condition = true |   |
| **Test\_Triple** | **UNUSED** '<u>\<composite\></u>*Test\_Double*' | \$0006 | in(0) \<= entry(3)<br>in(1) \<= entry(0)<br>in(2) \<= entry(4)<br>Condition = false |   |

## Event nodes (0)

(none)

## Execution node calls (5)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Double\_Branch** | **UNUSED** '<u>\<composite\></u>*Test\_Triple*' | \$0001 | in(0) \<= entry(2)<br>Condition \<= In.Condition | out(Yes) =\> *void*<br>out(No) =\> *void* |
| **Double\_Branch** | **UNUSED** '<u>\<composite\></u>*Test\_Triple*' | \$0003 | in(0) \<= entry(0)<br>Condition \<= In.Condition | out(Yes) =\> *void*<br>out(No) =\> *void* |
| **Double\_Branch** | **UNUSED** '<u>\<composite\></u>*Test\_Triple*' | \$0004 | in(0) \<= entry(1)<br>Condition \<= In.Condition | out(Yes) =\> *void*<br>out(No) =\> *void* |
| **Finite\_Loop** | **UNUSED** '<u>\<composite\></u>*Test\_Double*' | \$0002 | in(0) \<= entry(2)<br>in(Break\_Loop) \<= entry(Break\_Loop)<br>Loop\_Start\_Value = 0 (default)<br>Loop\_Termination\_Value = 0 (default) | out(Loop\_Body) =\> *void*<br>out(Loop\_Complete) =\> *void*<br>dropped: Current\_Loop\_Value |
| **Finite\_Loop** | **UNUSED** '<u>\<composite\></u>*Test\_Remap*' | \$0001 | in(0) \<= entry(0)<br>in(Break\_Loop) \<= entry(Break\_Loop)<br>Loop\_Start\_Value = 0 (default)<br>Loop\_Termination\_Value = 0 (default) | out(Loop\_Body) =\> '*Test\_Double*'\$0009 in(0), '*Test\_Double*'\$0009 in(Break\_Loop), '*Test\_Double*'\$0009 in(2), '*Test\_Double*'\$0009 in(3), '*Test\_Double*'\$0009 in(4), '*Test\_Double*'\$0009 in(5), '*Test\_Double*'\$0009 in(6)<br>out(Loop\_Complete) =\> *void*<br>dropped: Current\_Loop\_Value |

## Data node reads (0)

(none)

# File `var_change.gia`

## Signal calls (0)

(none)

## Composite calls (3)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **VAR\_TEST\_1**\<"Var1"\> | '*VAR\_TEST*' | \$0009 | in(0) \<= When\_Entity\_Is\_Created\$0003<br>Target\_Entity \<= When\_Entity\_Is\_Created\$0003.Event\_Source\_Entity<br>Variable\_Name = "`Var1`" | out(0) =\> '*VAR\_TEST\_2*'\$0015 |
| **VAR\_TEST\_2** | '*VAR\_TEST*' | \$0015 | in(0) \<= '*VAR\_TEST\_1*'\<"Var1"\>\$0009<br>Target\_Entity \<= When\_Entity\_Is\_Created\$0003.Event\_Source\_Entity | out(0) =\> Settle\_Stage\$0014 |
| **VAR\_TEST\_3** | '*VAR\_TEST*' | \$0013 |   | out(1) =\> Settle\_Stage\$0014<br>dropped: Post\_Change\_Value |

## Event nodes (3)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Custom\_Variable\_Changes** | '*VAR\_TEST*' | \$0001 | out(0) =\> Multiple\_Branches\$0002<br>used: Variable\_Name<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Pre\_Change\_Value, Post\_Change\_Value |
| **When\_Custom\_Variable\_Changes** | '<u>\<composite\></u>*VAR\_TEST\_3*' | \$0006 | out(0) =\> Multiple\_Branches\$0007<br>used: Variable\_Name, Post\_Change\_Value<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Pre\_Change\_Value |
| **When\_Entity\_Is\_Created** | '*VAR\_TEST*' | \$0003 | out(0) =\> '*VAR\_TEST\_1*'\<"Var1"\>\$0009<br>used: Event\_Source\_Entity<br>dropped: Event\_Source\_GUID |

## Execution node calls (5)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Multiple\_Branches** | '*VAR\_TEST*' | \$0002 | in(0) \<= When\_Custom\_Variable\_Changes\$0001<br>Control\_Expression \<= When\_Custom\_Variable\_Changes\$0001.Variable\_Name | out(Default) =\> *void*<br>out(Var1) =\> Settle\_Stage\$0014 |
| **Multiple\_Branches** | '<u>\<composite\></u>*VAR\_TEST\_3*' | \$0007 | in(0) \<= When\_Custom\_Variable\_Changes\$0006<br>Control\_Expression \<= When\_Custom\_Variable\_Changes\$0006.Variable\_Name | out(Default) =\> *void*<br>out(Var2) =\> exit(1) |
| **Set\_Custom\_Variable** | '<u>\<composite\></u>*VAR\_TEST\_1*' | \$0004 | in(0) \<= entry(0)<br>Target\_Entity \<= In.Target\_Entity<br>Variable\_Name \<= In.Variable\_Name<br>Variable\_Value = 1<br>Trigger\_Event = true (default) | out(0) =\> exit(0) |
| **Set\_Custom\_Variable**\<"Var2"\> | '<u>\<composite\></u>*VAR\_TEST\_2*' | \$0005 | in(0) \<= entry(0)<br>Target\_Entity \<= In.Target\_Entity<br>Variable\_Name = "`Var2`"<br>Variable\_Value = "`2`"<br>Trigger\_Event = true (default) | out(0) =\> exit(0) |
| **Settle\_Stage** | '*VAR\_TEST*' | \$0014 | in(0) \<= Multiple\_Branches\$0002 out(Var1), '*VAR\_TEST\_3*'\$0013, '*VAR\_TEST\_2*'\$0015<br>Success = false (default) | out(0) =\> *void* |

## Data node reads (0)

(none)
