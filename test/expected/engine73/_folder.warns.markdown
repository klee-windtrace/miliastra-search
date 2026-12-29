# Warnings and limits

Scanned 7 files:

- `classic_normal.gil`
- `nested_signals.gia`
- `save_mirror.gil`
- `sharedmode_after.gil`
- `sharedmode_before.gia`
- `sharedmode_before.gil`
- `status_vfx.gia`

## Findings

| Level | Type | Message | File |
| --- | --- | --- | --- |
| *INFO* | custom-variable-type-conflict | custom variable "**1\_chip\_1**" is declared with **2** different types: *L\<Struct\>* struct=Structure on "**Default Template**"; *L\<Struct\>* struct=Structure\_1 on "**Default Template**" | `save_mirror.gil` |
| *INFO* | custom-variable-type-conflict | custom variable "**2\_mirror\_1**" is declared with **2** different types: *Struct* struct=Mirrored Save on "**Default Template**"; *Struct* struct=Mirrored Save\_1 on "**Default Template**" | `save_mirror.gil` |

---

## Unused resources

| Resource | Guid | Name | File |
| --- | --- | --- | --- |
| OBJECT (prefab) | '`1077936130`' | "**Cuboid**" | `sharedmode_after.gil` |
| OBJECT (prefab) | '`1077936131`' | "**Teen Male**" | `sharedmode_after.gil` |
| OBJECT (prefab) | '`1077936132`' | "**Challenge Coin Loot**" | `sharedmode_after.gil` |
| OBJECT (prefab) | '`1077936133`' | "**Prefab Group**" | `sharedmode_after.gil` |
| OBJECT (prefab) | '`1077936130`' | "**Cuboid**" | `sharedmode_before.gia` |
| OBJECT (prefab) | '`1077936131`' | "**Teen Male**" | `sharedmode_before.gia` |
| OBJECT (prefab) | '`1077936132`' | "**Challenge Coin Loot**" | `sharedmode_before.gia` |
| OBJECT (prefab) | '`1077936133`' | "**Prefab Group**" | `sharedmode_before.gia` |
| OBJECT (prefab) | '`1077936130`' | "**Cuboid**" | `sharedmode_before.gil` |
| OBJECT (prefab) | '`1077936131`' | "**Teen Male**" | `sharedmode_before.gil` |
| OBJECT (prefab) | '`1077936132`' | "**Challenge Coin Loot**" | `sharedmode_before.gil` |
| OBJECT (prefab) | '`1077936133`' | "**Prefab Group**" | `sharedmode_before.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*Graph*' | `nested_signals.gia` |

---

## Limits

| Resource | Used / max |
| --- | ---: |
| composites (declared) | 4/1000 |
| signals (declared) | 2/99 |
| prefabs (OBJECT) | 12/1000 |
| dynamic entities (OBJECT\_ENTITY) | 21/3000 |
| ENTITY\_DEPLOYMENT\_GROUP | 6/500 |
| PRESET\_POINT | 8/2000 |
| ENVIRONMENT\_CONFIGURATION | 8/50 |
| CLASS | 7/100 |
| UNIT\_STATUS | 8/1000 |
| SKILL | 4/100 |
| TERRAIN\_ENTITY | 11/1200 |
| GLOBAL\_TIMER | 4/50 |
| static entities (unlimited) | **9** |

---

### Top graphs by node count

| Graph | Effective nodes | File |
| --- | ---: | --- |
| '*Graph*' | 30/3000 | `nested_signals.gia` |
| '*New Node Graph*' | 20/3000 | `save_mirror.gil` |
| '<u>\<filter\></u>*0*' | 1/3000 | `status_vfx.gia` |
| '<u>\<filter\></u>*1*' | 1/3000 | `status_vfx.gia` |
| '<u>\<filter\></u>*2*' | 1/3000 | `status_vfx.gia` |
| '<u>\<filter\></u>*3*' | 1/3000 | `status_vfx.gia` |
| '*Graph*' | 0/3000 | `sharedmode_after.gil` |
| '*Graph*' | 0/3000 | `sharedmode_before.gia` |
| '*Graph*' | 0/3000 | `sharedmode_before.gil` |
