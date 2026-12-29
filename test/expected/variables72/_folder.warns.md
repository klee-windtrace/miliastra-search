# Warnings and limits

## findings

*INFO*  declared-but-unused: graph variable "**Variable\_1**" (*Pfb*) in graph '*New Node Graph*' is declared but no node references it by literal name \[`refs_variable.gil`\]<br>
*INFO*  declared-but-unused: graph variable "**String**" (*Str*) in graph '*New Node Graph*' is declared but no node references it by literal name \[`variables_graph.gia`\]<br>
*INFO*  declared-but-unused: graph variable "**Integer**" (*Int*) in graph '*New Node Graph*' is declared but no node references it by literal name \[`variables_graph.gia`\]<br>
*INFO*  declared-but-unused: graph variable "**Faction**" (*Fct*) in graph '*New Node Graph*' is declared but no node references it by literal name \[`variables_graph.gia`\]<br>
*INFO*  declared-but-unused: graph variable "**Float**" (*Flt*) in graph '*New Node Graph*' is declared but no node references it by literal name \[`variables_graph.gia`\]<br>
*INFO*  declared-but-unused: graph variable "**Entity**" (*Ety*) in graph '*New Node Graph*' is declared but no node references it by literal name \[`variables_graph.gia`\]<br>
*INFO*  declared-but-unused: graph variable "**Private**" (*Bol*) in graph '*New Node Graph*' is declared but no node references it by literal name \[`variables_graph.gia`\]<br>
*INFO*  declared-but-unused: graph variable "**Faction**" (*Fct*) in graph '*Test5*' is declared but no node references it by literal name \[`variables_graph.gia`\]<br>
*INFO*  declared-but-unused: graph variable "**Status**" (*Dict*) in graph '<u>\<status\></u>*Status*' is declared but no node references it by literal name \[`variables_graph.gia`\]<br>
*INFO*  custom-variable-type-conflict: custom variable "**On\_Prefab**" is declared with **2** different types: *Str* on "**Empty Model**", "**Same**", "**Value**", +1 more; *Int* on "**Type**" \[`variables_beyond.gia`\]<br>
*INFO*  custom-variable-type-conflict: custom variable "**String**" is declared with **2** different types: *Dict\<Str,Str\>* on "**Stage Entity**"; *Str* on "**Default Template**", "**Default Template(Edit Character)**" \[`variables_classic.gil`\]<br>
*INFO*  custom-variable-type-conflict: custom variable "**Struct**" is declared with **2** different types: *Dict\<Str,Struct\>* on "**Stage Entity**"; *Struct* struct=Struct on "**Default Template**", "**Default Template(Edit Character)**" \[`variables_classic.gil`\]

---

## unused resources

OBJECT (prefab) guid='`1077936129`' "**Prefab\_no\_edits**" \[`variables_graph.gia`\]<br>
ENTITY\_NODE\_GRAPH guid='`1073741825`' '*New Node Graph*' \[`refs_variable.gil`\]<br>
STATUS\_NODE\_GRAPH guid='`1073741827`' '<u>\<status\></u>*Status*' \[`variables_graph.gia`\]

---

## limits

prefabs (OBJECT): 6/1000<br>
dynamic entities (OBJECT\_ENTITY): 12/3000<br>
PRESET\_POINT: 4/2000<br>
ENVIRONMENT\_CONFIGURATION: 4/50<br>
CLASS: 4/100<br>
TERRAIN\_ENTITY: 4/1200

---

**top graphs by node count**:<br>
'*Player*': 8/3000 nodes \[`variables_save.gil`\]<br>
'*New Node Graph*': 0/3000 nodes \[`refs_variable.gil`\]<br>
'*New Node Graph*': 0/3000 nodes \[`variables_graph.gia`\]<br>
'*Test5*': 0/3000 nodes \[`variables_graph.gia`\]<br>
'<u>\<status\></u>*Status*': 0/3000 nodes \[`variables_graph.gia`\]
