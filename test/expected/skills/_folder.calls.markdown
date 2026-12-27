# File `skill_bow.gia`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (15)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*1*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*2*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*3*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*4*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*5*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*6*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0001 | out(0) =\> Camera\_Orientation\_Detection\_Data\$0003 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0001 | out(0) =\> Camera\_Orientation\_Detection\_Data\$0003 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0001 | out(0) =\> Double\_Branch\$0009 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0001 | out(0) =\> Double\_Branch\$0009 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0001 | out(0) =\> Double\_Branch\$0009 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0001 | out(0) =\> Double\_Branch\$0009 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | \$0001 | out(0) =\> Play\_Timed\_Effects\$0002 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | \$0001 | out(0) =\> Play\_Timed\_Effects\$0002 |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | \$0001 | out(0) =\> Play\_Timed\_Effects\$0002 |

## Execution node calls (24)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Camera\_Orientation\_Detection\_Data** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0003 | in(0) \<= Node\_Graph\_Starts\$0001<br>Target\_Type = *Enum*(All Except Self)<br>Launch\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Nearest\_Distance = 0.00<br>Furthest\_Distance = 1000.00 | out(0) =\> Fixed\_Point\_Projectile\_Launch\$0002<br>used: Target\_Rotation<br>dropped: Target\_Location |
| **Camera\_Orientation\_Detection\_Data** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0003 | in(0) \<= Node\_Graph\_Starts\$0001<br>Target\_Type = *Enum*(All Except Self)<br>Launch\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Nearest\_Distance = 0.00<br>Furthest\_Distance = 1000.00 | out(0) =\> Fixed\_Point\_Projectile\_Launch\$0002<br>used: Target\_Rotation<br>dropped: Target\_Location |
| **Double\_Branch** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0009 | in(0) \<= Node\_Graph\_Starts\$0001<br>Condition \<= Query\_If\_Entity\_Is\_on\_the\_Field\$0012 | out(Yes) =\> Double\_Branch\$0014<br>out(No) =\> Player\_Turning\$0013 |
| **Double\_Branch** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0014 | in(0) \<= Double\_Branch\$0009 out(Yes)<br>Condition \<= Less\_Than\$0002 | out(Yes) =\> Player\_Turning\$0016<br>out(No) =\> Player\_Turning\$0017 |
| **Double\_Branch** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0009 | in(0) \<= Node\_Graph\_Starts\$0001<br>Condition \<= Query\_If\_Entity\_Is\_on\_the\_Field\$0008 | out(Yes) =\> Player\_Turning\$0012<br>out(No) =\> Fixed\_Point\_Projectile\_Launch\$0002 |
| **Double\_Branch** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0009 | in(0) \<= Node\_Graph\_Starts\$0001<br>Condition \<= Query\_If\_Entity\_Is\_on\_the\_Field\$0008 | out(Yes) =\> Player\_Turning\$0012<br>out(No) =\> Fixed\_Point\_Projectile\_Launch\$0007 |
| **Double\_Branch** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0009 | in(0) \<= Node\_Graph\_Starts\$0001<br>Condition \<= Query\_If\_Entity\_Is\_on\_the\_Field\$0008 | out(Yes) =\> Player\_Turning\$0012<br>out(No) =\> Fixed\_Point\_Projectile\_Launch\$0007 |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0002 | in(0) \<= Camera\_Orientation\_Detection\_Data\$0003<br>Projectile\_s\_Prefab\_ID = 1077936132<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Create\_Rotation \<= Camera\_Orientation\_Detection\_Data\$0003.Target\_Rotation<br>Track\_Target = null (default)<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0006 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0002 | in(0) \<= Camera\_Orientation\_Detection\_Data\$0003<br>Projectile\_s\_Prefab\_ID = 1077936131<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Create\_Rotation \<= Camera\_Orientation\_Detection\_Data\$0003.Target\_Rotation<br>Track\_Target = null (default)<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0006 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0002 | in(0) \<= Double\_Branch\$0009 out(No)<br>Projectile\_s\_Prefab\_ID = 1077936130<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0003<br>Track\_Target = null (default)<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0006 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0010 | in(0) \<= Player\_Turning\$0012<br>Projectile\_s\_Prefab\_ID = 1077936129<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0003<br>Track\_Target \<= Get\_Unit\_Attack\_Target\$0007<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0011 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0007 | in(0) \<= Double\_Branch\$0009 out(No)<br>Projectile\_s\_Prefab\_ID = 1077936130<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0004<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0006<br>Track\_Target = null (default)<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0003 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0010 | in(0) \<= Player\_Turning\$0012<br>Projectile\_s\_Prefab\_ID = 1077936129<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0004<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0006<br>Track\_Target \<= Get\_Unit\_Attack\_Target\$0002<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0011 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0007 | in(0) \<= Double\_Branch\$0009 out(No)<br>Projectile\_s\_Prefab\_ID = 1077936130<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0004<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0006<br>Track\_Target = null (default)<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0003 | out(0) =\> *void* |
| **Fixed\_Point\_Projectile\_Launch** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0010 | in(0) \<= Player\_Turning\$0012<br>Projectile\_s\_Prefab\_ID = 1077936129<br>Create\_Location \<= Get\_Target\_Attachment\_Point\_Location\$0004<br>Create\_Rotation \<= Get\_Target\_Attachment\_Point\_Rotation\$0006<br>Track\_Target \<= Get\_Unit\_Attack\_Target\$0002<br>Projectile\_Faction \<= Query\_Entity\_Faction\$0011 | out(0) =\> *void* |
| **Play\_Timed\_Effects** | '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | \$0002 | in(0) \<= Node\_Graph\_Starts\$0001<br>Special\_Effects\_Asset\_Configuration\_ID = 10002007<br>Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Rotate = *Vec*(0, 0, 0)<br>Zoom\_Multiplier = 1.00<br>Special\_Effects\_Asset = 0 (default)<br>Play\_Default\_Sound\_Effect = true (default) | out(0) =\> *void* |
| **Play\_Timed\_Effects** | '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | \$0002 | in(0) \<= Node\_Graph\_Starts\$0001<br>Special\_Effects\_Asset\_Configuration\_ID = 10002008<br>Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Rotate = *Vec*(0, 0, 0)<br>Zoom\_Multiplier = 1.00<br>Special\_Effects\_Asset = 0 (default)<br>Play\_Default\_Sound\_Effect = true (default) | out(0) =\> *void* |
| **Play\_Timed\_Effects** | '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | \$0002 | in(0) \<= Node\_Graph\_Starts\$0001<br>Special\_Effects\_Asset\_Configuration\_ID = 10002009<br>Location \<= Get\_Target\_Attachment\_Point\_Location\$0005<br>Rotate = *Vec*(0, 0, 0)<br>Zoom\_Multiplier = 1.00<br>Special\_Effects\_Asset = 0 (default)<br>Play\_Default\_Sound\_Effect = true (default) | out(0) =\> *void* |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0013 | in(0) \<= Double\_Branch\$0009 out(No)<br>Turning\_Mode = *Enum*(Input First, Then Target) | out(0) =\> *void* |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0016 | in(0) \<= Double\_Branch\$0014 out(Yes)<br>Turning\_Mode = *Enum*(Target Orientation) | out(0) =\> *void* |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0017 | in(0) \<= Double\_Branch\$0014 out(No)<br>Turning\_Mode = *Enum*(Input First, Then Target) | out(0) =\> *void* |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0012 | in(0) \<= Double\_Branch\$0009 out(Yes)<br>Turning\_Mode = *Enum*(Target Orientation) | out(0) =\> Fixed\_Point\_Projectile\_Launch\$0010 |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0012 | in(0) \<= Double\_Branch\$0009 out(Yes)<br>Turning\_Mode = *Enum*(Target Orientation) | out(0) =\> Fixed\_Point\_Projectile\_Launch\$0010 |
| **Player\_Turning** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0012 | in(0) \<= Double\_Branch\$0009 out(Yes)<br>Turning\_Mode = *Enum*(Target Orientation) | out(0) =\> Fixed\_Point\_Projectile\_Launch\$0010 |

## Data node reads (43)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **\_3D\_Vector\_Modulo\_Operation\_\_sic\_\_Magnitude** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0003 | \_3D\_Vector \<= Create\_3D\_Vector\$0004 | used: Result |
| **\_3D\_Vector\_Subtraction** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0006 | \_3D\_Vector\_1 \<= Get\_Entity\_Location\$0008<br>\_3D\_Vector\_2 \<= Get\_Entity\_Location\$0007 | used: Calculation\_Result |
| **Create\_3D\_Vector** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0004 | X\_Component \<= Split\_3D\_Vector\$0005.X\_Component<br>Y\_Component = 0.00<br>Z\_Component \<= Split\_3D\_Vector\$0005.Z\_Component | used: \_3D\_Vector |
| **Get\_Entity\_Location** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0007 | Entity \<= Get\_Self\_Entity\$0010 | used: Location |
| **Get\_Entity\_Location** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0008 | Entity \<= Get\_Unit\_Attack\_Target\$0011 | used: Location |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0004 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0004 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0010 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0004 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0005 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0005 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | \$0003 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | \$0003 |   | used: Self\_Entity |
| **Get\_Self\_Entity** | '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | \$0003 |   | used: Self\_Entity |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0004<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0004<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0004<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0004 | Target\_Entity \<= Get\_Self\_Entity\$0005<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0004 | Target\_Entity \<= Get\_Self\_Entity\$0005<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Charge Effect\_Pyro 01*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0003<br>Attachment\_Point\_Name = "`GI_HandL`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Charge Effect\_Pyro 02*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0003<br>Attachment\_Point\_Name = "`GI_HandL`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Location** | '<u>\<skill\></u>*Charge Effect\_Pyro 03*' | \$0005 | Target\_Entity \<= Get\_Self\_Entity\$0003<br>Attachment\_Point\_Name = "`GI_HandL`" | used: Attachment\_Point\_Location |
| **Get\_Target\_Attachment\_Point\_Rotation** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0003 | Target\_Entity \<= Get\_Self\_Entity\$0004<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Rotation |
| **Get\_Target\_Attachment\_Point\_Rotation** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0006 | Target\_Entity \<= Get\_Self\_Entity\$0005<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Rotation |
| **Get\_Target\_Attachment\_Point\_Rotation** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0006 | Target\_Entity \<= Get\_Self\_Entity\$0005<br>Attachment\_Point\_Name = "`GI_FocusAnchor`" | used: Attachment\_Point\_Rotation |
| **Get\_Unit\_Attack\_Target** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0011 | Unit\_Entity \<= Get\_Self\_Entity\$0010 | used: Attack\_Target\_Entity |
| **Get\_Unit\_Attack\_Target** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0007 | Unit\_Entity \<= Get\_Self\_Entity\$0004 | used: Attack\_Target\_Entity |
| **Get\_Unit\_Attack\_Target** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0002 | Unit\_Entity \<= Get\_Self\_Entity\$0005 | used: Attack\_Target\_Entity |
| **Get\_Unit\_Attack\_Target** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0002 | Unit\_Entity \<= Get\_Self\_Entity\$0005 | used: Attack\_Target\_Entity |
| **Less\_Than** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0002 | \_1 \<= \_3D\_Vector\_Modulo\_Operation\_\_sic\_\_Magnitude\$0003<br>\_2 = 15.00 | used: Result |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Charged Rapid Shot 01*' | \$0006 | Target\_Entity \<= Get\_Self\_Entity\$0004 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Charged Rapid Shot 02*' | \$0006 | Target\_Entity \<= Get\_Self\_Entity\$0004 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0006 | Target\_Entity \<= Get\_Self\_Entity\$0004 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0011 | Target\_Entity \<= Get\_Self\_Entity\$0004 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0003 | Target\_Entity \<= Get\_Self\_Entity\$0005 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0011 | Target\_Entity \<= Get\_Self\_Entity\$0005 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0003 | Target\_Entity \<= Get\_Self\_Entity\$0005 | used: Faction |
| **Query\_Entity\_Faction** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0011 | Target\_Entity \<= Get\_Self\_Entity\$0005 | used: Faction |
| **Query\_If\_Entity\_Is\_on\_the\_Field** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0012 | Target\_Entity \<= Get\_Unit\_Attack\_Target\$0011 | used: On\_the\_Field |
| **Query\_If\_Entity\_Is\_on\_the\_Field** | '<u>\<skill\></u>*Bow Rapid Shot 01*' | \$0008 | Target\_Entity \<= Get\_Unit\_Attack\_Target\$0007 | used: On\_the\_Field |
| **Query\_If\_Entity\_Is\_on\_the\_Field** | '<u>\<skill\></u>*Bow Rapid Shot 02*' | \$0008 | Target\_Entity \<= Get\_Unit\_Attack\_Target\$0002 | used: On\_the\_Field |
| **Query\_If\_Entity\_Is\_on\_the\_Field** | '<u>\<skill\></u>*Bow Rapid Shot 03*' | \$0008 | Target\_Entity \<= Get\_Unit\_Attack\_Target\$0002 | used: On\_the\_Field |
| **Split\_3D\_Vector** | '<u>\<skill\></u>*Bow Combo: Turn Towards Target*' | \$0005 | \_3D\_Vector \<= \_3D\_Vector\_Subtraction\$0006 | used: X\_Component, Z\_Component<br>dropped: Y\_Component |

# File `skill_graphs.gia`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (12)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*1*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*2*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*3*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*4*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*5*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*6*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Control1*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Control2*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<skill\></u>*Control3*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*Creation1*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*Creation2*' | \$0001 | out(0) =\> *void* |
| **Node\_Graph\_Starts** | '<u>\<creation\></u>*Creation3*' | \$0001 | out(0) =\> *void* |

## Execution node calls (0)

(none)

## Data node reads (0)

(none)
