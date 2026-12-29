# Warnings and limits

## findings

**WARN**  composite-definition-count-anomaly: composite "**Create Composite Node**" has **3** definition(s) in the scanned files (expected exactly 1) – guid=1610612745; guid=1610613134; guid=1610613134; this points to a structural bug in the GIL/GIA or in how this tool parsed it \[`test_All_Composite.gia`\]<br>
**WARN**  composite-definition-count-anomaly: composite "**Create Composite Node(1)**" has **3** definition(s) in the scanned files (expected exactly 1) – guid=1610612746; guid=1610613135; guid=1610613135; this points to a structural bug in the GIL/GIA or in how this tool parsed it \[`test_All_Composite.gia`\]

---

## unused resources

ENTITY\_NODE\_GRAPH guid='`1073741826`' '*All\_Composite*' \[`test_All_Composite.gia`\]<br>
ENTITY\_NODE\_GRAPH guid='`1073741825`' '*New Node Graph*' \[`test_composite.gia`\]<br>
ENTITY\_NODE\_GRAPH guid='`1073741825`' '*New Node Graph*' \[`test_composite.gil`\]<br>
ENTITY\_NODE\_GRAPH guid='`1073741841`' '*VAR\_TEST*' \[`var_change.gia`\]<br>
Composite node guid='`1610612748`' '<u>\<composite\></u>*Test\_Remap*' \[`test_remap.gia`\]

---

## limits

composites: 43/1000 declared<br>
signals: 2/99 declared<br>
prefabs (OBJECT): 2/1000<br>
dynamic entities (OBJECT\_ENTITY): 5/3000<br>
PRESET\_POINT: 1/2000<br>
ENVIRONMENT\_CONFIGURATION: 1/50<br>
CLASS: 1/100<br>
SKILL: 2/100<br>
TERRAIN\_ENTITY: 1/1200

---

**top graphs by node count**:<br>
'*All\_Composite*': 52/3000 nodes \[`test_All_Composite.gia`\]<br>
'*New Node Graph*': 17/3000 nodes \[`test_composite.gia`\]<br>
'*New Node Graph*': 17/3000 nodes \[`test_composite.gil`\]<br>
'*Flows*': 15/3000 nodes \[`composite_order.gia`\]<br>
'*VAR\_TEST*': 11/3000 nodes \[`var_change.gia`\]
