# File `string_resolution.gil`

## Signal calls (0)

(none)

## Composite calls (7)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Gets** | '*Compose*' | \$0010 |   | used: Variable\_Value, Variable\_Value\_2, Variable\_Value\_3, Variable\_Value\_4, Variable\_Value\_5, Variable\_Value\_6, Variable\_Value\_7 |
| **Reads**\<"Initial"\> | '*Compose*' | \$0011 | in(0) \<= When\_Entity\_Is\_Created\$0004<br>in(1) \<= When\_Entity\_Is\_Created\$0004<br>in(2) \<= When\_Entity\_Is\_Created\$0004<br>in(3) \<= When\_Entity\_Is\_Created\$0004<br>in(4) \<= When\_Entity\_Is\_Created\$0004<br>in(5) \<= When\_Entity\_Is\_Created\$0004<br>in(6) \<= When\_Entity\_Is\_Created\$0004<br>Timer\_Name \<= Get\_Local\_Variable\$0002.Value<br>Timer\_Name\_2 \<= Get\_Local\_Variable\$0006.Value<br>Timer\_Name\_3 \<= Get\_Local\_Variable\$0009.Value<br>Timer\_Name\_4 \<= Get\_Local\_Variable\$0017.Value<br>Timer\_Name\_5 \<= Get\_Local\_Variable\$0012.Value<br>Timer\_Name\_6 \<= Get\_Local\_Variable\$0044.Value | out(0) =\> Settle\_Stage\$0007<br>out(1) =\> Settle\_Stage\$0007<br>out(2) =\> Settle\_Stage\$0007<br>out(3) =\> Settle\_Stage\$0007<br>out(4) =\> Settle\_Stage\$0007<br>out(5) =\> Settle\_Stage\$0007<br>out(6) =\> Settle\_Stage\$0007 |
| **Sets** | **UNUSED** '*Compose*' | \$0008 | Local\_Variable \<= Get\_Local\_Variable\$0012.Local\_Variable<br>Local\_Variable\_2 \<= Get\_Local\_Variable\$0009.Local\_Variable<br>Local\_Variable\_3 \<= Get\_Local\_Variable\$0017.Local\_Variable<br>Local\_Variable\_4 \<= Get\_Local\_Variable\$0017.Local\_Variable<br>Local\_Variable\_5 \<= Get\_Local\_Variable\$0044.Local\_Variable<br>Local\_Variable\_6 \<= Get\_Local\_Variable\$0044.Local\_Variable |   |
| **Test1**\<"A"\> | '*Custom*' | \$0012 | Str1 = "`A`"<br>Str2 = "`B`"<br>Int3 = 0 | out(0) =\> Send\_Signal\$0013 |
| **Test2**\<"C"\> | **UNUSED** '*Custom*' | \$0011 | in(0) \<= *void*<br>Condition = true<br>String = "`C`" | out(Yes) =\> Send\_Signal\$0013<br>out(No) =\> *void* |
| **Test4**\<"D"\> | **UNUSED** '*Custom*' | \$0019 | in(0) \<= Set\_Node\_Graph\_Variable\<"Var"\>\$0015<br>String \<= Get\_Node\_Graph\_Variable\<"Var"\>\$0016 | out(0) =\> Send\_Signal\$0013 |
| **Test5**\<"E"\> | **UNUSED** '*Custom*' | \$0025 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Variable\_Name = "`E`"<br>Variable\_Value = "`F`" | out(0) =\> Send\_Signal\$0013 |

## Event nodes (5)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Monitor\_Signal** | '<u>\<composite\></u>*Test1*' | \$0004 | out(0) =\> exit(0)<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| **When\_Entity\_Is\_Created** | '*Compose*' | \$0004 | out(0) =\> '*Reads*'\<"Initial"\>\$0011 in(0), '*Reads*'\<"Initial"\>\$0011 in(1), '*Reads*'\<"Initial"\>\$0011 in(2), '*Reads*'\<"Initial"\>\$0011 in(3), '*Reads*'\<"Initial"\>\$0011 in(4), '*Reads*'\<"Initial"\>\$0011 in(5), '*Reads*'\<"Initial"\>\$0011 in(6)<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID |
| **When\_Entity\_Is\_Created** | '*Source*' | \$0004 | out(0) =\> Stop\_Timer\<"Initial"\>\$0003, Stop\_Timer\$0005, Stop\_Timer\<"Const"\>\$0008, Stop\_Timer\<"Changed"\>\$0011, Stop\_Timer\$0014, Stop\_Timer\<"Agree"\>\$0016, Stop\_Timer\$0045<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID |
| **When\_Entity\_Is\_Destroyed** | '*Compose*' | \$0021 | out(0) =\> Pause\_Timer\<"Init"\>\$0022, Pause\_Timer\$0026, Pause\_Timer\$0027, Pause\_Timer\<"Change"\>\$0029, Pause\_Timer\$0033, Pause\_Timer\<"Correct"\>\$0035, Pause\_Timer\$0038<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Location, Orientation, Entity\_Type, Faction, Damage\_Source, Owner\_Entity, Custom\_Variable\_Component\_Snapshot |
| **When\_Entity\_Is\_Destroyed** | '*Source*' | \$0021 | out(0) =\> Pause\_Timer\<"Init"\>\$0022, Pause\_Timer\$0026, Pause\_Timer\$0027, Pause\_Timer\<"Change"\>\$0029, Pause\_Timer\$0033, Pause\_Timer\<"Correct"\>\$0035, Pause\_Timer\$0038<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Location, Orientation, Entity\_Type, Faction, Damage\_Source, Owner\_Entity, Custom\_Variable\_Component\_Snapshot |

## Execution node calls (85)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Break\_Loop** | '*Compose*' | \$0024 | in(0) \<= Pause\_Timer\<"Init"\>\$0022, Pause\_Timer\$0026, Pause\_Timer\$0027, Pause\_Timer\<"Change"\>\$0029, Pause\_Timer\$0033, Pause\_Timer\<"Correct"\>\$0035, Pause\_Timer\$0038 | out(0) =\> *void* |
| **Break\_Loop** | '*Source*' | \$0024 | in(0) \<= Pause\_Timer\<"Init"\>\$0022, Pause\_Timer\$0026, Pause\_Timer\$0027, Pause\_Timer\<"Change"\>\$0029, Pause\_Timer\$0033, Pause\_Timer\<"Correct"\>\$0035, Pause\_Timer\$0038 | out(0) =\> *void* |
| **Double\_Branch** | **UNUSED** '<u>\<composite\></u>*Test2*' | \$0009 | in(0) \<= Print\_String\$0006<br>Condition \<= In.Condition | out(Yes) =\> exit(Yes)<br>out(No) =\> exit(No) |
| **Forwarding\_Event** | **UNUSED** '*Mount\_1*' | \$0003 | in(0) \<= Resume\_Timer\<"Older"\>\$0002<br>Target\_Entity = null (default) | out(0) =\> *void* |
| **Forwarding\_Event** | **UNUSED** '*Mount\_2*' | \$0003 | in(0) \<= Resume\_Timer\<"Newer"\>\$0002<br>Target\_Entity = null (default) | out(0) =\> *void* |
| **Forwarding\_Event** | **UNUSED** '*Mount\_3*' | \$0003 | in(0) \<= Resume\_Timer\$0002<br>Target\_Entity = null (default) | out(0) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '*Badwired*' | \$0007 | in(0) \<= Stop\_Global\_Timer\$0001, Stop\_Global\_Timer\$0003<br>Control\_Expression = undefined (default)<br>valid\_pin\_list = undefined (default) | out(Default) =\> *void*<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Multiple\_Branches** | **UNUSED** '*Wired*' | \$0007 | in(0) \<= Stop\_Global\_Timer\<"Correct\_1"\>\$0001, Stop\_Global\_Timer\<"Correct\_2"\>\$0003<br>Control\_Expression = undefined (default)<br>valid\_pin\_list = undefined (default) | out(Default) =\> *void*<br>out(1) =\> *void*<br>out(2) =\> *void*<br>out(3) =\> *void*<br>out(4) =\> *void*<br>out(5) =\> *void*<br>out(6) =\> *void*<br>out(7) =\> *void*<br>out(8) =\> *void*<br>out(9) =\> *void*<br>out(10) =\> *void* |
| **Pause\_Timer** | '*Compose*' | \$0026 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= '*Gets*'\$0010.Variable\_Value | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer** | '*Compose*' | \$0027 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= '*Gets*'\$0010.Variable\_Value\_2 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer** | '*Compose*' | \$0033 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= '*Gets*'\$0010.Variable\_Value\_6 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer** | '*Compose*' | \$0038 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= '*Gets*'\$0010.Variable\_Value\_4 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer** | '*Source*' | \$0026 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"G\_Empty"\>\$0010 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer** | '*Source*' | \$0027 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"G\_Unknown"\>\$0025 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer** | '*Source*' | \$0033 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"G\_Disagree"\>\$0032 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer** | '*Source*' | \$0038 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"G\_Diff"\>\$0041 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer**\<"Change"\> | '*Compose*' | \$0029 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= '*Gets*'\$0010.Variable\_Value\_7 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer**\<"Change"\> | '*Source*' | \$0029 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"G\_Set"\>\$0030 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer**\<"Correct"\> | '*Compose*' | \$0035 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= '*Gets*'\$0010.Variable\_Value\_5 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer**\<"Correct"\> | '*Source*' | \$0035 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"G\_Same"\>\$0034 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer**\<"Init"\> | '*Compose*' | \$0022 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= '*Gets*'\$0010.Variable\_Value\_3 | out(0) =\> Break\_Loop\$0024 |
| **Pause\_Timer**\<"Init"\> | '*Source*' | \$0022 | in(0) \<= When\_Entity\_Is\_Destroyed\$0021<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"G\_Const"\>\$0023 | out(0) =\> Break\_Loop\$0024 |
| **Print\_String** | **UNUSED** '*Chain*' | \$0005 | in(0) \<= Start\_Timer\<"Name"\>\$0003<br>String = "" (default) | out(0) =\> *void* |
| **Print\_String** | **UNUSED** '<u>\<composite\></u>*Test2*' | \$0006 | in(0) \<= entry(0)<br>String \<= In.String | out(0) =\> Double\_Branch\$0009 |
| **Print\_String** | **UNUSED** '<u>\<composite\></u>*Test4*' | \$0014 | in(0) \<= entry(0)<br>String \<= In.String | out(0) =\> exit(0) |
| **Resume\_Timer** | **UNUSED** '*Mount\_3*' | \$0002 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"G\_Over"\>\$0001 | out(0) =\> Forwarding\_Event\$0003 |
| **Resume\_Timer**\<"Newer"\> | **UNUSED** '*Mount\_2*' | \$0002 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"G\_Over"\>\$0001 | out(0) =\> Forwarding\_Event\$0003 |
| **Resume\_Timer**\<"Older"\> | **UNUSED** '*Mount\_1*' | \$0002 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"G\_Over"\>\$0001 | out(0) =\> Forwarding\_Event\$0003 |
| **Send\_Signal** | '*Custom*' | \$0013 | in(0) \<= '*Test2*'\<"C"\>\$0011 out(Yes), '*Test1*'\<"A"\>\$0012, '*Test4*'\<"D"\>\$0019, '*Test5*'\<"E"\>\$0025 | out(0) =\> *void* |
| **Set\_Custom\_Variable** | **UNUSED** '<u>\<composite\></u>*Test5*' | \$0023 | in(0) \<= entry(0)<br>Target\_Entity \<= In.Target\_Entity<br>Variable\_Name \<= In.Variable\_Name<br>Variable\_Value \<= In.Variable\_Value<br>Trigger\_Event \<= Equal\$0002 | out(0) =\> exit(0) |
| **Set\_Local\_Variable** | **UNUSED** '*Badwired*' | \$0010 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0009.Local\_Variable<br>Value \<= Get\_Corresponding\_Value\_From\_List\$0016 | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Badwired*' | \$0014 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0013.Local\_Variable<br>Value \<= Get\_Corresponding\_Value\_From\_List\$0017 | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Chain*' | \$0001 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0009.Local\_Variable<br>Value \<= Get\_Local\_Variable\$0002.Value | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Chain*' | \$0018 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0017.Local\_Variable<br>Value \<= Get\_Local\_Variable\$0009.Value | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Chain*' | \$0019 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0017.Local\_Variable<br>Value = "`Name`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0001 | in(0) \<= *void*<br>Local\_Variable \<= In.Local\_Variable\_2<br>Value = "`Changed`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0013 | in(0) \<= *void*<br>Local\_Variable \<= In.Local\_Variable<br>Value = "`Dst`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0018 | in(0) \<= *void*<br>Local\_Variable \<= In.Local\_Variable\_4<br>Value = "`Agree`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0019 | in(0) \<= *void*<br>Local\_Variable \<= In.Local\_Variable\_3<br>Value = "`Agree`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0042 | in(0) \<= *void*<br>Local\_Variable \<= In.Local\_Variable\_5<br>Value = "`New`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0043 | in(0) \<= *void*<br>Local\_Variable \<= In.Local\_Variable\_6<br>Value = "`Old`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Source*' | \$0001 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0009.Local\_Variable<br>Value = "`Changed`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Source*' | \$0013 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0012.Local\_Variable<br>Value = "`Dst`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Source*' | \$0018 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0017.Local\_Variable<br>Value = "`Agree`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Source*' | \$0019 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0017.Local\_Variable<br>Value = "`Agree`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Source*' | \$0042 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0044.Local\_Variable<br>Value = "`New`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Source*' | \$0043 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0044.Local\_Variable<br>Value = "`Old`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Wired*' | \$0010 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0009.Local\_Variable<br>Value = "`Var_1`" | out(0) =\> *void* |
| **Set\_Local\_Variable** | **UNUSED** '*Wired*' | \$0014 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0013.Local\_Variable<br>Value = "`Var_2`" | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable** | **UNUSED** '*Badwired*' | \$0011 | in(0) \<= *void*<br>Variable\_Name \<= Get\_Local\_Variable\$0012.Value<br>Variable\_Value = "`Correct_2`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Diff"\> | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0039 | in(0) \<= *void*<br>Variable\_Name = "`G_Diff`"<br>Variable\_Value = "`2`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Diff"\> | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0040 | in(0) \<= *void*<br>Variable\_Name = "`G_Diff`"<br>Variable\_Value = "`1`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Diff"\> | **UNUSED** '*Source*' | \$0039 | in(0) \<= *void*<br>Variable\_Name = "`G_Diff`"<br>Variable\_Value = "`2`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Diff"\> | **UNUSED** '*Source*' | \$0040 | in(0) \<= *void*<br>Variable\_Name = "`G_Diff`"<br>Variable\_Value = "`1`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Disagree"\> | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0031 | in(0) \<= *void*<br>Variable\_Name = "`G_Disagree`"<br>Variable\_Value = "`Two`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Disagree"\> | **UNUSED** '*Source*' | \$0031 | in(0) \<= *void*<br>Variable\_Name = "`G_Disagree`"<br>Variable\_Value = "`Two`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Same"\> | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0036 | in(0) \<= *void*<br>Variable\_Name = "`G_Same`"<br>Variable\_Value = "`Correct`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Same"\> | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0037 | in(0) \<= *void*<br>Variable\_Name = "`G_Same`"<br>Variable\_Value = "`Correct`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Same"\> | **UNUSED** '*Source*' | \$0036 | in(0) \<= *void*<br>Variable\_Name = "`G_Same`"<br>Variable\_Value = "`Correct`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Same"\> | **UNUSED** '*Source*' | \$0037 | in(0) \<= *void*<br>Variable\_Name = "`G_Same`"<br>Variable\_Value = "`Correct`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Set"\> | **UNUSED** '<u>\<composite\></u>*Sets*' | \$0028 | in(0) \<= *void*<br>Variable\_Name = "`G_Set`"<br>Variable\_Value = "`Change`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"G\_Set"\> | **UNUSED** '*Source*' | \$0028 | in(0) \<= *void*<br>Variable\_Name = "`G_Set`"<br>Variable\_Value = "`Change`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"Var"\> | **UNUSED** '*Custom*' | \$0015 | in(0) \<= *void*<br>Variable\_Name \<= Get\_Local\_Variable\$0017.Value<br>Variable\_Value = "`D`"<br>Trigger\_Event = true (default) | out(0) =\> '*Test4*'\<"D"\>\$0019 |
| **Set\_Node\_Graph\_Variable**\<"Var\_2"\> | **UNUSED** '*Wired*' | \$0011 | in(0) \<= *void*<br>Variable\_Name \<= Get\_Local\_Variable\$0012.Value<br>Variable\_Value = "`Correct_2`"<br>Trigger\_Event = false | out(0) =\> *void* |
| **Settle\_Stage** | '*Compose*' | \$0007 | in(0) \<= '*Reads*'\<"Initial"\>\$0011 out(0), '*Reads*'\<"Initial"\>\$0011 out(1), '*Reads*'\<"Initial"\>\$0011 out(2), '*Reads*'\<"Initial"\>\$0011 out(3), '*Reads*'\<"Initial"\>\$0011 out(4), '*Reads*'\<"Initial"\>\$0011 out(5), '*Reads*'\<"Initial"\>\$0011 out(6)<br>Success = false (default) | out(0) =\> *void* |
| **Settle\_Stage** | '*Source*' | \$0007 | in(0) \<= Stop\_Timer\<"Initial"\>\$0003, Stop\_Timer\$0005, Stop\_Timer\<"Const"\>\$0008, Stop\_Timer\<"Changed"\>\$0011, Stop\_Timer\$0014, Stop\_Timer\<"Agree"\>\$0016, Stop\_Timer\$0045<br>Success = false (default) | out(0) =\> *void* |
| **Start\_Timer**\<"Name"\> | **UNUSED** '*Chain*' | \$0003 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Local\_Variable\$0017.Value<br>Loop = false (default)<br>Timer\_Sequence = undefined (default) | out(0) =\> Print\_String\$0005 |
| **Stop\_Global\_Timer** | **UNUSED** '*Badwired*' | \$0001 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\$0002 | out(0) =\> Multiple\_Branches\$0007 |
| **Stop\_Global\_Timer** | **UNUSED** '*Badwired*' | \$0003 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"Var\_2"\>\$0004 | out(0) =\> Multiple\_Branches\$0007 |
| **Stop\_Global\_Timer**\<"Correct\_1"\> | **UNUSED** '*Wired*' | \$0001 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"Var\_1"\>\$0002 | out(0) =\> Multiple\_Branches\$0007 |
| **Stop\_Global\_Timer**\<"Correct\_2"\> | **UNUSED** '*Wired*' | \$0003 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"Var\_2"\>\$0004 | out(0) =\> Multiple\_Branches\$0007 |
| **Stop\_Timer** | '<u>\<composite\></u>*Reads*' | \$0003 | in(0) \<= entry(3)<br>Target\_Entity = null (default)<br>Timer\_Name \<= In.Timer\_Name | out(0) =\> exit(1) |
| **Stop\_Timer** | '<u>\<composite\></u>*Reads*' | \$0005 | in(0) \<= entry(6)<br>Target\_Entity = null (default)<br>Timer\_Name \<= In.Timer\_Name\_2 | out(0) =\> exit(3) |
| **Stop\_Timer** | '<u>\<composite\></u>*Reads*' | \$0011 | in(0) \<= entry(4)<br>Target\_Entity = null (default)<br>Timer\_Name \<= In.Timer\_Name\_3 | out(0) =\> exit(0) |
| **Stop\_Timer** | '<u>\<composite\></u>*Reads*' | \$0014 | in(0) \<= entry(2)<br>Target\_Entity = null (default)<br>Timer\_Name \<= In.Timer\_Name\_5 | out(0) =\> exit(4) |
| **Stop\_Timer** | '<u>\<composite\></u>*Reads*' | \$0016 | in(0) \<= entry(1)<br>Target\_Entity = null (default)<br>Timer\_Name \<= In.Timer\_Name\_4 | out(0) =\> exit(2) |
| **Stop\_Timer** | '<u>\<composite\></u>*Reads*' | \$0045 | in(0) \<= entry(0)<br>Target\_Entity = null (default)<br>Timer\_Name \<= In.Timer\_Name\_6 | out(0) =\> exit(6) |
| **Stop\_Timer** | '*Source*' | \$0005 | in(0) \<= When\_Entity\_Is\_Created\$0004<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Local\_Variable\$0006.Value | out(0) =\> Settle\_Stage\$0007 |
| **Stop\_Timer** | '*Source*' | \$0014 | in(0) \<= When\_Entity\_Is\_Created\$0004<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Local\_Variable\$0012.Value | out(0) =\> Settle\_Stage\$0007 |
| **Stop\_Timer** | '*Source*' | \$0045 | in(0) \<= When\_Entity\_Is\_Created\$0004<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Local\_Variable\$0044.Value | out(0) =\> Settle\_Stage\$0007 |
| **Stop\_Timer**\<"Agree"\> | '*Source*' | \$0016 | in(0) \<= When\_Entity\_Is\_Created\$0004<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Local\_Variable\$0017.Value | out(0) =\> Settle\_Stage\$0007 |
| **Stop\_Timer**\<"Changed"\> | '*Source*' | \$0011 | in(0) \<= When\_Entity\_Is\_Created\$0004<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Local\_Variable\$0009.Value | out(0) =\> Settle\_Stage\$0007 |
| **Stop\_Timer**\<"Const"\> | '<u>\<composite\></u>*Reads*' | \$0008 | in(0) \<= entry(5)<br>Target\_Entity = null (default)<br>Timer\_Name = "`Const`" | out(0) =\> exit(5) |
| **Stop\_Timer**\<"Const"\> | '*Source*' | \$0008 | in(0) \<= When\_Entity\_Is\_Created\$0004<br>Target\_Entity = null (default)<br>Timer\_Name = "`Const`" | out(0) =\> Settle\_Stage\$0007 |
| **Stop\_Timer**\<"Initial"\> | '*Source*' | \$0003 | in(0) \<= When\_Entity\_Is\_Created\$0004<br>Target\_Entity = null (default)<br>Timer\_Name \<= Get\_Local\_Variable\$0002.Value | out(0) =\> Settle\_Stage\$0007 |

## Data node reads (55)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **\_3D\_Vector\_Modulo\_Operation\_\_sic\_\_Magnitude** | **UNUSED** '<u>\<composite\></u>*Test5*' | \$0001 | \_3D\_Vector \<= \_3D\_Vector\_Zoom\_\_sic\_\_Scaling\$0020 | used: Result |
| **\_3D\_Vector\_Zoom\_\_sic\_\_Scaling** | **UNUSED** '<u>\<composite\></u>*Test5*' | \$0020 | \_3D\_Vector = *Vec*(1, 1, 1)<br>Zoom\_Multiplier = 2.00 | used: Result |
| **Assembly\_List** | **UNUSED** '*Badwired*' | \$0015 | \_0 = "`Var_1`"<br>\_1 = "`Var_2`" | used: List |
| **Equal** | **UNUSED** '<u>\<composite\></u>*Test5*' | \$0002 | Input\_1 \<= \_3D\_Vector\_Modulo\_Operation\_\_sic\_\_Magnitude\$0001<br>Input\_2 = 0.00 | used: Result |
| **Get\_Corresponding\_Value\_From\_List** | **UNUSED** '*Badwired*' | \$0016 | List \<= Assembly\_List\$0015<br>ID = 0 | used: Value |
| **Get\_Corresponding\_Value\_From\_List** | **UNUSED** '*Badwired*' | \$0017 | List \<= Assembly\_List\$0015<br>ID = 1 | used: Value |
| **Get\_Local\_Variable** | **UNUSED** '*Badwired*' | \$0008 | Initial\_Value \<= Get\_Local\_Variable\$0009.Value | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | **UNUSED** '*Badwired*' | \$0009 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | **UNUSED** '*Badwired*' | \$0012 | Initial\_Value \<= Get\_Local\_Variable\$0013.Value | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | **UNUSED** '*Badwired*' | \$0013 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | **UNUSED** '*Chain*' | \$0002 | Initial\_Value = "`Name`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | **UNUSED** '*Chain*' | \$0009 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | **UNUSED** '*Chain*' | \$0017 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | '*Compose*' | \$0002 | Initial\_Value = "`Initial`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*Compose*' | \$0006 | Initial\_Value = "" (default) | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*Compose*' | \$0009 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | '*Compose*' | \$0012 | Initial\_Value = "`Src`" | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | '*Compose*' | \$0017 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | '*Compose*' | \$0044 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | **UNUSED** '*Custom*' | \$0017 | Initial\_Value = "`Var`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*Source*' | \$0002 | Initial\_Value = "`Initial`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*Source*' | \$0006 | Initial\_Value = "" (default) | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*Source*' | \$0009 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | '*Source*' | \$0012 | Initial\_Value = "`Src`" | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | '*Source*' | \$0017 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | '*Source*' | \$0044 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | **UNUSED** '<u>\<composite\></u>*Test1*' | \$0001 | Initial\_Value \<= In.Str1 | dropped: Local\_Variable, Value |
| **Get\_Local\_Variable** | **UNUSED** '<u>\<composite\></u>*Test1*' | \$0002 | Initial\_Value \<= In.Str2 | dropped: Local\_Variable, Value |
| **Get\_Local\_Variable** | **UNUSED** '<u>\<composite\></u>*Test1*' | \$0003 | Initial\_Value \<= In.Int3 | dropped: Local\_Variable, Value |
| **Get\_Local\_Variable** | **UNUSED** '*Wired*' | \$0008 | Initial\_Value \<= Get\_Local\_Variable\$0009.Value | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | **UNUSED** '*Wired*' | \$0009 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | **UNUSED** '*Wired*' | \$0012 | Initial\_Value \<= Get\_Local\_Variable\$0013.Value | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | **UNUSED** '*Wired*' | \$0013 | Initial\_Value = "" (default) | used: Local\_Variable, Value |
| **Get\_Node\_Graph\_Variable** | **UNUSED** '*Badwired*' | \$0002 | Variable\_Name \<= Get\_Local\_Variable\$0008.Value | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Const"\> | '<u>\<composite\></u>*Gets*' | \$0023 | Variable\_Name = "`G_Const`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Const"\> | '*Source*' | \$0023 | Variable\_Name = "`G_Const`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Diff"\> | '<u>\<composite\></u>*Gets*' | \$0041 | Variable\_Name = "`G_Diff`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Diff"\> | '*Source*' | \$0041 | Variable\_Name = "`G_Diff`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Disagree"\> | '<u>\<composite\></u>*Gets*' | \$0032 | Variable\_Name = "`G_Disagree`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Disagree"\> | '*Source*' | \$0032 | Variable\_Name = "`G_Disagree`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Empty"\> | '<u>\<composite\></u>*Gets*' | \$0001 | Variable\_Name = "`G_Empty`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Empty"\> | '*Source*' | \$0010 | Variable\_Name = "`G_Empty`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Over"\> | **UNUSED** '*Mount\_1*' | \$0001 | Variable\_Name = "`G_Over`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Over"\> | **UNUSED** '*Mount\_2*' | \$0001 | Variable\_Name = "`G_Over`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Over"\> | **UNUSED** '*Mount\_3*' | \$0001 | Variable\_Name = "`G_Over`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Same"\> | '<u>\<composite\></u>*Gets*' | \$0034 | Variable\_Name = "`G_Same`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Same"\> | '*Source*' | \$0034 | Variable\_Name = "`G_Same`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Set"\> | '<u>\<composite\></u>*Gets*' | \$0030 | Variable\_Name = "`G_Set`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Set"\> | '*Source*' | \$0030 | Variable\_Name = "`G_Set`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Unknown"\> | '<u>\<composite\></u>*Gets*' | \$0025 | Variable\_Name = "`G_Unknown`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"G\_Unknown"\> | '*Source*' | \$0025 | Variable\_Name = "`G_Unknown`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"Var"\> | **UNUSED** '*Custom*' | \$0016 | Variable\_Name \<= Get\_Local\_Variable\$0017.Value | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"Var\_1"\> | **UNUSED** '*Wired*' | \$0002 | Variable\_Name \<= Get\_Local\_Variable\$0008.Value | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"Var\_2"\> | **UNUSED** '*Badwired*' | \$0004 | Variable\_Name = "`Var_2`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"Var\_2"\> | **UNUSED** '*Wired*' | \$0004 | Variable\_Name = "`Var_2`" | used: Variable\_Value |

# File `test_All_Static.gia`

## Signal calls (4)

| Role | Signal | Graph | Node ID | Pins |
| --- | --- | --- | --- | --- |
| send | **Static\_1** | '*All\_Static*' | \$0030 |   |
| listen | **Static\_1** | '*All\_Static*' | \$0027 | dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| send | **Static\_2** | '*All\_Static*' | \$0029 |   |
| listen | **Static\_2** | '*All\_Static*' | \$0028 | dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |

## Composite calls (0)

(none)

## Event nodes (6)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Monitor\_Signal**\<"Static\_1"\> | '*All\_Static*' | \$0027 | out(0) =\> Send\_Signal\<"Static\_2"\>\$0029<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| **Monitor\_Signal**\<"Static\_2"\> | '*All\_Static*' | \$0028 | out(0) =\> Send\_Signal\<"Static\_1"\>\$0030<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| **When\_Custom\_Variable\_Changes** | '*All\_Static*' | \$0001 | out(0) =\> Multiple\_Branches\$0002<br>used: Event\_Source\_Entity, Variable\_Name<br>dropped: Event\_Source\_GUID, Pre\_Change\_Value, Post\_Change\_Value |
| **When\_Global\_Timer\_Is\_Triggered** | '*All\_Static*' | \$0014 | out(0) =\> Multiple\_Branches\$0011<br>used: Event\_Source\_Entity, Timer\_Name<br>dropped: Event\_Source\_GUID |
| **When\_Node\_Graph\_Variable\_Changes** | '*All\_Static*' | \$0004 | out(0) =\> Multiple\_Branches\$0007<br>used: Variable\_Name<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Pre\_Change\_Value, Post\_Change\_Value |
| **When\_Timer\_Is\_Triggered** | '*All\_Static*' | \$0006 | out(0) =\> Multiple\_Branches\$0010<br>used: Event\_Source\_Entity, Timer\_Name<br>dropped: Event\_Source\_GUID, Timer\_Sequence\_ID, Number\_of\_Loops, context\_GUID |

## Execution node calls (14)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Multiple\_Branches** | '*All\_Static*' | \$0002 | in(0) \<= When\_Custom\_Variable\_Changes\$0001<br>Control\_Expression \<= When\_Custom\_Variable\_Changes\$0001.Variable\_Name | out(Default) =\> *void*<br>out(Static\_Var) =\> Set\_Custom\_Variable\<"Static\_Var"\>\$0037 |
| **Multiple\_Branches** | '*All\_Static*' | \$0007 | in(0) \<= When\_Node\_Graph\_Variable\_Changes\$0004<br>Control\_Expression \<= When\_Node\_Graph\_Variable\_Changes\$0004.Variable\_Name | out(Default) =\> *void*<br>out(Static\_Graph) =\> Set\_Node\_Graph\_Variable\<"Static\_Graph"\>\$0041 |
| **Multiple\_Branches** | '*All\_Static*' | \$0010 | in(0) \<= When\_Timer\_Is\_Triggered\$0006<br>Control\_Expression \<= When\_Timer\_Is\_Triggered\$0006.Timer\_Name | out(Default) =\> *void*<br>out(Static\_Timer) =\> Start\_Timer\<"Static\_Timer"\>\$0034 |
| **Multiple\_Branches** | '*All\_Static*' | \$0011 | in(0) \<= When\_Global\_Timer\_Is\_Triggered\$0014<br>Control\_Expression \<= When\_Global\_Timer\_Is\_Triggered\$0014.Timer\_Name | out(Default) =\> *void*<br>out(Static\_Global) =\> Start\_Global\_Timer\<"Static\_Global"\>\$0031 |
| **Send\_Signal**\<"Static\_1"\> | '*All\_Static*' | \$0030 | in(0) \<= Monitor\_Signal\<"Static\_2"\>\$0028 | out(0) =\> *void* |
| **Send\_Signal**\<"Static\_2"\> | '*All\_Static*' | \$0029 | in(0) \<= Monitor\_Signal\<"Static\_1"\>\$0027 | out(0) =\> *void* |
| **Set\_Custom\_Variable**\<"Static\_Var"\> | '*All\_Static*' | \$0037 | in(0) \<= Multiple\_Branches\$0002 out(Static\_Var)<br>Target\_Entity \<= When\_Custom\_Variable\_Changes\$0001.Event\_Source\_Entity<br>Variable\_Name = "`Static_Var`"<br>Variable\_Value = 0.00<br>Trigger\_Event = true (default) | out(0) =\> Set\_Custom\_Variable\<"Static\_Var"\>\$0038 |
| **Set\_Custom\_Variable**\<"Static\_Var"\> | '*All\_Static*' | \$0038 | in(0) \<= Set\_Custom\_Variable\<"Static\_Var"\>\$0037<br>Target\_Entity \<= When\_Custom\_Variable\_Changes\$0001.Event\_Source\_Entity<br>Variable\_Name \<= Get\_Local\_Variable\$0039.Value<br>Variable\_Value \<= Get\_Custom\_Variable\<"Static\_Var"\>\$0040<br>Trigger\_Event = false | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"Static\_Graph"\> | '*All\_Static*' | \$0041 | in(0) \<= Multiple\_Branches\$0007 out(Static\_Graph)<br>Variable\_Name = "`Static_Graph`"<br>Variable\_Value = undefined (default)<br>Trigger\_Event = true (default) | out(0) =\> Set\_Node\_Graph\_Variable\<"Static\_Graph"\>\$0042 |
| **Set\_Node\_Graph\_Variable**\<"Static\_Graph"\> | '*All\_Static*' | \$0042 | in(0) \<= Set\_Node\_Graph\_Variable\<"Static\_Graph"\>\$0041<br>Variable\_Name \<= Get\_Local\_Variable\$0043.Value<br>Variable\_Value \<= Get\_Node\_Graph\_Variable\<"Static\_Graph"\>\$0044<br>Trigger\_Event = false | out(0) =\> *void* |
| **Start\_Global\_Timer**\<"Static\_Global"\> | '*All\_Static*' | \$0031 | in(0) \<= Multiple\_Branches\$0011 out(Static\_Global)<br>Target\_Entity \<= When\_Global\_Timer\_Is\_Triggered\$0014.Event\_Source\_Entity<br>Timer\_Name = "`Static_Global`" | out(0) =\> Stop\_Global\_Timer\<"Static\_Global"\>\$0032 |
| **Start\_Timer**\<"Static\_Timer"\> | '*All\_Static*' | \$0034 | in(0) \<= Multiple\_Branches\$0010 out(Static\_Timer)<br>Target\_Entity \<= When\_Timer\_Is\_Triggered\$0006.Event\_Source\_Entity<br>Timer\_Name = "`Static_Timer`"<br>Loop = false<br>Timer\_Sequence = undefined (default) | out(0) =\> Stop\_Timer\<"Static\_Timer"\>\$0035 |
| **Stop\_Global\_Timer**\<"Static\_Global"\> | '*All\_Static*' | \$0032 | in(0) \<= Start\_Global\_Timer\<"Static\_Global"\>\$0031<br>Target\_Entity \<= When\_Global\_Timer\_Is\_Triggered\$0014.Event\_Source\_Entity<br>Timer\_Name \<= Get\_Local\_Variable\$0033.Value | out(0) =\> *void* |
| **Stop\_Timer**\<"Static\_Timer"\> | '*All\_Static*' | \$0035 | in(0) \<= Start\_Timer\<"Static\_Timer"\>\$0034<br>Target\_Entity \<= When\_Timer\_Is\_Triggered\$0006.Event\_Source\_Entity<br>Timer\_Name \<= Get\_Local\_Variable\$0036.Value | out(0) =\> *void* |

## Data node reads (6)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Get\_Custom\_Variable**\<"Static\_Var"\> | '*All\_Static*' | \$0040 | Target\_Entity \<= When\_Custom\_Variable\_Changes\$0001.Event\_Source\_Entity<br>Variable\_Name \<= Get\_Local\_Variable\$0039.Value | used: Variable\_Value |
| **Get\_Local\_Variable** | '*All\_Static*' | \$0033 | Initial\_Value = "`Static_Global`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*All\_Static*' | \$0036 | Initial\_Value = "`Static_Timer`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*All\_Static*' | \$0039 | Initial\_Value = "`Static_Var`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*All\_Static*' | \$0043 | Initial\_Value = "`Static_Graph`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Node\_Graph\_Variable**\<"Static\_Graph"\> | '*All\_Static*' | \$0044 | Variable\_Name \<= Get\_Local\_Variable\$0043.Value | used: Variable\_Value |

# File `test_resolution.gia`

## Signal calls (0)

(none)

## Composite calls (9)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Create Composite Node** | '<u>\<composite\></u>*Create Composite Node(1)*' | \$0032 | x \<= In.yy | used: y |
| **Create Composite Node** | '*Dynamic*' | \$0024 | x \<= Get\_Custom\_Variable\<"test"\>\$0023 | used: y |
| **Create Composite Node**\<"gvar4"\> | '*Dynamic*' | \$0031 | x \<= '*Create Composite Node(1)*'\<"gvar4"\>\$0035 | used: y |
| **Create Composite Node**\<"gvar4"\> | '*Static*' | \$0031 | x \<= '*Create Composite Node(1)*'\<"gvar4"\>\$0035 | used: y |
| **Create Composite Node**\<"test2"\> | **UNUSED** '*Indirect*' | \$0004 | x = "`test2`" | used: y |
| **Create Composite Node**\<"tm"\> | '*Static*' | \$0024 | x \<= Get\_Local\_Variable\$0025.Value | used: y |
| **Create Composite Node(1)**\<"gvar4"\> | '*Dynamic*' | \$0035 | yy = "`gvar4`" | used: yy |
| **Create Composite Node(1)**\<"gvar4"\> | '*Static*' | \$0035 | yy = "`gvar4`" | used: yy |
| **Create Composite Node(1)**\<"test3"\> | **UNUSED** '*Indirect*' | \$0006 | yy \<= Get\_Local\_Variable\$0007.Value | used: yy |

## Event nodes (8)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Custom\_Variable\_Changes** | '*Dynamic*' | \$0001 | out(0) =\> Multiple\_Branches\$0005<br>used: Variable\_Name<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Pre\_Change\_Value, Post\_Change\_Value |
| **When\_Custom\_Variable\_Changes** | '*Static*' | \$0001 | out(0) =\> Multiple\_Branches\$0005<br>used: Variable\_Name<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Pre\_Change\_Value, Post\_Change\_Value |
| **When\_Global\_Timer\_Is\_Triggered** | '*Dynamic*' | \$0004 | out(0) =\> Settle\_Stage\$0022<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Timer\_Name |
| **When\_Global\_Timer\_Is\_Triggered** | '*Static*' | \$0004 | out(0) =\> *void*<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Timer\_Name |
| **When\_Node\_Graph\_Variable\_Changes** | '*Dynamic*' | \$0002 | out(0) =\> Double\_Branch\$0008<br>used: Variable\_Name, Post\_Change\_Value<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Pre\_Change\_Value |
| **When\_Node\_Graph\_Variable\_Changes** | '*Static*' | \$0002 | out(0) =\> Double\_Branch\$0008<br>used: Variable\_Name<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Pre\_Change\_Value, Post\_Change\_Value |
| **When\_Timer\_Is\_Triggered** | '*Dynamic*' | \$0003 | out(0) =\> Double\_Branch\$0019<br>used: Event\_Source\_Entity, Timer\_Name<br>dropped: Event\_Source\_GUID, Timer\_Sequence\_ID, Number\_of\_Loops, context\_GUID |
| **When\_Timer\_Is\_Triggered** | '*Static*' | \$0003 | out(0) =\> Double\_Branch\$0019<br>used: Timer\_Name<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Timer\_Sequence\_ID, Number\_of\_Loops, context\_GUID |

## Execution node calls (27)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Double\_Branch** | '*Dynamic*' | \$0008 | in(0) \<= When\_Node\_Graph\_Variable\_Changes\$0002<br>Condition \<= Equal\$0009 | out(Yes) =\> Settle\_Stage\$0010<br>out(No) =\> Double\_Branch\$0011 |
| **Double\_Branch** | '*Dynamic*' | \$0011 | in(0) \<= Double\_Branch\$0008 out(No)<br>Condition \<= Equal\$0012 | out(Yes) =\> *void*<br>out(No) =\> Multiple\_Branches\$0014 |
| **Double\_Branch** | '*Dynamic*' | \$0015 | in(0) \<= Multiple\_Branches\$0014<br>Condition \<= Equal\$0016 | out(Yes) =\> Settle\_Stage\$0028<br>out(No) =\> Double\_Branch\$0029 |
| **Double\_Branch** | '*Dynamic*' | \$0019 | in(0) \<= When\_Timer\_Is\_Triggered\$0003<br>Condition \<= Equal\$0020 | out(Yes) =\> Settle\_Stage\$0026<br>out(No) =\> *void* |
| **Double\_Branch** | '*Dynamic*' | \$0029 | in(0) \<= Double\_Branch\$0015 out(No)<br>Condition \<= Equal\$0030 | out(Yes) =\> *void*<br>out(No) =\> *void* |
| **Double\_Branch** | '*Static*' | \$0008 | in(0) \<= When\_Node\_Graph\_Variable\_Changes\$0002<br>Condition \<= Equal\$0009 | out(Yes) =\> Settle\_Stage\$0010<br>out(No) =\> Double\_Branch\$0011 |
| **Double\_Branch** | '*Static*' | \$0011 | in(0) \<= Double\_Branch\$0008 out(No)<br>Condition \<= Equal\$0012 | out(Yes) =\> *void*<br>out(No) =\> Multiple\_Branches\$0014 |
| **Double\_Branch** | '*Static*' | \$0015 | in(0) \<= Multiple\_Branches\$0014<br>Condition \<= Equal\$0016 | out(Yes) =\> Settle\_Stage\$0028<br>out(No) =\> Double\_Branch\$0029 |
| **Double\_Branch** | '*Static*' | \$0019 | in(0) \<= When\_Timer\_Is\_Triggered\$0003<br>Condition \<= Equal\$0020 | out(Yes) =\> Settle\_Stage\$0026<br>out(No) =\> *void* |
| **Double\_Branch** | '*Static*' | \$0029 | in(0) \<= Double\_Branch\$0015 out(No)<br>Condition \<= Equal\$0030 | out(Yes) =\> *void*<br>out(No) =\> *void* |
| **Multiple\_Branches** | '*Dynamic*' | \$0005 | in(0) \<= When\_Custom\_Variable\_Changes\$0001<br>Control\_Expression \<= When\_Custom\_Variable\_Changes\$0001.Variable\_Name | out(Default) =\> Multiple\_Branches\$0007<br>out(var1) =\> *void*<br>out(var2) =\> Settle\_Stage\$0006 |
| **Multiple\_Branches** | '*Dynamic*' | \$0007 | in(0) \<= Multiple\_Branches\$0005 out(Default)<br>Control\_Expression \<= When\_Custom\_Variable\_Changes\$0001.Variable\_Name | out(Default) =\> Settle\_Stage\$0021<br>out(var3) =\> *void* |
| **Multiple\_Branches** | '*Dynamic*' | \$0014 | in(0) \<= Double\_Branch\$0011 out(No)<br>Control\_Expression \<= When\_Node\_Graph\_Variable\_Changes\$0002.Variable\_Name | out(Default) =\> Double\_Branch\$0015 |
| **Multiple\_Branches** | '*Static*' | \$0005 | in(0) \<= When\_Custom\_Variable\_Changes\$0001<br>Control\_Expression \<= When\_Custom\_Variable\_Changes\$0001.Variable\_Name | out(Default) =\> Multiple\_Branches\$0007<br>out(var1) =\> *void*<br>out(var2) =\> Settle\_Stage\$0006 |
| **Multiple\_Branches** | '*Static*' | \$0007 | in(0) \<= Multiple\_Branches\$0005 out(Default)<br>Control\_Expression \<= When\_Custom\_Variable\_Changes\$0001.Variable\_Name | out(Default) =\> *void*<br>out(var3) =\> *void* |
| **Multiple\_Branches** | '*Static*' | \$0014 | in(0) \<= Double\_Branch\$0011 out(No)<br>Control\_Expression \<= When\_Node\_Graph\_Variable\_Changes\$0002.Variable\_Name | out(Default) =\> Double\_Branch\$0015 |
| **Settle\_Stage** | '*Dynamic*' | \$0006 | in(0) \<= Multiple\_Branches\$0005 out(var2)<br>Success = false (default) | out(0) =\> *void* |
| **Settle\_Stage** | '*Dynamic*' | \$0010 | in(0) \<= Double\_Branch\$0008 out(Yes)<br>Success = false (default) | out(0) =\> *void* |
| **Settle\_Stage** | '*Dynamic*' | \$0021 | in(0) \<= Multiple\_Branches\$0007 out(Default)<br>Success = false (default) | out(0) =\> *void* |
| **Settle\_Stage** | '*Dynamic*' | \$0022 | in(0) \<= When\_Global\_Timer\_Is\_Triggered\$0004<br>Success = false (default) | out(0) =\> *void* |
| **Settle\_Stage** | '*Dynamic*' | \$0026 | in(0) \<= Double\_Branch\$0019 out(Yes)<br>Success = false (default) | out(0) =\> *void* |
| **Settle\_Stage** | '*Dynamic*' | \$0028 | in(0) \<= Double\_Branch\$0015 out(Yes)<br>Success = false (default) | out(0) =\> *void* |
| **Settle\_Stage** | '*Static*' | \$0006 | in(0) \<= Multiple\_Branches\$0005 out(var2)<br>Success = false (default) | out(0) =\> *void* |
| **Settle\_Stage** | '*Static*' | \$0010 | in(0) \<= Double\_Branch\$0008 out(Yes)<br>Success = false (default) | out(0) =\> *void* |
| **Settle\_Stage** | '*Static*' | \$0026 | in(0) \<= Double\_Branch\$0019 out(Yes)<br>Success = false (default) | out(0) =\> *void* |
| **Settle\_Stage** | '*Static*' | \$0028 | in(0) \<= Double\_Branch\$0015 out(Yes)<br>Success = false (default) | out(0) =\> *void* |
| **Stop\_Timer**\<"test4"\> | **UNUSED** '*Indirect*' | \$0009 | in(0) \<= *void*<br>Target\_Entity \<= Get\_Self\_Entity\$0010<br>Timer\_Name \<= Get\_Node\_Graph\_Variable\<"test2"\>\$0011 | out(0) =\> *void* |

## Data node reads (27)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Equal** | '*Dynamic*' | \$0009 | Input\_1 \<= When\_Node\_Graph\_Variable\_Changes\$0002.Variable\_Name<br>Input\_2 = "`gvar1`" | used: Result |
| **Equal** | '*Dynamic*' | \$0012 | Input\_1 \<= Get\_Local\_Variable\$0013.Value<br>Input\_2 \<= When\_Node\_Graph\_Variable\_Changes\$0002.Post\_Change\_Value | used: Result |
| **Equal** | '*Dynamic*' | \$0016 | Input\_1 \<= Get\_Local\_Variable\$0017.Value<br>Input\_2 \<= Get\_Node\_Graph\_Variable\<"name"\>\$0018 | used: Result |
| **Equal** | '*Dynamic*' | \$0020 | Input\_1 \<= '*Create Composite Node*'\$0024<br>Input\_2 \<= When\_Timer\_Is\_Triggered\$0003.Timer\_Name | used: Result |
| **Equal** | '*Dynamic*' | \$0030 | Input\_1 \<= '*Create Composite Node*'\<"gvar4"\>\$0031<br>Input\_2 \<= Get\_Local\_Variable\$0017.Value | used: Result |
| **Equal** | '*Static*' | \$0009 | Input\_1 \<= When\_Node\_Graph\_Variable\_Changes\$0002.Variable\_Name<br>Input\_2 = "`gvar1`" | used: Result |
| **Equal** | '*Static*' | \$0012 | Input\_1 \<= Get\_Local\_Variable\$0013.Value<br>Input\_2 \<= When\_Node\_Graph\_Variable\_Changes\$0002.Variable\_Name | used: Result |
| **Equal** | '*Static*' | \$0016 | Input\_1 \<= Get\_Local\_Variable\$0017.Value<br>Input\_2 \<= Get\_Node\_Graph\_Variable\<"name"\>\$0018 | used: Result |
| **Equal** | '*Static*' | \$0020 | Input\_1 \<= '*Create Composite Node*'\<"tm"\>\$0024<br>Input\_2 \<= When\_Timer\_Is\_Triggered\$0003.Timer\_Name | used: Result |
| **Equal** | '*Static*' | \$0030 | Input\_1 \<= '*Create Composite Node*'\<"gvar4"\>\$0031<br>Input\_2 \<= Get\_Local\_Variable\$0017.Value | used: Result |
| **Get\_Current\_Global\_Timer\_Time**\<"test3"\> | **UNUSED** '*Indirect*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0010<br>Timer\_Name \<= '*Create Composite Node(1)*'\<"test3"\>\$0006 | dropped: Current\_Time |
| **Get\_Custom\_Variable**\<"test"\> | '*Dynamic*' | \$0023 | Target\_Entity \<= When\_Timer\_Is\_Triggered\$0003.Event\_Source\_Entity<br>Variable\_Name = "`test`" | used: Variable\_Value |
| **Get\_Custom\_Variable**\<"test1"\> | **UNUSED** '*Indirect*' | \$0001 | Target\_Entity \<= Get\_Self\_Entity\$0010<br>Variable\_Name \<= Get\_Local\_Variable\$0002.Value | dropped: Variable\_Value |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Create Composite Node*' | \$0001 | Initial\_Value \<= In.x | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Create Composite Node*' | \$0021 | Initial\_Value \<= Get\_Local\_Variable\$0001.Value | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*Dynamic*' | \$0013 | Initial\_Value = "`gvar1`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*Dynamic*' | \$0017 | Initial\_Value \<= When\_Node\_Graph\_Variable\_Changes\$0002.Variable\_Name | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | **UNUSED** '*Indirect*' | \$0002 | Initial\_Value = "`test1`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | **UNUSED** '*Indirect*' | \$0007 | Initial\_Value = "`test3`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*Static*' | \$0013 | Initial\_Value = "`gvar1`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*Static*' | \$0017 | Initial\_Value \<= When\_Node\_Graph\_Variable\_Changes\$0002.Variable\_Name | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '*Static*' | \$0025 | Initial\_Value = "`tm`" | used: Value<br>dropped: Local\_Variable |
| **Get\_Node\_Graph\_Variable**\<"name"\> | '*Dynamic*' | \$0018 | Variable\_Name = "`name`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"name"\> | '*Static*' | \$0018 | Variable\_Name = "`name`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"test2"\> | **UNUSED** '*Indirect*' | \$0003 | Variable\_Name \<= '*Create Composite Node*'\<"test2"\>\$0004 | dropped: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"test2"\> | **UNUSED** '*Indirect*' | \$0011 | Variable\_Name = "`test2`" | used: Variable\_Value |
| **Get\_Self\_Entity** | **UNUSED** '*Indirect*' | \$0010 |   | used: Self\_Entity |
