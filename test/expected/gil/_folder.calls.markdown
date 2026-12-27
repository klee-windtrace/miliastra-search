# File `stage_0.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (1)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Entity\_Is\_Created** | '*Graph*' | \$0001 | out(0) =\> Double\_Branch\$0004<br>used: Event\_Source\_Entity<br>dropped: Event\_Source\_GUID |

## Execution node calls (3)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Destroy\_Entity** | '*Graph*' | \$0006 | in(0) \<= Double\_Branch\$0004 out(No)<br>Target\_Entity \<= Get\_Node\_Graph\_Variable\<"Graph\_Var"\>\$0008 | out(0) =\> *void* |
| **Double\_Branch** | '*Graph*' | \$0004 | in(0) \<= When\_Entity\_Is\_Created\$0001<br>Condition \<= Equal\$0003 | out(Yes) =\> Print\_String\$0005<br>out(No) =\> Destroy\_Entity\$0006 |
| **Print\_String** | '*Graph*' | \$0005 | in(0) \<= Double\_Branch\$0004 out(Yes)<br>String = "`Created`" | out(0) =\> *void* |

## Data node reads (3)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Equal** | '*Graph*' | \$0003 | Input\_1 \<= Get\_Self\_Entity\$0002<br>Input\_2 \<= When\_Entity\_Is\_Created\$0001.Event\_Source\_Entity | used: Result |
| **Get\_Node\_Graph\_Variable**\<"Graph\_Var"\> | '*Graph*' | \$0008 | Variable\_Name = "`Graph_Var`" | used: Variable\_Value |
| **Get\_Self\_Entity** | '*Graph*' | \$0002 |   | used: Self\_Entity |

# File `stage_012379.gil`

## Signal calls (8)

| Role | Signal | Graph | Node ID | Pins |
| --- | --- | --- | --- | --- |
| send | **Signal\_1** | '*Both*' | \$0004 |   |
| send | **Signal\_1** | **UNUSED** '*Send*' | \$0002 |   |
| listen | **Signal\_1** | '*Both*' | \$0002 | dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| listen | **Signal\_1** | '*Receive*' | \$0002 | dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| send | **Signal\_2** | '*Both*' | \$0006 | Parameter\_1 = 0 (default)<br>Parameter\_2 = 0.00 (default)<br>Parameter\_3 = *Vec*(0, 0, 0) (default)<br>Parameter\_4 = false (default)<br>Parameter\_5 = null (default)<br>Parameter\_6 = null (default)<br>Parameter\_7 = null (default)<br>Parameter\_8 = null (default)<br>Parameter\_9 \<= Monitor\_Signal\<"Signal\_2"\>\$0007.Parameter\_9<br>Parameter\_10 = "" (default) |
| send | **Signal\_2** | '*Send*' | \$0004 | Parameter\_1 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Sequence\_ID<br>Parameter\_2 = 4.00<br>Parameter\_3 = *Vec*(1, 2, 3)<br>Parameter\_4 = true<br>Parameter\_5 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_GUID<br>Parameter\_6 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_Entity<br>Parameter\_7 = 5<br>Parameter\_8 = 6<br>Parameter\_9 = \[\] (default)<br>Parameter\_10 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Name |
| listen | **Signal\_2** | '*Both*' | \$0007 | used: Parameter\_9<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_10 |
| listen | **Signal\_2** | '*Receive*' | \$0005 | used: Parameter\_10<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_9 |

## Composite calls (3)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Create Composite Node** | '*New Node Graph*' | \$0001 |   | used: Value |
| **Create Composite Node** | '*New Node Graph*' | \$0005 |   | used: Value |
| **Create Composite Node(1)** | '*New Node Graph*' | \$0015 | in(0) \<= Multiple\_Branches\$0009 out(1)<br>Input \<= '*Create Composite Node*'\$0001<br>\_3D\_Vector = *Vec*(1, 2, 3) | out(Yes) =\> Set\_Preset\_Status\$0004<br>out(No) =\> *void*<br>used: X\_Component<br>dropped: Z\_Component |

## Event nodes (20)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0001 | out(1) =\> *void*<br>out(2) =\> Multiple\_Branches\$0002 |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Decision Node Graph\_1*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0001 | out(1) =\> Tactic\_Ground\_Escape\$0002 |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Node Graph\_1*' | \$0001 |   |
| **Monitor\_Signal**\<"Signal\_1"\> | '*Both*' | \$0002 | out(0) =\> Send\_Signal\<"Signal\_1"\>\$0004<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| **Monitor\_Signal**\<"Signal\_1"\> | '*Receive*' | \$0002 | out(0) =\> *void*<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| **Monitor\_Signal**\<"Signal\_2"\> | '*Both*' | \$0007 | out(0) =\> Send\_Signal\<"Signal\_2"\>\$0006<br>used: Parameter\_9<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_10 |
| **Monitor\_Signal**\<"Signal\_2"\> | '*Receive*' | \$0005 | out(0) =\> Print\_String\$0006<br>used: Parameter\_10<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_9 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Control Skill Node Graph*' | \$0001 | out(0) =\> Complete\_Current\_Pre\_Aim\$0002 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Control Skill Node Graph\_1*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0001 | out(0) =\> Play\_Timed\_Effects\$0003 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Skill Node Graph\_1*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*New Creation Skill Node Graph*' | \$0001 | out(0) =\> Taunt\_Target\$0002 |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*New Creation Skill Node Graph\_1*' | \$0001 | out(0) =\> *void* |
| **When\_Entering\_Collision\_Trigger** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0006 | out(0) =\> Print\_String\$0001<br>used: Trigger\_ID<br>dropped: Entering\_Entity, Entering\_Entity\_GUID, Trigger\_Entity, Trigger\_Entity\_GUID |
| **When\_Entity\_Is\_Created** | '*Graph*' | \$0001 | out(0) =\> Double\_Branch\$0004<br>used: Event\_Source\_Entity<br>dropped: Event\_Source\_GUID |
| **When\_Entity\_Is\_Removed\_Destroyed** | '*Structs*' | \$0008 | out(0) =\> Modify\_Structure\<"Structure"\>\$0002<br>dropped: Event\_Source\_GUID |
| **When\_Exiting\_Collision\_Trigger** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0008 | out(0) =\> Double\_Branch\$0011<br>dropped: Exiting\_Entity, Exiting\_Entity\_GUID, Trigger\_Entity, Trigger\_Entity\_GUID, Trigger\_ID |
| **When\_Tab\_Is\_Selected** | '*New Node Graph*' | \$0003 | out(0) =\> Multiple\_Branches\$0009<br>used: Event\_Source\_Entity, Tab\_ID<br>dropped: Event\_Source\_GUID, Selector\_Entity, GUID |
| **When\_Timer\_Is\_Triggered** | '*Send*' | \$0005 | out(0) =\> Send\_Signal\<"Signal\_2"\>\$0004<br>used: Event\_Source\_Entity, Event\_Source\_GUID, Timer\_Name, Timer\_Sequence\_ID<br>dropped: Number\_of\_Loops, context\_GUID |

## Execution node calls (26)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Complete\_Current\_Pre\_Aim** | '<u>\<skill\></u>*New Character Control Skill Node Graph*' | \$0002 | in(0) \<= Node\_Graph\_Starts\$0001 | out(0) =\> *void* |
| **Destroy\_Entity** | '*Graph*' | \$0006 | in(0) \<= Double\_Branch\$0004 out(No)<br>Target\_Entity \<= Get\_Node\_Graph\_Variable\<"Graph\_Var"\>\$0008 | out(0) =\> *void* |
| **Double\_Branch** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0011 | in(0) \<= When\_Exiting\_Collision\_Trigger\$0008, entry(0)<br>Condition \<= Equal\$0010 | out(Yes) =\> exit(Yes)<br>out(No) =\> exit(No) |
| **Double\_Branch** | '*Graph*' | \$0004 | in(0) \<= When\_Entity\_Is\_Created\$0001<br>Condition \<= Equal\$0003 | out(Yes) =\> Print\_String\$0005<br>out(No) =\> Destroy\_Entity\$0006 |
| **Modify\_Structure**\<"Structure"\> | '*Structs*' | \$0002 | in(0) \<= When\_Entity\_Is\_Removed\_Destroyed\$0008<br>Structure \<= Assemble\_Structure\<"Structure"\>\$0004<br>Add\_variable\_1 = "" (default)<br>是否设置\_Add\_variable\_1 \<= Split\_Structure\<"Structure"\>\$0006<br>是否设置\_Add\_variable\_1\_2 = true | out(0) =\> Modify\_Structure\<"Structure\_1"\>\$0010 |
| **Modify\_Structure**\<"Structure\_1"\> | '*Structs*' | \$0010 | in(0) \<= Modify\_Structure\<"Structure"\>\$0002<br>Structure\_1 = {} (default)<br>Add\_variable\_1 = \[\] (default)<br>是否设置\_Add\_variable\_1 \<= Split\_Structure\<"Structure\_1"\>\$0014.Add\_variable\_1<br>Add\_variable\_2 = true<br>是否设置\_Add\_variable\_2 = *Enum*(No) (default)<br>Add\_variable\_3 = false<br>是否设置\_Add\_variable\_3 \<= Assemble\_Structure\<"Structure"\>\$0004<br>Add\_variable\_4 = true<br>是否设置\_Add\_variable\_4 = *Enum*(No) (default)<br>是否设置\_Add\_variable\_4\_2 = false | out(0) =\> *void* |
| **Multiple\_Branches** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0002 | in(0) \<= Execute\_only\_by\_sequence\$0001 out(2)<br>Control\_Expression = undefined (default)<br>valid\_pin\_list = undefined (default) | out(Default) =\> Switch\_to\_self\_execution\_status\$0003<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Multiple\_Branches** | '*New Node Graph*' | \$0009 | in(0) \<= When\_Tab\_Is\_Selected\$0003<br>Control\_Expression \<= When\_Tab\_Is\_Selected\$0003.Tab\_ID | out(Default) =\> *void*<br>out(1) =\> '*Create Composite Node(1)*'\$0015 |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*New Filter Node Graph*' | \$0001 | Output\_Result\_Boolean \<= Less\_Than\$0002<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*New Filter Node Graph\_2*' | \$0001 | Output\_Result\_Boolean = false (default)<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Integer** | '<u>\<filter\></u>*New Filter Node Graph\_1*' | \$0001 | Output\_Result\_Integer \<= Get\_Custom\_Variable\<"test"\>\$0002<br>Filter\_Return\_Type = *Enum*(Return Integer) (default) |   |
| **Node\_Graph\_End\_Integer** | '<u>\<filter\></u>*New Filter Node Graph\_1\_1*' | \$0001 | Output\_Result\_Integer = 0 (default)<br>Filter\_Return\_Type = *Enum*(Return Integer) (default) |   |
| **Play\_Timed\_Effects** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0003 | in(0) \<= Node\_Graph\_Starts\$0001<br>Special\_Effects\_Asset\_Configuration\_ID = 2<br>Location \<= \_3D\_Vector\_Zoom\_\_sic\_\_Scaling\$0004<br>Rotate \<= Get\_Ray\_Detection\_Result\$0005.On\_Hit\_Location<br>Zoom\_Multiplier = 0.00 (default)<br>Special\_Effects\_Asset = 0 (default)<br>Play\_Default\_Sound\_Effect = true (default) | out(0) =\> *void* |
| **Print\_String** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0001 | in(0) \<= When\_Entering\_Collision\_Trigger\$0006, entry(0)<br>String \<= Data\_Type\_Conversion\$0002 | out(0) =\> exit(Yes) |
| **Print\_String** | '*Graph*' | \$0005 | in(0) \<= Double\_Branch\$0004 out(Yes)<br>String = "`Created`" | out(0) =\> *void* |
| **Print\_String** | '*Receive*' | \$0006 | in(0) \<= Monitor\_Signal\<"Signal\_2"\>\$0005<br>String \<= Monitor\_Signal\<"Signal\_2"\>\$0005.Parameter\_10 | out(0) =\> *void* |
| **Send\_Signal**\<"Signal\_1"\> | '*Both*' | \$0004 | in(0) \<= Monitor\_Signal\<"Signal\_1"\>\$0002 | out(0) =\> Send\_Signal\<"Signal\_2"\>\$0006 |
| **Send\_Signal**\<"Signal\_1"\> | **UNUSED** '*Send*' | \$0002 | in(0) \<= *void* | out(0) =\> *void* |
| **Send\_Signal**\<"Signal\_2"\> | '*Both*' | \$0006 | in(0) \<= Send\_Signal\<"Signal\_1"\>\$0004, Monitor\_Signal\<"Signal\_2"\>\$0007<br>Parameter\_1 = 0 (default)<br>Parameter\_2 = 0.00 (default)<br>Parameter\_3 = *Vec*(0, 0, 0) (default)<br>Parameter\_4 = false (default)<br>Parameter\_5 = null (default)<br>Parameter\_6 = null (default)<br>Parameter\_7 = null (default)<br>Parameter\_8 = null (default)<br>Parameter\_9 \<= Monitor\_Signal\<"Signal\_2"\>\$0007.Parameter\_9<br>Parameter\_10 = "" (default) | out(0) =\> *void* |
| **Send\_Signal**\<"Signal\_2"\> | '*Send*' | \$0004 | in(0) \<= When\_Timer\_Is\_Triggered\$0005<br>Parameter\_1 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Sequence\_ID<br>Parameter\_2 = 4.00<br>Parameter\_3 = *Vec*(1, 2, 3)<br>Parameter\_4 = true<br>Parameter\_5 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_GUID<br>Parameter\_6 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_Entity<br>Parameter\_7 = 5<br>Parameter\_8 = 6<br>Parameter\_9 = \[\] (default)<br>Parameter\_10 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Name | out(0) =\> *void* |
| **Set\_Local\_Variable** | '*New Node Graph*' | \$0016 | in(0) \<= Set\_Preset\_Status\$0004<br>Local\_Variable = undefined (default)<br>Value \<= '*Create Composite Node(1)*'\$0015.X\_Component | out(0) =\> *void* |
| **Set\_Preset\_Status** | '*New Node Graph*' | \$0004 | in(0) \<= '*Create Composite Node(1)*'\$0015 out(Yes)<br>Target\_Entity \<= When\_Tab\_Is\_Selected\$0003.Event\_Source\_Entity<br>Preset\_Status\_Index \<= '*Create Composite Node*'\$0005<br>Preset\_Status\_Value \<= '*Create Composite Node*'\$0005 | out(0) =\> Set\_Local\_Variable\$0016 |
| **Switch\_to\_self\_execution\_status** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0003 | in(0) \<= Multiple\_Branches\$0002 out(Default)<br>Execute = true (default)<br>Status\_Node\_Graph\_Configuration\_ID = 1082130437<br>Autonomous\_Logic\_Parameter\_ID = 0 | out(Failed\_Execution) =\> *void* |
| **Tactic\_Ground\_Escape** | '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0002 | in(0) \<= Execute\_only\_by\_sequence\$0001 out(1)<br>Execute = true (default)<br>Escape\_Trigger\_Distance = 0.00 (default)<br>Movement\_Speed = *Enum*(Walk) (default)<br>Maximum\_Escape\_Angle = 0.00 (default)<br>Minimum\_Escape\_Segments = 0 (default)<br>Maximum\_Escape\_Segments = 0 (default)<br>Minimum\_Escape\_Distance = 0.00 (default)<br>Maximum\_Escape\_Distance = 0.00 (default)<br>Escape\_Trigger\_CD = 1.00 (default)<br>Clear\_aggro\_and\_cancel\_tactic\_after\_countdown = 0.00 (default)<br>Whether\_restricted\_by\_territory = true (default)<br>Tactical\_Context = "" (default)<br>Can\_skill\_be\_interrupted = false (default) | out(Failed\_Execution) =\> *void* |
| **Taunt\_Target** | '<u>\<creation\></u>*New Creation Skill Node Graph*' | \$0002 | in(0) \<= Node\_Graph\_Starts\$0001<br>Taunter\_Entity \<= Traverse\_Entity\_List\$0004<br>Target\_Entity = null (default) | out(0) =\> *void* |
| **Traverse\_Entity\_List** | **UNUSED** '<u>\<creation\></u>*New Creation Skill Node Graph*' | \$0004 | in(0) \<= *void*<br>Entity\_List = \[\] (default) | out(0) =\> *void*<br>out(Execute) =\> *void*<br>used: Current\_Entity |

## Data node reads (18)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **\_3D\_Vector\_Zoom\_\_sic\_\_Scaling** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0004 | Zoom\_Multiplier = 0.00 (default)<br>\_3D\_Vector = *Vec*(0, 0, 0) (default) | used: Result |
| **Assemble\_Structure**\<"Structure"\> | '*Structs*' | \$0004 | Add\_variable\_1 = "`9`" | used: Structure |
| **Assemble\_Structure**\<"Structure\_1"\> | '*Structs*' | \$0013 | Add\_variable\_1 = \[\] (default)<br>Add\_variable\_2 = 8<br>Add\_variable\_3 = {} (default)<br>Add\_variable\_4 = \[\] (default) | used: Structure\_1 |
| **Data\_Type\_Conversion** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0002 | Input \<= In.Input | used: Output |
| **Equal** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0010 | Input\_1 \<= When\_Entering\_Collision\_Trigger\$0006.Trigger\_ID<br>Input\_2 \<= In.Input | used: Result |
| **Equal** | '*Graph*' | \$0003 | Input\_1 \<= Get\_Self\_Entity\$0002<br>Input\_2 \<= When\_Entity\_Is\_Created\$0001.Event\_Source\_Entity | used: Result |
| **Get\_Custom\_Variable**\<"test"\> | '<u>\<filter\></u>*New Filter Node Graph\_1*' | \$0002 | Target\_Entity \<= Get\_Self\_Entity\$0003<br>Variable\_Name = "`test`" | used: Variable\_Value |
| **Get\_List\_Length** | '<u>\<filter\></u>*New Filter Node Graph*' | \$0003 | Input\_List = undefined (default) | used: Length |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Create Composite Node*' | \$0001 | Initial\_Value = 42 | used: Value<br>dropped: Local\_Variable |
| **Get\_Node\_Graph\_Variable**\<"Graph\_Var"\> | '*Graph*' | \$0008 | Variable\_Name = "`Graph_Var`" | used: Variable\_Value |
| **Get\_Ray\_Detection\_Result** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0005 | Detect\_Initiator\_Entity \<= Get\_Self\_Entity\$0006<br>Launch\_Location = *Vec*(0, 0, 0) (default)<br>Launch\_Direction = *Vec*(0, 0, 0) (default)<br>Max\_Ray\_Length = 0.00 (default)<br>Faction\_Filter = *Enum*(No \| Default \| None) (default)<br>Entity\_Type\_Filter = \[\] (default)<br>Hit\_Layer\_Filter = \[\] (default) | used: On\_Hit\_Location<br>dropped: On\_Hit\_Entity |
| **Get\_Self\_Entity** | '*Graph*' | \$0002 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0006 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<filter\></u>*New Filter Node Graph\_1*' | \$0003 |   | used: Self\_Entity |
| **Less\_Than** | '<u>\<filter\></u>*New Filter Node Graph*' | \$0002 | \_1 \<= Get\_List\_Length\$0003<br>\_2 = 0 | used: Result |
| **Split\_3D\_Vector** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0021 | \_3D\_Vector \<= In.\_3D\_Vector | used: X\_Component, Z\_Component<br>dropped: Y\_Component |
| **Split\_Structure**\<"Structure"\> | '*Structs*' | \$0006 | Structure \<= Assemble\_Structure\<"Structure"\>\$0004 | used: Add\_variable\_1 |
| **Split\_Structure**\<"Structure\_1"\> | '*Structs*' | \$0014 | Structure\_1 \<= Assemble\_Structure\<"Structure\_1"\>\$0013 | used: Add\_variable\_1<br>dropped: Add\_variable\_2, Add\_variable\_3, Add\_variable\_4 |

# File `stage_1.gil`

## Signal calls (0)

(none)

## Composite calls (3)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Create Composite Node** | '*New Node Graph*' | \$0001 |   | used: Value |
| **Create Composite Node** | '*New Node Graph*' | \$0005 |   | used: Value |
| **Create Composite Node(1)** | '*New Node Graph*' | \$0015 | in(0) \<= Multiple\_Branches\$0009 out(1)<br>Input \<= '*Create Composite Node*'\$0001<br>\_3D\_Vector = *Vec*(1, 2, 3) | out(Yes) =\> Set\_Preset\_Status\$0004<br>out(No) =\> *void*<br>used: X\_Component<br>dropped: Z\_Component |

## Event nodes (3)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Entering\_Collision\_Trigger** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0006 | out(0) =\> Print\_String\$0001<br>used: Trigger\_ID<br>dropped: Entering\_Entity, Entering\_Entity\_GUID, Trigger\_Entity, Trigger\_Entity\_GUID |
| **When\_Exiting\_Collision\_Trigger** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0008 | out(0) =\> Double\_Branch\$0011<br>dropped: Exiting\_Entity, Exiting\_Entity\_GUID, Trigger\_Entity, Trigger\_Entity\_GUID, Trigger\_ID |
| **When\_Tab\_Is\_Selected** | '*New Node Graph*' | \$0003 | out(0) =\> Multiple\_Branches\$0009<br>used: Event\_Source\_Entity, Tab\_ID<br>dropped: Event\_Source\_GUID, Selector\_Entity, GUID |

## Execution node calls (5)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Double\_Branch** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0011 | in(0) \<= When\_Exiting\_Collision\_Trigger\$0008, entry(0)<br>Condition \<= Equal\$0010 | out(Yes) =\> exit(Yes)<br>out(No) =\> exit(No) |
| **Multiple\_Branches** | '*New Node Graph*' | \$0009 | in(0) \<= When\_Tab\_Is\_Selected\$0003<br>Control\_Expression \<= When\_Tab\_Is\_Selected\$0003.Tab\_ID | out(Default) =\> *void*<br>out(1) =\> '*Create Composite Node(1)*'\$0015 |
| **Print\_String** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0001 | in(0) \<= When\_Entering\_Collision\_Trigger\$0006, entry(0)<br>String \<= Data\_Type\_Conversion\$0002 | out(0) =\> exit(Yes) |
| **Set\_Local\_Variable** | '*New Node Graph*' | \$0016 | in(0) \<= Set\_Preset\_Status\$0004<br>Local\_Variable = undefined (default)<br>Value \<= '*Create Composite Node(1)*'\$0015.X\_Component | out(0) =\> *void* |
| **Set\_Preset\_Status** | '*New Node Graph*' | \$0004 | in(0) \<= '*Create Composite Node(1)*'\$0015 out(Yes)<br>Target\_Entity \<= When\_Tab\_Is\_Selected\$0003.Event\_Source\_Entity<br>Preset\_Status\_Index \<= '*Create Composite Node*'\$0005<br>Preset\_Status\_Value \<= '*Create Composite Node*'\$0005 | out(0) =\> Set\_Local\_Variable\$0016 |

## Data node reads (4)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Data\_Type\_Conversion** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0002 | Input \<= In.Input | used: Output |
| **Equal** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0010 | Input\_1 \<= When\_Entering\_Collision\_Trigger\$0006.Trigger\_ID<br>Input\_2 \<= In.Input | used: Result |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Create Composite Node*' | \$0001 | Initial\_Value = 42 | used: Value<br>dropped: Local\_Variable |
| **Split\_3D\_Vector** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0021 | \_3D\_Vector \<= In.\_3D\_Vector | used: X\_Component, Z\_Component<br>dropped: Y\_Component |

# File `stage_2.gil`

## Signal calls (8)

| Role | Signal | Graph | Node ID | Pins |
| --- | --- | --- | --- | --- |
| send | **Signal\_1** | '*Both*' | \$0004 |   |
| send | **Signal\_1** | **UNUSED** '*Send*' | \$0002 |   |
| listen | **Signal\_1** | '*Both*' | \$0002 | dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| listen | **Signal\_1** | '*Receive*' | \$0002 | dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| send | **Signal\_2** | '*Both*' | \$0006 | Parameter\_1 = 0 (default)<br>Parameter\_2 = 0.00 (default)<br>Parameter\_3 = *Vec*(0, 0, 0) (default)<br>Parameter\_4 = false (default)<br>Parameter\_5 = null (default)<br>Parameter\_6 = null (default)<br>Parameter\_7 = null (default)<br>Parameter\_8 = null (default)<br>Parameter\_9 \<= Monitor\_Signal\<"Signal\_2"\>\$0007.Parameter\_9<br>Parameter\_10 = "" (default) |
| send | **Signal\_2** | '*Send*' | \$0004 | Parameter\_1 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Sequence\_ID<br>Parameter\_2 = 4.00<br>Parameter\_3 = *Vec*(1, 2, 3)<br>Parameter\_4 = true<br>Parameter\_5 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_GUID<br>Parameter\_6 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_Entity<br>Parameter\_7 = 5<br>Parameter\_8 = 6<br>Parameter\_9 = \[\] (default)<br>Parameter\_10 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Name |
| listen | **Signal\_2** | '*Both*' | \$0007 | used: Parameter\_9<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_10 |
| listen | **Signal\_2** | '*Receive*' | \$0005 | used: Parameter\_10<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_9 |

## Composite calls (0)

(none)

## Event nodes (5)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Monitor\_Signal**\<"Signal\_1"\> | '*Both*' | \$0002 | out(0) =\> Send\_Signal\<"Signal\_1"\>\$0004<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| **Monitor\_Signal**\<"Signal\_1"\> | '*Receive*' | \$0002 | out(0) =\> *void*<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| **Monitor\_Signal**\<"Signal\_2"\> | '*Both*' | \$0007 | out(0) =\> Send\_Signal\<"Signal\_2"\>\$0006<br>used: Parameter\_9<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_10 |
| **Monitor\_Signal**\<"Signal\_2"\> | '*Receive*' | \$0005 | out(0) =\> Print\_String\$0006<br>used: Parameter\_10<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Parameter\_1, Parameter\_2, Parameter\_3, Parameter\_4, Parameter\_5, Parameter\_6, Parameter\_7, Parameter\_8, Parameter\_9 |
| **When\_Timer\_Is\_Triggered** | '*Send*' | \$0005 | out(0) =\> Send\_Signal\<"Signal\_2"\>\$0004<br>used: Event\_Source\_Entity, Event\_Source\_GUID, Timer\_Name, Timer\_Sequence\_ID<br>dropped: Number\_of\_Loops, context\_GUID |

## Execution node calls (5)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Print\_String** | '*Receive*' | \$0006 | in(0) \<= Monitor\_Signal\<"Signal\_2"\>\$0005<br>String \<= Monitor\_Signal\<"Signal\_2"\>\$0005.Parameter\_10 | out(0) =\> *void* |
| **Send\_Signal**\<"Signal\_1"\> | '*Both*' | \$0004 | in(0) \<= Monitor\_Signal\<"Signal\_1"\>\$0002 | out(0) =\> Send\_Signal\<"Signal\_2"\>\$0006 |
| **Send\_Signal**\<"Signal\_1"\> | **UNUSED** '*Send*' | \$0002 | in(0) \<= *void* | out(0) =\> *void* |
| **Send\_Signal**\<"Signal\_2"\> | '*Both*' | \$0006 | in(0) \<= Send\_Signal\<"Signal\_1"\>\$0004, Monitor\_Signal\<"Signal\_2"\>\$0007<br>Parameter\_1 = 0 (default)<br>Parameter\_2 = 0.00 (default)<br>Parameter\_3 = *Vec*(0, 0, 0) (default)<br>Parameter\_4 = false (default)<br>Parameter\_5 = null (default)<br>Parameter\_6 = null (default)<br>Parameter\_7 = null (default)<br>Parameter\_8 = null (default)<br>Parameter\_9 \<= Monitor\_Signal\<"Signal\_2"\>\$0007.Parameter\_9<br>Parameter\_10 = "" (default) | out(0) =\> *void* |
| **Send\_Signal**\<"Signal\_2"\> | '*Send*' | \$0004 | in(0) \<= When\_Timer\_Is\_Triggered\$0005<br>Parameter\_1 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Sequence\_ID<br>Parameter\_2 = 4.00<br>Parameter\_3 = *Vec*(1, 2, 3)<br>Parameter\_4 = true<br>Parameter\_5 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_GUID<br>Parameter\_6 \<= When\_Timer\_Is\_Triggered\$0005.Event\_Source\_Entity<br>Parameter\_7 = 5<br>Parameter\_8 = 6<br>Parameter\_9 = \[\] (default)<br>Parameter\_10 \<= When\_Timer\_Is\_Triggered\$0005.Timer\_Name | out(0) =\> *void* |

## Data node reads (0)

(none)

# File `stage_3.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (1)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Entity\_Is\_Removed\_Destroyed** | '*Structs*' | \$0008 | out(0) =\> Modify\_Structure\<"Structure"\>\$0002<br>dropped: Event\_Source\_GUID |

## Execution node calls (2)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Modify\_Structure**\<"Structure"\> | '*Structs*' | \$0002 | in(0) \<= When\_Entity\_Is\_Removed\_Destroyed\$0008<br>Structure \<= Assemble\_Structure\<"Structure"\>\$0004<br>Add\_variable\_1 = "" (default)<br>是否设置\_Add\_variable\_1 \<= Split\_Structure\<"Structure"\>\$0006<br>是否设置\_Add\_variable\_1\_2 = true | out(0) =\> Modify\_Structure\<"Structure\_1"\>\$0010 |
| **Modify\_Structure**\<"Structure\_1"\> | '*Structs*' | \$0010 | in(0) \<= Modify\_Structure\<"Structure"\>\$0002<br>Structure\_1 = {} (default)<br>Add\_variable\_1 = \[\] (default)<br>是否设置\_Add\_variable\_1 \<= Split\_Structure\<"Structure\_1"\>\$0014.Add\_variable\_1<br>Add\_variable\_2 = true<br>是否设置\_Add\_variable\_2 = *Enum*(No) (default)<br>Add\_variable\_3 = false<br>是否设置\_Add\_variable\_3 \<= Assemble\_Structure\<"Structure"\>\$0004<br>Add\_variable\_4 = true<br>是否设置\_Add\_variable\_4 = *Enum*(No) (default)<br>是否设置\_Add\_variable\_4\_2 = false | out(0) =\> *void* |

## Data node reads (4)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Assemble\_Structure**\<"Structure"\> | '*Structs*' | \$0004 | Add\_variable\_1 = "`9`" | used: Structure |
| **Assemble\_Structure**\<"Structure\_1"\> | '*Structs*' | \$0013 | Add\_variable\_1 = \[\] (default)<br>Add\_variable\_2 = 8<br>Add\_variable\_3 = {} (default)<br>Add\_variable\_4 = \[\] (default) | used: Structure\_1 |
| **Split\_Structure**\<"Structure"\> | '*Structs*' | \$0006 | Structure \<= Assemble\_Structure\<"Structure"\>\$0004 | used: Add\_variable\_1 |
| **Split\_Structure**\<"Structure\_1"\> | '*Structs*' | \$0014 | Structure\_1 \<= Assemble\_Structure\<"Structure\_1"\>\$0013 | used: Add\_variable\_1<br>dropped: Add\_variable\_2, Add\_variable\_3, Add\_variable\_4 |

# File `stage_6.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (2)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_All\_Player\_s\_Characters\_Are\_Revived** | '*New Node Graph*' | \$0001 | out(0) =\> Revive\_the\_active\_character\$0002<br>used: Player\_Entity |
| **When\_Floating\_Interaction\_Page\_is\_Triggered** | '*New Node Graph\_1*' | \$0001 | out(0) =\> Teleport\_Player\_Classic\_Mode\$0002<br>used: Player\_Entity<br>dropped: Player\_GUID, Floating\_Interaction\_Page\_Index, Interactive\_Item\_Index, List\_Index, Selected\_List\_Item |

## Execution node calls (2)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Revive\_the\_active\_character** | '*New Node Graph*' | \$0002 | in(0) \<= When\_All\_Player\_s\_Characters\_Are\_Revived\$0001<br>Player\_Entity \<= When\_All\_Player\_s\_Characters\_Are\_Revived\$0001 | out(0) =\> *void* |
| **Teleport\_Player\_Classic\_Mode** | '*New Node Graph\_1*' | \$0002 | in(0) \<= When\_Floating\_Interaction\_Page\_is\_Triggered\$0001<br>Player\_Entity \<= When\_Floating\_Interaction\_Page\_is\_Triggered\$0001.Player\_Entity<br>Target\_Location = *Vec*(1, 1, 1)<br>Target\_Rotation = *Vec*(2, 2, 2) | out(0) =\> *void* |

## Data node reads (0)

(none)

# File `stage_7.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (5)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0001 | out(1) =\> *void*<br>out(2) =\> Multiple\_Branches\$0002 |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0001 | out(1) =\> Tactic\_Ground\_Escape\$0002 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Control Skill Node Graph*' | \$0001 | out(0) =\> Complete\_Current\_Pre\_Aim\$0002 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0001 | out(0) =\> Play\_Timed\_Effects\$0003 |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*New Creation Skill Node Graph*' | \$0001 | out(0) =\> Taunt\_Target\$0002 |

## Execution node calls (9)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Complete\_Current\_Pre\_Aim** | '<u>\<skill\></u>*New Character Control Skill Node Graph*' | \$0002 | in(0) \<= Node\_Graph\_Starts\$0001 | out(0) =\> *void* |
| **Multiple\_Branches** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0002 | in(0) \<= Execute\_only\_by\_sequence\$0001 out(2)<br>Control\_Expression = undefined (default)<br>valid\_pin\_list = undefined (default) | out(Default) =\> Switch\_to\_self\_execution\_status\$0003<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*New Filter Node Graph*' | \$0001 | Output\_Result\_Boolean \<= Less\_Than\$0002<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Integer** | '<u>\<filter\></u>*New Filter Node Graph\_1*' | \$0001 | Output\_Result\_Integer \<= Get\_Custom\_Variable\<"test"\>\$0002<br>Filter\_Return\_Type = *Enum*(Return Integer) (default) |   |
| **Play\_Timed\_Effects** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0003 | in(0) \<= Node\_Graph\_Starts\$0001<br>Special\_Effects\_Asset\_Configuration\_ID = 2<br>Location \<= \_3D\_Vector\_Zoom\_\_sic\_\_Scaling\$0004<br>Rotate \<= Get\_Ray\_Detection\_Result\$0005.On\_Hit\_Location<br>Zoom\_Multiplier = 0.00 (default)<br>Special\_Effects\_Asset = 0 (default)<br>Play\_Default\_Sound\_Effect = true (default) | out(0) =\> *void* |
| **Switch\_to\_self\_execution\_status** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0003 | in(0) \<= Multiple\_Branches\$0002 out(Default)<br>Execute = true (default)<br>Status\_Node\_Graph\_Configuration\_ID = 1082130437<br>Autonomous\_Logic\_Parameter\_ID = 0 | out(Failed\_Execution) =\> *void* |
| **Tactic\_Ground\_Escape** | '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0002 | in(0) \<= Execute\_only\_by\_sequence\$0001 out(1)<br>Execute = true (default)<br>Escape\_Trigger\_Distance = 0.00 (default)<br>Movement\_Speed = *Enum*(Walk) (default)<br>Maximum\_Escape\_Angle = 0.00 (default)<br>Minimum\_Escape\_Segments = 0 (default)<br>Maximum\_Escape\_Segments = 0 (default)<br>Minimum\_Escape\_Distance = 0.00 (default)<br>Maximum\_Escape\_Distance = 0.00 (default)<br>Escape\_Trigger\_CD = 1.00 (default)<br>Clear\_aggro\_and\_cancel\_tactic\_after\_countdown = 0.00 (default)<br>Whether\_restricted\_by\_territory = true (default)<br>Tactical\_Context = "" (default)<br>Can\_skill\_be\_interrupted = false (default) | out(Failed\_Execution) =\> *void* |
| **Taunt\_Target** | '<u>\<creation\></u>*New Creation Skill Node Graph*' | \$0002 | in(0) \<= Node\_Graph\_Starts\$0001<br>Taunter\_Entity \<= Traverse\_Entity\_List\$0004<br>Target\_Entity = null (default) | out(0) =\> *void* |
| **Traverse\_Entity\_List** | **UNUSED** '<u>\<creation\></u>*New Creation Skill Node Graph*' | \$0004 | in(0) \<= *void*<br>Entity\_List = \[\] (default) | out(0) =\> *void*<br>out(Execute) =\> *void*<br>used: Current\_Entity |

## Data node reads (7)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **\_3D\_Vector\_Zoom\_\_sic\_\_Scaling** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0004 | Zoom\_Multiplier = 0.00 (default)<br>\_3D\_Vector = *Vec*(0, 0, 0) (default) | used: Result |
| **Get\_Custom\_Variable**\<"test"\> | '<u>\<filter\></u>*New Filter Node Graph\_1*' | \$0002 | Target\_Entity \<= Get\_Self\_Entity\$0003<br>Variable\_Name = "`test`" | used: Variable\_Value |
| **Get\_List\_Length** | '<u>\<filter\></u>*New Filter Node Graph*' | \$0003 | Input\_List = undefined (default) | used: Length |
| **Get\_Ray\_Detection\_Result** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0005 | Detect\_Initiator\_Entity \<= Get\_Self\_Entity\$0006<br>Launch\_Location = *Vec*(0, 0, 0) (default)<br>Launch\_Direction = *Vec*(0, 0, 0) (default)<br>Max\_Ray\_Length = 0.00 (default)<br>Faction\_Filter = *Enum*(No \| Default \| None) (default)<br>Entity\_Type\_Filter = \[\] (default)<br>Hit\_Layer\_Filter = \[\] (default) | used: On\_Hit\_Location<br>dropped: On\_Hit\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0006 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<filter\></u>*New Filter Node Graph\_1*' | \$0003 |   | used: Self\_Entity |
| **Less\_Than** | '<u>\<filter\></u>*New Filter Node Graph*' | \$0002 | \_1 \<= Get\_List\_Length\$0003<br>\_2 = 0 | used: Result |

# File `stage_9.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (5)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0001 |   |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Control Skill Node Graph*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*New Creation Skill Node Graph*' | \$0001 | out(0) =\> *void* |

## Execution node calls (2)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*New Filter Node Graph*' | \$0001 | Output\_Result\_Boolean = false (default)<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Integer** | '<u>\<filter\></u>*New Filter Node Graph\_1*' | \$0001 | Output\_Result\_Integer = 0 (default)<br>Filter\_Return\_Type = *Enum*(Return Integer) (default) |   |

## Data node reads (0)

(none)
