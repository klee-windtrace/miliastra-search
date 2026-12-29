# Warnings and limits

Scanned 8 files:

- `stage_0.gil`
- `stage_012379.gil`
- `stage_1.gil`
- `stage_2.gil`
- `stage_3.gil`
- `stage_6.gil`
- `stage_7.gil`
- `stage_9.gil`

## Findings

| Level | Type | Message | File |
| --- | --- | --- | --- |
| *INFO* | catch-all-listener | \[5\] **When Timer Is Triggered** in graph '*Send*' also runs code for every name: \[4\] **Send Signal** runs for every name (not a name switch) | `stage_012379.gil` |
| *INFO* | catch-all-listener | \[5\] **When Timer Is Triggered** in graph '*Send*' also runs code for every name: \[4\] **Send Signal** runs for every name (not a name switch) | `stage_2.gil` |
| *INFO* | signal-never-used | signal "**Signal\_3**" is declared but never sent or listened to in the scanned graphs | `stage_012379.gil` |
| *INFO* | signal-never-used | signal "**Signal\_1**" is declared but never sent or listened to in the scanned graphs | `stage_9.gil` |
| **WARN** | composite-definition-count-anomaly | composite "**Create Composite Node**" has **2** definition(s) in the scanned files (expected exactly 1) – guid=1073741825; guid=1073741825; this points to a structural bug in the GIL/GIA or in how this tool parsed it | `stage_012379.gil` |
| **WARN** | composite-definition-count-anomaly | composite "**Create Composite Node(1)**" has **2** definition(s) in the scanned files (expected exactly 1) – guid=1073741826; guid=1073741826; this points to a structural bug in the GIL/GIA or in how this tool parsed it | `stage_012379.gil` |
| *INFO* | custom-variable-undeclared | custom variable "**test**" (*Int*) is used in \['<u>\<filter\></u>*New Filter Node Graph\_1*'\] but no entity, prefab or template declares it | `stage_012379.gil` |
| *INFO* | custom-variable-undeclared | custom variable "**test**" (*Int*) is used in \['<u>\<filter\></u>*New Filter Node Graph\_1*'\] but no entity, prefab or template declares it | `stage_7.gil` |

---

## Unused resources

| Resource | Guid | Name | File |
| --- | --- | --- | --- |
| OBJECT (prefab) | '`1077936131`' | "**Wooden Bridge**" | `stage_012379.gil` |
| OBJECT (prefab) | '`1077936130`' | "**Arrow Sign**" | `stage_012379.gil` |
| OBJECT (prefab) | '`1077936132`' | "**Challenge Coin Loot**" | `stage_012379.gil` |
| OBJECT (prefab) | '`1077936131`' | "**Wooden Bridge**" | `stage_9.gil` |
| OBJECT (prefab) | '`1077936130`' | "**Arrow Sign**" | `stage_9.gil` |
| OBJECT (prefab) | '`1077936132`' | "**Challenge Coin Loot**" | `stage_9.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*Graph*' | `stage_0.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741832`' | '*Both*' | `stage_012379.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*Graph*' | `stage_012379.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741827`' | '*New Node Graph*' | `stage_012379.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741834`' | '*New Node Graph\_2*' | `stage_012379.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741830`' | '*Receive*' | `stage_012379.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741831`' | '*Send*' | `stage_012379.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741833`' | '*Structs*' | `stage_012379.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*New Node Graph*' | `stage_1.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741827`' | '*Both*' | `stage_2.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*Receive*' | `stage_2.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741826`' | '*Send*' | `stage_2.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*Structs*' | `stage_3.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*New Node Graph*' | `stage_6.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*New Node Graph*' | `stage_9.gil` |
| STATUS\_NODE\_GRAPH | '`1073741826`' | '<u>\<status\></u>*Empty*' | `stage_0.gil` |
| STATUS\_NODE\_GRAPH | '`1073741826`' | '<u>\<status\></u>*Empty*' | `stage_012379.gil` |
| STATUS\_NODE\_GRAPH | '`1073741835`' | '<u>\<status\></u>*New Node Graph\_1*' | `stage_012379.gil` |
| STATUS\_NODE\_GRAPH | '`1073741826`' | '<u>\<status\></u>*New Node Graph\_1*' | `stage_9.gil` |
| CLASS\_NODE\_GRAPH | '`1073741836`' | '<u>\<class\></u>*New Node Graph\_2\_1*' | `stage_012379.gil` |
| CLASS\_NODE\_GRAPH | '`1073741827`' | '<u>\<class\></u>*New Node Graph\_2*' | `stage_9.gil` |
| ITEM\_NODE\_GRAPH | '`1073741837`' | '*New Node Graph\_3*' | `stage_012379.gil` |
| ITEM\_NODE\_GRAPH | '`1073741826`' | '*New Node Graph\_1*' | `stage_6.gil` |
| ITEM\_NODE\_GRAPH | '`1073741828`' | '*New Node Graph\_3*' | `stage_9.gil` |
| SKILL\_NODE\_GRAPH | '`1082130435`' | '<u>\<skill\></u>*New Character Skill Node Graph*' | `stage_012379.gil` |
| SKILL\_NODE\_GRAPH | '`1082130442`' | '<u>\<skill\></u>*New Character Skill Node Graph\_1*' | `stage_012379.gil` |
| SKILL\_NODE\_GRAPH | '`1082130435`' | '<u>\<skill\></u>*New Character Skill Node Graph*' | `stage_7.gil` |
| SKILL\_NODE\_GRAPH | '`1082130435`' | '<u>\<skill\></u>*New Character Skill Node Graph*' | `stage_9.gil` |
| CREATION\_SKILL\_GRAPH | '`1082130436`' | '<u>\<creation\></u>*New Creation Skill Node Graph*' | `stage_012379.gil` |
| CREATION\_SKILL\_GRAPH | '`1082130443`' | '<u>\<creation\></u>*New Creation Skill Node Graph\_1*' | `stage_012379.gil` |
| CREATION\_SKILL\_GRAPH | '`1082130436`' | '<u>\<creation\></u>*New Creation Skill Node Graph*' | `stage_7.gil` |
| CREATION\_SKILL\_GRAPH | '`1082130436`' | '<u>\<creation\></u>*New Creation Skill Node Graph*' | `stage_9.gil` |
| CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130438`' | '<u>\<skill\></u>*New Character Control Skill Node Graph*' | `stage_012379.gil` |
| CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130445`' | '<u>\<skill\></u>*New Character Control Skill Node Graph\_1*' | `stage_012379.gil` |
| CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130438`' | '<u>\<skill\></u>*New Character Control Skill Node Graph*' | `stage_7.gil` |
| CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130438`' | '<u>\<skill\></u>*New Character Control Skill Node Graph*' | `stage_9.gil` |
| BOOLEAN\_FILTER\_GRAPH | '`1082130433`' | '<u>\<filter\></u>*New Filter Node Graph*' | `stage_012379.gil` |
| BOOLEAN\_FILTER\_GRAPH | '`1082130440`' | '<u>\<filter\></u>*New Filter Node Graph\_2*' | `stage_012379.gil` |
| BOOLEAN\_FILTER\_GRAPH | '`1082130433`' | '<u>\<filter\></u>*New Filter Node Graph*' | `stage_7.gil` |
| BOOLEAN\_FILTER\_GRAPH | '`1082130433`' | '<u>\<filter\></u>*New Filter Node Graph*' | `stage_9.gil` |
| INTEGER\_FILTER\_GRAPH | '`1082130434`' | '<u>\<filter\></u>*New Filter Node Graph\_1*' | `stage_012379.gil` |
| INTEGER\_FILTER\_GRAPH | '`1082130441`' | '<u>\<filter\></u>*New Filter Node Graph\_1\_1*' | `stage_012379.gil` |
| INTEGER\_FILTER\_GRAPH | '`1082130434`' | '<u>\<filter\></u>*New Filter Node Graph\_1*' | `stage_7.gil` |
| INTEGER\_FILTER\_GRAPH | '`1082130434`' | '<u>\<filter\></u>*New Filter Node Graph\_1*' | `stage_9.gil` |

---

## Limits

| Resource | Used / max |
| --- | ---: |
| composites (declared) | 4/1000 |
| signals (declared) | 3/99 |
| prefabs (OBJECT) | 10/1000 |
| dynamic entities (OBJECT\_ENTITY) | 6/3000 |
| ENTITY\_DEPLOYMENT\_GROUP | 2/500 |
| PRESET\_POINT | 10/2000 |
| ENVIRONMENT\_CONFIGURATION | 10/50 |
| CLASS | 9/100 |
| UNIT\_STATUS | 2/1000 |
| SKILL | 2/100 |
| TERRAIN\_ENTITY | 10/1200 |
| GLOBAL\_TIMER | 2/50 |
| static entities (unlimited) | **2** |

---

### Top graphs by node count

| Graph | Effective nodes | File |
| --- | ---: | --- |
| '*New Node Graph*' | 16/3000 | `stage_012379.gil` |
| '*New Node Graph*' | 16/3000 | `stage_1.gil` |
| '*Graph*' | 7/3000 | `stage_0.gil` |
| '*Graph*' | 7/3000 | `stage_012379.gil` |
| '*Structs*' | 7/3000 | `stage_012379.gil` |
| '*Structs*' | 7/3000 | `stage_3.gil` |
| '<u>\<skill\></u>*New Character Skill Node Graph*' | 5/3000 | `stage_012379.gil` |
| '<u>\<skill\></u>*New Character Skill Node Graph*' | 5/3000 | `stage_7.gil` |
| '*Both*' | 4/3000 | `stage_012379.gil` |
| '*Both*' | 4/3000 | `stage_2.gil` |
| '*Receive*' | 3/3000 | `stage_012379.gil` |
| '*Send*' | 3/3000 | `stage_012379.gil` |
| '<u>\<creation\></u>*New Creation Skill Node Graph*' | 3/3000 | `stage_012379.gil` |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | 3/3000 | `stage_012379.gil` |
| '<u>\<filter\></u>*New Filter Node Graph*' | 3/3000 | `stage_012379.gil` |
| '<u>\<filter\></u>*New Filter Node Graph\_1*' | 3/3000 | `stage_012379.gil` |
| '*Receive*' | 3/3000 | `stage_2.gil` |
| '*Send*' | 3/3000 | `stage_2.gil` |
| '<u>\<creation\></u>*New Creation Skill Node Graph*' | 3/3000 | `stage_7.gil` |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph*' | 3/3000 | `stage_7.gil` |
