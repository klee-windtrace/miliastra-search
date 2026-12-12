# Warnings and limits

Scanned 2 files:

- `test_All_Static.gia`
- `test_resolution.gia`

## Findings

| Level | Type | Message | File |
| --- | --- | --- | --- |
| *INFO* | catch-all-listener | \[1\] **When Custom Variable Changes** in graph '*Dynamic*' also runs code for every name: \[21\] **Settle Stage** runs for every name (not a name switch) | `test_resolution.gia` |
| *INFO* | catch-all-listener | \[2\] **When Node Graph Variable Changes** in graph '*Dynamic*' also runs code for every name: \[11\] **Double Branch**: Equal does not compare the event's name (\[12\] **Equal**) | `test_resolution.gia` |
| *INFO* | dynamic-reference | \[3\] **When Timer Is Triggered** name switch in graph '*Dynamic*': name is computed at runtime (\[19\] **Double Branch** compares via \[20\] **Equal** with a value that is not static: Get Custom Variable output "Variable Value" is computed at runtime); cannot be resolved statically | `test_resolution.gia` |
| *INFO* | catch-all-listener | \[4\] **When Global Timer Is Triggered** in graph '*Dynamic*' also runs code for every name: \[22\] **Settle Stage** runs for every name (not a name switch) | `test_resolution.gia` |
| *INFO* | listener-no-handlers | \[4\] **When Global Timer Is Triggered** in graph '*Static*' has no name switch and no code after it: it reacts to nothing | `test_resolution.gia` |
| **WARN** | used-but-undeclared | graph variable "**gvar1**" is referenced in graph '*Dynamic*' but not declared there | `test_resolution.gia` |
| **WARN** | used-but-undeclared | graph variable "**gvar1**" is referenced in graph '*Static*' but not declared there | `test_resolution.gia` |
| **WARN** | used-but-undeclared | graph variable "**gvar3**" is referenced in graph '*Static*' but not declared there | `test_resolution.gia` |
| **WARN** | used-but-undeclared | graph variable "**gvar4**" is referenced in graph '*Static*' but not declared there | `test_resolution.gia` |

---

## Unused resources

| Resource | Guid | Name | File |
| --- | --- | --- | --- |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*All\_Static*' | `test_All_Static.gia` |
| ENTITY\_NODE\_GRAPH | '`1073741826`' | '*Dynamic*' | `test_resolution.gia` |
| ENTITY\_NODE\_GRAPH | '`1073741827`' | '*Indirect*' | `test_resolution.gia` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*Static*' | `test_resolution.gia` |

---

## Limits

| Resource | Used / max |
| --- | ---: |
| composites (declared) | 2/1000 |
| signals (declared) | 2/99 |

---

## Top graphs by node count

| Graph | Effective nodes | File |
| --- | ---: | --- |
| '*Dynamic*' | 37/3000 | `test_resolution.gia` |
| '*Static*' | 35/3000 | `test_resolution.gia` |
| '*All\_Static*' | 26/3000 | `test_All_Static.gia` |
| '*Indirect*' | 15/3000 | `test_resolution.gia` |
