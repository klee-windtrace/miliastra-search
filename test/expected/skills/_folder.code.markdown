# File `skill_bow.gia`

## Graph '<u>\<skill\></u>*1*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130433`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*2*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130437`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*3*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130435`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*4*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130434`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*5*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130438`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*6*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130436`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*Bow Charged Rapid Shot 01*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130452`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(-573,-28)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[3\] **Camera Orientation Detection Data** (200062/2000) `in.flow#0` |   |   |

\[2\] **Fixed-Point Projectile Launch** (200052/2000) @(448,-34)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Projectile's Prefab ID" | = | id:1077936132 | *Pfb* |   |
| `in#1` | "Create Location" | \<- | \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Create Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Create Rotation" | \<- | \[3\] **Camera Orientation Detection Data** (200062/2000) `out#0` "Target Rotation" | *Vec* |   |
| `in#2` | "Create Rotation" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#4` | "Projectile Faction" | \<- | \[6\] **Query Entity Faction** (200029/1007) `out#0` "Faction" | *Fct* |   |
| `in#4` | "Projectile Faction" | = | null | *Fct* | default, also wired |

\[3\] **Camera Orientation Detection Data** (200062/2000) @(-234.72726,-28.363632)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[2\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0` |   |   |
| `in#0` | "Target Type" | = | enum:2006«Remove All of Self \| All Except Self» | *Enum* |   |
| `in#1` | "Launch Location" | \<- | \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Launch Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Nearest Distance" | = | 0.00 | *Flt* |   |
| `in#3` | "Furthest Distance" | = | 1000.00 | *Flt* |   |
| `out#0` | "Target Rotation" | = | (0, 0, 0) | *Vec* | default |
| `out#1` | "Target Location" | = | (0, 0, 0) | *Vec* | default |

\[4\] **Get Self Entity** (200033/1013) @(-1078.1538,782.77625)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out#0` | "Self Entity" | = | null | *Ety* | default |

\[5\] **Get Target Attachment Point Location** (200047/1022) @(-747,874.0909)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Attachment Point Name" | = | '`GI_FocusAnchor`' | *Str* |   |
| `out#0` | "Attachment Point Location" | = | (0, 0, 0) | *Vec* | default |

\[6\] **Query Entity Faction** (200029/1007) @(-731.2409,705.06683)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Faction" | = | 0 | *Fct* | default |

## Graph '<u>\<skill\></u>*Bow Charged Rapid Shot 02*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130453`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(-573,-28)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[3\] **Camera Orientation Detection Data** (200062/2000) `in.flow#0` |   |   |

\[2\] **Fixed-Point Projectile Launch** (200052/2000) @(1290.3809,-41.380955)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Projectile's Prefab ID" | = | id:1077936131 | *Pfb* |   |
| `in#1` | "Create Location" | \<- | \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Create Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Create Rotation" | \<- | \[3\] **Camera Orientation Detection Data** (200062/2000) `out#0` "Target Rotation" | *Vec* |   |
| `in#2` | "Create Rotation" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#4` | "Projectile Faction" | \<- | \[6\] **Query Entity Faction** (200029/1007) `out#0` "Faction" | *Fct* |   |
| `in#4` | "Projectile Faction" | = | null | *Fct* | default, also wired |

\[3\] **Camera Orientation Detection Data** (200062/2000) @(-234.72726,-28.363632)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[2\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0` |   |   |
| `in#0` | "Target Type" | = | enum:2006«Remove All of Self \| All Except Self» | *Enum* |   |
| `in#1` | "Launch Location" | \<- | \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Launch Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Nearest Distance" | = | 0.00 | *Flt* |   |
| `in#3` | "Furthest Distance" | = | 1000.00 | *Flt* |   |
| `out#0` | "Target Rotation" | = | (0, 0, 0) | *Vec* | default |
| `out#1` | "Target Location" | = | (0, 0, 0) | *Vec* | default |

\[4\] **Get Self Entity** (200033/1013) @(-1246.7252,581.34766)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out#0` | "Self Entity" | = | null | *Ety* | default |

\[5\] **Get Target Attachment Point Location** (200047/1022) @(-915.5714,672.6623)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Attachment Point Name" | = | '`GI_FocusAnchor`' | *Str* |   |
| `out#0` | "Attachment Point Location" | = | (0, 0, 0) | *Vec* | default |

\[6\] **Query Entity Faction** (200029/1007) @(-899.8123,503.63828)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Faction" | = | 0 | *Fct* | default |

## Graph '<u>\<skill\></u>*Bow Combo: Turn Towards Target*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130448`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(-138,-367)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[9\] **Double Branch** (200056/2000) `in.flow#0` |   |   |

\[2\] **Less Than** (200008/13) variant=C\<T:Flt\> @(1589.5615,287.84872)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "op" | = | enum:101«Comparison Operators\_Less Than» | *Enum* | default |
| `in#1` |   | \<- | \[3\] **3D Vector Modulo Operation \_sic\_ Magnitude** (200069/137) `out#0` "Result" | *Flt* |   |
| `in#1` |   | = | 0.00 | *Flt* | also wired |
| `in#2` |   | = | 15.00 | *Flt* |   |
| `out#0` | "Result" | = | false | *Bol* | default |

\[3\] **3D Vector Modulo Operation \_sic\_ Magnitude** (200069/137) @(1127.9425,288.54352)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "3D Vector" | \<- | \[4\] **Create 3D Vector** (200070/1024) `out#0` "3D Vector" | *Vec* |   |
| `in#0` | "3D Vector" | = | (0, 0, 0) | *Vec* | default, also wired |
| `out#0` | "Result" | = | 0.00 | *Flt* | default |

\[4\] **Create 3D Vector** (200070/1024) @(684.5139,287.54352)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "X-Component" | \<- | \[5\] **Split 3D Vector** (200065/133) `out#0` "X-Component" | *Flt* |   |
| `in#0` | "X-Component" | = | 0.00 | *Flt* | default, also wired |
| `in#1` | "Y-Component" | = | 0.00 | *Flt* |   |
| `in#2` | "Z-Component" | \<- | \[5\] **Split 3D Vector** (200065/133) `out#2` "Z-Component" | *Flt* |   |
| `in#2` | "Z-Component" | = | 0.00 | *Flt* | default, also wired |
| `out#0` | "3D Vector" | = | (0, 0, 0) | *Vec* | default |

\[5\] **Split 3D Vector** (200065/133) @(240.37103,317.54352)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "3D Vector" | \<- | \[6\] **3D Vector Subtraction** (200072/34) `out#0` "Calculation Result" | *Vec* |   |
| `in#0` | "3D Vector" | = | (0, 0, 0) | *Vec* | default, also wired |
| `out#0` | "X-Component" | = | 0.00 | *Flt* | default |
| `out#1` | "Y-Component" | = | 0.00 | *Flt* | default |
| `out#2` | "Z-Component" | = | 0.00 | *Flt* | default |

\[6\] **3D Vector Subtraction** (200072/34) @(-201.48611,319.2578)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "op" | = | enum:301«Mathematical Operators\_Subtraction» | *Enum* | default |
| `in#1` | "3D Vector 1" | \<- | \[8\] **Get Entity Location** (200030/1008) `out#0` "Location" | *Vec* |   |
| `in#1` | "3D Vector 1" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "3D Vector 2" | \<- | \[7\] **Get Entity Location** (200030/1008) `out#0` "Location" | *Vec* |   |
| `in#2` | "3D Vector 2" | = | (0, 0, 0) | *Vec* | default, also wired |
| `out#0` | "Calculation Result" | = | (0, 0, 0) | *Vec* | default |

\[7\] **Get Entity Location** (200030/1008) @(-690.62897,473.11493)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Entity" | \<- | \[10\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Location" | = | (0, 0, 0) | *Vec* | default |

\[8\] **Get Entity Location** (200030/1008) @(-710.77185,222.40067)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Entity" | \<- | \[11\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" | *Ety* |   |
| `out#0` | "Location" | = | (0, 0, 0) | *Vec* | default |

\[9\] **Double Branch** (200056/2000) @(212.08531,-366.45648)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[14\] **Double Branch** (200056/2000) `in.flow#0` |   |   |
| `out.flow#1` | "No" | -\> | \[13\] **Player Turning** (200040/2000) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[12\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" | *Bol* |   |
| `in#0` | "Condition" | = | false | *Bol* | default, also wired |

\[10\] **Get Self Entity** (200033/1013) @(-990.9147,-50.456486)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out#0` | "Self Entity" | = | null | *Ety* | default |

\[11\] **Get Unit Attack Target** (200035/1015) @(-710.2004,-49.027912)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Unit Entity" | \<- | \[10\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Attack Target Entity" | = | null | *Ety* | default |

\[12\] **Query If Entity Is on the Field** (200103/1038) @(-247.91469,-48.456486)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[11\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" | *Ety* |   |
| `out#0` | "On the Field" | = | false | *Bol* | default |

\[13\] **Player Turning** (200040/2000) @(669.1964,-193.34537)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Turning Mode" | = | enum:2905«Input First, Then Target» | *Enum* |   |
| `meta.rpc#0` |   | = | 0 | *Int* | default |

\[14\] **Double Branch** (200056/2000) @(1142.1012,-355.64334)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[16\] **Player Turning** (200040/2000) `in.flow#0` |   |   |
| `out.flow#1` | "No" | -\> | \[17\] **Player Turning** (200040/2000) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[2\] **Less Than** (200008/13) `out#0` "Result" | *Bol* |   |
| `in#0` | "Condition" | = | false | *Bol* | default, also wired |

\[16\] **Player Turning** (200040/2000) @(1504.6409,-463.10367)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Turning Mode" | = | enum:2902«Target Orientation» | *Enum* |   |
| `meta.rpc#0` |   | = | 0 | *Int* | default |

\[17\] **Player Turning** (200040/2000) @(1494.6409,-198.65923)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Turning Mode" | = | enum:2905«Input First, Then Target» | *Enum* |   |
| `meta.rpc#0` |   | = | 0 | *Int* | default |

## Graph '<u>\<skill\></u>*Bow Rapid Shot 01*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130445`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(-696.2222,-20)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[9\] **Double Branch** (200056/2000) `in.flow#0` |   |   |

\[2\] **Fixed-Point Projectile Launch** (200052/2000) @(548,171)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Projectile's Prefab ID" | = | id:1077936130 | *Pfb* |   |
| `in#1` | "Create Location" | \<- | \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Create Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Create Rotation" | \<- | \[3\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" | *Vec* |   |
| `in#2` | "Create Rotation" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#4` | "Projectile Faction" | \<- | \[6\] **Query Entity Faction** (200029/1007) `out#0` "Faction" | *Fct* |   |
| `in#4` | "Projectile Faction" | = | null | *Fct* | default, also wired |

\[3\] **Get Target Attachment Point Rotation** (200048/1023) @(-1000.1389,562.55554)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Attachment Point Name" | = | '`GI_FocusAnchor`' | *Str* |   |
| `out#0` | "Attachment Point Rotation" | = | (0, 0, 0) | *Vec* | default |

\[4\] **Get Self Entity** (200033/1013) @(-1347.0427,879.44293)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out#0` | "Self Entity" | = | null | *Ety* | default |

\[5\] **Get Target Attachment Point Location** (200047/1022) @(-1015.8889,970.75757)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Attachment Point Name" | = | '`GI_FocusAnchor`' | *Str* |   |
| `out#0` | "Attachment Point Location" | = | (0, 0, 0) | *Vec* | default |

\[6\] **Query Entity Faction** (200029/1007) @(-1000.1298,801.7335)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Faction" | = | 0 | *Fct* | default |

\[7\] **Get Unit Attack Target** (200035/1015) @(-1006.3889,391.66666)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Unit Entity" | \<- | \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Attack Target Entity" | = | null | *Ety* | default |

\[8\] **Query If Entity Is on the Field** (200103/1038) @(-546.3889,341.66666)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[7\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" | *Ety* |   |
| `out#0` | "On the Field" | = | false | *Bol* | default |

\[9\] **Double Branch** (200056/2000) @(-19.5,-22)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[12\] **Player Turning** (200040/2000) `in.flow#0` |   |   |
| `out.flow#1` | "No" | -\> | \[2\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[8\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" | *Bol* |   |
| `in#0` | "Condition" | = | false | *Bol* | default, also wired |

\[10\] **Fixed-Point Projectile Launch** (200052/2000) @(973.2778,-192.42856)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Projectile's Prefab ID" | = | id:1077936129 | *Pfb* |   |
| `in#1` | "Create Location" | \<- | \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Create Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Create Rotation" | \<- | \[3\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" | *Vec* |   |
| `in#2` | "Create Rotation" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#3` | "Track Target" | \<- | \[7\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" | *Ety* |   |
| `in#4` | "Projectile Faction" | \<- | \[11\] **Query Entity Faction** (200029/1007) `out#0` "Faction" | *Fct* |   |
| `in#4` | "Projectile Faction" | = | null | *Fct* | default, also wired |

\[11\] **Query Entity Faction** (200029/1007) @(-973.3889,218.66667)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Faction" | = | 0 | *Fct* | default |

\[12\] **Player Turning** (200040/2000) @(590.36505,-192.4127)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[10\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0` |   |   |
| `in#0` | "Turning Mode" | = | enum:2902«Target Orientation» | *Enum* |   |
| `meta.rpc#0` |   | = | 0 | *Int* | default |

## Graph '<u>\<skill\></u>*Bow Rapid Shot 02*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130446`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(-531.3333,-38)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[9\] **Double Branch** (200056/2000) `in.flow#0` |   |   |

\[2\] **Get Unit Attack Target** (200035/1015) @(-1020.8014,377.95404)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Unit Entity" | \<- | \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Attack Target Entity" | = | null | *Ety* | default |

\[3\] **Query Entity Faction** (200029/1007) @(-1014.5423,788.0209)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Faction" | = | 0 | *Fct* | default |

\[4\] **Get Target Attachment Point Location** (200047/1022) @(-1030.3014,957.0449)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Attachment Point Name" | = | '`GI_FocusAnchor`' | *Str* |   |
| `out#0` | "Attachment Point Location" | = | (0, 0, 0) | *Vec* | default |

\[5\] **Get Self Entity** (200033/1013) @(-1361.4552,865.7303)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out#0` | "Self Entity" | = | null | *Ety* | default |

\[6\] **Get Target Attachment Point Rotation** (200048/1023) @(-1014.5514,548.84296)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Attachment Point Name" | = | '`GI_FocusAnchor`' | *Str* |   |
| `out#0` | "Attachment Point Rotation" | = | (0, 0, 0) | *Vec* | default |

\[7\] **Fixed-Point Projectile Launch** (200052/2000) @(533.58746,157.28738)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Projectile's Prefab ID" | = | id:1077936130 | *Pfb* |   |
| `in#1` | "Create Location" | \<- | \[4\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Create Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Create Rotation" | \<- | \[6\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" | *Vec* |   |
| `in#2` | "Create Rotation" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#4` | "Projectile Faction" | \<- | \[3\] **Query Entity Faction** (200029/1007) `out#0` "Faction" | *Fct* |   |
| `in#4` | "Projectile Faction" | = | null | *Fct* | default, also wired |

\[8\] **Query If Entity Is on the Field** (200103/1038) @(-560.8014,327.95404)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[2\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" | *Ety* |   |
| `out#0` | "On the Field" | = | false | *Bol* | default |

\[9\] **Double Branch** (200056/2000) @(-33.91253,-35.712612)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[12\] **Player Turning** (200040/2000) `in.flow#0` |   |   |
| `out.flow#1` | "No" | -\> | \[7\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[8\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" | *Bol* |   |
| `in#0` | "Condition" | = | false | *Bol* | default, also wired |

\[10\] **Fixed-Point Projectile Launch** (200052/2000) @(958.86523,-206.14117)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Projectile's Prefab ID" | = | id:1077936129 | *Pfb* |   |
| `in#1` | "Create Location" | \<- | \[4\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Create Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Create Rotation" | \<- | \[6\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" | *Vec* |   |
| `in#2` | "Create Rotation" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#3` | "Track Target" | \<- | \[2\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" | *Ety* |   |
| `in#4` | "Projectile Faction" | \<- | \[11\] **Query Entity Faction** (200029/1007) `out#0` "Faction" | *Fct* |   |
| `in#4` | "Projectile Faction" | = | null | *Fct* | default, also wired |

\[11\] **Query Entity Faction** (200029/1007) @(-987.8014,204.95406)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Faction" | = | 0 | *Fct* | default |

\[12\] **Player Turning** (200040/2000) @(575.9526,-206.1253)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[10\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0` |   |   |
| `in#0` | "Turning Mode" | = | enum:2902«Target Orientation» | *Enum* |   |
| `meta.rpc#0` |   | = | 0 | *Int* | default |

## Graph '<u>\<skill\></u>*Bow Rapid Shot 03*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130447`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(-98.71429,-288)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[9\] **Double Branch** (200056/2000) `in.flow#0` |   |   |

\[2\] **Get Unit Attack Target** (200035/1015) @(-468.99188,124.62072)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Unit Entity" | \<- | \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Attack Target Entity" | = | null | *Ety* | default |

\[3\] **Query Entity Faction** (200029/1007) @(-462.7328,534.68756)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Faction" | = | 0 | *Fct* | default |

\[4\] **Get Target Attachment Point Location** (200047/1022) @(-478.49188,703.7116)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Attachment Point Name" | = | '`GI_FocusAnchor`' | *Str* |   |
| `out#0` | "Attachment Point Location" | = | (0, 0, 0) | *Vec* | default |

\[5\] **Get Self Entity** (200033/1013) @(-809.6457,612.397)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out#0` | "Self Entity" | = | null | *Ety* | default |

\[6\] **Get Target Attachment Point Rotation** (200048/1023) @(-462.74188,295.5096)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Attachment Point Name" | = | '`GI_FocusAnchor`' | *Str* |   |
| `out#0` | "Attachment Point Rotation" | = | (0, 0, 0) | *Vec* | default |

\[7\] **Fixed-Point Projectile Launch** (200052/2000) @(1085.397,-96.045944)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Projectile's Prefab ID" | = | id:1077936130 | *Pfb* |   |
| `in#1` | "Create Location" | \<- | \[4\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Create Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Create Rotation" | \<- | \[6\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" | *Vec* |   |
| `in#2` | "Create Rotation" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#4` | "Projectile Faction" | \<- | \[3\] **Query Entity Faction** (200029/1007) `out#0` "Faction" | *Fct* |   |
| `in#4` | "Projectile Faction" | = | null | *Fct* | default, also wired |

\[8\] **Query If Entity Is on the Field** (200103/1038) @(-8.991895,74.62072)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[2\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" | *Ety* |   |
| `out#0` | "On the Field" | = | false | *Bol* | default |

\[9\] **Double Branch** (200056/2000) @(517.897,-289.04596)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` | "Yes" | -\> | \[12\] **Player Turning** (200040/2000) `in.flow#0` |   |   |
| `out.flow#1` | "No" | -\> | \[7\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0` |   |   |
| `in#0` | "Condition" | \<- | \[8\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" | *Bol* |   |
| `in#0` | "Condition" | = | false | *Bol* | default, also wired |

\[10\] **Fixed-Point Projectile Launch** (200052/2000) @(1510.6748,-459.47452)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Projectile's Prefab ID" | = | id:1077936129 | *Pfb* |   |
| `in#1` | "Create Location" | \<- | \[4\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Create Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Create Rotation" | \<- | \[6\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" | *Vec* |   |
| `in#2` | "Create Rotation" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#3` | "Track Target" | \<- | \[2\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" | *Ety* |   |
| `in#4` | "Projectile Faction" | \<- | \[11\] **Query Entity Faction** (200029/1007) `out#0` "Faction" | *Fct* |   |
| `in#4` | "Projectile Faction" | = | null | *Fct* | default, also wired |

\[11\] **Query Entity Faction** (200029/1007) @(-435.99188,-48.37928)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `out#0` | "Faction" | = | 0 | *Fct* | default |

\[12\] **Player Turning** (200040/2000) @(1127.7621,-459.45865)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[10\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0` |   |   |
| `in#0` | "Turning Mode" | = | enum:2902«Target Orientation» | *Enum* |   |
| `meta.rpc#0` |   | = | 0 | *Int* | default |

## Graph '<u>\<skill\></u>*Charge Effect\_Pyro 01*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130449`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[2\] **Play Timed Effects** (200038/2000) `in.flow#0` |   |   |

\[2\] **Play Timed Effects** (200038/2000) @(283,-1)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Special Effects Asset Configuration ID" | = | id:10002007 | *Cfg* |   |
| `in#1` | "Location" | \<- | \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Rotate" | = | (0, 0, 0) | *Vec* |   |
| `in#3` | "Zoom Multiplier" | = | 1.00 | *Flt* |   |
| `in#4` | "Special Effects Asset" | = | 0 | *Int* | default |
| `in#5` | "Play Default Sound Effect" | = | true | *Bol* | default |
| `meta.rpc#0` |   | = | 0 | *Int* | default |

\[3\] **Get Self Entity** (200033/1013) @(-714,114)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out#0` | "Self Entity" | = | null | *Ety* | default |

\[5\] **Get Target Attachment Point Location** (200047/1022) @(-382,113)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[3\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Attachment Point Name" | = | '`GI_HandL`' | *Str* |   |
| `out#0` | "Attachment Point Location" | = | (0, 0, 0) | *Vec* | default |

## Graph '<u>\<skill\></u>*Charge Effect\_Pyro 02*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130450`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[2\] **Play Timed Effects** (200038/2000) `in.flow#0` |   |   |

\[2\] **Play Timed Effects** (200038/2000) @(283,-1)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Special Effects Asset Configuration ID" | = | id:10002008 | *Cfg* |   |
| `in#1` | "Location" | \<- | \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Rotate" | = | (0, 0, 0) | *Vec* |   |
| `in#3` | "Zoom Multiplier" | = | 1.00 | *Flt* |   |
| `in#4` | "Special Effects Asset" | = | 0 | *Int* | default |
| `in#5` | "Play Default Sound Effect" | = | true | *Bol* | default |
| `meta.rpc#0` |   | = | 0 | *Int* | default |

\[3\] **Get Self Entity** (200033/1013) @(-714,114)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out#0` | "Self Entity" | = | null | *Ety* | default |

\[5\] **Get Target Attachment Point Location** (200047/1022) @(-382,113)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[3\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Attachment Point Name" | = | '`GI_HandL`' | *Str* |   |
| `out#0` | "Attachment Point Location" | = | (0, 0, 0) | *Vec* | default |

## Graph '<u>\<skill\></u>*Charge Effect\_Pyro 03*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130451`'
- **role**: dependency

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out.flow#0` |   | -\> | \[2\] **Play Timed Effects** (200038/2000) `in.flow#0` |   |   |

\[2\] **Play Timed Effects** (200038/2000) @(283,-1)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Special Effects Asset Configuration ID" | = | id:10002009 | *Cfg* |   |
| `in#1` | "Location" | \<- | \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" | *Vec* |   |
| `in#1` | "Location" | = | (0, 0, 0) | *Vec* | default, also wired |
| `in#2` | "Rotate" | = | (0, 0, 0) | *Vec* |   |
| `in#3` | "Zoom Multiplier" | = | 1.00 | *Flt* |   |
| `in#4` | "Special Effects Asset" | = | 0 | *Int* | default |
| `in#5` | "Play Default Sound Effect" | = | true | *Bol* | default |
| `meta.rpc#0` |   | = | 0 | *Int* | default |

\[3\] **Get Self Entity** (200033/1013) @(-714,114)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `out#0` | "Self Entity" | = | null | *Ety* | default |

\[5\] **Get Target Attachment Point Location** (200047/1022) @(-382,113)

| Pin | Name | Dir | Target / value | Type | Notes |
| --- | --- | --- | --- | --- | --- |
| `in#0` | "Target Entity" | \<- | \[3\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" | *Ety* |   |
| `in#1` | "Attachment Point Name" | = | '`GI_HandL`' | *Str* |   |
| `out#0` | "Attachment Point Location" | = | (0, 0, 0) | *Vec* | default |

# File `skill_graphs.gia`

## Graph '<u>\<skill\></u>*1*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130433`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*2*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130437`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*3*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130435`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*4*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130434`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*5*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130438`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*6*'

- **type**: SKILL\_NODE\_GRAPH
- **guid**: '`1082130436`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<creation\></u>*Creation1*'

- **type**: CREATION\_SKILL\_GRAPH
- **guid**: '`1082130439`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<creation\></u>*Creation2*'

- **type**: CREATION\_SKILL\_GRAPH
- **guid**: '`1082130441`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<creation\></u>*Creation3*'

- **type**: CREATION\_SKILL\_GRAPH
- **guid**: '`1082130440`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*Control1*'

- **type**: CHARACTER\_CONTROL\_SKILL\_GRAPH
- **guid**: '`1082130442`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*Control2*'

- **type**: CHARACTER\_CONTROL\_SKILL\_GRAPH
- **guid**: '`1082130444`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)

## Graph '<u>\<skill\></u>*Control3*'

- **type**: CHARACTER\_CONTROL\_SKILL\_GRAPH
- **guid**: '`1082130443`'

### Nodes

\[1\] **Node Graph Starts** (200042/2001) @(0,0)
