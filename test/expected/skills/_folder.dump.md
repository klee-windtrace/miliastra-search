# FILE `skill_bow.gia`

## Graphs

**GRAPH** '<u>\<skill\></u>*1*' SKILL\_NODE\_GRAPH guid='`1082130433`' nodes=1 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*2*' SKILL\_NODE\_GRAPH guid='`1082130437`' nodes=1 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*3*' SKILL\_NODE\_GRAPH guid='`1082130435`' nodes=1 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*4*' SKILL\_NODE\_GRAPH guid='`1082130434`' nodes=1 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*5*' SKILL\_NODE\_GRAPH guid='`1082130438`' nodes=1 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*6*' SKILL\_NODE\_GRAPH guid='`1082130436`' nodes=1 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' SKILL\_NODE\_GRAPH guid='`1082130452`' nodes=6 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' SKILL\_NODE\_GRAPH guid='`1082130453`' nodes=6 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' SKILL\_NODE\_GRAPH guid='`1082130448`' nodes=16 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*Bow Rapid Shot 01*' SKILL\_NODE\_GRAPH guid='`1082130445`' nodes=12 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*Bow Rapid Shot 02*' SKILL\_NODE\_GRAPH guid='`1082130446`' nodes=12 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*Bow Rapid Shot 03*' SKILL\_NODE\_GRAPH guid='`1082130447`' nodes=12 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*Charge Effect\_Pyro 01*' SKILL\_NODE\_GRAPH guid='`1082130449`' nodes=4 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*Charge Effect\_Pyro 02*' SKILL\_NODE\_GRAPH guid='`1082130450`' nodes=4 role=dependency<br>
**GRAPH** '<u>\<skill\></u>*Charge Effect\_Pyro 03*' SKILL\_NODE\_GRAPH guid='`1082130451`' nodes=4 role=dependency

## Resources

**RESOURCE** "**Bow Combo**" SKILL guid='`1098907656`' parent=\[combo\]<br>
MOUNT '<u>\<skill\></u>*1*' -\> SKILL "**Bow Combo**" skill<br>
MOUNT '<u>\<skill\></u>*2*' -\> SKILL "**Bow Combo**" skill<br>
MOUNT '<u>\<skill\></u>*3*' -\> SKILL "**Bow Combo**" skill<br>
MOUNT '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' -\> SKILL "**Bow Combo**" skill<br>
MOUNT '<u>\<skill\></u>*Bow Rapid Shot 01*' -\> SKILL "**Bow Combo**" skill<br>
MOUNT '<u>\<skill\></u>*Bow Rapid Shot 02*' -\> SKILL "**Bow Combo**" skill<br>
MOUNT '<u>\<skill\></u>*4*' -\> SKILL "**Bow Combo**" skill<br>
MOUNT '<u>\<skill\></u>*5*' -\> SKILL "**Bow Combo**" skill<br>
MOUNT '<u>\<skill\></u>*6*' -\> SKILL "**Bow Combo**" skill<br>
MOUNT '<u>\<skill\></u>*Bow Rapid Shot 03*' -\> SKILL "**Bow Combo**" skill<br>
**RESOURCE** "**Bow Aiming**" SKILL guid='`1098907657`' parent=\[aiming\]<br>
MOUNT '<u>\<skill\></u>*Charge Effect\_Pyro 01*' -\> SKILL "**Bow Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*1*' -\> SKILL "**Bow Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*2*' -\> SKILL "**Bow Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*3*' -\> SKILL "**Bow Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*Charge Effect\_Pyro 02*' -\> SKILL "**Bow Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*4*' -\> SKILL "**Bow Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*5*' -\> SKILL "**Bow Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*6*' -\> SKILL "**Bow Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*Charge Effect\_Pyro 03*' -\> SKILL "**Bow Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' -\> SKILL "**Bow Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' -\> SKILL "**Bow Aiming**" skill

# FILE `skill_graphs.gia`

## Graphs

**GRAPH** '<u>\<skill\></u>*1*' SKILL\_NODE\_GRAPH guid='`1082130433`' nodes=1<br>
**GRAPH** '<u>\<skill\></u>*2*' SKILL\_NODE\_GRAPH guid='`1082130437`' nodes=1<br>
**GRAPH** '<u>\<skill\></u>*3*' SKILL\_NODE\_GRAPH guid='`1082130435`' nodes=1<br>
**GRAPH** '<u>\<skill\></u>*4*' SKILL\_NODE\_GRAPH guid='`1082130434`' nodes=1<br>
**GRAPH** '<u>\<skill\></u>*5*' SKILL\_NODE\_GRAPH guid='`1082130438`' nodes=1<br>
**GRAPH** '<u>\<skill\></u>*6*' SKILL\_NODE\_GRAPH guid='`1082130436`' nodes=1<br>
**GRAPH** '<u>\<creation\></u>*Creation1*' CREATION\_SKILL\_GRAPH guid='`1082130439`' nodes=1<br>
**GRAPH** '<u>\<creation\></u>*Creation2*' CREATION\_SKILL\_GRAPH guid='`1082130441`' nodes=1<br>
**GRAPH** '<u>\<creation\></u>*Creation3*' CREATION\_SKILL\_GRAPH guid='`1082130440`' nodes=1<br>
**GRAPH** '<u>\<skill\></u>*Control1*' CHARACTER\_CONTROL\_SKILL\_GRAPH guid='`1082130442`' nodes=1<br>
**GRAPH** '<u>\<skill\></u>*Control2*' CHARACTER\_CONTROL\_SKILL\_GRAPH guid='`1082130444`' nodes=1<br>
**GRAPH** '<u>\<skill\></u>*Control3*' CHARACTER\_CONTROL\_SKILL\_GRAPH guid='`1082130443`' nodes=1

## Resources

**RESOURCE** "**Instant**" SKILL guid='`1098907650`' parent=\[instant\]<br>
MOUNT '<u>\<skill\></u>*1*' -\> SKILL "**Instant**" skill<br>
MOUNT '<u>\<skill\></u>*2*' -\> SKILL "**Instant**" skill<br>
MOUNT '<u>\<skill\></u>*3*' -\> SKILL "**Instant**" skill<br>
MOUNT '<u>\<skill\></u>*4*' -\> SKILL "**Instant**" skill<br>
MOUNT '<u>\<skill\></u>*5*' -\> SKILL "**Instant**" skill<br>
MOUNT '<u>\<skill\></u>*6*' -\> SKILL "**Instant**" skill<br>
**RESOURCE** "**Combo**" SKILL guid='`1098907651`' parent=\[combo\]<br>
MOUNT '<u>\<skill\></u>*1*' -\> SKILL "**Combo**" skill<br>
MOUNT '<u>\<skill\></u>*2*' -\> SKILL "**Combo**" skill<br>
MOUNT '<u>\<skill\></u>*3*' -\> SKILL "**Combo**" skill<br>
MOUNT '<u>\<skill\></u>*4*' -\> SKILL "**Combo**" skill<br>
MOUNT '<u>\<skill\></u>*5*' -\> SKILL "**Combo**" skill<br>
MOUNT '<u>\<skill\></u>*6*' -\> SKILL "**Combo**" skill<br>
**RESOURCE** "**Normal**" SKILL guid='`1098907652`' parent=\[normal\]<br>
MOUNT '<u>\<skill\></u>*1*' -\> SKILL "**Normal**" skill<br>
MOUNT '<u>\<skill\></u>*2*' -\> SKILL "**Normal**" skill<br>
MOUNT '<u>\<skill\></u>*3*' -\> SKILL "**Normal**" skill<br>
MOUNT '<u>\<skill\></u>*4*' -\> SKILL "**Normal**" skill<br>
MOUNT '<u>\<skill\></u>*5*' -\> SKILL "**Normal**" skill<br>
MOUNT '<u>\<skill\></u>*6*' -\> SKILL "**Normal**" skill<br>
**RESOURCE** "**Aiming**" SKILL guid='`1098907653`' parent=\[aiming\]<br>
MOUNT '<u>\<skill\></u>*1*' -\> SKILL "**Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*2*' -\> SKILL "**Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*3*' -\> SKILL "**Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*4*' -\> SKILL "**Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*5*' -\> SKILL "**Aiming**" skill<br>
MOUNT '<u>\<skill\></u>*6*' -\> SKILL "**Aiming**" skill<br>
**RESOURCE** "**Set**" SKILL guid='`1098907654`' parent=\[set\]<br>
MOUNT '<u>\<skill\></u>*1*' -\> SKILL "**Set**" skill<br>
MOUNT '<u>\<skill\></u>*2*' -\> SKILL "**Set**" skill<br>
MOUNT '<u>\<skill\></u>*3*' -\> SKILL "**Set**" skill<br>
MOUNT '<u>\<skill\></u>*4*' -\> SKILL "**Set**" skill<br>
MOUNT '<u>\<skill\></u>*5*' -\> SKILL "**Set**" skill<br>
MOUNT '<u>\<skill\></u>*6*' -\> SKILL "**Set**" skill<br>
**RESOURCE** "**Air**" SKILL guid='`1098907655`' parent=\[air\]<br>
MOUNT '<u>\<skill\></u>*1*' -\> SKILL "**Air**" skill<br>
MOUNT '<u>\<skill\></u>*2*' -\> SKILL "**Air**" skill<br>
MOUNT '<u>\<skill\></u>*3*' -\> SKILL "**Air**" skill<br>
MOUNT '<u>\<skill\></u>*4*' -\> SKILL "**Air**" skill<br>
MOUNT '<u>\<skill\></u>*5*' -\> SKILL "**Air**" skill<br>
MOUNT '<u>\<skill\></u>*6*' -\> SKILL "**Air**" skill<br>
**RESOURCE** "**Hold**" SKILL guid='`1098907649`' parent=\[hold\]<br>
MOUNT '<u>\<skill\></u>*1*' -\> SKILL "**Hold**" skill<br>
MOUNT '<u>\<skill\></u>*2*' -\> SKILL "**Hold**" skill<br>
MOUNT '<u>\<skill\></u>*3*' -\> SKILL "**Hold**" skill<br>
MOUNT '<u>\<skill\></u>*4*' -\> SKILL "**Hold**" skill<br>
MOUNT '<u>\<skill\></u>*5*' -\> SKILL "**Hold**" skill<br>
MOUNT '<u>\<skill\></u>*6*' -\> SKILL "**Hold**" skill<br>
**RESOURCE** "**Control\_Hold**" CONTROL\_SKILL guid='`1228931075`' parent=\[control\_hold\]<br>
MOUNT '<u>\<skill\></u>*Control1*' -\> CONTROL\_SKILL "**Control\_Hold**" skill<br>
MOUNT '<u>\<skill\></u>*Control2*' -\> CONTROL\_SKILL "**Control\_Hold**" skill<br>
MOUNT '<u>\<skill\></u>*Control3*' -\> CONTROL\_SKILL "**Control\_Hold**" skill<br>
**RESOURCE** "**Control\_Instant**" CONTROL\_SKILL guid='`1228931073`' parent=\[control\_instant\]<br>
MOUNT '<u>\<skill\></u>*Control1*' -\> CONTROL\_SKILL "**Control\_Instant**" skill<br>
MOUNT '<u>\<skill\></u>*Control2*' -\> CONTROL\_SKILL "**Control\_Instant**" skill<br>
MOUNT '<u>\<skill\></u>*Control3*' -\> CONTROL\_SKILL "**Control\_Instant**" skill<br>
**RESOURCE** "**Control\_Normal**" CONTROL\_SKILL guid='`1228931074`' parent=\[control\_normal\]<br>
MOUNT '<u>\<skill\></u>*Control1*' -\> CONTROL\_SKILL "**Control\_Normal**" skill<br>
MOUNT '<u>\<skill\></u>*Control2*' -\> CONTROL\_SKILL "**Control\_Normal**" skill<br>
MOUNT '<u>\<skill\></u>*Control3*' -\> CONTROL\_SKILL "**Control\_Normal**" skill<br>
**RESOURCE** "**Creation\_Normal**" CUSTOM\_CREATION\_SKILL guid='`1191182337`' parent=\[creation\_normal\]<br>
MOUNT '<u>\<creation\></u>*Creation1*' -\> CUSTOM\_CREATION\_SKILL "**Creation\_Normal**" skill<br>
MOUNT '<u>\<creation\></u>*Creation2*' -\> CUSTOM\_CREATION\_SKILL "**Creation\_Normal**" skill<br>
MOUNT '<u>\<creation\></u>*Creation3*' -\> CUSTOM\_CREATION\_SKILL "**Creation\_Normal**" skill<br>
**RESOURCE** "**Creation\_Instant**" CUSTOM\_CREATION\_SKILL guid='`1191182338`' parent=\[creation\_instant\]<br>
MOUNT '<u>\<creation\></u>*Creation1*' -\> CUSTOM\_CREATION\_SKILL "**Creation\_Instant**" skill<br>
MOUNT '<u>\<creation\></u>*Creation2*' -\> CUSTOM\_CREATION\_SKILL "**Creation\_Instant**" skill<br>
MOUNT '<u>\<creation\></u>*Creation3*' -\> CUSTOM\_CREATION\_SKILL "**Creation\_Instant**" skill
