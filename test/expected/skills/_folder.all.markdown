# Info

## File `skill_bow.gia`

## File

| Property | Value |
| --- | --- |
| format | gia |
| detected\_by | header |
| file\_size | 17310 |
| container\_file\_type | gia |
| engine\_version | 7.2.0 |
| mode | beyond |
| export\_name | skill\_bow.gia |
| node\_db\_version | 7.3.0 |

## Contents

| Property | Value |
| --- | --- |
| resources | 17 |
| primary | 2 |
| dependencies | 15 |
| graphs | 15 |
| nodes | 82 |
| composite\_bodies | 0 |
| declarations | 0 |
| structs | 0 |
| mounts | 21 |
| unresolved\_node\_types | 0 |

### Resources by class

| Class | Class id | Count | Size |
| --- | ---: | ---: | ---: |
| SKILL | 8 | **2** | 4.12 kb (24.35%) |
| SKILL\_NODE\_GRAPH | 11 | **15** | 12.71 kb (75.19%) |

---

## File `skill_graphs.gia`

## File

| Property | Value |
| --- | --- |
| format | gia |
| detected\_by | header |
| file\_size | 11675 |
| container\_file\_type | gia |
| engine\_version | 7.2.0 |
| mode | beyond |
| export\_name | skill\_graphs.gia |
| node\_db\_version | 7.3.0 |

## Contents

| Property | Value |
| --- | --- |
| resources | 24 |
| primary | 24 |
| dependencies | 0 |
| graphs | 12 |
| nodes | 12 |
| composite\_bodies | 0 |
| declarations | 0 |
| structs | 0 |
| mounts | 57 |
| unresolved\_node\_types | 0 |

### Resources by class

| Class | Class id | Count | Size |
| --- | ---: | ---: | ---: |
| SKILL | 8 | **7** | 6.85 kb (60.09%) |
| SKILL\_NODE\_GRAPH | 11 | **6** | 0.53 kb (4.68%) |
| CREATION\_SKILL\_GRAPH | 52 | **3** | 0.31 kb (2.75%) |
| CUSTOM\_CREATION\_SKILL | 54 | **2** | 0.82 kb (7.19%) |
| CHARACTER\_CONTROL\_SKILL\_GRAPH | 64 | **3** | 0.31 kb (2.70%) |
| CONTROL\_SKILL | 65 | **3** | 2.50 kb (21.88%) |

---

# Dump

## File `skill_bow.gia`

## Graphs (15)

| Name | Class | Class id | Guid | Kind | Service | Nodes | Entry slot | Evaluation interval | Role |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | --- |
| '<u>\<skill\></u>*1*' | SKILL\_NODE\_GRAPH | 11 | '`1082130433`' | 21001 | 20002 | **1** | 1 |   | dependency |
| '<u>\<skill\></u>*2*' | SKILL\_NODE\_GRAPH | 11 | '`1082130437`' | 21001 | 20002 | **1** | 1 |   | dependency |
| '<u>\<skill\></u>*3*' | SKILL\_NODE\_GRAPH | 11 | '`1082130435`' | 21001 | 20002 | **1** | 1 |   | dependency |
| '<u>\<skill\></u>*4*' | SKILL\_NODE\_GRAPH | 11 | '`1082130434`' | 21001 | 20002 | **1** | 1 |   | dependency |
| '<u>\<skill\></u>*5*' | SKILL\_NODE\_GRAPH | 11 | '`1082130438`' | 21001 | 20002 | **1** | 1 |   | dependency |
| '<u>\<skill\></u>*6*' | SKILL\_NODE\_GRAPH | 11 | '`1082130436`' | 21001 | 20002 | **1** | 1 |   | dependency |
| '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | SKILL\_NODE\_GRAPH | 11 | '`1082130452`' | 21001 | 20002 | **6** | 1 | 0.3 | dependency |
| '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | SKILL\_NODE\_GRAPH | 11 | '`1082130453`' | 21001 | 20002 | **6** | 1 | 0.3 | dependency |
| '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | SKILL\_NODE\_GRAPH | 11 | '`1082130448`' | 21001 | 20002 | **16** | 1 | 0.3 | dependency |
| '<u>\<skill\></u>*Bow Rapid Shot 01*' | SKILL\_NODE\_GRAPH | 11 | '`1082130445`' | 21001 | 20002 | **12** | 1 | 0.3 | dependency |
| '<u>\<skill\></u>*Bow Rapid Shot 02*' | SKILL\_NODE\_GRAPH | 11 | '`1082130446`' | 21001 | 20002 | **12** | 1 | 0.3 | dependency |
| '<u>\<skill\></u>*Bow Rapid Shot 03*' | SKILL\_NODE\_GRAPH | 11 | '`1082130447`' | 21001 | 20002 | **12** | 1 | 0.3 | dependency |
| '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | SKILL\_NODE\_GRAPH | 11 | '`1082130449`' | 21001 | 20002 | **4** | 1 | 0.3 | dependency |
| '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | SKILL\_NODE\_GRAPH | 11 | '`1082130450`' | 21001 | 20002 | **4** | 1 | 0.3 | dependency |
| '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | SKILL\_NODE\_GRAPH | 11 | '`1082130451`' | 21001 | 20002 | **4** | 1 | 0.3 | dependency |

## Resources (2)

| Name | Class | Class id | Guid | Section | Parent | Mounted graphs |
| --- | --- | ---: | --- | --- | --- | --- |
| "**Bow Combo**" | SKILL | 8 | '`1098907656`' |   | \[combo\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*Bow Combo: Turn Towards Target*'<br>skill: '<u>\<skill\></u>*Bow Rapid Shot 01*'<br>skill: '<u>\<skill\></u>*Bow Rapid Shot 02*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*'<br>skill: '<u>\<skill\></u>*Bow Rapid Shot 03*' |
| "**Bow Aiming**" | SKILL | 8 | '`1098907657`' |   | \[aiming\] | skill: '<u>\<skill\></u>*Charge Effect\_Pyro 01*'<br>skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*Charge Effect\_Pyro 02*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*'<br>skill: '<u>\<skill\></u>*Charge Effect\_Pyro 03*'<br>skill: '<u>\<skill\></u>*Bow Charged Rapid Shot 01*'<br>skill: '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' |

## File `skill_graphs.gia`

## Graphs (12)

| Name | Class | Class id | Guid | Kind | Service | Nodes | Entry slot |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: |
| '<u>\<skill\></u>*1*' | SKILL\_NODE\_GRAPH | 11 | '`1082130433`' | 21001 | 20002 | **1** | 1 |
| '<u>\<skill\></u>*2*' | SKILL\_NODE\_GRAPH | 11 | '`1082130437`' | 21001 | 20002 | **1** | 1 |
| '<u>\<skill\></u>*3*' | SKILL\_NODE\_GRAPH | 11 | '`1082130435`' | 21001 | 20002 | **1** | 1 |
| '<u>\<skill\></u>*4*' | SKILL\_NODE\_GRAPH | 11 | '`1082130434`' | 21001 | 20002 | **1** | 1 |
| '<u>\<skill\></u>*5*' | SKILL\_NODE\_GRAPH | 11 | '`1082130438`' | 21001 | 20002 | **1** | 1 |
| '<u>\<skill\></u>*6*' | SKILL\_NODE\_GRAPH | 11 | '`1082130436`' | 21001 | 20002 | **1** | 1 |
| '<u>\<creation\></u>*Creation1*' | CREATION\_SKILL\_GRAPH | 52 | '`1082130439`' | 21001 | 20008 | **1** | 1 |
| '<u>\<creation\></u>*Creation2*' | CREATION\_SKILL\_GRAPH | 52 | '`1082130441`' | 21001 | 20008 | **1** | 1 |
| '<u>\<creation\></u>*Creation3*' | CREATION\_SKILL\_GRAPH | 52 | '`1082130440`' | 21001 | 20008 | **1** | 1 |
| '<u>\<skill\></u>*Control1*' | CHARACTER\_CONTROL\_SKILL\_GRAPH | 64 | '`1082130442`' | 21001 | 20010 | **1** | 1 |
| '<u>\<skill\></u>*Control2*' | CHARACTER\_CONTROL\_SKILL\_GRAPH | 64 | '`1082130444`' | 21001 | 20010 | **1** | 1 |
| '<u>\<skill\></u>*Control3*' | CHARACTER\_CONTROL\_SKILL\_GRAPH | 64 | '`1082130443`' | 21001 | 20010 | **1** | 1 |

## Resources (12)

| Name | Class | Class id | Guid | Section | Parent | Mounted graphs |
| --- | --- | ---: | --- | --- | --- | --- |
| "**Instant**" | SKILL | 8 | '`1098907650`' |   | \[instant\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Combo**" | SKILL | 8 | '`1098907651`' |   | \[combo\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Normal**" | SKILL | 8 | '`1098907652`' |   | \[normal\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Aiming**" | SKILL | 8 | '`1098907653`' |   | \[aiming\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Set**" | SKILL | 8 | '`1098907654`' |   | \[set\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Air**" | SKILL | 8 | '`1098907655`' |   | \[air\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Hold**" | SKILL | 8 | '`1098907649`' |   | \[hold\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Control\_Hold**" | CONTROL\_SKILL | 65 | '`1228931075`' |   | \[control\_hold\] | skill: '<u>\<skill\></u>*Control1*'<br>skill: '<u>\<skill\></u>*Control2*'<br>skill: '<u>\<skill\></u>*Control3*' |
| "**Control\_Instant**" | CONTROL\_SKILL | 65 | '`1228931073`' |   | \[control\_instant\] | skill: '<u>\<skill\></u>*Control1*'<br>skill: '<u>\<skill\></u>*Control2*'<br>skill: '<u>\<skill\></u>*Control3*' |
| "**Control\_Normal**" | CONTROL\_SKILL | 65 | '`1228931074`' |   | \[control\_normal\] | skill: '<u>\<skill\></u>*Control1*'<br>skill: '<u>\<skill\></u>*Control2*'<br>skill: '<u>\<skill\></u>*Control3*' |
| "**Creation\_Normal**" | CUSTOM\_CREATION\_SKILL | 54 | '`1191182337`' |   | \[creation\_normal\] | skill: '<u>\<creation\></u>*Creation1*'<br>skill: '<u>\<creation\></u>*Creation2*'<br>skill: '<u>\<creation\></u>*Creation3*' |
| "**Creation\_Instant**" | CUSTOM\_CREATION\_SKILL | 54 | '`1191182338`' |   | \[creation\_instant\] | skill: '<u>\<creation\></u>*Creation1*'<br>skill: '<u>\<creation\></u>*Creation2*'<br>skill: '<u>\<creation\></u>*Creation3*' |

---

# Refs

## Reference index

Scanned 2 files:

- `skill_bow.gia`
- `skill_graphs.gia`

## References

### `literal_id` (7)

| literal\_id | Ref |
| --- | --- |
| "**Cfg:10002007**" | **1**<br>'<u>\<skill\></u>*Charge Effect\_Pyro 01*' |
| "**Cfg:10002008**" | **1**<br>'<u>\<skill\></u>*Charge Effect\_Pyro 02*' |
| "**Cfg:10002009**" | **1**<br>'<u>\<skill\></u>*Charge Effect\_Pyro 03*' |
| "**Pfb:1077936129**" | **3**<br>'<u>\<skill\></u>*Bow Rapid Shot 01*'<br>'<u>\<skill\></u>*Bow Rapid Shot 02*'<br>'<u>\<skill\></u>*Bow Rapid Shot 03*' |
| "**Pfb:1077936130**" | **3**<br>'<u>\<skill\></u>*Bow Rapid Shot 01*'<br>'<u>\<skill\></u>*Bow Rapid Shot 02*'<br>'<u>\<skill\></u>*Bow Rapid Shot 03*' |
| "**Pfb:1077936131**" | **1**<br>'<u>\<skill\></u>*Bow Charged Rapid Shot 02*' |
| "**Pfb:1077936132**" | **1**<br>'<u>\<skill\></u>*Bow Charged Rapid Shot 01*' |

### `mount` (21)

| mount | skill |
| --- | --- |
| '<u>\<skill\></u>*1*' | **9**<br>SKILL:"**Bow Combo**"<br>SKILL:"**Bow Aiming**"<br>SKILL:"**Instant**"<br>SKILL:"**Combo**"<br>SKILL:"**Normal**"<br>SKILL:"**Aiming**"<br>SKILL:"**Set**"<br>SKILL:"**Air**"<br>SKILL:"**Hold**" |
| '<u>\<skill\></u>*2*' | **9**<br>SKILL:"**Bow Combo**"<br>SKILL:"**Bow Aiming**"<br>SKILL:"**Instant**"<br>SKILL:"**Combo**"<br>SKILL:"**Normal**"<br>SKILL:"**Aiming**"<br>SKILL:"**Set**"<br>SKILL:"**Air**"<br>SKILL:"**Hold**" |
| '<u>\<skill\></u>*3*' | **9**<br>SKILL:"**Bow Combo**"<br>SKILL:"**Bow Aiming**"<br>SKILL:"**Instant**"<br>SKILL:"**Combo**"<br>SKILL:"**Normal**"<br>SKILL:"**Aiming**"<br>SKILL:"**Set**"<br>SKILL:"**Air**"<br>SKILL:"**Hold**" |
| '<u>\<skill\></u>*4*' | **9**<br>SKILL:"**Bow Combo**"<br>SKILL:"**Bow Aiming**"<br>SKILL:"**Instant**"<br>SKILL:"**Combo**"<br>SKILL:"**Normal**"<br>SKILL:"**Aiming**"<br>SKILL:"**Set**"<br>SKILL:"**Air**"<br>SKILL:"**Hold**" |
| '<u>\<skill\></u>*5*' | **9**<br>SKILL:"**Bow Combo**"<br>SKILL:"**Bow Aiming**"<br>SKILL:"**Instant**"<br>SKILL:"**Combo**"<br>SKILL:"**Normal**"<br>SKILL:"**Aiming**"<br>SKILL:"**Set**"<br>SKILL:"**Air**"<br>SKILL:"**Hold**" |
| '<u>\<skill\></u>*6*' | **9**<br>SKILL:"**Bow Combo**"<br>SKILL:"**Bow Aiming**"<br>SKILL:"**Instant**"<br>SKILL:"**Combo**"<br>SKILL:"**Normal**"<br>SKILL:"**Aiming**"<br>SKILL:"**Set**"<br>SKILL:"**Air**"<br>SKILL:"**Hold**" |
| '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | **1**<br>SKILL:"**Bow Aiming**" |
| '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | **1**<br>SKILL:"**Bow Aiming**" |
| '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | **1**<br>SKILL:"**Bow Combo**" |
| '<u>\<skill\></u>*Bow Rapid Shot 01*' | **1**<br>SKILL:"**Bow Combo**" |
| '<u>\<skill\></u>*Bow Rapid Shot 02*' | **1**<br>SKILL:"**Bow Combo**" |
| '<u>\<skill\></u>*Bow Rapid Shot 03*' | **1**<br>SKILL:"**Bow Combo**" |
| '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | **1**<br>SKILL:"**Bow Aiming**" |
| '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | **1**<br>SKILL:"**Bow Aiming**" |
| '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | **1**<br>SKILL:"**Bow Aiming**" |
| '<u>\<creation\></u>*Creation1*' | **2**<br>CUSTOM\_CREATION\_SKILL:"**Creation\_Normal**"<br>CUSTOM\_CREATION\_SKILL:"**Creation\_Instant**" |
| '<u>\<creation\></u>*Creation2*' | **2**<br>CUSTOM\_CREATION\_SKILL:"**Creation\_Normal**"<br>CUSTOM\_CREATION\_SKILL:"**Creation\_Instant**" |
| '<u>\<creation\></u>*Creation3*' | **2**<br>CUSTOM\_CREATION\_SKILL:"**Creation\_Normal**"<br>CUSTOM\_CREATION\_SKILL:"**Creation\_Instant**" |
| '<u>\<skill\></u>*Control1*' | **3**<br>CONTROL\_SKILL:"**Control\_Hold**"<br>CONTROL\_SKILL:"**Control\_Instant**"<br>CONTROL\_SKILL:"**Control\_Normal**" |
| '<u>\<skill\></u>*Control2*' | **3**<br>CONTROL\_SKILL:"**Control\_Hold**"<br>CONTROL\_SKILL:"**Control\_Instant**"<br>CONTROL\_SKILL:"**Control\_Normal**" |
| '<u>\<skill\></u>*Control3*' | **3**<br>CONTROL\_SKILL:"**Control\_Hold**"<br>CONTROL\_SKILL:"**Control\_Instant**"<br>CONTROL\_SKILL:"**Control\_Normal**" |

---

# Calls

## File `skill_bow.gia`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (15)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*1*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*2*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*3*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*4*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*5*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*6*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0001 | out(0) =\> Camera\_Orientation\_Detection\_Data\$0003 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0001 | out(0) =\> Camera\_Orientation\_Detection\_Data\$0003 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0001 | out(0) =\> Double\_Branch\$0009 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0001 | out(0) =\> Double\_Branch\$0009 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0001 | out(0) =\> Double\_Branch\$0009 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0001 | out(0) =\> Double\_Branch\$0009 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | \$0001 | out(0) =\> Play\_Timed\_Effects\$0002 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | \$0001 | out(0) =\> Play\_Timed\_Effects\$0002 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | \$0001 | out(0) =\> Play\_Timed\_Effects\$0002 |

## Execution node calls (24)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Camera\_Orientation\_Detection\_Data** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0003 | in(0) \<= Node\_Graph\_Starts\$0001<br>Target\_Type = *Enum*(All Except Self)<br>Launch\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Nearest\_Distance = 0.00<br>Furthest\_Distance = 1000.00 | out(0) =\> Fixed\_Point\_Projectile\_Launch\$0002<br>used: Target\_Rotation<br>dropped: Target\_Location |
| **Camera\_Orientation\_Detection\_Data** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0003 | in(0) \<= Node\_Graph\_Starts\$0001<br>Target\_Type = *Enum*(All Except Self)<br>Launch\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Nearest\_Distance = 0.00<br>Furthest\_Distance = 1000.00 | out(0) =\> Fixed\_Point\_Projectile\_Launch\$0002<br>used: Target\_Rotation<br>dropped: Target\_Location |
| **Double\_Branch** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0009 | in(0) \<= Node\_Graph\_Starts\$0001<br>Condition \<= Query\_If\_Entity\_Is\_on\_the\_Field\$0012 | out(Yes) =\> Double\_Branch\$0014<br>out(No) =\> Player\_Turning\$0013 |
| **Double\_Branch** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0014 | in(0) \<= Double\_Branch\$0009 out(Yes)<br>Condition \<= Less\_Than\$0002 | out(Yes) =\> Player\_Turning\$0016<br>out(No) =\> Player\_Turning\$0017 |
| **Double\_Branch** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0009 | in(0) \<= Node\_Graph\_Starts\$0001<br>Condition \<= Query\_If\_Entity\_Is\_on\_the\_Field\$0008 | out(Yes) =\> Player\_Turning\$0012<br>out(No) =\> Fixed\_Point\_Projectile\_Launch\$0002 |
| **Double\_Branch** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0009 | in(0) \<= Node\_Graph\_Starts\$0001<br>Condition \<= Query\_If\_Entity\_Is\_on\_the\_Field\$0008 | out(Yes) =\> Player\_Turning\$0012<br>out(No) =\> Fixed\_Point\_Projectile\_Launch\$0007 |
| **Double\_Branch** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0009 | in(0) \<= Node\_Graph\_Starts\$0001<br>Condition \<= Query\_If\_Entity\_Is\_on\_the\_Field\$0008 | out(Yes) =\> Player\_Turning\$0012<br>out(No) =\> Fixed\_Point\_Projectile\_Launch\$0007 |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0002 | in(0) \<= Camera\_Orientation\_Detection\_Data\$0003<br>Projectile\_s\_Prefab\_ID = 1077936132<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Create\_Rotation \<= Camera\_Orientation\_Detection\_Data\$0003.Target\_Rotation<br>Track\_Target = null (default)<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0006 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0002 | in(0) \<= Camera\_Orientation\_Detection\_Data\$0003<br>Projectile\_s\_Prefab\_ID = 1077936131<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Create\_Rotation \<= Camera\_Orientation\_Detection\_Data\$0003.Target\_Rotation<br>Track\_Target = null (default)<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0006 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0002 | in(0) \<= Double\_Branch\$0009 out(No)<br>Projectile\_s\_Prefab\_ID = 1077936130<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0003<br>Track\_Target = null (default)<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0006 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0010 | in(0) \<= Player\_Turning\$0012<br>Projectile\_s\_Prefab\_ID = 1077936129<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0003<br>Track\_Target \<= Get\_Unit\_Attack\_Target\$0007<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0011 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0007 | in(0) \<= Double\_Branch\$0009 out(No)<br>Projectile\_s\_Prefab\_ID = 1077936130<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0004<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0006<br>Track\_Target = null (default)<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0003 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0010 | in(0) \<= Player\_Turning\$0012<br>Projectile\_s\_Prefab\_ID = 1077936129<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0004<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0006<br>Track\_Target \<= Get\_Unit\_Attack\_Target\$0002<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0011 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0007 | in(0) \<= Double\_Branch\$0009 out(No)<br>Projectile\_s\_Prefab\_ID = 1077936130<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0004<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0006<br>Track\_Target = null (default)<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0003 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0010 | in(0) \<= Player\_Turning\$0012<br>Projectile\_s\_Prefab\_ID = 1077936129<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0004<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0006<br>Track\_Target \<= Get\_Unit\_Attack\_Target\$0002<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0011 | out(0) =\> *void* |
| **Play\_Timed\_Effects** | '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | \$0002 | in(0) \<= Node\_Graph\_Starts\$0001<br>Special\_Effects\_Asset\_Configuration\_ID = 10002007<br>Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Rotate = *Vec*(0, 0, 0)<br>Zoom\_Multiplier = 1.00<br>Special\_Effects\_Asset = 0 (default)<br>Play\_Default\_Sound\_Effect = true (default) | out(0) =\> *void* |
| **Play\_Timed\_Effects** | '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | \$0002 | in(0) \<= Node\_Graph\_Starts\$0001<br>Special\_Effects\_Asset\_Configuration\_ID = 10002008<br>Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Rotate = *Vec*(0, 0, 0)<br>Zoom\_Multiplier = 1.00<br>Special\_Effects\_Asset = 0 (default)<br>Play\_Default\_Sound\_Effect = true (default) | out(0) =\> *void* |
| **Play\_Timed\_Effects** | '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | \$0002 | in(0) \<= Node\_Graph\_Starts\$0001<br>Special\_Effects\_Asset\_Configuration\_ID = 10002009<br>Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Rotate = *Vec*(0, 0, 0)<br>Zoom\_Multiplier = 1.00<br>Special\_Effects\_Asset = 0 (default)<br>Play\_Default\_Sound\_Effect = true (default) | out(0) =\> *void* |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0013 | in(0) \<= Double\_Branch\$0009 out(No)<br>Turning\_Mode = *Enum*(Input First, Then Target) | out(0) =\> *void* |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0016 | in(0) \<= Double\_Branch\$0014 out(Yes)<br>Turning\_Mode = *Enum*(Target Orientation) | out(0) =\> *void* |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0017 | in(0) \<= Double\_Branch\$0014 out(No)<br>Turning\_Mode = *Enum*(Input First, Then Target) | out(0) =\> *void* |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0012 | in(0) \<= Double\_Branch\$0009 out(Yes)<br>Turning\_Mode = *Enum*(Target Orientation) | out(0) =\> Fixed\_Point\_Projectile\_Launch\$0010 |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0012 | in(0) \<= Double\_Branch\$0009 out(Yes)<br>Turning\_Mode = *Enum*(Target Orientation) | out(0) =\> Fixed\_Point\_Projectile\_Launch\$0010 |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0012 | in(0) \<= Double\_Branch\$0009 out(Yes)<br>Turning\_Mode = *Enum*(Target Orientation) | out(0) =\> Fixed\_Point\_Projectile\_Launch\$0010 |

## Data node reads (43)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **\_3D\_Vector\_Modulo\_Operation\_\_sic\_\_Magnitude** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0003 | \_3D\_Vector \<= Create\_3D\_Vector\$0004 | used: Result |
| **\_3D\_Vector\_Subtraction** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0006 | \_3D\_Vector\_1 \<= Get\_Entity\_Location\$0008<br>\_3D\_Vector\_2 \<= Get\_Entity\_Location\$0007 | used: Calculation\_Result |
| **Create\_3D\_Vector** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0004 | X\_Component \<= Split\_3D\_Vector\$0005.X\_Component<br>Y\_Component = 0.00<br>Z\_Component \<= Split\_3D\_Vector\$0005.Z\_Component | used: \_3D\_Vector |
| **Get\_Entity\_Location** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0007 | Entity \<= Get\_Self\_Entity\$0010 | used: Location |
| **Get\_Entity\_Location** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0008 | Entity \<= Get\_Unit\_Attack\_Target\$0011 | used: Location |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0004 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0004 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0010 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0004 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0005 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0005 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | \$0003 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | \$0003 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | \$0003 |   | used: Self\_Entity |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0004<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0004<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0004<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0004 | Target\_Entity \<= Get\_Self\_Entity\$0005<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0004 | Target\_Entity \<= Get\_Self\_Entity\$0005<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0003<br>Attachment\_Point\_Name = "`GI_HandL`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0003<br>Attachment\_Point\_Name = "`GI_HandL`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0003<br>Attachment\_Point\_Name = "`GI_HandL`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Rotation** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0003 | Target\_Entity \<= Get\_Self\_Entity\$0004<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Rotation |
| **Get\_Target\_Attachment\_Point\_Rotation** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0006 | Target\_Entity \<= Get\_Self\_Entity\$0005<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Rotation |
| **Get\_Target\_Attachment\_Point\_Rotation** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0006 | Target\_Entity \<= Get\_Self\_Entity\$0005<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Rotation |
| **Get\_Unit\_Attack\_Target** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0011 | Unit\_Entity \<= Get\_Self\_Entity\$0010 | used: Attack\_Target\_Entity |
| **Get\_Unit\_Attack\_Target** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0007 | Unit\_Entity \<= Get\_Self\_Entity\$0004 | used: Attack\_Target\_Entity |
| **Get\_Unit\_Attack\_Target** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0002 | Unit\_Entity \<= Get\_Self\_Entity\$0005 | used: Attack\_Target\_Entity |
| **Get\_Unit\_Attack\_Target** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0002 | Unit\_Entity \<= Get\_Self\_Entity\$0005 | used: Attack\_Target\_Entity |
| **Less\_Than** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0002 | \_1 \<= \_3D\_Vector\_Modulo\_Operation\_\_sic\_\_Magnitude\$0003<br>\_2 = 15.00 | used: Result |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0006 | Target\_Entity \<= Get\_Self\_Entity\$0004 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0006 | Target\_Entity \<= Get\_Self\_Entity\$0004 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0006 | Target\_Entity \<= Get\_Self\_Entity\$0004 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0011 | Target\_Entity \<= Get\_Self\_Entity\$0004 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0003 | Target\_Entity \<= Get\_Self\_Entity\$0005 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0011 | Target\_Entity \<= Get\_Self\_Entity\$0005 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0003 | Target\_Entity \<= Get\_Self\_Entity\$0005 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0011 | Target\_Entity \<= Get\_Self\_Entity\$0005 | used: Faction |
| **Query\_If\_Entity\_Is\_on\_the\_Field** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0012 | Target\_Entity \<= Get\_Unit\_Attack\_Target\$0011 | used: On\_the\_Field |
| **Query\_If\_Entity\_Is\_on\_the\_Field** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0008 | Target\_Entity \<= Get\_Unit\_Attack\_Target\$0007 | used: On\_the\_Field |
| **Query\_If\_Entity\_Is\_on\_the\_Field** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0008 | Target\_Entity \<= Get\_Unit\_Attack\_Target\$0002 | used: On\_the\_Field |
| **Query\_If\_Entity\_Is\_on\_the\_Field** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0008 | Target\_Entity \<= Get\_Unit\_Attack\_Target\$0002 | used: On\_the\_Field |
| **Split\_3D\_Vector** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0005 | \_3D\_Vector \<= \_3D\_Vector\_Subtraction\$0006 | used: X\_Component, Z\_Component<br>dropped: Y\_Component |

---

## File `skill_graphs.gia`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (12)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*1*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*2*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*3*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*4*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*5*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*6*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Control1*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Control2*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Control3*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*Creation1*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*Creation2*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*Creation3*' | \$0001 | out(0) =\> *void* |

## Execution node calls (0)

(none)

## Data node reads (0)

(none)

---

# Warns

## Warnings and limits

Scanned 2 files:

- `skill_bow.gia`
- `skill_graphs.gia`

## Findings

| Level | Type | Message | File |
| --- | --- | --- | --- |
| **WARN** | missing-prefab-reference | \[2\] **Fixed-Point Projectile Launch** `in#0` "Projectile's Prefab ID" in graph '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' holds the prefab id 1077936132 (id type: Object (prefab)), which no resource of this file has | `skill_bow.gia` |
| **WARN** | missing-prefab-reference | \[2\] **Fixed-Point Projectile Launch** `in#0` "Projectile's Prefab ID" in graph '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' holds the prefab id 1077936131 (id type: Object (prefab)), which no resource of this file has | `skill_bow.gia` |
| **WARN** | missing-prefab-reference | \[2\] **Fixed-Point Projectile Launch** `in#0` "Projectile's Prefab ID" in graph '<u>\<skill\></u>*Bow Rapid Shot 01*' holds the prefab id 1077936130 (id type: Object (prefab)), which no resource of this file has | `skill_bow.gia` |
| **WARN** | missing-prefab-reference | \[10\] **Fixed-Point Projectile Launch** `in#0` "Projectile's Prefab ID" in graph '<u>\<skill\></u>*Bow Rapid Shot 01*' holds the prefab id 1077936129 (id type: Object (prefab)), which no resource of this file has | `skill_bow.gia` |
| **WARN** | missing-prefab-reference | \[7\] **Fixed-Point Projectile Launch** `in#0` "Projectile's Prefab ID" in graph '<u>\<skill\></u>*Bow Rapid Shot 02*' holds the prefab id 1077936130 (id type: Object (prefab)), which no resource of this file has | `skill_bow.gia` |
| **WARN** | missing-prefab-reference | \[10\] **Fixed-Point Projectile Launch** `in#0` "Projectile's Prefab ID" in graph '<u>\<skill\></u>*Bow Rapid Shot 02*' holds the prefab id 1077936129 (id type: Object (prefab)), which no resource of this file has | `skill_bow.gia` |
| **WARN** | missing-prefab-reference | \[7\] **Fixed-Point Projectile Launch** `in#0` "Projectile's Prefab ID" in graph '<u>\<skill\></u>*Bow Rapid Shot 03*' holds the prefab id 1077936130 (id type: Object (prefab)), which no resource of this file has | `skill_bow.gia` |
| **WARN** | missing-prefab-reference | \[10\] **Fixed-Point Projectile Launch** `in#0` "Projectile's Prefab ID" in graph '<u>\<skill\></u>*Bow Rapid Shot 03*' holds the prefab id 1077936129 (id type: Object (prefab)), which no resource of this file has | `skill_bow.gia` |

---

## Unused resources

(no unused graphs or prefabs)

---

## Limits

| Resource | Used / max |
| --- | ---: |
| SKILL | 9/100 |

---

## Top graphs by node count

| Graph | Effective nodes | File |
| --- | ---: | --- |
| '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | 16/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*Bow Rapid Shot 01*' | 12/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*Bow Rapid Shot 02*' | 12/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*Bow Rapid Shot 03*' | 12/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | 6/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | 6/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | 4/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | 4/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | 4/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*1*' | 1/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*2*' | 1/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*3*' | 1/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*4*' | 1/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*5*' | 1/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*6*' | 1/3000 | `skill_bow.gia` |
| '<u>\<skill\></u>*1*' | 1/3000 | `skill_graphs.gia` |
| '<u>\<skill\></u>*2*' | 1/3000 | `skill_graphs.gia` |
| '<u>\<skill\></u>*3*' | 1/3000 | `skill_graphs.gia` |
| '<u>\<skill\></u>*4*' | 1/3000 | `skill_graphs.gia` |
| '<u>\<skill\></u>*5*' | 1/3000 | `skill_graphs.gia` |
