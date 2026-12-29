# Warnings and limits

Scanned 6 files:

- `refs_variable.gil`
- `variables_beyond.gia`
- `variables_classic.gil`
- `variables_graph.gia`
- `variables_ref.gil`
- `variables_save.gil`

## Findings

| Level | Type | Message | File |
| --- | --- | --- | --- |
| *INFO* | declared-but-unused | graph variable "**Variable\_1**" (*Pfb*) in graph '*New Node Graph*' is declared but no node references it by literal name | `refs_variable.gil` |
| *INFO* | declared-but-unused | graph variable "**String**" (*Str*) in graph '*New Node Graph*' is declared but no node references it by literal name | `variables_graph.gia` |
| *INFO* | declared-but-unused | graph variable "**Integer**" (*Int*) in graph '*New Node Graph*' is declared but no node references it by literal name | `variables_graph.gia` |
| *INFO* | declared-but-unused | graph variable "**Faction**" (*Fct*) in graph '*New Node Graph*' is declared but no node references it by literal name | `variables_graph.gia` |
| *INFO* | declared-but-unused | graph variable "**Float**" (*Flt*) in graph '*New Node Graph*' is declared but no node references it by literal name | `variables_graph.gia` |
| *INFO* | declared-but-unused | graph variable "**Entity**" (*Ety*) in graph '*New Node Graph*' is declared but no node references it by literal name | `variables_graph.gia` |
| *INFO* | declared-but-unused | graph variable "**Private**" (*Bol*) in graph '*New Node Graph*' is declared but no node references it by literal name | `variables_graph.gia` |
| *INFO* | declared-but-unused | graph variable "**Faction**" (*Fct*) in graph '*Test5*' is declared but no node references it by literal name | `variables_graph.gia` |
| *INFO* | declared-but-unused | graph variable "**Status**" (*Dict*) in graph '<u>\<status\></u>*Status*' is declared but no node references it by literal name | `variables_graph.gia` |
| *INFO* | custom-variable-type-conflict | custom variable "**On\_Prefab**" is declared with **2** different types: *Str* on "**Empty Model**", "**Same**", "**Value**", +1 more; *Int* on "**Type**" | `variables_beyond.gia` |
| *INFO* | custom-variable-type-conflict | custom variable "**String**" is declared with **2** different types: *Dict\<Str,Str\>* on "**Stage Entity**"; *Str* on "**Default Template**", "**Default Template(Edit Character)**" | `variables_classic.gil` |
| *INFO* | custom-variable-type-conflict | custom variable "**Struct**" is declared with **2** different types: *Dict\<Str,Struct\>* on "**Stage Entity**"; *Struct* struct=Struct on "**Default Template**", "**Default Template(Edit Character)**" | `variables_classic.gil` |

---

## Unused resources

| Resource | Guid | Name | File |
| --- | --- | --- | --- |
| OBJECT (prefab) | '`1077936129`' | "**Prefab\_no\_edits**" | `variables_graph.gia` |
| ENTITY\_NODE\_GRAPH | '`1073741825`' | '*New Node Graph*' | `refs_variable.gil` |
| STATUS\_NODE\_GRAPH | '`1073741827`' | '<u>\<status\></u>*Status*' | `variables_graph.gia` |

---

## Limits

| Resource | Used / max |
| --- | ---: |
| prefabs (OBJECT) | 6/1000 |
| dynamic entities (OBJECT\_ENTITY) | 12/3000 |
| PRESET\_POINT | 4/2000 |
| ENVIRONMENT\_CONFIGURATION | 4/50 |
| CLASS | 4/100 |
| TERRAIN\_ENTITY | 4/1200 |

---

### Top graphs by node count

| Graph | Effective nodes | File |
| --- | ---: | --- |
| '*Player*' | 8/3000 | `variables_save.gil` |
| '*New Node Graph*' | 0/3000 | `refs_variable.gil` |
| '*New Node Graph*' | 0/3000 | `variables_graph.gia` |
| '*Test5*' | 0/3000 | `variables_graph.gia` |
| '<u>\<status\></u>*Status*' | 0/3000 | `variables_graph.gia` |
