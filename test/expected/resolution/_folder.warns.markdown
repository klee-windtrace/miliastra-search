# Warnings and limits

Scanned 3 files:

- `string_resolution.gil`
- `test_All_Static.gia`
- `test_resolution.gia`

## Findings

| Level | Type | Message | File |
| --- | --- | --- | --- |
| *INFO* | dynamic-reference | \[1\] **Stop Global Timer** `in#1` "Timer Name" in graph '*Badwired*': name is computed at runtime (wired from \[2\] **Get Node Graph Variable**; graph variable name is not static (value set by \[10\] Set Local Variable is not static: Get Corresponding Value From List output "Value" is computed at runtime)); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[2\] **Get Node Graph Variable** `in#0` "Variable Name" in graph '*Badwired*': name is computed at runtime (wired from \[8\] **Get Local Variable**; value set by \[10\] **Set Local Variable** is not static: Get Corresponding Value From List output "Value" is computed at runtime); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[3\] **Stop Global Timer** `in#1` "Timer Name" in graph '*Badwired*': name is computed at runtime (wired from \[4\] **Get Node Graph Variable**; graph variable "**Var\_2**" may be set by an unknown Set: \[11\] **Set Node Graph Variable** sets a variable whose name is not static); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[11\] **Set Node Graph Variable** `in#0` "Variable Name" in graph '*Badwired*': name is computed at runtime (wired from \[12\] **Get Local Variable**; value set by \[14\] **Set Local Variable** is not static: Get Corresponding Value From List output "Value" is computed at runtime); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[27\] **Pause Timer** `in#1` "Timer Name" in graph '*Compose*': name is computed at runtime (wired from \[10\] **Gets**; graph variable "**G\_Unknown**" is not declared in the graph); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[33\] **Pause Timer** `in#1` "Timer Name" in graph '*Compose*': name is computed at runtime (wired from \[10\] **Gets**; \[32\] **Get Node Graph Variable** graph variable "**G\_Disagree**" may hold different values: '`One`', '`Two`'); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[38\] **Pause Timer** `in#1` "Timer Name" in graph '*Compose*': name is computed at runtime (wired from \[10\] **Gets**; \[41\] **Get Node Graph Variable** graph variable "**G\_Diff**" may hold different values: '`2`', '`1`'); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[2\] **Resume Timer** `in#1` "Timer Name" in graph '*Mount\_3*': name is computed at runtime (wired from \[1\] **Get Node Graph Variable**; \[1\] **Get Node Graph Variable** graph variable "**G\_Over**" may hold different values: '`Player`', '`Prefab`'); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[14\] **Stop Timer** `in#1` "Timer Name" in graph '*Source*': name is computed at runtime (wired from \[12\] **Get Local Variable**; \[12\] **Get Local Variable** may hold different values: '`Src`', '`Dst`'); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[27\] **Pause Timer** `in#1` "Timer Name" in graph '*Source*': name is computed at runtime (wired from \[25\] **Get Node Graph Variable**; graph variable "**G\_Unknown**" is not declared in the graph); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[33\] **Pause Timer** `in#1` "Timer Name" in graph '*Source*': name is computed at runtime (wired from \[32\] **Get Node Graph Variable**; \[32\] **Get Node Graph Variable** graph variable "**G\_Disagree**" may hold different values: '`One`', '`Two`'); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[38\] **Pause Timer** `in#1` "Timer Name" in graph '*Source*': name is computed at runtime (wired from \[41\] **Get Node Graph Variable**; \[41\] **Get Node Graph Variable** graph variable "**G\_Diff**" may hold different values: '`2`', '`1`'); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[45\] **Stop Timer** `in#1` "Timer Name" in graph '*Source*': name is computed at runtime (wired from \[44\] **Get Local Variable**; \[44\] **Get Local Variable** may hold different values: '`New`', '`Old`'); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[14\] **Stop Timer** `in#1` "Timer Name" in graph '*Compose*': name is computed at runtime (\[12\] **Get Local Variable** may hold different values: '`Src`', '`Dst`'); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | dynamic-reference | \[45\] **Stop Timer** `in#1` "Timer Name" in graph '*Compose*': name is computed at runtime (\[44\] **Get Local Variable** may hold different values: '`New`', '`Old`'); cannot be resolved statically | `string_resolution.gil` |
| *INFO* | catch-all-listener | \[1\] **When Custom Variable Changes** in graph '*Dynamic*' also runs code for every name: \[21\] **Settle Stage** runs for every name (not a name switch) | `test_resolution.gia` |
| *INFO* | catch-all-listener | \[2\] **When Node Graph Variable Changes** in graph '*Dynamic*' also runs code for every name: \[11\] **Double Branch**: Equal does not compare the event's name (\[12\] **Equal**) | `test_resolution.gia` |
| *INFO* | dynamic-reference | \[3\] **When Timer Is Triggered** name switch in graph '*Dynamic*': name is computed at runtime (\[19\] **Double Branch** compares via \[20\] **Equal** with a value that is not static: Get Custom Variable output "Variable Value" is computed at runtime); cannot be resolved statically | `test_resolution.gia` |
| *INFO* | catch-all-listener | \[4\] **When Global Timer Is Triggered** in graph '*Dynamic*' also runs code for every name: \[22\] **Settle Stage** runs for every name (not a name switch) | `test_resolution.gia` |
| *INFO* | listener-no-handlers | \[4\] **When Global Timer Is Triggered** in graph '*Static*' has no name switch and no code after it: it reacts to nothing | `test_resolution.gia` |
| *INFO* | declared-but-unused | graph variable "**Var\_1**" (*Str*) in graph '*Badwired*' is declared but no node references it by literal name (graph also has dynamic-name accesses, so it may still be used) | `string_resolution.gil` |
| **WARN** | used-but-undeclared | graph variable "**G\_Unknown**" (*Str*) is referenced in graph '*Compose*' but not declared there | `string_resolution.gil` |
| **WARN** | used-but-undeclared | graph variable "**G\_Unknown**" (*Str*) is referenced in graph '*Source*' but not declared there | `string_resolution.gil` |
| **WARN** | used-but-undeclared | graph variable "**gvar1**" is referenced in graph '*Dynamic*' but not declared there | `test_resolution.gia` |
| **WARN** | used-but-undeclared | graph variable "**gvar1**" is referenced in graph '*Static*' but not declared there | `test_resolution.gia` |
| **WARN** | used-but-undeclared | graph variable "**gvar3**" is referenced in graph '*Static*' but not declared there | `test_resolution.gia` |
| **WARN** | used-but-undeclared | graph variable "**gvar4**" is referenced in graph '*Static*' but not declared there | `test_resolution.gia` |
| *INFO* | custom-variable-undeclared | custom variable "**E**" (*Str*) is used in \['*Custom*'\] but no entity, prefab or template declares it | `string_resolution.gil` |

---

## Unused resources

| Resource | Guid | Name | File |
| --- | --- | --- | --- |
| OBJECT (prefab) | '`1077936129`' | "**Empty Model**" | `string_resolution.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741835`' | '*Badwired*' | `string_resolution.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741828`' | '*Chain*' | `string_resolution.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741826`' | '*Compose*' | `string_resolution.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741834`' | '*Custom*' | `string_resolution.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741829`' | '*Mount\_1*' | `string_resolution.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*Source*' | `string_resolution.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741833`' | '*Wired*' | `string_resolution.gil` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*All\_Static*' | `test_All_Static.gia` |
| ENTITY\_NODE\_GRAPH | '`1073741826`' | '*Dynamic*' | `test_resolution.gia` |
| ENTITY\_NODE\_GRAPH | '`1073741827`' | '*Indirect*' | `test_resolution.gia` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*Static*' | `test_resolution.gia` |

---

## Limits

| Resource | Used / max |
| --- | ---: |
| composites (declared) | 9/1000 |
| signals (declared) | 2/99 |
| prefabs (OBJECT) | 1/1000 |
| PRESET\_POINT | 1/2000 |
| ENVIRONMENT\_CONFIGURATION | 1/50 |
| TERRAIN\_ENTITY | 1/1200 |

---

### Top graphs by node count

| Graph | Effective nodes | File |
| --- | ---: | --- |
| '*Compose*' | 46/3000 | `string_resolution.gil` |
| '*Source*' | 43/3000 | `string_resolution.gil` |
| '*Dynamic*' | 37/3000 | `test_resolution.gia` |
| '*Static*' | 35/3000 | `test_resolution.gia` |
| '*All\_Static*' | 26/3000 | `test_All_Static.gia` |
| '*Custom*' | 19/3000 | `string_resolution.gil` |
| '*Badwired*' | 15/3000 | `string_resolution.gil` |
| '*Indirect*' | 15/3000 | `test_resolution.gia` |
| '*Wired*' | 12/3000 | `string_resolution.gil` |
| '*Chain*' | 8/3000 | `string_resolution.gil` |
| '*Mount\_1*' | 3/3000 | `string_resolution.gil` |
| '*Mount\_2*' | 3/3000 | `string_resolution.gil` |
| '*Mount\_3*' | 3/3000 | `string_resolution.gil` |
