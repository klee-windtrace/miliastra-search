# Info

## File `codetest_1.gia`

## File

| Property | Value |
| --- | --- |
| format | gia |
| detected\_by | header |
| file\_size | 13891 |
| container\_file\_type | gia |
| engine\_version | 7.1.0 |
| mode | beyond |
| export\_name | codetest\_1.gia |
| node\_db\_version | 7.3.0 |

## Contents

| Property | Value |
| --- | --- |
| resources | 4 |
| primary | 4 |
| dependencies | 0 |
| graphs | 3 |
| nodes | 39 |
| composite\_bodies | 0 |
| declarations | 0 |
| structs | 0 |
| mounts | 0 |
| unresolved\_node\_types | 0 |

### Resources by class

| Class | Class id | Count | Size |
| --- | ---: | ---: | ---: |
| OBJECT | 1 | **1** | 0.57 kb (4.17%) |
| ENTITY\_NODE\_GRAPH | 9 | **1** | 11.51 kb (84.85%) |
| INTEGER\_FILTER\_GRAPH | 47 | **1** | 0.78 kb (5.74%) |
| CREATION\_STATUS\_DECISION\_GRAPH | 51 | **1** | 0.63 kb (4.66%) |

---

## File `codetest_2.gia`

## File

| Property | Value |
| --- | --- |
| format | gia |
| detected\_by | header |
| file\_size | 6553 |
| container\_file\_type | gia |
| engine\_version | 7.1.0 |
| mode | beyond |
| export\_name | codetest\_2.gia |
| node\_db\_version | 7.3.0 |

## Contents

| Property | Value |
| --- | --- |
| resources | 21 |
| primary | 1 |
| dependencies | 20 |
| graphs | 11 |
| nodes | 35 |
| composite\_bodies | 10 |
| declarations | 10 |
| structs | 0 |
| mounts | 0 |
| unresolved\_node\_types | 0 |

### Resources by class

| Class | Class id | Count | Size |
| --- | ---: | ---: | ---: |
| ENTITY\_NODE\_GRAPH | 9 | **10** | 2.47 kb (38.64%) |
| COMPOSITE\_NODE\_DECL | 12 | **10** | 1.75 kb (27.35%) |
| STATUS\_NODE\_GRAPH | 22 | **1** | 2.10 kb (32.79%) |

---

## File `data_order.gia`

## File

| Property | Value |
| --- | --- |
| format | gia |
| detected\_by | header |
| file\_size | 2445 |
| container\_file\_type | gia |
| engine\_version | 7.2.0 |
| mode | beyond |
| export\_name | data\_order.gia |
| node\_db\_version | 7.3.0 |

## Contents

| Property | Value |
| --- | --- |
| resources | 5 |
| primary | 1 |
| dependencies | 4 |
| graphs | 3 |
| nodes | 27 |
| composite\_bodies | 2 |
| declarations | 2 |
| structs | 0 |
| mounts | 0 |
| unresolved\_node\_types | 0 |

### Resources by class

| Class | Class id | Count | Size |
| --- | ---: | ---: | ---: |
| ENTITY\_NODE\_GRAPH | 9 | **3** | 1.90 kb (79.75%) |
| COMPOSITE\_NODE\_DECL | 12 | **2** | 0.41 kb (16.97%) |

---

# Dump

## File `codetest_1.gia`

## Graphs (3)

| Name | Class | Class id | Guid | Kind | Service | Nodes | Entry slot | Evaluation interval |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: | ---: |
| '*New Node Graph*' | ENTITY\_NODE\_GRAPH | 9 | '`1073741829`' | 21001 | 20000 | **30** |   |   |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | CREATION\_STATUS\_DECISION\_GRAPH | 51 | '`1082130435`' | 21001 | 20007 | **4** | 1 |   |
| '<u>\<filter\></u>*New Filter Node Graph*' | INTEGER\_FILTER\_GRAPH | 47 | '`1082130436`' | 21001 | 20006 | **5** | 1 | 0.3 |

## Resources (1)

| Name | Class | Class id | Guid | Section | Parent |
| --- | --- | ---: | --- | --- | --- |
| "**Empty Model**" | OBJECT | 1 | '`1077936129`' |   | (entities: **0**) |

## File `codetest_2.gia`

## Graphs (11)

| Name | Class | Class id | Guid | Kind | Service | Nodes | Declaration | Role |
| --- | --- | ---: | --- | ---: | ---: | ---: | --- | --- |
| '<u>\<status\></u>*Status*' | STATUS\_NODE\_GRAPH | 22 | '`1073741830`' | 21001 | 20003 | **17** |   |   |
| '<u>\<composite\></u>*Calling Twice*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612743`' | 21002 | 20000 | **3** | '`1610612743`' | dependency |
| '<u>\<composite\></u>*Exposed Computed*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612748`' | 21002 | 20000 | **2** | '`1610612748`' | dependency |
| '<u>\<composite\></u>*Exposed Local*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612745`' | 21002 | 20000 | **2** | '`1610612745`' | dependency |
| '<u>\<composite\></u>*Exposed Native*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612746`' | 21002 | 20000 | **1** | '`1610612746`' | dependency |
| '<u>\<composite\></u>*Linear Flow*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612738`' | 21002 | 20000 | **1** | '`1610612738`' | dependency |
| '<u>\<composite\></u>*Simple Data*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612737`' | 21002 | 20000 | **1** | '`1610612737`' | dependency |
| '<u>\<composite\></u>*Terminal*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612739`' | 21002 | 20000 | **1** | '`1610612739`' | dependency |
| '<u>\<composite\></u>*Two Exclusive Outs*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612742`' | 21002 | 20000 | **1** | '`1610612742`' | dependency |
| '<u>\<composite\></u>*Two In One Out*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612741`' | 21002 | 20000 | **2** | '`1610612741`' | dependency |
| '<u>\<composite\></u>*With Event*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612744`' | 21002 | 20000 | **4** | '`1610612744`' | dependency |

## Variables

| Graph | Variable | Type | Value |
| --- | --- | --- | --- |
| '<u>\<status\></u>*Status*' | '**gvar**' | *Int* | 1 |

## File `data_order.gia`

## Graphs (3)

| Name | Class | Class id | Guid | Kind | Service | Nodes | Declaration | Role |
| --- | --- | ---: | --- | ---: | ---: | ---: | --- | --- |
| '*Graph*' | ENTITY\_NODE\_GRAPH | 9 | '`1073741825`' | 21001 | 20000 | **23** |   |   |
| '<u>\<composite\></u>*Composite\_data*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612737`' | 21002 | 20000 | **2** | '`1610612737`' | dependency |
| '<u>\<composite\></u>*Composite\_exec*' | ENTITY\_NODE\_GRAPH | 9 | '`1610612738`' | 21002 | 20000 | **2** | '`1610612738`' | dependency |

---

# Refs

## Reference index

Scanned 3 files:

- `codetest_1.gia`
- `codetest_2.gia`
- `data_order.gia`

## References

### `composite` (12)

| composite | call |
| --- | --- |
| "**Calling Twice**" | **1**<br>'<u>\<status\></u>*Status*' |
| "**Composite\_data**" | **1**<br>'*Graph*' |
| "**Composite\_exec**" | **1**<br>'*Graph*' |
| "**Exposed Computed**" | **1**<br>'<u>\<status\></u>*Status*' |
| "**Exposed Local**" | **1**<br>'<u>\<status\></u>*Status*' |
| "**Exposed Native**" | **1**<br>'<u>\<status\></u>*Status*' |
| "**Linear Flow**" | **1**<br>'<u>\<status\></u>*Status*' |
| "**Simple Data**" | **1**<br>'<u>\<status\></u>*Status*' |
| "**Terminal**" | **1**<br>'<u>\<status\></u>*Status*' |
| "**Two Exclusive Outs**" | **1**<br>'<u>\<status\></u>*Status*' |
| "**Two In One Out**" | **1**<br>'<u>\<status\></u>*Status*' |
| "**With Event**" | **1**<br>'<u>\<status\></u>*Status*' |

### `custom_variable` (10)

| custom\_variable | Type | get | set | trigger |
| --- | --- | --- | --- | --- |
| "**\<dynamic\>**" | *Int* | **1**<br>'*Graph*' | **0** |   |
| "**list**" | *Dict* | **1**<br>'<u>\<filter\></u>*New Filter Node Graph*' | **0** |   |
| "**MyList**" | *L\<Int\>* | **1**<br>'*New Node Graph*' | **0** |   |
| "**none**" |   | **0** | **0** | **1**<br>'<u>\<composite\></u>*With Event*' |
| "**test**" | *Bol* | **1**<br>'<u>\<creation\></u>*New Creation Status Decision Node Graph*' | **0** |   |
| "**Test**" | *Dict* | **0** | **1**<br>'*New Node Graph*' |   |
| "**Var1**" | *Ety* | **0** | **1**<br>'*New Node Graph*' |   |
| "**x**" | *Bol* | **0** | **0** | **1**<br>'<u>\<status\></u>*Status*' |
| "**y**" | *Bol* | **0** | **0** | **1**<br>'<u>\<status\></u>*Status*' |
| "**z**" | *Bol* | **0** | **0** | **1**<br>'<u>\<status\></u>*Status*' |

### `graph_variable` (1)

| graph\_variable | Type | Graph | get | set | trigger |
| --- | --- | --- | --- | --- | --- |
| "**gvar**" | *Int* | '<u>\<status\></u>*Status*' | **0** | **1** | **1** |

### `literal_id` (1)

| literal\_id | Resolved | Ref |
| --- | --- | --- |
| "**Pfb:1077936129**" | OBJECT:"**Empty Model**" | **1**<br>'*New Node Graph*' |

### `timer` (2)

| timer | start | stop | listen |
| --- | --- | --- | --- |
| "**\<unset\>**" | **1**<br>'*Graph*' | **0** |   |
| "**timer**" | **0** | **0** | **1**<br>'<u>\<composite\></u>*With Event*' |

---

# Calls

## File `codetest_1.gia`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (2)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0001 | out(1) =\> Switch\_to\_self\_execution\_status\$0002<br>out(2) =\> Double\_Branch\$0003<br>out(3) =\> Double\_Branch\$0003 |
| **When\_Entity\_Is\_Created** | '*New Node Graph*' | \$0001 | out(0) =\> Set\_Custom\_Variable\<"Var1"\>\$0002<br>used: Event\_Source\_Entity, Event\_Source\_GUID |

## Execution node calls (16)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Create\_Prefab** | '*New Node Graph*' | \$0024 | in(0) \<= Finite\_Loop\$0015 out(Loop\_Complete)<br>Prefab\_ID = 1077936129 {OBJECT:"**Empty Model**"}<br>Location \<= Get\_Entity\_Location\_and\_Rotation\$0025.Location<br>Rotate \<= Get\_Entity\_Location\_and\_Rotation\$0025.Rotate<br>Owner\_Entity \<= Get\_Local\_Variable\$0026.Value<br>Follow\_Target = null (default)<br>Overwrite\_Level = true<br>Level \<= Get\_List\_Length\$0027<br>Unit\_Tag\_Index\_List \<= Assembly\_List\$0028 | out(0) =\> Set\_Custom\_Variable\<"Test"\>\$0029<br>used: Created\_Entity |
| **Destroy\_Entity** | '*New Node Graph*' | \$0033 | in(0) \<= Double\_Branch\$0031 out(Yes), Print\_String\$0032<br>Target\_Entity \<= Query\_Entity\_by\_GUID\$0034 | out(0) =\> *void* |
| **Double\_Branch** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0003 | in(0) \<= Execute\_only\_by\_sequence\$0001 out(2), Execute\_only\_by\_sequence\$0001 out(3)<br>Condition \<= Get\_Custom\_Variable\<"test"\>\$0004 | out(Yes) =\> *void*<br>out(No) =\> *void* |
| **Double\_Branch** | '*New Node Graph*' | \$0009 | in(0) \<= Set\_Preset\_Status\$0005<br>Condition \<= Enumerations\_Equal\$0008 | out(Yes) =\> Set\_Local\_Variable\$0010<br>out(No) =\> Set\_Local\_Variable\$0012 |
| **Double\_Branch** | '*New Node Graph*' | \$0031 | in(0) \<= Set\_Custom\_Variable\<"Test"\>\$0029<br>Condition = true | out(Yes) =\> Destroy\_Entity\$0033<br>out(No) =\> Print\_String\$0032 |
| **Finite\_Loop** | '*New Node Graph*' | \$0015 | in(0) \<= Print\_String\$0013<br>in(Break\_Loop) \<= *void*<br>Loop\_Start\_Value = 1<br>Loop\_Termination\_Value = 8 | out(Loop\_Body) =\> Set\_List\_Value\$0016<br>out(Loop\_Complete) =\> Create\_Prefab\$0024<br>used: Current\_Loop\_Value |
| **Node\_Graph\_End\_Integer** | '<u>\<filter\></u>*New Filter Node Graph*' | \$0001 | Output\_Result\_Integer \<= Get\_Maximum\_Value\_From\_List\$0002<br>Filter\_Return\_Type = *Enum*(Return Integer) (default) |   |
| **Print\_String** | '*New Node Graph*' | \$0013 | in(0) \<= Set\_Local\_Variable\$0010, Set\_Local\_Variable\$0012<br>String \<= Data\_Type\_Conversion\$0014 | out(0) =\> Finite\_Loop\$0015 in(0) |
| **Print\_String** | '*New Node Graph*' | \$0032 | in(0) \<= Set\_Custom\_Variable\<"Test"\>\$0029, Double\_Branch\$0031 out(No)<br>String = "`!`" | out(0) =\> Destroy\_Entity\$0033 |
| **Set\_Custom\_Variable**\<"Test"\> | '*New Node Graph*' | \$0029 | in(0) \<= Create\_Prefab\$0024<br>Target\_Entity \<= Create\_Prefab\$0024<br>Variable\_Name = "`Test`"<br>Variable\_Value \<= Assembly\_Dictionary\$0030<br>Trigger\_Event = false | out(0) =\> Double\_Branch\$0031, Print\_String\$0032 |
| **Set\_Custom\_Variable**\<"Var1"\> | '*New Node Graph*' | \$0002 | in(0) \<= When\_Entity\_Is\_Created\$0001<br>Target\_Entity \<= When\_Entity\_Is\_Created\$0001.Event\_Source\_Entity<br>Variable\_Name = "`Var1`"<br>Variable\_Value \<= Get\_Owner\_Entity\$0003<br>Trigger\_Event = false | out(0) =\> Set\_Preset\_Status\$0005 |
| **Set\_List\_Value** | '*New Node Graph*' | \$0016 | in(0) \<= Finite\_Loop\$0015 out(Loop\_Body)<br>List \<= Get\_Custom\_Variable\<"MyList"\>\$0021<br>ID \<= Finite\_Loop\$0015<br>Value \<= Multiplication\$0017 | out(0) =\> *void* |
| **Set\_Local\_Variable** | '*New Node Graph*' | \$0010 | in(0) \<= Double\_Branch\$0009 out(Yes)<br>Local\_Variable \<= Get\_Local\_Variable\$0011.Local\_Variable<br>Value = 1 | out(0) =\> Print\_String\$0013 |
| **Set\_Local\_Variable** | '*New Node Graph*' | \$0012 | in(0) \<= Double\_Branch\$0009 out(No)<br>Local\_Variable \<= Get\_Local\_Variable\$0011.Local\_Variable<br>Value = 2 | out(0) =\> Print\_String\$0013 |
| **Set\_Preset\_Status** | '*New Node Graph*' | \$0005 | in(0) \<= Set\_Custom\_Variable\<"Var1"\>\$0002<br>Target\_Entity \<= Get\_Self\_Entity\$0006<br>Preset\_Status\_Index = 1<br>Preset\_Status\_Value = 2 | out(0) =\> Double\_Branch\$0009 |
| **Switch\_to\_self\_execution\_status** | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0002 | in(0) \<= Execute\_only\_by\_sequence\$0001 out(1)<br>Execute = true (default)<br>Status\_Node\_Graph\_Configuration\_ID = null (default)<br>Autonomous\_Logic\_Parameter\_ID = 0 (default) | out(Failed\_Execution) =\> *void* |

## Data node reads (21)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Assembly\_Dictionary** | '*New Node Graph*' | \$0030 | Key\_0 \<= Create\_Prefab\$0024<br>Value\_0 \<= Get\_Local\_Variable\$0026.Value | used: Dictionary |
| **Assembly\_List** | '*New Node Graph*' | \$0028 | \_0 = 0 (default) | used: List |
| **Data\_Type\_Conversion** | '*New Node Graph*' | \$0014 | Input \<= Get\_Local\_Variable\$0011.Value | used: Output |
| **Enumerations\_Equal** | '*New Node Graph*' | \$0008 | Enumeration\_1 \<= Get\_Entity\_Type\$0007<br>Enumeration\_2 = *Enum*(Entity Type\_Object) | used: Result |
| **Get\_Custom\_Variable**\<"list"\> | '<u>\<filter\></u>*New Filter Node Graph*' | \$0004 | Target\_Entity \<= Get\_Self\_Entity\$0005<br>Variable\_Name = "`list`" | used: Variable\_Value |
| **Get\_Custom\_Variable**\<"MyList"\> | '*New Node Graph*' | \$0021 | Target\_Entity \<= When\_Entity\_Is\_Created\$0001.Event\_Source\_Entity<br>Variable\_Name = "`MyList`" | used: Variable\_Value |
| **Get\_Custom\_Variable**\<"test"\> | '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | \$0004 | Target\_Entity = *Enum*(Self)<br>Variable\_Name = "`test`" | used: Variable\_Value |
| **Get\_Entity\_Location\_and\_Rotation** | '*New Node Graph*' | \$0025 | Target\_Entity \<= Get\_Local\_Variable\$0026.Value | used: Location, Rotate |
| **Get\_Entity\_Type** | '*New Node Graph*' | \$0007 | Target\_Entity \<= Get\_Self\_Entity\$0006 | used: Entity\_Type |
| **Get\_List\_Length** | '*New Node Graph*' | \$0027 | List \<= Get\_Custom\_Variable\<"MyList"\>\$0021 | used: Length |
| **Get\_List\_of\_Values\_From\_Dictionary** | '<u>\<filter\></u>*New Filter Node Graph*' | \$0003 | Dictionary \<= Get\_Custom\_Variable\<"list"\>\$0004 | used: Value\_List |
| **Get\_Local\_Variable** | '*New Node Graph*' | \$0011 | Initial\_Value = false (default) | used: Local\_Variable, Value |
| **Get\_Local\_Variable** | '*New Node Graph*' | \$0026 | Initial\_Value \<= When\_Entity\_Is\_Created\$0001.Event\_Source\_Entity | used: Value<br>dropped: Local\_Variable |
| **Get\_Maximum\_Value\_From\_List** | '<u>\<filter\></u>*New Filter Node Graph*' | \$0002 | List \<= Get\_List\_of\_Values\_From\_Dictionary\$0003 | used: Maximum\_Value |
| **Get\_Owner\_Entity** | '*New Node Graph*' | \$0003 | Target\_Entity \<= Get\_Self\_Entity\$0004 | used: Owner\_Entity |
| **Get\_Random\_Integer** | '*New Node Graph*' | \$0020 | Lower\_Limit \<= Finite\_Loop\$0015<br>Upper\_Limit \<= Finite\_Loop\$0015 | used: Result |
| **Get\_Self\_Entity** | '<u>\<filter\></u>*New Filter Node Graph*' | \$0005 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '*New Node Graph*' | \$0004 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '*New Node Graph*' | \$0006 |   | used: Self\_Entity |
| **Multiplication** | '*New Node Graph*' | \$0017 | \_0 \<= Finite\_Loop\$0015<br>\_1 \<= Get\_Random\_Integer\$0020 | used: Result |
| **Query\_Entity\_by\_GUID** | '*New Node Graph*' | \$0034 | GUID \<= When\_Entity\_Is\_Created\$0001.Event\_Source\_GUID | used: Entity |

---

## File `codetest_2.gia`

## Signal calls (0)

(none)

## Composite calls (10)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Calling Twice** | '<u>\<status\></u>*Status*' | \$0029 | in(0) \<= '*Two In One Out*'\$0021 | out(0) =\> '*With Event*'\$0036 |
| **Exposed Computed** | '<u>\<status\></u>*Status*' | \$0054 | in(0) \<= '*Exposed Native*'\$0046 | out(0) =\> *void*<br>used: Result |
| **Exposed Local** | '<u>\<status\></u>*Status*' | \$0042 | in(0) \<= *void*<br>Target\_Entity = null (default) | out(0) =\> '*Exposed Native*'\$0046<br>used: Value |
| **Exposed Native** | '<u>\<status\></u>*Status*' | \$0046 | in(0) \<= '*Exposed Local*'\$0042<br>Player\_Entity = null (default) | out(0) =\> '*Exposed Computed*'\$0054<br>used: Consume |
| **Linear Flow** | '<u>\<status\></u>*Status*' | \$0012 | in(0) \<= Set\_Node\_Graph\_Variable\<"gvar"\>\$0005 | out(0) =\> '*Two In One Out*'\$0021 in(1), '*Two Exclusive Outs*'\$0025 |
| **Simple Data** | '<u>\<status\></u>*Status*' | \$0007 |   | used: Value |
| **Terminal** | '<u>\<status\></u>*Status*' | \$0015 | in(0) \<= '*Two Exclusive Outs*'\$0025 out(Yes) |   |
| **Two Exclusive Outs** | '<u>\<status\></u>*Status*' | \$0025 | in(0) \<= '*Linear Flow*'\$0012<br>Condition = false | out(Yes) =\> '*Terminal*'\$0015<br>out(No) =\> '*Two In One Out*'\$0021 in(0) |
| **Two In One Out** | '<u>\<status\></u>*Status*' | \$0021 | in(0) \<= '*Two Exclusive Outs*'\$0025 out(No)<br>in(1) \<= '*Linear Flow*'\$0012 | out(0) =\> '*Calling Twice*'\$0029 |
| **With Event** | '<u>\<status\></u>*Status*' | \$0036 | in(0) \<= '*Calling Twice*'\$0029 | out(0) =\> Set\_Custom\_Variable\<"x"\>\$0034 |

## Event nodes (2)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Timer\_Is\_Triggered** | '<u>\<composite\></u>*With Event*' | \$0030 | out(0) =\> Multiple\_Branches\$0031<br>used: Timer\_Name<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Timer\_Sequence\_ID, Number\_of\_Loops, context\_GUID |
| **When\_Unit\_Status\_Changes** | '<u>\<status\></u>*Status*' | \$0001 | out(0) =\> Multiple\_Branches\$0002<br>used: Event\_Source\_Entity, Unit\_Status\_Config\_ID, Applier\_Entity, Original\_Status\_Stacks<br>dropped: Event\_Source\_GUID, Infinite\_Duration, Remaining\_Status\_Duration, Remaining\_Status\_Stacks, Slot\_ID |

## Execution node calls (19)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Add\_Unit\_Status** | **UNUSED** '<u>\<composite\></u>*Exposed Computed*' | \$0048 | in(0) \<= entry(0)<br>Applier\_Entity = null (default)<br>Application\_Target\_Entity = null (default)<br>Unit\_Status\_Config\_ID = null (default)<br>Applied\_Stacks = 0 (default)<br>Unit\_Status\_Parameter\_Dictionary = {} (default) | out(0) =\> exit(0)<br>used: Slot\_ID<br>dropped: Application\_Result |
| **Break\_Loop** | '<u>\<composite\></u>*Terminal*' | \$0013 | in(0) \<= entry(0) | out(0) =\> *void* |
| **Consume\_Gift\_Box** | **UNUSED** '<u>\<composite\></u>*Exposed Native*' | \$0044 | in(0) \<= entry(0)<br>Player\_Entity \<= In.Player\_Entity<br>Gift\_Box\_Index = 1<br>Consumption\_Quantity = 1 | out(0) =\> exit(0)<br>used: Consume |
| **Double\_Branch** | '<u>\<composite\></u>*Calling Twice*' | \$0001 | in(0) \<= Double\_Branch\$0019 out(No), Double\_Branch\$0022 out(Yes)<br>Condition = false | out(Yes) =\> *void*<br>out(No) =\> exit(0) |
| **Double\_Branch** | '<u>\<composite\></u>*Calling Twice*' | \$0019 | in(0) \<= entry(0)<br>Condition = false | out(Yes) =\> *void*<br>out(No) =\> Double\_Branch\$0022, Double\_Branch\$0001 |
| **Double\_Branch** | '<u>\<composite\></u>*Calling Twice*' | \$0022 | in(0) \<= Double\_Branch\$0019 out(No)<br>Condition = true | out(Yes) =\> Double\_Branch\$0001<br>out(No) =\> *void* |
| **Double\_Branch** | '<u>\<composite\></u>*Two Exclusive Outs*' | \$0010 | in(0) \<= entry(0)<br>Condition \<= In.Condition | out(Yes) =\> exit(Yes)<br>out(No) =\> exit(No) |
| **Forwarding\_Event** | **UNUSED** '<u>\<composite\></u>*Exposed Local*' | \$0038 | in(0) \<= entry(0)<br>Target\_Entity \<= In.Target\_Entity | out(0) =\> exit(0) |
| **Multiple\_Branches** | '<u>\<status\></u>*Status*' | \$0002 | in(0) \<= When\_Unit\_Status\_Changes\$0001<br>Control\_Expression \<= When\_Unit\_Status\_Changes\$0001.Original\_Status\_Stacks | out(Default) =\> *void*<br>out(0) =\> Remove\_Unit\_Status\$0003 |
| **Multiple\_Branches** | '<u>\<composite\></u>*With Event*' | \$0031 | in(0) \<= When\_Timer\_Is\_Triggered\$0030<br>Control\_Expression \<= When\_Timer\_Is\_Triggered\$0030.Timer\_Name | out(Default) =\> *void*<br>out(timer) =\> exit(0) |
| **Print\_String** | '<u>\<composite\></u>*Two In One Out*' | \$0017 | in(0) \<= entry(0)<br>String = "`First`" | out(0) =\> exit(0) |
| **Print\_String** | '<u>\<composite\></u>*Two In One Out*' | \$0018 | in(0) \<= entry(1)<br>String = "`Second`" | out(0) =\> exit(0) |
| **Remove\_Unit\_Status** | '<u>\<status\></u>*Status*' | \$0003 | in(0) \<= Multiple\_Branches\$0002 out(0)<br>Remove\_Target\_Entity \<= When\_Unit\_Status\_Changes\$0001.Event\_Source\_Entity<br>Unit\_Status\_Config\_ID \<= When\_Unit\_Status\_Changes\$0001.Unit\_Status\_Config\_ID<br>Removal\_Method = *Enum*(All Coexisting Statuses With the Same Name)<br>Removal\_Reason = *Enum*(Dispelled) (default)<br>Remover\_Entity \<= When\_Unit\_Status\_Changes\$0001.Applier\_Entity | out(0) =\> Set\_Node\_Graph\_Variable\<"gvar"\>\$0005 |
| **Set\_Custom\_Variable**\<"none"\> | '<u>\<composite\></u>*With Event*' | \$0032 | in(0) \<= entry(0)<br>Target\_Entity \<= Get\_Self\_Entity\$0033<br>Variable\_Name = "`none`"<br>Variable\_Value = undefined (default)<br>Trigger\_Event = true (default) | out(0) =\> *void* |
| **Set\_Custom\_Variable**\<"x"\> | '<u>\<status\></u>*Status*' | \$0034 | in(0) \<= '*With Event*'\$0036<br>Target\_Entity = null (default)<br>Variable\_Name = "`x`"<br>Variable\_Value \<= '*Exposed Local*'\$0042<br>Trigger\_Event \<= '*Exposed Local*'\$0042 | out(0) =\> Set\_Custom\_Variable\<"y"\>\$0039 |
| **Set\_Custom\_Variable**\<"y"\> | '<u>\<status\></u>*Status*' | \$0039 | in(0) \<= Set\_Custom\_Variable\<"x"\>\$0034<br>Target\_Entity = null (default)<br>Variable\_Name = "`y`"<br>Variable\_Value \<= '*Exposed Native*'\$0046<br>Trigger\_Event \<= '*Exposed Native*'\$0046 | out(0) =\> Set\_Custom\_Variable\<"z"\>\$0040 |
| **Set\_Custom\_Variable**\<"z"\> | '<u>\<status\></u>*Status*' | \$0040 | in(0) \<= Set\_Custom\_Variable\<"y"\>\$0039<br>Target\_Entity = null (default)<br>Variable\_Name = "`z`"<br>Variable\_Value \<= '*Exposed Computed*'\$0054<br>Trigger\_Event \<= '*Exposed Computed*'\$0054 | out(0) =\> *void* |
| **Set\_Node\_Graph\_Variable**\<"gvar"\> | '<u>\<composite\></u>*Linear Flow*' | \$0008 | in(0) \<= entry(0)<br>Variable\_Name = "`gvar`"<br>Variable\_Value = 0<br>Trigger\_Event = true | out(0) =\> exit(0) |
| **Set\_Node\_Graph\_Variable**\<"gvar"\> | '<u>\<status\></u>*Status*' | \$0005 | in(0) \<= Remove\_Unit\_Status\$0003<br>Variable\_Name = "`gvar`"<br>Variable\_Value \<= '*Simple Data*'\$0007<br>Trigger\_Event = false | out(0) =\> '*Linear Flow*'\$0012 |

## Data node reads (4)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Exposed Local*' | \$0037 | Initial\_Value = true | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Simple Data*' | \$0004 | Initial\_Value = 42 | used: Value<br>dropped: Local\_Variable |
| **Get\_Self\_Entity** | '<u>\<composite\></u>*With Event*' | \$0033 |   | used: Self\_Entity |
| **Greater\_Than** | '<u>\<composite\></u>*Exposed Computed*' | \$0047 | Left\_Value \<= Add\_Unit\_Status\$0048.Slot\_ID<br>Right\_Value \<= Add\_Unit\_Status\$0048.Slot\_ID | used: Result |

---

## File `data_order.gia`

## Signal calls (0)

(none)

## Composite calls (2)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Composite\_data** | **UNUSED** '*Graph*' | \$0025 | Player\_Entity \<= Get\_Self\_Entity\$0021<br>Target\_Entity \<= Get\_Self\_Entity\$0024 |   |
| **Composite\_exec** | **UNUSED** '*Graph*' | \$0032 | in(0) \<= *void*<br>Player\_Entity \<= Get\_Self\_Entity\$0027<br>Target\_Entity \<= Get\_Self\_Entity\$0026 |   |

## Event nodes (2)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Monitor\_Signal** | '*Graph*' | \$0003 | out(0) =\> *void*<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity |
| **When\_Custom\_Variable\_Changes** | '*Graph*' | \$0002 | out(0) =\> *void*<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Variable\_Name, Pre\_Change\_Value, Post\_Change\_Value |

## Execution node calls (4)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Set\_Local\_Variable** | **UNUSED** '*Graph*' | \$0012 | in(0) \<= *void*<br>Local\_Variable \<= Get\_Local\_Variable\$0011.Local\_Variable<br>Value = undefined (default) | out(0) =\> *void* |
| **Set\_Player\_Revive\_Time** | **UNUSED** '<u>\<composite\></u>*Composite\_data*' | \$0020 | in(0) \<= *void*<br>Player\_Entity \<= In.Player\_Entity<br>Duration = 0 (default) | out(0) =\> *void* |
| **Set\_Player\_Revive\_Time** | **UNUSED** '<u>\<composite\></u>*Composite\_exec*' | \$0029 | in(0) \<= entry(0)<br>Player\_Entity \<= In.Player\_Entity<br>Duration = 0 (default) | out(0) =\> *void* |
| **Start\_Timer** | **UNUSED** '*Graph*' | \$0019 | in(0) \<= *void*<br>Target\_Entity = null (default)<br>Timer\_Name = "" (default)<br>Loop = false (default)<br>Timer\_Sequence = undefined (default) | out(0) =\> *void* |

## Data node reads (19)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **\_3D\_Vector\_Normalization** | **UNUSED** '*Graph*' | \$0018 | \_3D\_Vector = *Vec*(0, 0, 0) (default) | used: Result |
| **Assembly\_Dictionary** | **UNUSED** '*Graph*' | \$0005 | Key\_0 = undefined (default)<br>Value\_0 = undefined (default) | dropped: Dictionary |
| **Assembly\_List** | **UNUSED** '*Graph*' | \$0004 | \_0 = undefined (default) | dropped: List |
| **Enumerations\_Equal** | **UNUSED** '*Graph*' | \$0014 | Enumeration\_1 = undefined (default)<br>Enumeration\_2 = undefined (default) | dropped: Result |
| **Get\_Custom\_Variable** | **UNUSED** '*Graph*' | \$0006 | Target\_Entity = null (default)<br>Variable\_Name \<= Query\_Dictionary\_Value\_by\_Key\$0007 | used: Variable\_Value |
| **Get\_Entity\_Forward\_Vector** | **UNUSED** '<u>\<composite\></u>*Composite\_data*' | \$0001 | Target\_Entity \<= In.Target\_Entity | dropped: Forward\_Vector |
| **Get\_Entity\_Forward\_Vector** | **UNUSED** '<u>\<composite\></u>*Composite\_exec*' | \$0030 | Target\_Entity \<= In.Target\_Entity | dropped: Forward\_Vector |
| **Get\_Local\_Variable** | **UNUSED** '*Graph*' | \$0001 | Initial\_Value = undefined (default) | dropped: Local\_Variable, Value |
| **Get\_Local\_Variable** | **UNUSED** '*Graph*' | \$0011 | Initial\_Value = undefined (default) | used: Local\_Variable<br>dropped: Value |
| **Get\_Self\_Entity** | **UNUSED** '*Graph*' | \$0021 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | **UNUSED** '*Graph*' | \$0024 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | **UNUSED** '*Graph*' | \$0026 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | **UNUSED** '*Graph*' | \$0027 |   | used: Self\_Entity |
| **Greater\_Than** | **UNUSED** '*Graph*' | \$0013 | Left\_Value = undefined (default)<br>Right\_Value = undefined (default) | dropped: Result |
| **Query\_Dictionary\_Value\_by\_Key** | **UNUSED** '*Graph*' | \$0007 | Dictionary = {} (default)<br>Key = undefined (default) | used: Value |
| **Query\_If\_Dictionary\_Contains\_Specific\_Key** | **UNUSED** '*Graph*' | \$0009 | Dictionary = {} (default)<br>Key \<= Get\_Custom\_Variable\$0006 | dropped: Include |
| **Sign\_Operation** | **UNUSED** '*Graph*' | \$0017 | Input \<= Split\_3D\_Vector\$0016.Z\_Component | used: Result |
| **Split\_3D\_Vector** | **UNUSED** '*Graph*' | \$0016 | \_3D\_Vector \<= \_3D\_Vector\_Normalization\$0018 | used: X\_Component, Z\_Component<br>dropped: Y\_Component |
| **Take\_Larger\_Value** | **UNUSED** '*Graph*' | \$0015 | Input\_1 \<= Sign\_Operation\$0017<br>Input\_2 \<= Split\_3D\_Vector\$0016.X\_Component | dropped: Larger\_Value |

---

# Warns

## Warnings and limits

Scanned 3 files:

- `codetest_1.gia`
- `codetest_2.gia`
- `data_order.gia`

## Findings

| Level | Type | Message | File |
| --- | --- | --- | --- |
| *INFO* | listener-no-handlers | \[2\] **When Custom Variable Changes** in graph '*Graph*' has no name switch and no code after it: it reacts to nothing | `data_order.gia` |
| *INFO* | dynamic-reference | \[6\] **Get Custom Variable** `in#1` "Variable Name" in graph '*Graph*': name is computed at runtime (wired from \[7\] **Query Dictionary Value by Key**; Query Dictionary Value by Key output "Value" is computed at runtime); cannot be resolved statically | `data_order.gia` |
| *INFO* | custom-variable-undeclared | custom variable "**Var1**" (*Ety*) is used in \['*New Node Graph*'\] but no entity, prefab or template declares it | `codetest_1.gia` |
| *INFO* | custom-variable-undeclared | custom variable "**MyList**" (*L\<Int\>*) is used in \['*New Node Graph*'\] but no entity, prefab or template declares it | `codetest_1.gia` |
| *INFO* | custom-variable-undeclared | custom variable "**Test**" (*Dict*) is used in \['*New Node Graph*'\] but no entity, prefab or template declares it | `codetest_1.gia` |
| *INFO* | custom-variable-undeclared | custom variable "**test**" (*Bol*) is used in \['<u>\<creation\></u>*New Creation Status Decision Node Graph*'\] but no entity, prefab or template declares it | `codetest_1.gia` |
| *INFO* | custom-variable-undeclared | custom variable "**list**" (*Dict*) is used in \['<u>\<filter\></u>*New Filter Node Graph*'\] but no entity, prefab or template declares it | `codetest_1.gia` |

---

## Unused resources

| Resource | Guid | Name | File |
| --- | --- | --- | --- |
| ENTITY\_NODE\_GRAPH | '`1073741829`' | '*New Node Graph*' | `codetest_1.gia` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*Graph*' | `data_order.gia` |
| STATUS\_NODE\_GRAPH | '`1073741830`' | '<u>\<status\></u>*Status*' | `codetest_2.gia` |
| INTEGER\_FILTER\_GRAPH | '`1082130436`' | '<u>\<filter\></u>*New Filter Node Graph*' | `codetest_1.gia` |

---

## Limits

| Resource | Used / max |
| --- | ---: |
| composites (declared) | 12/1000 |
| prefabs (OBJECT) | 1/1000 |

---

## Top graphs by node count

| Graph | Effective nodes | File |
| --- | ---: | --- |
| '<u>\<status\></u>*Status*' | 35/3000 | `codetest_2.gia` |
| '*New Node Graph*' | 30/3000 | `codetest_1.gia` |
| '*Graph*' | 27/3000 | `data_order.gia` |
| '<u>\<filter\></u>*New Filter Node Graph*' | 5/3000 | `codetest_1.gia` |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | 4/3000 | `codetest_1.gia` |
