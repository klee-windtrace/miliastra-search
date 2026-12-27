# File `refs_variable.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (0)

(none)

## Execution node calls (0)

(none)

## Data node reads (0)

(none)

# File `variables_beyond.gia`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (0)

(none)

## Execution node calls (0)

(none)

## Data node reads (0)

(none)

# File `variables_classic.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (0)

(none)

## Execution node calls (0)

(none)

## Data node reads (0)

(none)

# File `variables_graph.gia`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (0)

(none)

## Execution node calls (0)

(none)

## Data node reads (0)

(none)

# File `variables_ref.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (0)

(none)

## Execution node calls (0)

(none)

## Data node reads (0)

(none)

# File `variables_save.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (1)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Entity\_Is\_Created** | '*Player*' | \$0005 | out(0) =\> Multiple\_Branches\$0004<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID |

## Execution node calls (1)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Multiple\_Branches** | '*Player*' | \$0004 | in(0) \<= When\_Entity\_Is\_Created\$0005<br>Control\_Expression \<= Addition\$0006 | out(Default) =\> *void* |

## Data node reads (6)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Addition** | '*Player*' | \$0006 | \_0 \<= Get\_List\_Length\$0003<br>\_1 \<= Get\_List\_Length\$0007 | used: Result |
| **Get\_Custom\_Variable**\<"1\_chip\_1"\> | '*Player*' | \$0001 | Target\_Entity \<= Get\_Self\_Entity\$0002<br>Variable\_Name = "`1_chip_1`" | used: Variable\_Value |
| **Get\_Custom\_Variable**\<"Norm1"\> | '*Player*' | \$0008 | Target\_Entity \<= Get\_Self\_Entity\$0002<br>Variable\_Name = "`Norm1`" | used: Variable\_Value |
| **Get\_List\_Length** | '*Player*' | \$0003 | List \<= Get\_Custom\_Variable\<"1\_chip\_1"\>\$0001 | used: Length |
| **Get\_List\_Length** | '*Player*' | \$0007 | List \<= Get\_Custom\_Variable\<"Norm1"\>\$0008 | used: Length |
| **Get\_Self\_Entity** | '*Player*' | \$0002 |   | used: Self\_Entity |
