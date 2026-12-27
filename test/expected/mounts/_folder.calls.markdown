# File `composite_folders.gil`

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

# File `graph_folders.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (9)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Decision Node Graph - 20*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Decision Node Graph - 21*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Node Graph - 18*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*New Creation Status Node Graph - 19*' | \$0001 |   |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Control Skill Node Graph*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Skill Node Graph - 14*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*New Character Skill Node Graph - 15*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*New Creation Skill Node Graph - 16*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*New Creation Skill Node Graph - 17*' | \$0001 | out(0) =\> *void* |

## Execution node calls (2)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*New Filter Node Graph Bool*' | \$0001 | Output\_Result\_Boolean = false (default)<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Integer** | '<u>\<filter\></u>*New Filter Node Graph Int*' | \$0001 | Output\_Result\_Integer = 0 (default)<br>Filter\_Return\_Type = *Enum*(Return Integer) (default) |   |

## Data node reads (0)

(none)

# File `test_folders.gia`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (10)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*Creation decision, custom*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*Creation decision, default*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*Creation status, custom*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*Creation status, default*' | \$0001 |   |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Character control, custom*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Character control, default*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Character skill, custom*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Character skill, default*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*Creation skill, custom*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*Creation skill, default*' | \$0001 | out(0) =\> *void* |

## Execution node calls (4)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*Boolean filter, custom*' | \$0001 | Output\_Result\_Boolean = false (default)<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*Boolean filter, default*' | \$0001 | Output\_Result\_Boolean = false (default)<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Integer** | '<u>\<filter\></u>*Integer filter, custom*' | \$0001 | Output\_Result\_Integer = 0 (default)<br>Filter\_Return\_Type = *Enum*(Return Integer) (default) |   |
| **Node\_Graph\_End\_Integer** | '<u>\<filter\></u>*Integer filter, default*' | \$0001 | Output\_Result\_Integer = 0 (default)<br>Filter\_Return\_Type = *Enum*(Return Integer) (default) |   |

## Data node reads (0)

(none)

# File `test_folders.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (10)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*Creation decision, custom*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*Creation decision, default*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*Creation status, custom*' | \$0001 |   |
| **Execute\_only\_by\_sequence** | '<u>\<creation\></u>*Creation status, default*' | \$0001 |   |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Character control, custom*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Character control, default*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Character skill, custom*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Character skill, default*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*Creation skill, custom*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*Creation skill, default*' | \$0001 | out(0) =\> *void* |

## Execution node calls (4)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*Boolean filter, custom*' | \$0001 | Output\_Result\_Boolean = false (default)<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*Boolean filter, default*' | \$0001 | Output\_Result\_Boolean = false (default)<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Integer** | '<u>\<filter\></u>*Integer filter, custom*' | \$0001 | Output\_Result\_Integer = 0 (default)<br>Filter\_Return\_Type = *Enum*(Return Integer) (default) |   |
| **Node\_Graph\_End\_Integer** | '<u>\<filter\></u>*Integer filter, default*' | \$0001 | Output\_Result\_Integer = 0 (default)<br>Filter\_Return\_Type = *Enum*(Return Integer) (default) |   |

## Data node reads (0)

(none)

# File `test_mount.gil`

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
