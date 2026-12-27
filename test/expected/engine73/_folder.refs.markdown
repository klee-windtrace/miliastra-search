# Reference index

Scanned 7 files:

- `classic_normal.gil`
- `nested_signals.gia`
- `save_mirror.gil`
- `sharedmode_after.gil`
- `sharedmode_before.gia`
- `sharedmode_before.gil`
- `status_vfx.gia`

## References

### `composite` (4)

| composite | call |
| --- | --- |
| "**Double**" | **1**<br>'<u>\<composite\></u>*Outer*' |
| "**Outer**" | **2**<br>'*Graph*' |
| "**Unused**" | **1**<br>'*Graph*' |
| "**Wrap**" | **2**<br>'<u>\<composite\></u>*Double*'<br>'<u>\<composite\></u>*Outer*' |

### `custom_variable` (1)

| custom\_variable | Type | get | set |
| --- | --- | --- | --- |
| "**2\_mirror\_1**" | *Struct* | **0** | **1**<br>'*New Node Graph*' |

### `graph_variable` (2)

| graph\_variable | Type | Graph | get | set |
| --- | --- | --- | --- | --- |
| "**PlayerCred**" | *Cred* | '*New Node Graph*' | **1** | **1** |
| "**PlayerCredList**" | *L\<Cred\>* | '*New Node Graph*' | **1** | **1** |

### `mount` (6)

| mount | entity | player |
| --- | --- | --- |
| '*New Node Graph*' |   | **1**<br>PLAYER\_TEMPLATE:"**Default Template**" |
| '*Graph*' | **2**<br>GIL\_LEVEL\_ENTITY:"**Stage Entity**" (x2) | **3**<br>PLAYER\_TEMPLATE:"**Default Template**" (x3) |

| mount | filter |
| --- | --- |
| '<u>\<filter\></u>*0*' | **1**<br>VFX\_TOOL:"**VFX Tool**" |
| '<u>\<filter\></u>*1*' | **1**<br>UNIT\_STATUS:"**Ref\_filtered**" |
| '<u>\<filter\></u>*2*' | **1**<br>UNIT\_STATUS:"**Ref\_filtered**" |
| '<u>\<filter\></u>*3*' | **1**<br>UNIT\_STATUS:"**Ref\_filtered**" |

### `signal` (2)

| signal | listen | send |
| --- | --- | --- |
| "**S\_Inner**" | **1**<br>'*Graph*' | **7**<br>'*Graph*' |
| "**S\_Outer**" | **2**<br>'*Graph*' | **2**<br>'*Graph*' |

### `struct` (10)

| struct | Definition | mirrored-save | graph-affiliation | using-declaration | pin-value | split | field-type | save-slot | mirrored-save-content | player-notification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| "**Mirrored Save**" | guid=1077936130 fields=Primary Key\|Data Content | **1**<br>Mirrored Save: 2\_mirror\_1 | **4**<br>'*New Node Graph*' | **4**<br>'*New Node Graph*' | **4**<br>'*New Node Graph*' | **1**<br>'*New Node Graph*' |   |   |   |   |
| "**Mirrored Save\_1**" | guid=1077936131 fields=Primary Key\|Data Content | **1**<br>Mirrored Save\_1: 2\_mirror\_1 |   |   |   |   |   |   |   |   |
| "**Structure**" | guid=1077936129 fields=Add variable 1\|Add variable 2\|Add variable 3\|Add variable 4 |   | **1**<br>'*New Node Graph*' | **1**<br>'*New Node Graph*' | **2**<br>'*New Node Graph*' | **1**<br>'*New Node Graph*' | **1**<br>Mirrored Save.Data Content | **1**<br>In-game Save: 1\_chip\_1 | **1**<br>Mirrored Save: Data Content |   |
| "**Structure\_1**" | guid=1077936132 fields=Add variable 1 |   |   |   |   |   | **1**<br>Mirrored Save\_1.Data Content | **1**<br>In-game Save\_1: 1\_chip\_1 | **1**<br>Mirrored Save\_1: Data Content |   |
| "**Structure\_2**" | guid=1077936133 fields=Add variable 1 |   |   |   |   |   |   |   |   |   |
| "**Structure**" | guid=1077936129 fields= |   |   |   |   |   |   |   |   | **1**<br>Player Notification |
| "**Structure\_1**" | guid=1077936130 fields= |   |   |   |   |   |   |   |   |   |
| "**Structure**" | guid=1077936129 fields= |   |   |   |   |   |   |   |   |   |
| "**Structure**" | guid=1077936129 fields= |   |   |   |   |   |   |   |   | **1**<br>Player Notification |
| "**Structure\_1**" | guid=1077936130 fields= |   |   |   |   |   |   |   |   |   |
