# Warnings and limits

Scanned 5 files:

- `composite_folders.gil`
- `graph_folders.gil`
- `test_folders.gia`
- `test_folders.gil`
- `test_mount.gil`

## Findings

| Level | Type | Message | File |
| --- | --- | --- | --- |
| *INFO* | signal-never-used | signal "**Signal\_Name**" is declared but never sent or listened to in the scanned graphs | `test_folders.gia` |
| *INFO* | signal-never-used | signal "**Signal\_Name**" is declared but never sent or listened to in the scanned graphs | `test_folders.gil` |
| **WARN** | composite-definition-count-anomaly | composite "**Composite in custom**" has **2** definition(s) in the scanned files (expected exactly 1) – guid=1610612738; guid=1610612738; this points to a structural bug in the GIL/GIA or in how this tool parsed it | `test_folders.gia` |
| **WARN** | composite-definition-count-anomaly | composite "**Composite in default**" has **2** definition(s) in the scanned files (expected exactly 1) – guid=1610612737; guid=1610612737; this points to a structural bug in the GIL/GIA or in how this tool parsed it | `test_folders.gia` |

---

## Unused resources

| Resource | Guid | Name | File |
| --- | --- | --- | --- |
| OBJECT (prefab) | '`1077936264`' | "**Collision\_Wall**" | `composite_folders.gil` |
| OBJECT (prefab) | '`1077936131`' | "**B in 1st - 01**" | `graph_folders.gil` |
| OBJECT (prefab) | '`1077936134`' | "**A in 1st - 02**" | `graph_folders.gil` |
| OBJECT (prefab) | '`1077936133`' | "**A in 2nd - 03**" | `graph_folders.gil` |
| OBJECT (prefab) | '`1077936132`' | "**B in 2nd - 04**" | `graph_folders.gil` |
| OBJECT (prefab) | '`1077936129`' | "**B in def - 05**" | `graph_folders.gil` |
| OBJECT (prefab) | '`1077936130`' | "**A in def - 06**" | `graph_folders.gil` |
| OBJECT (prefab) | '`1077936131`' | "**Prefab\_NotPlaced**" | `test_mount.gil` |
| OBJECT (prefab) | '`1077936132`' | "**Prefab\_Placed**" | `test_mount.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741826`' | '*A - 01*' | `graph_folders.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741827`' | '*B - 02*' | `graph_folders.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*C - 03*' | `graph_folders.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741836`' | '*In B - 04*' | `graph_folders.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741835`' | '*In C - 05*' | `graph_folders.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741837`' | '*In C - 06*' | `graph_folders.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741834`' | '*In A - 07*' | `graph_folders.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741827`' | '*Saved to custom (New Folder)*' | `test_folders.gia` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*Saved to default (Uncategorized Tab)*' | `test_folders.gia` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*Saved to default (Uncategorized Tab)*' | `test_folders.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741827`' | '*Saved to custom (New Folder)*' | `test_folders.gil` |
| STATUS\_NODE\_GRAPH | '`1073741833`' | '<u>\<status\></u>*Status Graph - 08*' | `graph_folders.gil` |
| STATUS\_NODE\_GRAPH | '`1073741838`' | '<u>\<status\></u>*New Node Graph - 09*' | `graph_folders.gil` |
| STATUS\_NODE\_GRAPH | '`1073741830`' | '<u>\<status\></u>*Status, saved to custom (New Folder)*' | `test_folders.gia` |
| STATUS\_NODE\_GRAPH | '`1073741829`' | '<u>\<status\></u>*Status, saved to default (Uncategorized Tab)*' | `test_folders.gia` |
| STATUS\_NODE\_GRAPH | '`1073741829`' | '<u>\<status\></u>*Status, saved to default (Uncategorized Tab)*' | `test_folders.gil` |
| STATUS\_NODE\_GRAPH | '`1073741830`' | '<u>\<status\></u>*Status, saved to custom (New Folder)*' | `test_folders.gil` |
| CLASS\_NODE\_GRAPH | '`1073741831`' | '<u>\<class\></u>*Class Graph - 10*' | `graph_folders.gil` |
| CLASS\_NODE\_GRAPH | '`1073741839`' | '<u>\<class\></u>*New Node Graph - 11*' | `graph_folders.gil` |
| CLASS\_NODE\_GRAPH | '`1073741832`' | '<u>\<class\></u>*Class, saved to custom (New Folder)*' | `test_folders.gia` |
| CLASS\_NODE\_GRAPH | '`1073741831`' | '<u>\<class\></u>*Class, saved to default (Uncategorized Tab)*' | `test_folders.gia` |
| CLASS\_NODE\_GRAPH | '`1073741831`' | '<u>\<class\></u>*Class, saved to default (Uncategorized Tab)*' | `test_folders.gil` |
| CLASS\_NODE\_GRAPH | '`1073741832`' | '<u>\<class\></u>*Class, saved to custom (New Folder)*' | `test_folders.gil` |
| ITEM\_NODE\_GRAPH | '`1073741832`' | '*Item Graph - 12*' | `graph_folders.gil` |
| ITEM\_NODE\_GRAPH | '`1073741840`' | '*New Node Graph - 13*' | `graph_folders.gil` |
| ITEM\_NODE\_GRAPH | '`1073741834`' | '*Item, saved to custom (New Folder)*' | `test_folders.gia` |
| ITEM\_NODE\_GRAPH | '`1073741833`' | '*Item, saved to default (Uncategorized Tab)*' | `test_folders.gia` |
| ITEM\_NODE\_GRAPH | '`1073741833`' | '*Item, saved to default (Uncategorized Tab)*' | `test_folders.gil` |
| ITEM\_NODE\_GRAPH | '`1073741834`' | '*Item, saved to custom (New Folder)*' | `test_folders.gil` |
| SKILL\_NODE\_GRAPH | '`1082130433`' | '<u>\<skill\></u>*New Character Skill Node Graph - 14*' | `graph_folders.gil` |
| SKILL\_NODE\_GRAPH | '`1082130440`' | '<u>\<skill\></u>*New Character Skill Node Graph - 15*' | `graph_folders.gil` |
| SKILL\_NODE\_GRAPH | '`1082130434`' | '<u>\<skill\></u>*Character skill, custom*' | `test_folders.gia` |
| SKILL\_NODE\_GRAPH | '`1082130433`' | '<u>\<skill\></u>*Character skill, default*' | `test_folders.gia` |
| SKILL\_NODE\_GRAPH | '`1082130433`' | '<u>\<skill\></u>*Character skill, default*' | `test_folders.gil` |
| SKILL\_NODE\_GRAPH | '`1082130434`' | '<u>\<skill\></u>*Character skill, custom*' | `test_folders.gil` |
| CREATION\_SKILL\_GRAPH | '`1082130434`' | '<u>\<creation\></u>*New Creation Skill Node Graph - 16*' | `graph_folders.gil` |
| CREATION\_SKILL\_GRAPH | '`1082130441`' | '<u>\<creation\></u>*New Creation Skill Node Graph - 17*' | `graph_folders.gil` |
| CREATION\_SKILL\_GRAPH | '`1082130436`' | '<u>\<creation\></u>*Creation skill, custom*' | `test_folders.gia` |
| CREATION\_SKILL\_GRAPH | '`1082130435`' | '<u>\<creation\></u>*Creation skill, default*' | `test_folders.gia` |
| CREATION\_SKILL\_GRAPH | '`1082130435`' | '<u>\<creation\></u>*Creation skill, default*' | `test_folders.gil` |
| CREATION\_SKILL\_GRAPH | '`1082130436`' | '<u>\<creation\></u>*Creation skill, custom*' | `test_folders.gil` |
| CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130437`' | '<u>\<skill\></u>*New Character Control Skill Node Graph*' | `graph_folders.gil` |
| CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130442`' | '<u>\<skill\></u>*Character control, custom*' | `test_folders.gia` |
| CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130441`' | '<u>\<skill\></u>*Character control, default*' | `test_folders.gia` |
| CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130441`' | '<u>\<skill\></u>*Character control, default*' | `test_folders.gil` |
| CHARACTER\_CONTROL\_SKILL\_GRAPH | '`1082130442`' | '<u>\<skill\></u>*Character control, custom*' | `test_folders.gil` |
| BOOLEAN\_FILTER\_GRAPH | '`1082130438`' | '<u>\<filter\></u>*New Filter Node Graph Bool*' | `graph_folders.gil` |
| BOOLEAN\_FILTER\_GRAPH | '`1082130444`' | '<u>\<filter\></u>*Boolean filter, custom*' | `test_folders.gia` |
| BOOLEAN\_FILTER\_GRAPH | '`1082130443`' | '<u>\<filter\></u>*Boolean filter, default*' | `test_folders.gia` |
| BOOLEAN\_FILTER\_GRAPH | '`1082130443`' | '<u>\<filter\></u>*Boolean filter, default*' | `test_folders.gil` |
| BOOLEAN\_FILTER\_GRAPH | '`1082130444`' | '<u>\<filter\></u>*Boolean filter, custom*' | `test_folders.gil` |
| INTEGER\_FILTER\_GRAPH | '`1082130439`' | '<u>\<filter\></u>*New Filter Node Graph Int*' | `graph_folders.gil` |
| INTEGER\_FILTER\_GRAPH | '`1082130446`' | '<u>\<filter\></u>*Integer filter, custom*' | `test_folders.gia` |
| INTEGER\_FILTER\_GRAPH | '`1082130445`' | '<u>\<filter\></u>*Integer filter, default*' | `test_folders.gia` |
| INTEGER\_FILTER\_GRAPH | '`1082130445`' | '<u>\<filter\></u>*Integer filter, default*' | `test_folders.gil` |
| INTEGER\_FILTER\_GRAPH | '`1082130446`' | '<u>\<filter\></u>*Integer filter, custom*' | `test_folders.gil` |
| Composite node | '`1610612838`' | '<u>\<composite\></u>*01*' | `composite_folders.gil` |
| Composite node | '`1610612862`' | '<u>\<composite\></u>*02*' | `composite_folders.gil` |
| Composite node | '`1610612842`' | '<u>\<composite\></u>*03*' | `composite_folders.gil` |
| Composite node | '`1610612750`' | '<u>\<composite\></u>*A1*' | `composite_folders.gil` |
| Composite node | '`1610612751`' | '<u>\<composite\></u>*A2*' | `composite_folders.gil` |
| Composite node | '`1610612752`' | '<u>\<composite\></u>*A3*' | `composite_folders.gil` |
| Composite node | '`1610612741`' | '<u>\<composite\></u>*B1*' | `composite_folders.gil` |
| Composite node | '`1610612748`' | '<u>\<composite\></u>*B2*' | `composite_folders.gil` |
| Composite node | '`1610612747`' | '<u>\<composite\></u>*B3*' | `composite_folders.gil` |
| Composite node | '`1610612749`' | '<u>\<composite\></u>*C1*' | `composite_folders.gil` |
| Composite node | '`1610612835`' | '<u>\<composite\></u>*C2*' | `composite_folders.gil` |
| Composite node | '`1610612794`' | '<u>\<composite\></u>*C3*' | `composite_folders.gil` |
| Composite node | '`1073741938`' | '<u>\<composite\></u>*D1*' | `composite_folders.gil` |
| Composite node | '`1073741920`' | '<u>\<composite\></u>*D2*' | `composite_folders.gil` |
| Composite node | '`1073741926`' | '<u>\<composite\></u>*D3*' | `composite_folders.gil` |
| Composite node | '`1610612899`' | '<u>\<composite\></u>*E1*' | `composite_folders.gil` |
| Composite node | '`1610612840`' | '<u>\<composite\></u>*E2*' | `composite_folders.gil` |
| Composite node | '`1073742077`' | '<u>\<composite\></u>*E3*' | `composite_folders.gil` |
| Composite node | '`1073742200`' | '<u>\<composite\></u>*F1*' | `composite_folders.gil` |
| Composite node | '`1073742074`' | '<u>\<composite\></u>*F2*' | `composite_folders.gil` |
| Composite node | '`1610612760`' | '<u>\<composite\></u>*F3*' | `composite_folders.gil` |
| Composite node | '`1610612763`' | '<u>\<composite\></u>*G1*' | `composite_folders.gil` |
| Composite node | '`1073742030`' | '<u>\<composite\></u>*G2*' | `composite_folders.gil` |
| Composite node | '`1073742076`' | '<u>\<composite\></u>*G3*' | `composite_folders.gil` |
| Composite node | '`1073742064`' | '<u>\<composite\></u>*H1*' | `composite_folders.gil` |
| Composite node | '`1073742057`' | '<u>\<composite\></u>*H2*' | `composite_folders.gil` |
| Composite node | '`1073742048`' | '<u>\<composite\></u>*H3*' | `composite_folders.gil` |
| Composite node | '`1610612797`' | '<u>\<composite\></u>*I1*' | `composite_folders.gil` |
| Composite node | '`1610612755`' | '<u>\<composite\></u>*I2*' | `composite_folders.gil` |
| Composite node | '`1610612826`' | '<u>\<composite\></u>*I3*' | `composite_folders.gil` |
| Composite node | '`1610612742`' | '<u>\<composite\></u>*AA - 01*' | `graph_folders.gil` |
| Composite node | '`1610612739`' | '<u>\<composite\></u>*BB - 02*' | `graph_folders.gil` |
| Composite node | '`1610612738`' | '<u>\<composite\></u>*CC - 03*' | `graph_folders.gil` |
| Composite node | '`1610612741`' | '<u>\<composite\></u>*Tab A - 04*' | `graph_folders.gil` |
| Composite node | '`1610612740`' | '<u>\<composite\></u>*Tab C - 05*' | `graph_folders.gil` |
| Composite node | '`1610612737`' | '<u>\<composite\></u>*Tab B - 06*' | `graph_folders.gil` |
| Composite node | '`1610612738`' | '<u>\<composite\></u>*Composite in custom*' | `test_folders.gia` |
| Composite node | '`1610612737`' | '<u>\<composite\></u>*Composite in default*' | `test_folders.gia` |
| Composite node | '`1610612737`' | '<u>\<composite\></u>*Composite in default*' | `test_folders.gil` |
| Composite node | '`1610612738`' | '<u>\<composite\></u>*Composite in custom*' | `test_folders.gil` |

---

## Limits

| Resource | Used / max |
| --- | ---: |
| composites (declared) | 40/1000 |
| signals (declared) | 1/99 |
| prefabs (OBJECT) | 12/1000 |
| dynamic entities (OBJECT\_ENTITY) | 13/3000 |
| PRESET\_POINT | 5/2000 |
| ENVIRONMENT\_CONFIGURATION | 5/50 |
| CLASS | 8/100 |
| UNIT\_STATUS | 8/1000 |
| SKILL | 6/100 |
| TERRAIN\_ENTITY | 4/1200 |
| static entities (unlimited) | **5** |

---

### Top graphs by node count

| Graph | Effective nodes | File |
| --- | ---: | --- |
| '<u>\<skill\></u>*New Character Skill Node Graph - 14*' | 1/3000 | `graph_folders.gil` |
| '<u>\<skill\></u>*New Character Skill Node Graph - 15*' | 1/3000 | `graph_folders.gil` |
| '<u>\<creation\></u>*New Creation Skill Node Graph - 16*' | 1/3000 | `graph_folders.gil` |
| '<u>\<creation\></u>*New Creation Skill Node Graph - 17*' | 1/3000 | `graph_folders.gil` |
| '<u>\<creation\></u>*New Creation Status Node Graph - 18*' | 1/3000 | `graph_folders.gil` |
| '<u>\<creation\></u>*New Creation Status Node Graph - 19*' | 1/3000 | `graph_folders.gil` |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph - 20*' | 1/3000 | `graph_folders.gil` |
| '<u>\<creation\></u>*New Creation Status Decision Node Graph - 21*' | 1/3000 | `graph_folders.gil` |
| '<u>\<skill\></u>*New Character Control Skill Node Graph*' | 1/3000 | `graph_folders.gil` |
| '<u>\<filter\></u>*New Filter Node Graph Bool*' | 1/3000 | `graph_folders.gil` |
| '<u>\<filter\></u>*New Filter Node Graph Int*' | 1/3000 | `graph_folders.gil` |
| '<u>\<skill\></u>*Character skill, custom*' | 1/3000 | `test_folders.gia` |
| '<u>\<skill\></u>*Character skill, default*' | 1/3000 | `test_folders.gia` |
| '<u>\<creation\></u>*Creation skill, custom*' | 1/3000 | `test_folders.gia` |
| '<u>\<creation\></u>*Creation skill, default*' | 1/3000 | `test_folders.gia` |
| '<u>\<creation\></u>*Creation status, custom*' | 1/3000 | `test_folders.gia` |
| '<u>\<creation\></u>*Creation status, default*' | 1/3000 | `test_folders.gia` |
| '<u>\<creation\></u>*Creation decision, custom*' | 1/3000 | `test_folders.gia` |
| '<u>\<creation\></u>*Creation decision, default*' | 1/3000 | `test_folders.gia` |
| '<u>\<skill\></u>*Character control, custom*' | 1/3000 | `test_folders.gia` |
