# File `assembly_pins.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (3)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0001 |   |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0001 | out(0) =\> *void* |

## Execution node calls (17)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Double\_Branch** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0004 | in(0) \<= *void*<br>Condition = false (default) | out(Yes) =\> *void*<br>out(No) =\> Tactic\_Ground\_Escape\$0003 |
| **Double\_Branch** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0005 | in(0) \<= Tactic\_Ground\_Escape\$0003<br>Condition = false (default) | out(Yes) =\> *void*<br>out(No) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0002 | in(0) \<= *void*<br>Control\_Expression = undefined (default)<br>valid\_pin\_list = undefined (default) | out(Default) =\> *void*<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0003 | in(0) \<= *void*<br>Control\_Expression = 0 (default)<br>valid\_pin\_list = \[\] (default) | out(Default) =\> *void*<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0004 | in(0) \<= *void*<br>Control\_Expression = "" (default)<br>valid\_pin\_list = \[\] (default) | out(Default) =\> *void*<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0005 | in(0) \<= Multiple\_Branches\$0006 out(Default), Multiple\_Branches\$0006 out(1), Multiple\_Branches\$0006 out(2), Multiple\_Branches\$0006 out(3), Multiple\_Branches\$0006 out(4), Multiple\_Branches\$0006 out(5), Multiple\_Branches\$0006 out(6), Multiple\_Branches\$0006 out(7), Multiple\_Branches\$0006 out(8), Multiple\_Branches\$0006 out(9), Multiple\_Branches\$0006 out(10)<br>Control\_Expression = 0 (default)<br>valid\_pin\_list = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0\] | out(Default) =\> *void*<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0006 | in(0) \<= *void*<br>Control\_Expression = 0<br>valid\_pin\_list = \[0, 0, 0, 0, 0, 0, 0, 0, 0, 0\] | out(Default) =\> Multiple\_Branches\$0005<br>out(1) =\> Multiple\_Branches\$0005<br>out(2) =\> Multiple\_Branches\$0005<br>out(3) =\> Multiple\_Branches\$0005<br>out(4) =\> Multiple\_Branches\$0005<br>out(5) =\> Multiple\_Branches\$0005<br>out(6) =\> Multiple\_Branches\$0005<br>out(7) =\> Multiple\_Branches\$0005<br>out(8) =\> Multiple\_Branches\$0005<br>out(9) =\> Multiple\_Branches\$0005<br>out(10) =\> Multiple\_Branches\$0005 |
| **Play\_Timed\_Effects** | **UNUSED** '*New Node Graph*' | \$0001 | in(0) \<= *void*<br>Special\_Effects\_Asset = null (default)<br>Target\_Entity = null (default)<br>Attachment\_Point\_Name = "" (default)<br>Move\_With\_the\_Target = true (default)<br>Rotate\_With\_the\_Target = true (default)<br>Location\_Offset = *Vec*(0, 0, 0) (default)<br>Rotation\_Offset = *Vec*(0, 0, 0) (default)<br>Zoom\_Multiplier = 0.00 (default)<br>Play\_Built\_In\_Sound\_Effect = true (default) | out(0) =\> *void* |
| **Play\_Timed\_Effects** | **UNUSED** '*New Node Graph*' | \$0002 | in(0) \<= *void*<br>Special\_Effects\_Asset = 2<br>Target\_Entity = null (default)<br>Attachment\_Point\_Name = "`GI_RootNode`"<br>Move\_With\_the\_Target = false<br>Rotate\_With\_the\_Target = false<br>Location\_Offset = *Vec*(0, 0, 0)<br>Rotation\_Offset = *Vec*(1, 1, 1)<br>Zoom\_Multiplier = 2.00<br>Play\_Built\_In\_Sound\_Effect = false | out(0) =\> *void* |
| **Play\_Timed\_Effects** | **UNUSED** '*New Node Graph*' | \$0003 | in(0) \<= Settle\_Stage\$0004<br>Special\_Effects\_Asset \<= Get\_Node\_Graph\_Variable\$0009<br>Target\_Entity \<= Get\_Node\_Graph\_Variable\$0012<br>Attachment\_Point\_Name \<= Get\_Node\_Graph\_Variable\$0010<br>Move\_With\_the\_Target \<= Get\_Node\_Graph\_Variable\$0011<br>Rotate\_With\_the\_Target \<= Get\_Node\_Graph\_Variable\$0013<br>Location\_Offset \<= Get\_Node\_Graph\_Variable\$0014<br>Rotation\_Offset \<= Get\_Node\_Graph\_Variable\$0015<br>Zoom\_Multiplier \<= Get\_Node\_Graph\_Variable\$0016<br>Play\_Built\_In\_Sound\_Effect \<= Get\_Node\_Graph\_Variable\$0017 | out(0) =\> Settle\_Stage\$0005 |
| **Settle\_Stage** | **UNUSED** '*New Node Graph*' | \$0004 | in(0) \<= *void*<br>Success = false (default) | out(0) =\> Play\_Timed\_Effects\$0003 |
| **Settle\_Stage** | **UNUSED** '*New Node Graph*' | \$0005 | in(0) \<= Play\_Timed\_Effects\$0003<br>Success = false (default) | out(0) =\> *void* |
| **Tactic\_Ground\_Escape** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0002 | in(0) \<= *void*<br>Execute = true (default)<br>Escape\_Trigger\_Distance = 0.00 (default)<br>Movement\_Speed = *Enum*(Walk) (default)<br>Maximum\_Escape\_Angle = 0.00 (default)<br>Minimum\_Escape\_Segments = 0 (default)<br>Maximum\_Escape\_Segments = 0 (default)<br>Minimum\_Escape\_Distance = 0.00 (default)<br>Maximum\_Escape\_Distance = 0.00 (default)<br>Escape\_Trigger\_CD = 1.00 (default)<br>Clear\_aggro\_and\_cancel\_tactic\_after\_countdown = 0.00 (default)<br>Whether\_restricted\_by\_territory = true (default)<br>Tactical\_Context = "" (default)<br>Can\_skill\_be\_interrupted = false (default) | out(Failed\_Execution) =\> *void* |
| **Tactic\_Ground\_Escape** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0003 | in(0) \<= Double\_Branch\$0004 out(No)<br>Execute \<= Equal\$0007<br>Escape\_Trigger\_Distance \<= Addition\$0008<br>Movement\_Speed = *Enum*(Run)<br>Maximum\_Escape\_Angle \<= Addition\$0009<br>Minimum\_Escape\_Segments \<= Addition\$0010<br>Maximum\_Escape\_Segments \<= Addition\$0011<br>Minimum\_Escape\_Distance \<= Addition\$0012<br>Maximum\_Escape\_Distance \<= Addition\$0013<br>Escape\_Trigger\_CD \<= Addition\$0014<br>Clear\_aggro\_and\_cancel\_tactic\_after\_countdown \<= Addition\$0015<br>Whether\_restricted\_by\_territory \<= Equal\$0016<br>Tactical\_Context = "` `"<br>Can\_skill\_be\_interrupted \<= Equal\$0017 | out(Failed\_Execution) =\> Double\_Branch\$0005 |
| **Tactic\_Ground\_Escape** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0006 | in(0) \<= *void*<br>Execute = false<br>Escape\_Trigger\_Distance = 1.00<br>Movement\_Speed = *Enum*(Run)<br>Maximum\_Escape\_Angle = 2.00<br>Minimum\_Escape\_Segments = 3<br>Maximum\_Escape\_Segments = 4<br>Minimum\_Escape\_Distance = 5.00<br>Maximum\_Escape\_Distance = 6.00<br>Escape\_Trigger\_CD = 7.00<br>Clear\_aggro\_and\_cancel\_tactic\_after\_countdown = 8.00<br>Whether\_restricted\_by\_territory = false<br>Tactical\_Context = "`9`"<br>Can\_skill\_be\_interrupted = true | out(Failed\_Execution) =\> *void* |
| **Taunt\_Target** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0013 | in(0) \<= *void*<br>Taunter\_Entity = null (default)<br>Target\_Entity = null (default) | out(0) =\> *void* |
| **Taunt\_Target** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0014 | in(0) \<= *void*<br>Taunter\_Entity \<= Get\_Self\_Entity\$0015<br>Target\_Entity \<= Get\_Self\_Entity\$0016 | out(0) =\> *void* |

## Data node reads (43)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0008 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0009 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0010 | \_1 = 0 (default)<br>\_2 = 0 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0011 | \_1 = 0 (default)<br>\_2 = 0 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0012 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0013 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0014 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0015 | \_1 = 0.00 (default)<br>\_2 = 0.00 (default) | used: Result |
| **Addition** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0013 | \_0 = 0 (default)<br>\_1 = 0 (default) | used: Result |
| **Assembly\_Dictionary** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0002 | Key\_0 = undefined (default)<br>Value\_0 = undefined (default) | dropped: Dictionary |
| **Assembly\_Dictionary** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0004 | Key\_0 = 0 (default)<br>Value\_0 = 0 (default) | dropped: Dictionary |
| **Assembly\_Dictionary** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0005 | Key\_0 = 0 (default)<br>Value\_0 = 0 (default)<br>Key\_1 = 0 (default)<br>Value\_1 = 0 (default)<br>Key\_2 = 0 (default)<br>Value\_2 = 0 (default)<br>Key\_3 = 0 (default)<br>Value\_3 = 0 (default)<br>Key\_4 = 0 (default)<br>Value\_4 = 0 (default)<br>Key\_5 = 0 (default)<br>Value\_5 = 0 (default) | dropped: Dictionary |
| **Assembly\_Dictionary** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0007 | Key\_0 = 0<br>Value\_0 = 0<br>Key\_1 = 1<br>Value\_1 = 1<br>Key\_2 = 2<br>Value\_2 = 2<br>Key\_3 = 3<br>Value\_3 = 3<br>Key\_4 = 4<br>Value\_4 = 4<br>Key\_5 = 5<br>Value\_5 = 5 | dropped: Dictionary |
| **Assembly\_Dictionary** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0012 | Key\_0 \<= Addition\$0013<br>Value\_0 \<= Addition\$0013<br>Key\_1 \<= Addition\$0013<br>Value\_1 \<= Addition\$0013<br>Key\_2 \<= Addition\$0013<br>Value\_2 \<= Addition\$0013<br>Key\_3 \<= Addition\$0013<br>Value\_3 \<= Addition\$0013<br>Key\_4 \<= Addition\$0013<br>Value\_4 \<= Addition\$0013<br>Key\_5 \<= Addition\$0013<br>Value\_5 \<= Addition\$0013 | dropped: Dictionary |
| **Assembly\_List** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0001 | \_0 = undefined (default) | dropped: List |
| **Assembly\_List** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0003 | \_0 = 0 (default) | dropped: List |
| **Assembly\_List** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0006 | \_0 = 0 (default)<br>\_1 = 0 (default)<br>\_2 = 0 (default)<br>\_3 = 0 (default)<br>\_4 = 0 (default)<br>\_5 = 0 (default) | dropped: List |
| **Assembly\_List** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0008 | \_0 = 0<br>\_1 = 1<br>\_2 = 2<br>\_3 = 3<br>\_4 = 4<br>\_5 = 5 | dropped: List |
| **Assembly\_List** | **UNUSED** '<u>\<status\></u>*New Node Graph\_1*' | \$0011 | \_0 \<= Addition\$0013<br>\_1 \<= Addition\$0013<br>\_2 \<= Addition\$0013<br>\_3 \<= Addition\$0013<br>\_4 \<= Addition\$0013<br>\_5 \<= Addition\$0013 | dropped: List |
| **Equal** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0007 | \_1 = undefined (default)<br>\_2 = undefined (default) | used: Result |
| **Equal** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0016 | \_1 = undefined (default)<br>\_2 = undefined (default) | used: Result |
| **Equal** | **UNUSED** '<u>\<creation\></u>*New Creation Status Node Graph*' | \$0017 | \_1 = undefined (default)<br>\_2 = undefined (default) | used: Result |
| **Get\_Entity\_Type\_List** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0011 | Count = 1 (default)<br>\_0 = *Enum*(No \| Default \| None) (default) | used: List |
| **Get\_Local\_Variable** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0005 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Local\_Variable** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0006 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Local\_Variable** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0007 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Local\_Variable** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0010 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0009 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0010 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0011 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0012 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0013 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0014 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0015 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0016 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*New Node Graph*' | \$0017 | Variable\_Name = "" (default) | used: Variable\_Value |
| **Get\_Ray\_Detection\_Result** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0002 | Detect\_Initiator\_Entity = null (default)<br>Launch\_Location = *Vec*(0, 0, 0) (default)<br>Launch\_Direction = *Vec*(0, 0, 0) (default)<br>Max\_Ray\_Length = 0.00 (default)<br>Faction\_Filter = *Enum*(No \| Default \| None) (default)<br>Entity\_Type\_Filter = \[\] (default)<br>Hit\_Layer\_Filter = \[\] (default) | dropped: On\_Hit\_Location, On\_Hit\_Entity |
| **Get\_Ray\_Detection\_Result** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0003 | Detect\_Initiator\_Entity = null (default)<br>Launch\_Location = *Vec*(0, 0, 0)<br>Launch\_Direction = *Vec*(1, 1, 1)<br>Max\_Ray\_Length = 2.00<br>Faction\_Filter = *Enum*(All)<br>Entity\_Type\_Filter = \[\] (default)<br>Hit\_Layer\_Filter = \[\] (default) | dropped: On\_Hit\_Location, On\_Hit\_Entity |
| **Get\_Ray\_Detection\_Result** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0009 | Detect\_Initiator\_Entity \<= Get\_Local\_Variable\$0005<br>Launch\_Location \<= Get\_Local\_Variable\$0006<br>Launch\_Direction \<= Get\_Local\_Variable\$0007<br>Max\_Ray\_Length \<= Get\_Local\_Variable\$0010<br>Faction\_Filter = *Enum*(Don't Find Target)<br>Entity\_Type\_Filter \<= Get\_Entity\_Type\_List\$0011<br>Hit\_Layer\_Filter \<= Get\_Ray\_Filter\_Type\_List\$0012 | dropped: On\_Hit\_Location, On\_Hit\_Entity |
| **Get\_Ray\_Filter\_Type\_List** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0012 | Count = 0 (default)<br>\_0 = *Enum*(No \| Default \| None) (default)<br>\_1 = *Enum*(No \| Default \| None) (default)<br>\_2 = *Enum*(No \| Default \| None) (default)<br>\_3 = *Enum*(No \| Default \| None) (default)<br>\_4 = *Enum*(No \| Default \| None) (default)<br>\_5 = *Enum*(No \| Default \| None) (default)<br>\_6 = *Enum*(No \| Default \| None) (default)<br>\_7 = *Enum*(No \| Default \| None) (default)<br>\_8 = *Enum*(No \| Default \| None) (default)<br>\_9 = *Enum*(No \| Default \| None) (default) | used: List |
| **Get\_Self\_Entity** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0015 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0016 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | **UNUSED** '<u>\<skill\></u>*New Character Skill Node Graph*' | \$0017 |   | dropped: Self\_Entity |
