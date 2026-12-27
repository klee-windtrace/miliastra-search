# FILE `skill_bow.gia`

**GRAPH** '<u>\<skill\></u>*1*' SKILL\_NODE\_GRAPH (guid 1082130433) role=dependency<br>
'<u>\<skill\></u>*1*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*2*' SKILL\_NODE\_GRAPH (guid 1082130437) role=dependency<br>
'<u>\<skill\></u>*2*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*3*' SKILL\_NODE\_GRAPH (guid 1082130435) role=dependency<br>
'<u>\<skill\></u>*3*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*4*' SKILL\_NODE\_GRAPH (guid 1082130434) role=dependency<br>
'<u>\<skill\></u>*4*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*5*' SKILL\_NODE\_GRAPH (guid 1082130438) role=dependency<br>
'<u>\<skill\></u>*5*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*6*' SKILL\_NODE\_GRAPH (guid 1082130436) role=dependency<br>
'<u>\<skill\></u>*6*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' SKILL\_NODE\_GRAPH (guid 1082130452) role=dependency<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[1\] **Node Graph Starts** (200042/2001) @(-573,-28)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[1\] **Node Graph Starts** (200042/2001) `out.flow#0` -\> \[3\] **Camera Orientation Detection Data** (200062/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) @(448,-34)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#0` "Projectile's Prefab ID" = id:1077936132 : *Pfb*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" \<- \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" \<- \[3\] **Camera Orientation Detection Data** (200062/2000) `out#0` "Target Rotation" : *Vec*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" \<- \[6\] **Query Entity Faction** (200029/1007) `out#0` "Faction" : *Fct*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" = null : *Fct* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[3\] **Camera Orientation Detection Data** (200062/2000) @(-234.72726,-28.363632)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `out.flow#0` -\> \[2\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `in#0` "Target Type" = enum:2006«Remove All of Self \| All Except Self» : *Enum*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `in#1` "Launch Location" \<- \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `in#1` "Launch Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `in#2` "Nearest Distance" = 0.00 : *Flt*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `in#3` "Furthest Distance" = 1000.00 : *Flt*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `out#0` "Target Rotation" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `out#1` "Target Location" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[4\] **Get Self Entity** (200033/1013) @(-1078.1538,782.77625)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) @(-747,874.0909)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#0` "Target Entity" \<- \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#1` "Attachment Point Name" = '`GI_FocusAnchor`' : *Str*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[6\] **Query Entity Faction** (200029/1007) @(-731.2409,705.06683)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[6\] **Query Entity Faction** (200029/1007) `in#0` "Target Entity" \<- \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 01*'/\[6\] **Query Entity Faction** (200029/1007) `out#0` "Faction" = 0 : *Fct* *(default)*<br>
**GRAPH** '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' SKILL\_NODE\_GRAPH (guid 1082130453) role=dependency<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[1\] **Node Graph Starts** (200042/2001) @(-573,-28)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[1\] **Node Graph Starts** (200042/2001) `out.flow#0` -\> \[3\] **Camera Orientation Detection Data** (200062/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) @(1290.3809,-41.380955)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#0` "Projectile's Prefab ID" = id:1077936131 : *Pfb*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" \<- \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" \<- \[3\] **Camera Orientation Detection Data** (200062/2000) `out#0` "Target Rotation" : *Vec*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" \<- \[6\] **Query Entity Faction** (200029/1007) `out#0` "Faction" : *Fct*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" = null : *Fct* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[3\] **Camera Orientation Detection Data** (200062/2000) @(-234.72726,-28.363632)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `out.flow#0` -\> \[2\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `in#0` "Target Type" = enum:2006«Remove All of Self \| All Except Self» : *Enum*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `in#1` "Launch Location" \<- \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `in#1` "Launch Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `in#2` "Nearest Distance" = 0.00 : *Flt*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `in#3` "Furthest Distance" = 1000.00 : *Flt*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `out#0` "Target Rotation" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[3\] **Camera Orientation Detection Data** (200062/2000) `out#1` "Target Location" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[4\] **Get Self Entity** (200033/1013) @(-1246.7252,581.34766)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[5\] **Get Target Attachment Point Location** (200047/1022) @(-915.5714,672.6623)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#0` "Target Entity" \<- \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#1` "Attachment Point Name" = '`GI_FocusAnchor`' : *Str*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[6\] **Query Entity Faction** (200029/1007) @(-899.8123,503.63828)<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[6\] **Query Entity Faction** (200029/1007) `in#0` "Target Entity" \<- \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Charged Rapid Shot 02*'/\[6\] **Query Entity Faction** (200029/1007) `out#0` "Faction" = 0 : *Fct* *(default)*<br>
**GRAPH** '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' SKILL\_NODE\_GRAPH (guid 1082130448) role=dependency<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[1\] **Node Graph Starts** (200042/2001) @(-138,-367)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[1\] **Node Graph Starts** (200042/2001) `out.flow#0` -\> \[9\] **Double Branch** (200056/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[2\] **Less Than** (200008/13) variant=C\<T:Flt\> @(1589.5615,287.84872)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[2\] **Less Than** (200008/13) `in#0` "op" = enum:101«Comparison Operators\_Less Than» : *Enum* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[2\] **Less Than** (200008/13) `in#1` \<- \[3\] **3D Vector Modulo Operation \_sic\_ Magnitude** (200069/137) `out#0` "Result" : *Flt*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[2\] **Less Than** (200008/13) `in#1` = 0.00 : *Flt* *(also wired)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[2\] **Less Than** (200008/13) `in#2` = 15.00 : *Flt*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[2\] **Less Than** (200008/13) `out#0` "Result" = false : *Bol* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[3\] **3D Vector Modulo Operation \_sic\_ Magnitude** (200069/137) @(1127.9425,288.54352)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[3\] **3D Vector Modulo Operation \_sic\_ Magnitude** (200069/137) `in#0` "3D Vector" \<- \[4\] **Create 3D Vector** (200070/1024) `out#0` "3D Vector" : *Vec*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[3\] **3D Vector Modulo Operation \_sic\_ Magnitude** (200069/137) `in#0` "3D Vector" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[3\] **3D Vector Modulo Operation \_sic\_ Magnitude** (200069/137) `out#0` "Result" = 0.00 : *Flt* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[4\] **Create 3D Vector** (200070/1024) @(684.5139,287.54352)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[4\] **Create 3D Vector** (200070/1024) `in#0` "X-Component" \<- \[5\] **Split 3D Vector** (200065/133) `out#0` "X-Component" : *Flt*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[4\] **Create 3D Vector** (200070/1024) `in#0` "X-Component" = 0.00 : *Flt* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[4\] **Create 3D Vector** (200070/1024) `in#1` "Y-Component" = 0.00 : *Flt*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[4\] **Create 3D Vector** (200070/1024) `in#2` "Z-Component" \<- \[5\] **Split 3D Vector** (200065/133) `out#2` "Z-Component" : *Flt*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[4\] **Create 3D Vector** (200070/1024) `in#2` "Z-Component" = 0.00 : *Flt* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[4\] **Create 3D Vector** (200070/1024) `out#0` "3D Vector" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[5\] **Split 3D Vector** (200065/133) @(240.37103,317.54352)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[5\] **Split 3D Vector** (200065/133) `in#0` "3D Vector" \<- \[6\] **3D Vector Subtraction** (200072/34) `out#0` "Calculation Result" : *Vec*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[5\] **Split 3D Vector** (200065/133) `in#0` "3D Vector" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[5\] **Split 3D Vector** (200065/133) `out#0` "X-Component" = 0.00 : *Flt* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[5\] **Split 3D Vector** (200065/133) `out#1` "Y-Component" = 0.00 : *Flt* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[5\] **Split 3D Vector** (200065/133) `out#2` "Z-Component" = 0.00 : *Flt* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[6\] **3D Vector Subtraction** (200072/34) @(-201.48611,319.2578)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[6\] **3D Vector Subtraction** (200072/34) `in#0` "op" = enum:301«Mathematical Operators\_Subtraction» : *Enum* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[6\] **3D Vector Subtraction** (200072/34) `in#1` "3D Vector 1" \<- \[8\] **Get Entity Location** (200030/1008) `out#0` "Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[6\] **3D Vector Subtraction** (200072/34) `in#1` "3D Vector 1" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[6\] **3D Vector Subtraction** (200072/34) `in#2` "3D Vector 2" \<- \[7\] **Get Entity Location** (200030/1008) `out#0` "Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[6\] **3D Vector Subtraction** (200072/34) `in#2` "3D Vector 2" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[6\] **3D Vector Subtraction** (200072/34) `out#0` "Calculation Result" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[7\] **Get Entity Location** (200030/1008) @(-690.62897,473.11493)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[7\] **Get Entity Location** (200030/1008) `in#0` "Entity" \<- \[10\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[7\] **Get Entity Location** (200030/1008) `out#0` "Location" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[8\] **Get Entity Location** (200030/1008) @(-710.77185,222.40067)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[8\] **Get Entity Location** (200030/1008) `in#0` "Entity" \<- \[11\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[8\] **Get Entity Location** (200030/1008) `out#0` "Location" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[9\] **Double Branch** (200056/2000) @(212.08531,-366.45648)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[9\] **Double Branch** (200056/2000) `out.flow#0` "Yes" -\> \[14\] **Double Branch** (200056/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[9\] **Double Branch** (200056/2000) `out.flow#1` "No" -\> \[13\] **Player Turning** (200040/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[9\] **Double Branch** (200056/2000) `in#0` "Condition" \<- \[12\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" : *Bol*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[9\] **Double Branch** (200056/2000) `in#0` "Condition" = false : *Bol* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[10\] **Get Self Entity** (200033/1013) @(-990.9147,-50.456486)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[10\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[11\] **Get Unit Attack Target** (200035/1015) @(-710.2004,-49.027912)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[11\] **Get Unit Attack Target** (200035/1015) `in#0` "Unit Entity" \<- \[10\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[11\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[12\] **Query If Entity Is on the Field** (200103/1038) @(-247.91469,-48.456486)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[12\] **Query If Entity Is on the Field** (200103/1038) `in#0` "Target Entity" \<- \[11\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[12\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" = false : *Bol* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[13\] **Player Turning** (200040/2000) @(669.1964,-193.34537)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[13\] **Player Turning** (200040/2000) `in#0` "Turning Mode" = enum:2905«Input First, Then Target» : *Enum*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[13\] **Player Turning** (200040/2000) `meta.rpc#0` = 0 : *Int* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[14\] **Double Branch** (200056/2000) @(1142.1012,-355.64334)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[14\] **Double Branch** (200056/2000) `out.flow#0` "Yes" -\> \[16\] **Player Turning** (200040/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[14\] **Double Branch** (200056/2000) `out.flow#1` "No" -\> \[17\] **Player Turning** (200040/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[14\] **Double Branch** (200056/2000) `in#0` "Condition" \<- \[2\] **Less Than** (200008/13) `out#0` "Result" : *Bol*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[14\] **Double Branch** (200056/2000) `in#0` "Condition" = false : *Bol* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[16\] **Player Turning** (200040/2000) @(1504.6409,-463.10367)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[16\] **Player Turning** (200040/2000) `in#0` "Turning Mode" = enum:2902«Target Orientation» : *Enum*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[16\] **Player Turning** (200040/2000) `meta.rpc#0` = 0 : *Int* *(default)*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[17\] **Player Turning** (200040/2000) @(1494.6409,-198.65923)<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[17\] **Player Turning** (200040/2000) `in#0` "Turning Mode" = enum:2905«Input First, Then Target» : *Enum*<br>
'<u>\<skill\></u>*Bow Combo: Turn Towards Target*'/\[17\] **Player Turning** (200040/2000) `meta.rpc#0` = 0 : *Int* *(default)*<br>
**GRAPH** '<u>\<skill\></u>*Bow Rapid Shot 01*' SKILL\_NODE\_GRAPH (guid 1082130445) role=dependency<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[1\] **Node Graph Starts** (200042/2001) @(-696.2222,-20)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[1\] **Node Graph Starts** (200042/2001) `out.flow#0` -\> \[9\] **Double Branch** (200056/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) @(548,171)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#0` "Projectile's Prefab ID" = id:1077936130 : *Pfb*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" \<- \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" \<- \[3\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" \<- \[6\] **Query Entity Faction** (200029/1007) `out#0` "Faction" : *Fct*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[2\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" = null : *Fct* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[3\] **Get Target Attachment Point Rotation** (200048/1023) @(-1000.1389,562.55554)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[3\] **Get Target Attachment Point Rotation** (200048/1023) `in#0` "Target Entity" \<- \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[3\] **Get Target Attachment Point Rotation** (200048/1023) `in#1` "Attachment Point Name" = '`GI_FocusAnchor`' : *Str*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[3\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[4\] **Get Self Entity** (200033/1013) @(-1347.0427,879.44293)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) @(-1015.8889,970.75757)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#0` "Target Entity" \<- \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#1` "Attachment Point Name" = '`GI_FocusAnchor`' : *Str*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[6\] **Query Entity Faction** (200029/1007) @(-1000.1298,801.7335)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[6\] **Query Entity Faction** (200029/1007) `in#0` "Target Entity" \<- \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[6\] **Query Entity Faction** (200029/1007) `out#0` "Faction" = 0 : *Fct* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[7\] **Get Unit Attack Target** (200035/1015) @(-1006.3889,391.66666)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[7\] **Get Unit Attack Target** (200035/1015) `in#0` "Unit Entity" \<- \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[7\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[8\] **Query If Entity Is on the Field** (200103/1038) @(-546.3889,341.66666)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[8\] **Query If Entity Is on the Field** (200103/1038) `in#0` "Target Entity" \<- \[7\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[8\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" = false : *Bol* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[9\] **Double Branch** (200056/2000) @(-19.5,-22)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[9\] **Double Branch** (200056/2000) `out.flow#0` "Yes" -\> \[12\] **Player Turning** (200040/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[9\] **Double Branch** (200056/2000) `out.flow#1` "No" -\> \[2\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[9\] **Double Branch** (200056/2000) `in#0` "Condition" \<- \[8\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" : *Bol*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[9\] **Double Branch** (200056/2000) `in#0` "Condition" = false : *Bol* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) @(973.2778,-192.42856)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#0` "Projectile's Prefab ID" = id:1077936129 : *Pfb*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" \<- \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" \<- \[3\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#3` "Track Target" \<- \[7\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" \<- \[11\] **Query Entity Faction** (200029/1007) `out#0` "Faction" : *Fct*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" = null : *Fct* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[11\] **Query Entity Faction** (200029/1007) @(-973.3889,218.66667)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[11\] **Query Entity Faction** (200029/1007) `in#0` "Target Entity" \<- \[4\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[11\] **Query Entity Faction** (200029/1007) `out#0` "Faction" = 0 : *Fct* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[12\] **Player Turning** (200040/2000) @(590.36505,-192.4127)<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[12\] **Player Turning** (200040/2000) `out.flow#0` -\> \[10\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[12\] **Player Turning** (200040/2000) `in#0` "Turning Mode" = enum:2902«Target Orientation» : *Enum*<br>
'<u>\<skill\></u>*Bow Rapid Shot 01*'/\[12\] **Player Turning** (200040/2000) `meta.rpc#0` = 0 : *Int* *(default)*<br>
**GRAPH** '<u>\<skill\></u>*Bow Rapid Shot 02*' SKILL\_NODE\_GRAPH (guid 1082130446) role=dependency<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[1\] **Node Graph Starts** (200042/2001) @(-531.3333,-38)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[1\] **Node Graph Starts** (200042/2001) `out.flow#0` -\> \[9\] **Double Branch** (200056/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[2\] **Get Unit Attack Target** (200035/1015) @(-1020.8014,377.95404)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[2\] **Get Unit Attack Target** (200035/1015) `in#0` "Unit Entity" \<- \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[2\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[3\] **Query Entity Faction** (200029/1007) @(-1014.5423,788.0209)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[3\] **Query Entity Faction** (200029/1007) `in#0` "Target Entity" \<- \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[3\] **Query Entity Faction** (200029/1007) `out#0` "Faction" = 0 : *Fct* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[4\] **Get Target Attachment Point Location** (200047/1022) @(-1030.3014,957.0449)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[4\] **Get Target Attachment Point Location** (200047/1022) `in#0` "Target Entity" \<- \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[4\] **Get Target Attachment Point Location** (200047/1022) `in#1` "Attachment Point Name" = '`GI_FocusAnchor`' : *Str*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[4\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[5\] **Get Self Entity** (200033/1013) @(-1361.4552,865.7303)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[6\] **Get Target Attachment Point Rotation** (200048/1023) @(-1014.5514,548.84296)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[6\] **Get Target Attachment Point Rotation** (200048/1023) `in#0` "Target Entity" \<- \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[6\] **Get Target Attachment Point Rotation** (200048/1023) `in#1` "Attachment Point Name" = '`GI_FocusAnchor`' : *Str*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[6\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) @(533.58746,157.28738)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#0` "Projectile's Prefab ID" = id:1077936130 : *Pfb*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" \<- \[4\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" \<- \[6\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" \<- \[3\] **Query Entity Faction** (200029/1007) `out#0` "Faction" : *Fct*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" = null : *Fct* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[8\] **Query If Entity Is on the Field** (200103/1038) @(-560.8014,327.95404)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[8\] **Query If Entity Is on the Field** (200103/1038) `in#0` "Target Entity" \<- \[2\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[8\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" = false : *Bol* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[9\] **Double Branch** (200056/2000) @(-33.91253,-35.712612)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[9\] **Double Branch** (200056/2000) `out.flow#0` "Yes" -\> \[12\] **Player Turning** (200040/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[9\] **Double Branch** (200056/2000) `out.flow#1` "No" -\> \[7\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[9\] **Double Branch** (200056/2000) `in#0` "Condition" \<- \[8\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" : *Bol*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[9\] **Double Branch** (200056/2000) `in#0` "Condition" = false : *Bol* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) @(958.86523,-206.14117)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#0` "Projectile's Prefab ID" = id:1077936129 : *Pfb*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" \<- \[4\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" \<- \[6\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#3` "Track Target" \<- \[2\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" \<- \[11\] **Query Entity Faction** (200029/1007) `out#0` "Faction" : *Fct*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" = null : *Fct* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[11\] **Query Entity Faction** (200029/1007) @(-987.8014,204.95406)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[11\] **Query Entity Faction** (200029/1007) `in#0` "Target Entity" \<- \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[11\] **Query Entity Faction** (200029/1007) `out#0` "Faction" = 0 : *Fct* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[12\] **Player Turning** (200040/2000) @(575.9526,-206.1253)<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[12\] **Player Turning** (200040/2000) `out.flow#0` -\> \[10\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[12\] **Player Turning** (200040/2000) `in#0` "Turning Mode" = enum:2902«Target Orientation» : *Enum*<br>
'<u>\<skill\></u>*Bow Rapid Shot 02*'/\[12\] **Player Turning** (200040/2000) `meta.rpc#0` = 0 : *Int* *(default)*<br>
**GRAPH** '<u>\<skill\></u>*Bow Rapid Shot 03*' SKILL\_NODE\_GRAPH (guid 1082130447) role=dependency<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[1\] **Node Graph Starts** (200042/2001) @(-98.71429,-288)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[1\] **Node Graph Starts** (200042/2001) `out.flow#0` -\> \[9\] **Double Branch** (200056/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[2\] **Get Unit Attack Target** (200035/1015) @(-468.99188,124.62072)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[2\] **Get Unit Attack Target** (200035/1015) `in#0` "Unit Entity" \<- \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[2\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[3\] **Query Entity Faction** (200029/1007) @(-462.7328,534.68756)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[3\] **Query Entity Faction** (200029/1007) `in#0` "Target Entity" \<- \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[3\] **Query Entity Faction** (200029/1007) `out#0` "Faction" = 0 : *Fct* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[4\] **Get Target Attachment Point Location** (200047/1022) @(-478.49188,703.7116)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[4\] **Get Target Attachment Point Location** (200047/1022) `in#0` "Target Entity" \<- \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[4\] **Get Target Attachment Point Location** (200047/1022) `in#1` "Attachment Point Name" = '`GI_FocusAnchor`' : *Str*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[4\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[5\] **Get Self Entity** (200033/1013) @(-809.6457,612.397)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[6\] **Get Target Attachment Point Rotation** (200048/1023) @(-462.74188,295.5096)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[6\] **Get Target Attachment Point Rotation** (200048/1023) `in#0` "Target Entity" \<- \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[6\] **Get Target Attachment Point Rotation** (200048/1023) `in#1` "Attachment Point Name" = '`GI_FocusAnchor`' : *Str*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[6\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" = (0, 0, 0) : *Vec* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) @(1085.397,-96.045944)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#0` "Projectile's Prefab ID" = id:1077936130 : *Pfb*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" \<- \[4\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" \<- \[6\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" \<- \[3\] **Query Entity Faction** (200029/1007) `out#0` "Faction" : *Fct*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[7\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" = null : *Fct* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[8\] **Query If Entity Is on the Field** (200103/1038) @(-8.991895,74.62072)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[8\] **Query If Entity Is on the Field** (200103/1038) `in#0` "Target Entity" \<- \[2\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[8\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" = false : *Bol* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[9\] **Double Branch** (200056/2000) @(517.897,-289.04596)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[9\] **Double Branch** (200056/2000) `out.flow#0` "Yes" -\> \[12\] **Player Turning** (200040/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[9\] **Double Branch** (200056/2000) `out.flow#1` "No" -\> \[7\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[9\] **Double Branch** (200056/2000) `in#0` "Condition" \<- \[8\] **Query If Entity Is on the Field** (200103/1038) `out#0` "On the Field" : *Bol*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[9\] **Double Branch** (200056/2000) `in#0` "Condition" = false : *Bol* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) @(1510.6748,-459.47452)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#0` "Projectile's Prefab ID" = id:1077936129 : *Pfb*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" \<- \[4\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#1` "Create Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" \<- \[6\] **Get Target Attachment Point Rotation** (200048/1023) `out#0` "Attachment Point Rotation" : *Vec*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#2` "Create Rotation" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#3` "Track Target" \<- \[2\] **Get Unit Attack Target** (200035/1015) `out#0` "Attack Target Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" \<- \[11\] **Query Entity Faction** (200029/1007) `out#0` "Faction" : *Fct*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[10\] **Fixed-Point Projectile Launch** (200052/2000) `in#4` "Projectile Faction" = null : *Fct* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[11\] **Query Entity Faction** (200029/1007) @(-435.99188,-48.37928)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[11\] **Query Entity Faction** (200029/1007) `in#0` "Target Entity" \<- \[5\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[11\] **Query Entity Faction** (200029/1007) `out#0` "Faction" = 0 : *Fct* *(default)*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[12\] **Player Turning** (200040/2000) @(1127.7621,-459.45865)<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[12\] **Player Turning** (200040/2000) `out.flow#0` -\> \[10\] **Fixed-Point Projectile Launch** (200052/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[12\] **Player Turning** (200040/2000) `in#0` "Turning Mode" = enum:2902«Target Orientation» : *Enum*<br>
'<u>\<skill\></u>*Bow Rapid Shot 03*'/\[12\] **Player Turning** (200040/2000) `meta.rpc#0` = 0 : *Int* *(default)*<br>
**GRAPH** '<u>\<skill\></u>*Charge Effect\_Pyro 01*' SKILL\_NODE\_GRAPH (guid 1082130449) role=dependency<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[1\] **Node Graph Starts** (200042/2001) `out.flow#0` -\> \[2\] **Play Timed Effects** (200038/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[2\] **Play Timed Effects** (200038/2000) @(283,-1)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[2\] **Play Timed Effects** (200038/2000) `in#0` "Special Effects Asset Configuration ID" = id:10002007 : *Cfg*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[2\] **Play Timed Effects** (200038/2000) `in#1` "Location" \<- \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[2\] **Play Timed Effects** (200038/2000) `in#1` "Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[2\] **Play Timed Effects** (200038/2000) `in#2` "Rotate" = (0, 0, 0) : *Vec*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[2\] **Play Timed Effects** (200038/2000) `in#3` "Zoom Multiplier" = 1.00 : *Flt*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[2\] **Play Timed Effects** (200038/2000) `in#4` "Special Effects Asset" = 0 : *Int* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[2\] **Play Timed Effects** (200038/2000) `in#5` "Play Default Sound Effect" = true : *Bol* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[2\] **Play Timed Effects** (200038/2000) `meta.rpc#0` = 0 : *Int* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[3\] **Get Self Entity** (200033/1013) @(-714,114)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[3\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) @(-382,113)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#0` "Target Entity" \<- \[3\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#1` "Attachment Point Name" = '`GI_HandL`' : *Str*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 01*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" = (0, 0, 0) : *Vec* *(default)*<br>
**GRAPH** '<u>\<skill\></u>*Charge Effect\_Pyro 02*' SKILL\_NODE\_GRAPH (guid 1082130450) role=dependency<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[1\] **Node Graph Starts** (200042/2001) `out.flow#0` -\> \[2\] **Play Timed Effects** (200038/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[2\] **Play Timed Effects** (200038/2000) @(283,-1)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[2\] **Play Timed Effects** (200038/2000) `in#0` "Special Effects Asset Configuration ID" = id:10002008 : *Cfg*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[2\] **Play Timed Effects** (200038/2000) `in#1` "Location" \<- \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[2\] **Play Timed Effects** (200038/2000) `in#1` "Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[2\] **Play Timed Effects** (200038/2000) `in#2` "Rotate" = (0, 0, 0) : *Vec*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[2\] **Play Timed Effects** (200038/2000) `in#3` "Zoom Multiplier" = 1.00 : *Flt*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[2\] **Play Timed Effects** (200038/2000) `in#4` "Special Effects Asset" = 0 : *Int* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[2\] **Play Timed Effects** (200038/2000) `in#5` "Play Default Sound Effect" = true : *Bol* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[2\] **Play Timed Effects** (200038/2000) `meta.rpc#0` = 0 : *Int* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[3\] **Get Self Entity** (200033/1013) @(-714,114)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[3\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[5\] **Get Target Attachment Point Location** (200047/1022) @(-382,113)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#0` "Target Entity" \<- \[3\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#1` "Attachment Point Name" = '`GI_HandL`' : *Str*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 02*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" = (0, 0, 0) : *Vec* *(default)*<br>
**GRAPH** '<u>\<skill\></u>*Charge Effect\_Pyro 03*' SKILL\_NODE\_GRAPH (guid 1082130451) role=dependency<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[1\] **Node Graph Starts** (200042/2001) `out.flow#0` -\> \[2\] **Play Timed Effects** (200038/2000) `in.flow#0`<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[2\] **Play Timed Effects** (200038/2000) @(283,-1)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[2\] **Play Timed Effects** (200038/2000) `in#0` "Special Effects Asset Configuration ID" = id:10002009 : *Cfg*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[2\] **Play Timed Effects** (200038/2000) `in#1` "Location" \<- \[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" : *Vec*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[2\] **Play Timed Effects** (200038/2000) `in#1` "Location" = (0, 0, 0) : *Vec* *(default)* *(also wired)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[2\] **Play Timed Effects** (200038/2000) `in#2` "Rotate" = (0, 0, 0) : *Vec*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[2\] **Play Timed Effects** (200038/2000) `in#3` "Zoom Multiplier" = 1.00 : *Flt*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[2\] **Play Timed Effects** (200038/2000) `in#4` "Special Effects Asset" = 0 : *Int* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[2\] **Play Timed Effects** (200038/2000) `in#5` "Play Default Sound Effect" = true : *Bol* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[2\] **Play Timed Effects** (200038/2000) `meta.rpc#0` = 0 : *Int* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[3\] **Get Self Entity** (200033/1013) @(-714,114)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[3\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" = null : *Ety* *(default)*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[5\] **Get Target Attachment Point Location** (200047/1022) @(-382,113)<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#0` "Target Entity" \<- \[3\] **Get Self Entity** (200033/1013) `out#0` "Self Entity" : *Ety*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `in#1` "Attachment Point Name" = '`GI_HandL`' : *Str*<br>
'<u>\<skill\></u>*Charge Effect\_Pyro 03*'/\[5\] **Get Target Attachment Point Location** (200047/1022) `out#0` "Attachment Point Location" = (0, 0, 0) : *Vec* *(default)*

# FILE `skill_graphs.gia`

**GRAPH** '<u>\<skill\></u>*1*' SKILL\_NODE\_GRAPH (guid 1082130433)<br>
'<u>\<skill\></u>*1*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*2*' SKILL\_NODE\_GRAPH (guid 1082130437)<br>
'<u>\<skill\></u>*2*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*3*' SKILL\_NODE\_GRAPH (guid 1082130435)<br>
'<u>\<skill\></u>*3*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*4*' SKILL\_NODE\_GRAPH (guid 1082130434)<br>
'<u>\<skill\></u>*4*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*5*' SKILL\_NODE\_GRAPH (guid 1082130438)<br>
'<u>\<skill\></u>*5*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*6*' SKILL\_NODE\_GRAPH (guid 1082130436)<br>
'<u>\<skill\></u>*6*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<creation\></u>*Creation1*' CREATION\_SKILL\_GRAPH (guid 1082130439)<br>
'<u>\<creation\></u>*Creation1*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<creation\></u>*Creation2*' CREATION\_SKILL\_GRAPH (guid 1082130441)<br>
'<u>\<creation\></u>*Creation2*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<creation\></u>*Creation3*' CREATION\_SKILL\_GRAPH (guid 1082130440)<br>
'<u>\<creation\></u>*Creation3*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*Control1*' CHARACTER\_CONTROL\_SKILL\_GRAPH (guid 1082130442)<br>
'<u>\<skill\></u>*Control1*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*Control2*' CHARACTER\_CONTROL\_SKILL\_GRAPH (guid 1082130444)<br>
'<u>\<skill\></u>*Control2*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)<br>
**GRAPH** '<u>\<skill\></u>*Control3*' CHARACTER\_CONTROL\_SKILL\_GRAPH (guid 1082130443)<br>
'<u>\<skill\></u>*Control3*'/\[1\] **Node Graph Starts** (200042/2001) @(0,0)
