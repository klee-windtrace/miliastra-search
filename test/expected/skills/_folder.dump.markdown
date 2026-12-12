# File `skill_bow.gia`

## Graphs (15)

| Name | Class | Guid | Nodes | Role |
| --- | --- | --- | ---: | --- |
| '<u>\<skill\></u>*1*' | SKILL\_NODE\_GRAPH | '`1082130433`' | **1** | dependency |
| '<u>\<skill\></u>*2*' | SKILL\_NODE\_GRAPH | '`1082130437`' | **1** | dependency |
| '<u>\<skill\></u>*3*' | SKILL\_NODE\_GRAPH | '`1082130435`' | **1** | dependency |
| '<u>\<skill\></u>*4*' | SKILL\_NODE\_GRAPH | '`1082130434`' | **1** | dependency |
| '<u>\<skill\></u>*5*' | SKILL\_NODE\_GRAPH | '`1082130438`' | **1** | dependency |
| '<u>\<skill\></u>*6*' | SKILL\_NODE\_GRAPH | '`1082130436`' | **1** | dependency |
| '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | SKILL\_NODE\_GRAPH | '`1082130452`' | **6** | dependency |
| '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | SKILL\_NODE\_GRAPH | '`1082130453`' | **6** | dependency |
| '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | SKILL\_NODE\_GRAPH | '`1082130448`' | **16** | dependency |
| '<u>\<skill\></u>*Bow Rapid Shot 01*' | SKILL\_NODE\_GRAPH | '`1082130445`' | **12** | dependency |
| '<u>\<skill\></u>*Bow Rapid Shot 02*' | SKILL\_NODE\_GRAPH | '`1082130446`' | **12** | dependency |
| '<u>\<skill\></u>*Bow Rapid Shot 03*' | SKILL\_NODE\_GRAPH | '`1082130447`' | **12** | dependency |
| '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | SKILL\_NODE\_GRAPH | '`1082130449`' | **4** | dependency |
| '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | SKILL\_NODE\_GRAPH | '`1082130450`' | **4** | dependency |
| '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | SKILL\_NODE\_GRAPH | '`1082130451`' | **4** | dependency |

## Resources (2)

| Name | Class | Guid | Parent | Mounted graphs |
| --- | --- | --- | --- | --- |
| "**Bow Combo**" | SKILL | '`1098907656`' | \[combo\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*Bow Combo: Turn Towards Target*'<br>skill: '<u>\<skill\></u>*Bow Rapid Shot 01*'<br>skill: '<u>\<skill\></u>*Bow Rapid Shot 02*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*'<br>skill: '<u>\<skill\></u>*Bow Rapid Shot 03*' |
| "**Bow Aiming**" | SKILL | '`1098907657`' | \[aiming\] | skill: '<u>\<skill\></u>*Charge Effect\_Pyro 01*'<br>skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*Charge Effect\_Pyro 02*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*'<br>skill: '<u>\<skill\></u>*Charge Effect\_Pyro 03*'<br>skill: '<u>\<skill\></u>*Bow Charged Rapid Shot 01*'<br>skill: '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' |

# File `skill_graphs.gia`

## Graphs (12)

| Name | Class | Guid | Nodes |
| --- | --- | --- | ---: |
| '<u>\<skill\></u>*1*' | SKILL\_NODE\_GRAPH | '`1082130433`' | **1** |
| '<u>\<skill\></u>*2*' | SKILL\_NODE\_GRAPH | '`1082130437`' | **1** |
| '<u>\<skill\></u>*3*' | SKILL\_NODE\_GRAPH | '`1082130435`' | **1** |
| '<u>\<skill\></u>*4*' | SKILL\_NODE\_GRAPH | '`1082130434`' | **1** |
| '<u>\<skill\></u>*5*' | SKILL\_NODE\_GRAPH | '`1082130438`' | **1** |
| '<u>\<skill\></u>*6*' | SKILL\_NODE\_GRAPH | '`1082130436`' | **1** |
| '<u>\<creation\></u>*Creation1*' | CREATION\_SKILL\_GRAPH | '`1082130439`' | **1** |
| '<u>\<creation\></u>*Creation2*' | CREATION\_SKILL\_GRAPH | '`1082130441`' | **1** |
| '<u>\<creation\></u>*Creation3*' | CREATION\_SKILL\_GRAPH | '`1082130440`' | **1** |
| '<u>\<skill\></u>*Control1*' | CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130442`' | **1** |
| '<u>\<skill\></u>*Control2*' | CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130444`' | **1** |
| '<u>\<skill\></u>*Control3*' | CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130443`' | **1** |

## Resources (12)

| Name | Class | Guid | Parent | Mounted graphs |
| --- | --- | --- | --- | --- |
| "**Instant**" | SKILL | '`1098907650`' | \[instant\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Combo**" | SKILL | '`1098907651`' | \[combo\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Normal**" | SKILL | '`1098907652`' | \[normal\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Aiming**" | SKILL | '`1098907653`' | \[aiming\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Set**" | SKILL | '`1098907654`' | \[set\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Air**" | SKILL | '`1098907655`' | \[air\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Hold**" | SKILL | '`1098907649`' | \[hold\] | skill: '<u>\<skill\></u>*1*'<br>skill: '<u>\<skill\></u>*2*'<br>skill: '<u>\<skill\></u>*3*'<br>skill: '<u>\<skill\></u>*4*'<br>skill: '<u>\<skill\></u>*5*'<br>skill: '<u>\<skill\></u>*6*' |
| "**Control\_Hold**" | CONTROL\_SKILL | '`1228931075`' | \[control\_hold\] | skill: '<u>\<skill\></u>*Control1*'<br>skill: '<u>\<skill\></u>*Control2*'<br>skill: '<u>\<skill\></u>*Control3*' |
| "**Control\_Instant**" | CONTROL\_SKILL | '`1228931073`' | \[control\_instant\] | skill: '<u>\<skill\></u>*Control1*'<br>skill: '<u>\<skill\></u>*Control2*'<br>skill: '<u>\<skill\></u>*Control3*' |
| "**Control\_Normal**" | CONTROL\_SKILL | '`1228931074`' | \[control\_normal\] | skill: '<u>\<skill\></u>*Control1*'<br>skill: '<u>\<skill\></u>*Control2*'<br>skill: '<u>\<skill\></u>*Control3*' |
| "**Creation\_Normal**" | CUSTOM\_CREATION\_SKILL | '`1191182337`' | \[creation\_normal\] | skill: '<u>\<creation\></u>*Creation1*'<br>skill: '<u>\<creation\></u>*Creation2*'<br>skill: '<u>\<creation\></u>*Creation3*' |
| "**Creation\_Instant**" | CUSTOM\_CREATION\_SKILL | '`1191182338`' | \[creation\_instant\] | skill: '<u>\<creation\></u>*Creation1*'<br>skill: '<u>\<creation\></u>*Creation2*'<br>skill: '<u>\<creation\></u>*Creation3*' |
