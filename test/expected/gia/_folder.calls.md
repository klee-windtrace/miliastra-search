# FILE `sample_0_main.gia`

## signal calls

(none)

## composite calls

(none)

## event nodes

**When\_Entity\_Is\_Created**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  out(0) =\> Double\_Branch\$0004; used: Event\_Source\_Entity; dropped: Event\_Source\_GUID

## execution node calls

**Destroy\_Entity**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  in(0) \<= Double\_Branch\$0004 out(No); Target\_Entity \<= Get\_Node\_Graph\_Variable\<"Graph\_Var"\>\$0008&nbsp;&nbsp;out(0) =\> *void*<br>
**Double\_Branch**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  in(0) \<= When\_Entity\_Is\_Created\$0001; Condition \<= Equal\$0003&nbsp;&nbsp;out(Yes) =\> Print\_String\$0005; out(No) =\> Destroy\_Entity\$0006<br>
**Print\_String**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  in(0) \<= Double\_Branch\$0004 out(Yes); String = "`Created`"&nbsp;&nbsp;out(0) =\> *void*

## data node reads

**Equal**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  Input\_1 \<= Get\_Self\_Entity\$0002; Input\_2 \<= When\_Entity\_Is\_Created\$0001.Event\_Source\_Entity&nbsp;&nbsp;used: Result<br>
**Get\_Node\_Graph\_Variable**\<"Graph\_Var"\>&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0008  Variable\_Name = "`Graph_Var`"&nbsp;&nbsp;used: Variable\_Value<br>
**Get\_Self\_Entity**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  &nbsp;&nbsp;used: Self\_Entity

# FILE `sample_1.gia`

## signal calls

(none)

## composite calls

**Create Composite Node**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  &nbsp;&nbsp;used: Value<br>
**Create Composite Node**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  &nbsp;&nbsp;used: Value<br>
**Create Composite Node(1)**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0015  in(0) \<= Multiple\_Branches\$0009 out(1); Input \<= '*Create Composite Node*'\$0001; \_3D\_Vector = *Vec*(1, 2, 3)&nbsp;&nbsp;out(Yes) =\> Set\_Preset\_Status\$0004; out(No) =\> *void*; used: X\_Component; dropped: Z\_Component

## event nodes

**When\_Entering\_Collision\_Trigger**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Create Composite Node(1)*'&nbsp;&nbsp;&nbsp; \$0006  out(0) =\> Print\_String\$0001; used: Trigger\_ID; dropped: Entering\_Entity, Entering\_Entity\_GUID, Trigger\_Entity, Trigger\_Entity\_GUID<br>
**When\_Exiting\_Collision\_Trigger**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Create Composite Node(1)*'&nbsp;&nbsp;&nbsp; \$0008  out(0) =\> Double\_Branch\$0011; dropped: Exiting\_Entity, Exiting\_Entity\_GUID, Trigger\_Entity, Trigger\_Entity\_GUID, Trigger\_ID<br>
**When\_Tab\_Is\_Selected**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  out(0) =\> Multiple\_Branches\$0009; used: Event\_Source\_Entity, Tab\_ID; dropped: Event\_Source\_GUID, Selector\_Entity, GUID

## execution node calls

**Double\_Branch**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Create Composite Node(1)*'&nbsp;&nbsp;&nbsp; \$0011  in(0) \<= When\_Exiting\_Collision\_Trigger\$0008, entry(0); Condition \<= Equal\$0010&nbsp;&nbsp;out(Yes) =\> exit(Yes); out(No) =\> exit(No)<br>
**Multiple\_Branches**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0009  in(0) \<= When\_Tab\_Is\_Selected\$0003; Control\_Expression \<= When\_Tab\_Is\_Selected\$0003.Tab\_ID&nbsp;&nbsp;out(Default) =\> *void*; out(1) =\> '*Create Composite Node(1)*'\$0015<br>
**Print\_String**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Create Composite Node(1)*'&nbsp;&nbsp;&nbsp; \$0001  in(0) \<= When\_Entering\_Collision\_Trigger\$0006, entry(0); String \<= Data\_Type\_Conversion\$0002&nbsp;&nbsp;out(0) =\> exit(Yes)<br>
**Set\_Local\_Variable**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0016  in(0) \<= Set\_Preset\_Status\$0004; Local\_Variable = undefined (default); Value \<= '*Create Composite Node(1)*'\$0015.X\_Component&nbsp;&nbsp;out(0) =\> *void*<br>
**Set\_Preset\_Status**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  in(0) \<= '*Create Composite Node(1)*'\$0015 out(Yes); Target\_Entity \<= When\_Tab\_Is\_Selected\$0003.Event\_Source\_Entity; Preset\_Status\_Index \<= '*Create Composite Node*'\$0005; Preset\_Status\_Value \<= '*Create Composite Node*'\$0005&nbsp;&nbsp;out(0) =\> Set\_Local\_Variable\$0016

## data node reads

**Data\_Type\_Conversion**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Create Composite Node(1)*'&nbsp;&nbsp;&nbsp; \$0002  Input \<= In.Input&nbsp;&nbsp;used: Output<br>
**Equal**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Create Composite Node(1)*'&nbsp;&nbsp;&nbsp; \$0010  Input\_1 \<= When\_Entering\_Collision\_Trigger\$0006.Trigger\_ID; Input\_2 \<= In.Input&nbsp;&nbsp;used: Result<br>
**Get\_Local\_Variable**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Create Composite Node*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  Initial\_Value = 42&nbsp;&nbsp;used: Value; dropped: Local\_Variable<br>
**Split\_3D\_Vector**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Create Composite Node(1)*'&nbsp;&nbsp;&nbsp; \$0021  \_3D\_Vector \<= In.\_3D\_Vector&nbsp;&nbsp;used: X\_Component, Z\_Component; dropped: Y\_Component

# FILE `sample_2.gia`

## signal calls

send&nbsp;&nbsp; **Signal\_1**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Both*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004<br>
send&nbsp;&nbsp; **Signal\_1**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Send*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002<br>
listen **Signal\_1**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Both*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity<br>
listen **Signal\_1**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Receive*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity<br>
send&nbsp;&nbsp; **Signal\_2**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Both*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  Parameter\_1 = 0 (default); Parameter\_2 = 0.00 (default); Parameter\_3 = *Vec*(0, 0, 0) (default); Parameter\_4 = false (default); Parameter\_5 = null (default); Parameter\_6 = null (default); Parameter\_7 = null (default); Parameter\_8 = null (default); Parameter\_9 \<= Monitor\_Signal\<"Signal\_2"\>\$0007.Parameter\_9; Parameter\_10 = "" (default)<br>
send&nbsp;&nbsp; **Signal\_2**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Send*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  Parameter\_1 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Sequence\_ID; Parameter\_2 = 4.00; Parameter\_3 = *Vec*(1, 2, 3); Parameter\_4 = true; Parameter\_5 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_GUID; Parameter\_6 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_Entity; Parameter\_7 = 5; Parameter\_8 = 6; Parameter\_9 = \[\] (default); Parameter\_10 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Name<br>
listen **Signal\_2**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Both*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0007  used: Parameter\_9; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_10<br>
listen **Signal\_2**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Receive*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  used: Parameter\_10; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_9

## composite calls

(none)

## event nodes

**Monitor\_Signal**\<"Signal\_1"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Both*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  out(0) =\> Send\_Signal\<"Signal\_1"\>\$0004; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity<br>
**Monitor\_Signal**\<"Signal\_1"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Receive*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  out(0) =\> *void*; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity<br>
**Monitor\_Signal**\<"Signal\_2"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Both*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0007  out(0) =\> Send\_Signal\<"Signal\_2"\>\$0006; used: Parameter\_9; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_10<br>
**Monitor\_Signal**\<"Signal\_2"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Receive*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  out(0) =\> Print\_String\$0006; used: Parameter\_10; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_9<br>
**When\_Timer\_Is\_Triggered**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Send*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  out(0) =\> Send\_Signal\<"Signal\_2"\>\$0004; used: Event\_Source\_Entity, Event\_Source\_GUID, Timer\_Name, Timer\_Sequence\_ID; dropped: Number\_of\_Loops, context\_GUID

## execution node calls

**Print\_String**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Receive*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  in(0) \<= Monitor\_Signal\<"Signal\_2"\>\$0005; String \<= Monitor\_Signal\<"Signal\_2"\>\$0005.Parameter\_10&nbsp;&nbsp;out(0) =\> *void*<br>
**Send\_Signal**\<"Signal\_1"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Both*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  in(0) \<= Monitor\_Signal\<"Signal\_1"\>\$0002&nbsp;&nbsp;out(0) =\> Send\_Signal\<"Signal\_2"\>\$0006<br>
**Send\_Signal**\<"Signal\_1"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Send*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  in(0) \<= *void*&nbsp;&nbsp;out(0) =\> *void*<br>
**Send\_Signal**\<"Signal\_2"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Both*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  in(0) \<= Send\_Signal\<"Signal\_1"\>\$0004, Monitor\_Signal\<"Signal\_2"\>\$0007; Parameter\_1 = 0 (default); Parameter\_2 = 0.00 (default); Parameter\_3 = *Vec*(0, 0, 0) (default); Parameter\_4 = false (default); Parameter\_5 = null (default); Parameter\_6 = null (default); Parameter\_7 = null (default); Parameter\_8 = null (default); Parameter\_9 \<= Monitor\_Signal\<"Signal\_2"\>\$0007.Parameter\_9; Parameter\_10 = "" (default)&nbsp;&nbsp;out(0) =\> *void*<br>
**Send\_Signal**\<"Signal\_2"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Send*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  in(0) \<= When\_Timer\_Is\_Triggered\$0005; Parameter\_1 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Sequence\_ID; Parameter\_2 = 4.00; Parameter\_3 = *Vec*(1, 2, 3); Parameter\_4 = true; Parameter\_5 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_GUID; Parameter\_6 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_Entity; Parameter\_7 = 5; Parameter\_8 = 6; Parameter\_9 = \[\] (default); Parameter\_10 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Name&nbsp;&nbsp;out(0) =\> *void*

## data node reads

(none)

# FILE `sample_3.gia`

## signal calls

(none)

## composite calls

(none)

## event nodes

**When\_Entity\_Is\_Removed\_Destroyed**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Structs*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0008  out(0) =\> Modify\_Structure\<"Structure"\>\$0002; dropped: Event\_Source\_GUID

## execution node calls

**Modify\_Structure**\<"Structure"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Structs*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  in(0) \<= When\_Entity\_Is\_Removed\_Destroyed\$0008; Structure \<= Assemble\_Structure\<"Structure"\>\$0004; Add\_variable\_1 = "" (default); 是否设置\_Add\_variable\_1 \<= Split\_Structure\<"Structure"\>\$0006; 是否设置\_Add\_variable\_1\_2 = true&nbsp;&nbsp;out(0) =\> Modify\_Structure\<"Structure\_1"\>\$0010<br>
**Modify\_Structure**\<"Structure\_1"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Structs*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0010  in(0) \<= Modify\_Structure\<"Structure"\>\$0002; Structure\_1 = {} (default); Add\_variable\_1 = \[\] (default); 是否设置\_Add\_variable\_1 \<= Split\_Structure\<"Structure\_1"\>\$0014.Add\_variable\_1; Add\_variable\_2 = true; 是否设置\_Add\_variable\_2 = *Enum*(No) (default); Add\_variable\_3 = false; 是否设置\_Add\_variable\_3 \<= Assemble\_Structure\<"Structure"\>\$0004; Add\_variable\_4 = true; 是否设置\_Add\_variable\_4 = *Enum*(No) (default); 是否设置\_Add\_variable\_4\_2 = false&nbsp;&nbsp;out(0) =\> *void*

## data node reads

**Assemble\_Structure**\<"Structure"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Structs*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  Add\_variable\_1 = "`9`"&nbsp;&nbsp;used: Structure<br>
**Assemble\_Structure**\<"Structure\_1"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Structs*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0013  Add\_variable\_1 = \[\] (default); Add\_variable\_2 = 8; Add\_variable\_3 = {} (default); Add\_variable\_4 = \[\] (default)&nbsp;&nbsp;used: Structure\_1<br>
**Split\_Structure**\<"Structure"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Structs*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  Structure \<= Assemble\_Structure\<"Structure"\>\$0004&nbsp;&nbsp;used: Add\_variable\_1<br>
**Split\_Structure**\<"Structure\_1"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Structs*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0014  Structure\_1 \<= Assemble\_Structure\<"Structure\_1"\>\$0013&nbsp;&nbsp;used: Add\_variable\_1; dropped: Add\_variable\_2, Add\_variable\_3, Add\_variable\_4

# FILE `sample_4.gia`

## signal calls

(none)

## composite calls

(none)

## event nodes

**When\_Character\_Revives**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0014  out(0) =\> Clear\_List\$0001; dropped: Character\_Entity

## execution node calls

**Clear\_Dictionary**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  in(0) \<= Concatenate\_List\$0003; Dictionary \<= Assembly\_Dictionary\$0006&nbsp;&nbsp;out(0) =\> Insert\_Value\_Into\_List\$0013<br>
**Clear\_List**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  in(0) \<= When\_Character\_Revives\$0014; List \<= Assembly\_List\$0002&nbsp;&nbsp;out(0) =\> Concatenate\_List\$0003<br>
**Concatenate\_List**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  in(0) \<= Clear\_List\$0001; Target\_List \<= Assembly\_List\$0004; Input\_List \<= Get\_List\_of\_Values\_From\_Dictionary\$0007&nbsp;&nbsp;out(0) =\> Clear\_Dictionary\$0005<br>
**Insert\_Value\_Into\_List**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0013  in(0) \<= Clear\_Dictionary\$0005; List \<= Assembly\_List\$0002; Insert\_ID = 0; Insert\_Value \<= \_3D\_Vector\_Dot\_Product\$0012&nbsp;&nbsp;out(0) =\> *void*

## data node reads

**\_3D\_Vector\_Dot\_Product**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0012  \_3D\_Vector\_1 \<= Create\_3D\_Vector\$0011; \_3D\_Vector\_2 \<= Create\_3D\_Vector\$0011&nbsp;&nbsp;used: Result<br>
**\_3D\_Vector\_Zero\_Vector**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0009  &nbsp;&nbsp;used: \_0\_0\_0<br>
**Assembly\_Dictionary**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  Key\_0 = 10; Value\_0 = 20&nbsp;&nbsp;used: Dictionary<br>
**Assembly\_List**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  \_0 = 0.00 (default)&nbsp;&nbsp;used: List<br>
**Assembly\_List**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  \_0 = "`2`"; \_1 = "`3`"&nbsp;&nbsp;used: List<br>
**Create\_3D\_Vector**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0011  X\_Component \<= Split\_3D\_Vector\$0010.X\_Component; Y\_Component = 44.00; Z\_Component = 55.00&nbsp;&nbsp;used: \_3D\_Vector<br>
**Create\_Dictionary**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0008  Key\_List = \[\] (default); Value\_List = \[\] (default)&nbsp;&nbsp;used: Dictionary<br>
**Get\_List\_of\_Values\_From\_Dictionary**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0007  Dictionary \<= Create\_Dictionary\$0008&nbsp;&nbsp;used: Value\_List<br>
**Split\_3D\_Vector**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Lists*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0010  \_3D\_Vector \<= \_3D\_Vector\_Zero\_Vector\$0009&nbsp;&nbsp;used: X\_Component; dropped: Y\_Component, Z\_Component

# FILE `sample_5.gia`

## signal calls

(none)

## composite calls

(none)

## event nodes

**When\_Custom\_Variable\_Changes**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Variables*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  out(0) =\> Double\_Branch\$0006; used: Event\_Source\_Entity, Post\_Change\_Value; dropped: Event\_Source\_GUID, Variable\_Name, Pre\_Change\_Value<br>
**When\_Node\_Graph\_Variable\_Changes**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Variables*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  out(0) =\> Multiple\_Branches\$0004; used: Variable\_Name, Post\_Change\_Value; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Pre\_Change\_Value

## execution node calls

**Double\_Branch**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Variables*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  in(0) \<= When\_Custom\_Variable\_Changes\$0001; Condition \<= Get\_Node\_Graph\_Variable\<"Variable\_1"\>\$0007&nbsp;&nbsp;out(Yes) =\> Set\_Local\_Variable\$0008; out(No) =\> *void*<br>
**Multiple\_Branches**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Variables*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  in(0) \<= When\_Node\_Graph\_Variable\_Changes\$0003; Control\_Expression \<= When\_Node\_Graph\_Variable\_Changes\$0003.Variable\_Name&nbsp;&nbsp;out(Default) =\> Set\_Node\_Graph\_Variable\<"Variable\_1"\>\$0005<br>
**Set\_Custom\_Variable**\<"Test"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Variables*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0010  in(0) \<= Set\_Local\_Variable\$0008; Target\_Entity \<= When\_Custom\_Variable\_Changes\$0001.Event\_Source\_Entity; Variable\_Name = "`Test`"; Variable\_Value \<= Get\_Local\_Variable\$0009.Value; Trigger\_Event = true (default)&nbsp;&nbsp;out(0) =\> *void*<br>
**Set\_Local\_Variable**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Variables*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0008  in(0) \<= Double\_Branch\$0006 out(Yes); Local\_Variable \<= Get\_Local\_Variable\$0009.Local\_Variable; Value \<= When\_Custom\_Variable\_Changes\$0001.Post\_Change\_Value&nbsp;&nbsp;out(0) =\> Set\_Custom\_Variable\<"Test"\>\$0010<br>
**Set\_Node\_Graph\_Variable**\<"Variable\_1"\>&nbsp;&nbsp;&nbsp; '*Variables*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  in(0) \<= Multiple\_Branches\$0004; Variable\_Name = "`Variable_1`"; Variable\_Value \<= When\_Node\_Graph\_Variable\_Changes\$0003.Post\_Change\_Value; Trigger\_Event = false&nbsp;&nbsp;out(0) =\> *void*

## data node reads

**Get\_Custom\_Variable**\<"Test"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Variables*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0011  Target\_Entity = null (default); Variable\_Name = "`Test`"&nbsp;&nbsp;used: Variable\_Value<br>
**Get\_Local\_Variable**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Variables*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0009  Initial\_Value \<= Get\_Custom\_Variable\<"Test"\>\$0011&nbsp;&nbsp;used: Local\_Variable, Value<br>
**Get\_Node\_Graph\_Variable**\<"Variable\_1"\>&nbsp;&nbsp;&nbsp; '*Variables*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0007  Variable\_Name = "`Variable_1`"&nbsp;&nbsp;used: Variable\_Value

# FILE `sample_6.gia`

## signal calls

(none)

## composite calls

(none)

## event nodes

**When\_All\_Player\_s\_Characters\_Are\_Revived** '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  out(0) =\> Revive\_the\_active\_character\$0002; used: Player\_Entity<br>
**When\_Floating\_Interaction\_Page\_is\_Triggered** '*New Node Graph\_1*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  out(0) =\> Teleport\_Player\_Classic\_Mode\$0002; used: Player\_Entity; dropped: Player\_GUID, Floating\_Interaction\_Page\_Index, Interactive\_Item\_Index, List\_Index, Selected\_List\_Item

## execution node calls

**Revive\_the\_active\_character**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  in(0) \<= When\_All\_Player\_s\_Characters\_Are\_Revived\$0001; Player\_Entity \<= When\_All\_Player\_s\_Characters\_Are\_Revived\$0001&nbsp;&nbsp;out(0) =\> *void*<br>
**Teleport\_Player\_Classic\_Mode**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph\_1*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  in(0) \<= When\_Floating\_Interaction\_Page\_is\_Triggered\$0001; Player\_Entity \<= When\_Floating\_Interaction\_Page\_is\_Triggered\$0001.Player\_Entity; Target\_Location = *Vec*(1, 1, 1); Target\_Rotation = *Vec*(2, 2, 2)&nbsp;&nbsp;out(0) =\> *void*

## data node reads

(none)

# FILE `sample_7.gia`

## signal calls

(none)

## composite calls

(none)

## event nodes

**Execute\_only\_by\_sequence**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<creation\></u>*New Creation Status Decision Node Graph*' \$0001  out(1) =\> *void*; out(2) =\> Multiple\_Branches\$0002<br>
**Execute\_only\_by\_sequence**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<creation\></u>*New Creation Status Node Graph*' \$0001  out(1) =\> Tactic\_Ground\_Escape\$0002<br>
**Node\_Graph\_Starts**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<skill\></u>*New Character Control Skill Node Graph*' \$0001  out(0) =\> Complete\_Current\_Pre\_Aim\$0002<br>
**Node\_Graph\_Starts**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<skill\></u>*New Character Skill Node Graph*'  \$0001  out(0) =\> Play\_Timed\_Effects\$0003<br>
**Node\_Graph\_Starts**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<creation\></u>*New Creation Skill Node Graph*' \$0001  out(0) =\> Taunt\_Target\$0002

## execution node calls

**Complete\_Current\_Pre\_Aim**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<skill\></u>*New Character Control Skill Node Graph*' \$0002  in(0) \<= Node\_Graph\_Starts\$0001&nbsp;&nbsp;out(0) =\> *void*<br>
**Multiple\_Branches**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<creation\></u>*New Creation Status Decision Node Graph*' \$0002  in(0) \<= Execute\_only\_by\_sequence\$0001 out(2); Control\_Expression = undefined (default); valid\_pin\_list = undefined (default)&nbsp;&nbsp;out(Default) =\> Switch\_to\_self\_execution\_status\$0003; out(1) =\> *void*; out(2) =\> *void*; out(3) =\> *void*; out(4) =\> *void*; out(5) =\> *void*; out(6) =\> *void*; out(7) =\> *void*; out(8) =\> *void*; out(9) =\> *void*; out(10) =\> *void*<br>
**Node\_Graph\_End\_Boolean**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*New Filter Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  Output\_Result\_Boolean \<= Less\_Than\$0002; Filter\_Return\_Type = *Enum*(Return Boolean) (default)<br>
**Node\_Graph\_End\_Integer**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*New Filter Node Graph\_1*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  Output\_Result\_Integer \<= Get\_Custom\_Variable\<"test"\>\$0002; Filter\_Return\_Type = *Enum*(Return Integer) (default)<br>
**Play\_Timed\_Effects**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<skill\></u>*New Character Skill Node Graph*'  \$0003  in(0) \<= Node\_Graph\_Starts\$0001; Special\_Effects\_Asset\_Configuration\_ID = 2; Location \<= \_3D\_Vector\_Zoom\_\_sic\_\_Scaling\$0004; Rotate \<= Get\_Ray\_Detection\_Result\$0005.On\_Hit\_Location; Zoom\_Multiplier = 0.00 (default); Special\_Effects\_Asset = 0 (default); Play\_Default\_Sound\_Effect = true (default)&nbsp;&nbsp;out(0) =\> *void*<br>
**Switch\_to\_self\_execution\_status**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<creation\></u>*New Creation Status Decision Node Graph*' \$0003  in(0) \<= Multiple\_Branches\$0002 out(Default); Execute = true (default); Status\_Node\_Graph\_Configuration\_ID = 1082130435; Autonomous\_Logic\_Parameter\_ID = 0&nbsp;&nbsp;out(Failed\_Execution) =\> *void*<br>
**Tactic\_Ground\_Escape**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<creation\></u>*New Creation Status Node Graph*' \$0002  in(0) \<= Execute\_only\_by\_sequence\$0001 out(1); Execute = true (default); Escape\_Trigger\_Distance = 0.00 (default); Movement\_Speed = *Enum*(Walk) (default); Maximum\_Escape\_Angle = 0.00 (default); Minimum\_Escape\_Segments = 0 (default); Maximum\_Escape\_Segments = 0 (default); Minimum\_Escape\_Distance = 0.00 (default); Maximum\_Escape\_Distance = 0.00 (default); Escape\_Trigger\_CD = 1.00 (default); Clear\_aggro\_and\_cancel\_tactic\_after\_countdown = 0.00 (default); Whether\_restricted\_by\_territory = true (default); Tactical\_Context = "" (default); Can\_skill\_be\_interrupted = false (default)&nbsp;&nbsp;out(Failed\_Execution) =\> *void*<br>
**Taunt\_Target**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<creation\></u>*New Creation Skill Node Graph*' \$0002  in(0) \<= Node\_Graph\_Starts\$0001; Taunter\_Entity \<= Traverse\_Entity\_List\$0004; Target\_Entity = null (default)&nbsp;&nbsp;out(0) =\> *void*<br>
**Traverse\_Entity\_List**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '<u>\<creation\></u>*New Creation Skill Node Graph*' \$0004  in(0) \<= *void*; Entity\_List = \[\] (default)&nbsp;&nbsp;out(0) =\> *void*; out(Execute) =\> *void*; used: Current\_Entity

## data node reads

**\_3D\_Vector\_Zoom\_\_sic\_\_Scaling**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<skill\></u>*New Character Skill Node Graph*'  \$0004  Zoom\_Multiplier = 0.00 (default); \_3D\_Vector = *Vec*(0, 0, 0) (default)&nbsp;&nbsp;used: Result<br>
**Get\_Custom\_Variable**\<"test"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*New Filter Node Graph\_1*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  Target\_Entity \<= Get\_Self\_Entity\$0003; Variable\_Name = "`test`"&nbsp;&nbsp;used: Variable\_Value<br>
**Get\_List\_Length**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*New Filter Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  Input\_List = undefined (default)&nbsp;&nbsp;used: Length<br>
**Get\_Ray\_Detection\_Result**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<skill\></u>*New Character Skill Node Graph*'  \$0005  Detect\_Initiator\_Entity \<= Get\_Self\_Entity\$0006; Launch\_Location = *Vec*(0, 0, 0) (default); Launch\_Direction = *Vec*(0, 0, 0) (default); Max\_Ray\_Length = 0.00 (default); Faction\_Filter = *Enum*(No \| Default \| None) (default); Entity\_Type\_Filter = \[\] (default); Hit\_Layer\_Filter = \[\] (default)&nbsp;&nbsp;used: On\_Hit\_Location; dropped: On\_Hit\_Entity<br>
**Get\_Self\_Entity**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<skill\></u>*New Character Skill Node Graph*'  \$0006  &nbsp;&nbsp;used: Self\_Entity<br>
**Get\_Self\_Entity**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*New Filter Node Graph\_1*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  &nbsp;&nbsp;used: Self\_Entity<br>
**Less\_Than**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*New Filter Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  \_1 \<= Get\_List\_Length\$0003; \_2 = 0&nbsp;&nbsp;used: Result

# FILE `sample_8.gia`

## signal calls

(none)

## composite calls

(none)

## event nodes

**When\_Entity\_Is\_Created**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  out(0) =\> Double\_Branch\$0004; used: Event\_Source\_Entity; dropped: Event\_Source\_GUID

## execution node calls

**Destroy\_Entity**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  in(0) \<= Double\_Branch\$0004 out(No); Target\_Entity \<= Get\_Node\_Graph\_Variable\<"Graph\_Var"\>\$0008&nbsp;&nbsp;out(0) =\> *void*<br>
**Double\_Branch**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  in(0) \<= When\_Entity\_Is\_Created\$0001; Condition \<= Equal\$0003&nbsp;&nbsp;out(Yes) =\> Print\_String\$0005; out(No) =\> Destroy\_Entity\$0006<br>
**Print\_String**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  in(0) \<= Double\_Branch\$0004 out(Yes); String = "`Created`"&nbsp;&nbsp;out(0) =\> *void*

## data node reads

**Equal**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  Input\_1 \<= Get\_Self\_Entity\$0002; Input\_2 \<= When\_Entity\_Is\_Created\$0001.Event\_Source\_Entity&nbsp;&nbsp;used: Result<br>
**Get\_Node\_Graph\_Variable**\<"Graph\_Var"\>&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0008  Variable\_Name = "`Graph_Var`"&nbsp;&nbsp;used: Variable\_Value<br>
**Get\_Self\_Entity**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  &nbsp;&nbsp;used: Self\_Entity

# FILE `sample_9.gia`

## signal calls

(none)

## composite calls

(none)

## event nodes

**Execute\_only\_by\_sequence**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<creation\></u>*New Creation Status Decision Node Graph*' \$0001<br>
**Execute\_only\_by\_sequence**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<creation\></u>*New Creation Status Node Graph*' \$0001<br>
**Node\_Graph\_Starts**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<skill\></u>*New Character Control Skill Node Graph*' \$0001  out(0) =\> *void*<br>
**Node\_Graph\_Starts**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<skill\></u>*New Character Skill Node Graph*'  \$0001  out(0) =\> *void*<br>
**Node\_Graph\_Starts**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<creation\></u>*New Creation Skill Node Graph*' \$0001  out(0) =\> *void*

## execution node calls

**Node\_Graph\_End\_Boolean**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*New Filter Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  Output\_Result\_Boolean = false (default); Filter\_Return\_Type = *Enum*(Return Boolean) (default)<br>
**Node\_Graph\_End\_Integer**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*New Filter Node Graph\_1*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  Output\_Result\_Integer = 0 (default); Filter\_Return\_Type = *Enum*(Return Integer) (default)

## data node reads

(none)
