# Info

## File `client_var_types.gia`

## File

| Property | Value |
| --- | --- |
| format | gia |
| detected\_by | header |
| file\_size | 3730 |
| container\_file\_type | gia |
| engine\_version | 7.1.0 |
| mode | beyond |
| export\_name | client\_var\_types.gia |
| node\_db\_version | 7.3.0 |

## Contents

| Property | Value |
| --- | --- |
| resources | 1 |
| primary | 1 |
| dependencies | 0 |
| graphs | 1 |
| nodes | 23 |
| composite\_bodies | 0 |
| declarations | 0 |
| structs | 0 |
| mounts | 0 |
| unresolved\_node\_types | 0 |

### Resources by class

| Class | Class id | Count | Size |
| --- | ---: | ---: | ---: |
| SKILL\_NODE\_GRAPH | 11 | **1** | 3.56 kb (97.69%) |

---

# Dump

## File `client_var_types.gia`

## Graphs (1)

| Name | Class | Class id | Guid | Kind | Service | Nodes | Entry slot |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: |
| '<u>\<skill\></u>*client\_var\_types*' | SKILL\_NODE\_GRAPH | 11 | '`1082130433`' | 21001 | 20002 | **23** | 1 |

---

# Refs

## Reference index

Scanned 1 file:

- `client_var_types.gia`

## References

### `custom_variable` (22)

| custom\_variable | Type | get | set |
| --- | --- | --- | --- |
| "**var\_bool**" | *Bol* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_bool\_list**" | *L\<Bol\>* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_config**" | *Cfg* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_config\_list**" | *L\<Cfg\>* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_dict\_generic**" | *Dict* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_dict\_prefab\_to\_factionlist**" | *Dict* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_entity**" | *Ety* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_entity\_list**" | *L\<Ety\>* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_faction**" | *Fct* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_faction\_list**" | *L\<Fct\>* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_float**" | *Flt* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_float\_list**" | *L\<Flt\>* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_guid**" | *Gid* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_guid\_list**" | *L\<Gid\>* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_int**" | *Int* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_int\_list**" | *L\<Int\>* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_prefab**" | *Pfb* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_prefab\_list**" | *L\<Pfb\>* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_str**" | *Str* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_str\_list**" | *L\<Str\>* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_vector**" | *Vec* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |
| "**var\_vector\_list**" | *L\<Vec\>* | **1**<br>'<u>\<skill\></u>*client\_var\_types*' | **0** |

---

# Calls

## File `client_var_types.gia`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (1)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*client\_var\_types*' | \$0001 | out(0) =\> *void* |

## Execution node calls (0)

(none)

## Data node reads (22)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Get\_Custom\_Variable**\<"var\_bool"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0002 | Target\_Entity = null (default)<br>Variable\_Name = "`var_bool`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_bool\_list"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0015 | Target\_Entity = null (default)<br>Variable\_Name = "`var_bool_list`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_config"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0016 | Target\_Entity = null (default)<br>Variable\_Name = "`var_config`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_config\_list"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0018 | Target\_Entity = null (default)<br>Variable\_Name = "`var_config_list`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_dict\_generic"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0023 | Target\_Entity = null (default)<br>Variable\_Name = "`var_dict_generic`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_dict\_prefab\_to\_factionlist"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0022 | Target\_Entity = null (default)<br>Variable\_Name = "`var_dict_prefab_to_factionlist`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_entity"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0007 | Target\_Entity = null (default)<br>Variable\_Name = "`var_entity`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_entity\_list"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0011 | Target\_Entity = null (default)<br>Variable\_Name = "`var_entity_list`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_faction"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0020 | Target\_Entity = null (default)<br>Variable\_Name = "`var_faction`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_faction\_list"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0021 | Target\_Entity = null (default)<br>Variable\_Name = "`var_faction_list`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_float"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0004 | Target\_Entity = null (default)<br>Variable\_Name = "`var_float`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_float\_list"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0013 | Target\_Entity = null (default)<br>Variable\_Name = "`var_float_list`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_guid"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0006 | Target\_Entity = null (default)<br>Variable\_Name = "`var_guid`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_guid\_list"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0012 | Target\_Entity = null (default)<br>Variable\_Name = "`var_guid_list`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_int"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0003 | Target\_Entity = null (default)<br>Variable\_Name = "`var_int`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_int\_list"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0009 | Target\_Entity = null (default)<br>Variable\_Name = "`var_int_list`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_prefab"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0017 | Target\_Entity = null (default)<br>Variable\_Name = "`var_prefab`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_prefab\_list"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0019 | Target\_Entity = null (default)<br>Variable\_Name = "`var_prefab_list`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_str"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0005 | Target\_Entity = null (default)<br>Variable\_Name = "`var_str`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_str\_list"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0010 | Target\_Entity = null (default)<br>Variable\_Name = "`var_str_list`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_vector"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0008 | Target\_Entity = null (default)<br>Variable\_Name = "`var_vector`" | dropped: Variable\_Value |
| **Get\_Custom\_Variable**\<"var\_vector\_list"\> | **UNUSED** '<u>\<skill\></u>*client\_var\_types*' | \$0014 | Target\_Entity = null (default)<br>Variable\_Name = "`var_vector_list`" | dropped: Variable\_Value |

---

# Warns

## Warnings and limits

Scanned 1 file:

- `client_var_types.gia`

## Findings

(no findings)

---

## Unused resources

| Resource | Guid | Name |
| --- | --- | --- |
| SKILL\_NODE\_GRAPH | '`1082130433`' | '<u>\<skill\></u>*client\_var\_types*' |

---

## Limits

(nothing counted against a limit)

---

## Top graphs by node count

| Graph | Effective nodes |
| --- | ---: |
| '<u>\<skill\></u>*client\_var\_types*' | 23/3000 |
