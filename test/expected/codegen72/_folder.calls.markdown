# File `codetest_3.gia`

## Signal calls (0)

(none)

## Composite calls (18)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Naive execution delay**\<"1"\> | '*Composite with event*' | \$0007 | in(0) \<= When\_Entity\_Is\_Created\$0008<br>Delay = 1.00<br>Timer\_Name = "`1`" | out(0) =\> '*Wrapped (Custom Variable)*'\<"X"\>\$0018 |
| **Naive execution delay**\<"2"\> | '*Composite with event*' | \$0010 | in(0) \<= '*Wrapped (Custom Variable)*'\<"Y"\>\$0019<br>Delay = 2.00<br>Timer\_Name = "`2`" | out(0) =\> *void* |
| **Naive execution delay**\<"3"\> | '*Composite with event*' | \$0012 | in(0) \<= Double\_Branch\$0013 out(Yes)<br>Delay = 3.00<br>Timer\_Name = "`3`" | out(0) =\> '*Wrapped (Custom Variable)*'\<"Z"\>\$0020 |
| **Naive execution delay**\<"4"\> | '*Composite with event*' | \$0021 | in(0) \<= *void*<br>Delay = 4.00<br>Timer\_Name = "`4`" | out(0) =\> *void* |
| **Naive execution delay**\<"Delay"\> | '<u>\<composite\></u>*Test Delay Print*' | \$0002 | in(0) \<= Print\_String\$0004<br>Delay \<= In.Delay<br>Timer\_Name = "`Delay`" | out(0) =\> Print\_String\$0003 |
| **Test Delay Print** | '*Nested event*' | \$0006 | in(0) \<= *void*<br>Delay = 1.00 | out(0) =\> *void* |
| **Test Delay Print** | '*Nested event*' | \$0008 | in(0) \<= When\_Entity\_Is\_Created\$0007<br>Delay = 2.00 | out(0) =\> '*Test Delay Print*'\$0009 |
| **Test Delay Print** | '*Nested event*' | \$0009 | in(0) \<= '*Test Delay Print*'\$0008<br>Delay = 3.00 | out(0) =\> *void* |
| **Wrapped (Custom Variable)** | **UNUSED** '*Dead composite*' | \$0009 | in(0) \<= *void*<br>Target\_Entity \<= When\_Entity\_Is\_Created\$0004.Event\_Source\_Entity<br>Variable\_Name \<= Data\_Type\_Conversion\$0007<br>Variable\_Value = 3<br>Trigger\_Event = false | out(0) =\> *void*<br>dropped: Variable\_Value |
| **Wrapped (Custom Variable)**\<"1"\> | '*Dead composite*' | \$0003 | in(0) \<= When\_Entity\_Is\_Created\$0004<br>Target\_Entity = null (default)<br>Variable\_Name = "`1`"<br>Variable\_Value = 1<br>Trigger\_Event = false | out(0) =\> Print\_String\$0006<br>dropped: Variable\_Value |
| **Wrapped (Custom Variable)**\<"2"\> | '*Dead composite*' | \$0008 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Variable\_Name = "`2`"<br>Variable\_Value = 2<br>Trigger\_Event = false | out(0) =\> *void*<br>used: Variable\_Value |
| **Wrapped (Custom Variable)**\<"4"\> | **UNUSED** '*Dead composite*' | \$0010 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Variable\_Name = "`4`"<br>Variable\_Value = 4<br>Trigger\_Event = false | out(0) =\> *void*<br>dropped: Variable\_Value |
| **Wrapped (Custom Variable)**\<"5"\> | **UNUSED** '*Dead composite*' | \$0013 | in(0) \<= Print\_String\$0011<br>Target\_Entity = null (default)<br>Variable\_Name = "`5`"<br>Variable\_Value = 5<br>Trigger\_Event = false | out(0) =\> Print\_String\$0014<br>dropped: Variable\_Value |
| **Wrapped (Custom Variable)**\<"A"\> | '*Cycle with no entry*' | \$0002 | in(0) \<= Finite\_Loop\$0003 out(Loop\_Body)<br>Target\_Entity = null (default)<br>Variable\_Name = "`A`"<br>Variable\_Value \<= Finite\_Loop\$0003<br>Trigger\_Event = true | out(0) =\> Multiple\_Branches\$0004<br>used: Variable\_Value |
| **Wrapped (Custom Variable)**\<"B"\> | **UNUSED** '*Cycle with no entry*' | \$0017 | in(0) \<= Finite\_Loop\$0016 out(Loop\_Body)<br>Target\_Entity = null (default)<br>Variable\_Name = "`B`"<br>Variable\_Value \<= Finite\_Loop\$0016<br>Trigger\_Event = true | out(0) =\> Multiple\_Branches\$0015<br>used: Variable\_Value |
| **Wrapped (Custom Variable)**\<"X"\> | '*Composite with event*' | \$0018 | in(0) \<= '*Naive execution delay*'\<"1"\>\$0007<br>Target\_Entity = null (default)<br>Variable\_Name = "`X`"<br>Variable\_Value = 0<br>Trigger\_Event = true | out(0) =\> *void*<br>dropped: Variable\_Value |
| **Wrapped (Custom Variable)**\<"Y"\> | **UNUSED** '*Composite with event*' | \$0019 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Variable\_Name = "`Y`"<br>Variable\_Value = 0<br>Trigger\_Event = true | out(0) =\> '*Naive execution delay*'\<"2"\>\$0010<br>dropped: Variable\_Value |
| **Wrapped (Custom Variable)**\<"Z"\> | '*Composite with event*' | \$0020 | in(0) \<= '*Naive execution delay*'\<"3"\>\$0012, Double\_Branch\$0013 out(No)<br>Target\_Entity = null (default)<br>Variable\_Name = "`Z`"<br>Variable\_Value = 0<br>Trigger\_Event = true | out(0) =\> *void*<br>dropped: Variable\_Value |

## Event nodes (5)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Entity\_Is\_Created** | '*Composite with event*' | \$0008 | out(0) =\> '*Naive execution delay*'\<"1"\>\$0007<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID |
| **When\_Entity\_Is\_Created** | '*Cycle with no entry*' | \$0001 | out(0) =\> Finite\_Loop\$0003 in(0)<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID |
| **When\_Entity\_Is\_Created** | '*Dead composite*' | \$0004 | out(0) =\> '*Wrapped (Custom Variable)*'\<"1"\>\$0003<br>used: Event\_Source\_Entity<br>dropped: Event\_Source\_GUID |
| **When\_Entity\_Is\_Created** | '*Nested event*' | \$0007 | out(0) =\> '*Test Delay Print*'\$0008<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID |
| **When\_Timer\_Is\_Triggered** | '<u>\<composite\></u>*Naive execution delay*' | \$0001 | out(0) =\> Double\_Branch\$0002<br>used: Timer\_Name<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Timer\_Sequence\_ID, Number\_of\_Loops, context\_GUID |

## Execution node calls (18)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Break\_Loop** | '*Cycle with no entry*' | \$0005 | in(0) \<= Multiple\_Branches\$0004 out(3) | out(0) =\> Finite\_Loop\$0003 in(Break\_Loop) |
| **Break\_Loop** | **UNUSED** '*Cycle with no entry*' | \$0014 | in(0) \<= Multiple\_Branches\$0015 out(3) | out(0) =\> Finite\_Loop\$0016 in(Break\_Loop) |
| **Clear\_List** | **UNUSED** '*Cycle with no entry*' | \$0007 | in(0) \<= *void*<br>List = undefined (default) | out(0) =\> Finite\_Loop\$0016 in(0) |
| **Double\_Branch** | **UNUSED** '*Composite with event*' | \$0013 | in(0) \<= *void*<br>Condition = true | out(Yes) =\> '*Naive execution delay*'\<"3"\>\$0012<br>out(No) =\> '*Wrapped (Custom Variable)*'\<"Z"\>\$0020 |
| **Double\_Branch** | '<u>\<composite\></u>*Naive execution delay*' | \$0002 | in(0) \<= When\_Timer\_Is\_Triggered\$0001<br>Condition \<= Equal\$0003 | out(Yes) =\> exit(0)<br>out(No) =\> *void* |
| **Finite\_Loop** | '*Cycle with no entry*' | \$0003 | in(0) \<= When\_Entity\_Is\_Created\$0001<br>in(Break\_Loop) \<= Break\_Loop\$0005<br>Loop\_Start\_Value = 1<br>Loop\_Termination\_Value = 5 | out(Loop\_Body) =\> '*Wrapped (Custom Variable)*'\<"A"\>\$0002<br>out(Loop\_Complete) =\> Settle\_Stage\$0006<br>used: Current\_Loop\_Value |
| **Finite\_Loop** | **UNUSED** '*Cycle with no entry*' | \$0016 | in(0) \<= Clear\_List\$0007<br>in(Break\_Loop) \<= Break\_Loop\$0014<br>Loop\_Start\_Value = 1<br>Loop\_Termination\_Value = 5 | out(Loop\_Body) =\> '*Wrapped (Custom Variable)*'\<"B"\>\$0017<br>out(Loop\_Complete) =\> Settle\_Stage\$0013<br>used: Current\_Loop\_Value |
| **Multiple\_Branches** | '*Cycle with no entry*' | \$0004 | in(0) \<= '*Wrapped (Custom Variable)*'\<"A"\>\$0002<br>Control\_Expression \<= '*Wrapped (Custom Variable)*'\<"A"\>\$0002 | out(Default) =\> *void*<br>out(3) =\> Break\_Loop\$0005 |
| **Multiple\_Branches** | **UNUSED** '*Cycle with no entry*' | \$0015 | in(0) \<= '*Wrapped (Custom Variable)*'\<"B"\>\$0017<br>Control\_Expression \<= '*Wrapped (Custom Variable)*'\<"B"\>\$0017 | out(Default) =\> *void*<br>out(3) =\> Break\_Loop\$0014 |
| **Print\_String** | '*Dead composite*' | \$0006 | in(0) \<= '*Wrapped (Custom Variable)*'\<"1"\>\$0003<br>String \<= Data\_Type\_Conversion\$0007 | out(0) =\> *void* |
| **Print\_String** | **UNUSED** '*Dead composite*' | \$0011 | in(0) \<= *void*<br>String = "" (default) | out(0) =\> '*Wrapped (Custom Variable)*'\<"5"\>\$0013 |
| **Print\_String** | **UNUSED** '*Dead composite*' | \$0014 | in(0) \<= '*Wrapped (Custom Variable)*'\<"5"\>\$0013<br>String = "" (default) | out(0) =\> *void* |
| **Print\_String** | '<u>\<composite\></u>*Test Delay Print*' | \$0003 | in(0) \<= '*Naive execution delay*'\<"Delay"\>\$0002<br>String = "`Two`" | out(0) =\> exit(0) |
| **Print\_String** | '<u>\<composite\></u>*Test Delay Print*' | \$0004 | in(0) \<= entry(0)<br>String = "`One`" | out(0) =\> '*Naive execution delay*'\<"Delay"\>\$0002 |
| **Set\_Custom\_Variable** | '<u>\<composite\></u>*Wrapped (Custom Variable)*' | \$0001 | in(0) \<= entry(0)<br>Target\_Entity \<= In.Target\_Entity<br>Variable\_Name \<= In.Variable\_Name<br>Variable\_Value \<= In.Variable\_Value<br>Trigger\_Event \<= In.Trigger\_Event | out(0) =\> exit(0) |
| **Settle\_Stage** | '*Cycle with no entry*' | \$0006 | in(0) \<= Finite\_Loop\$0003 out(Loop\_Complete)<br>Success = false (default) | out(0) =\> *void* |
| **Settle\_Stage** | **UNUSED** '*Cycle with no entry*' | \$0013 | in(0) \<= Finite\_Loop\$0016 out(Loop\_Complete)<br>Success = false (default) | out(0) =\> *void* |
| **Start\_Timer** | '<u>\<composite\></u>*Naive execution delay*' | \$0004 | in(0) \<= entry(0)<br>Target\_Entity \<= Get\_Self\_Entity\$0006<br>Timer\_Name \<= In.Timer\_Name<br>Loop = false<br>Timer\_Sequence \<= Assembly\_List\$0005 | out(0) =\> *void* |

## Data node reads (5)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Assembly\_List** | '<u>\<composite\></u>*Naive execution delay*' | \$0005 | \_0 \<= In.Delay | used: List |
| **Data\_Type\_Conversion** | '*Dead composite*' | \$0007 | Input \<= '*Wrapped (Custom Variable)*'\<"2"\>\$0008 | used: Output |
| **Equal** | '<u>\<composite\></u>*Naive execution delay*' | \$0003 | Input\_1 \<= When\_Timer\_Is\_Triggered\$0001.Timer\_Name<br>Input\_2 \<= In.Timer\_Name | used: Result |
| **Get\_Custom\_Variable** | '<u>\<composite\></u>*Wrapped (Custom Variable)*' | \$0002 | Target\_Entity \<= In.Target\_Entity<br>Variable\_Name \<= In.Variable\_Name | used: Variable\_Value |
| **Get\_Self\_Entity** | '<u>\<composite\></u>*Naive execution delay*' | \$0006 |   | used: Self\_Entity |
