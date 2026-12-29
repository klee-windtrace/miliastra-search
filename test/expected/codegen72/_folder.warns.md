# Warnings and limits

## findings

*INFO*  dynamic-reference: \[1\] **Set Custom Variable** `in#1` "Variable Name" in graph '*Dead composite*': name is computed at runtime (Data Type Conversion output "Output" is computed at runtime); cannot be resolved statically<br>
*INFO*  dynamic-reference: \[2\] **Get Custom Variable** `in#1` "Variable Name" in graph '*Dead composite*': name is computed at runtime (Data Type Conversion output "Output" is computed at runtime); cannot be resolved statically

---

## unused resources

ENTITY\_NODE\_GRAPH guid='`1073741827`' '*Composite with event*'<br>
ENTITY\_NODE\_GRAPH guid='`1073741826`' '*Cycle with no entry*'<br>
ENTITY\_NODE\_GRAPH guid='`1073741825`' '*Dead composite*'<br>
ENTITY\_NODE\_GRAPH guid='`1073741828`' '*Nested event*'

---

## limits

composites: 3/1000 declared

---

**top graphs by node count**:<br>
'*Composite with event*': 39/3000 nodes<br>
'*Nested event*': 31/3000 nodes<br>
'*Dead composite*': 20/3000 nodes<br>
'*Cycle with no entry*': 16/3000 nodes
