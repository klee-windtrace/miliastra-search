# File `classic_normal.gil`

## Statuses (0)

(none)

# File `nested_signals.gia`

## Statuses (0)

(none)

# File `save_mirror.gil`

## Statuses (0)

(none)

# File `sharedmode_after.gil`

## Statuses (2)

| Status | Graph | Duration | Lists | Properties | Effects |
| --- | --- | --- | --- | --- | --- |
| 1077936129 /(default)/<br>"**New Status**" | *-* | 1.00s | *-* | *-* | Move to designated location (Run, x=0.00, z=0.00, radius=0.00) |
| 1077936130 /(default)/<br>"**New Status\_1**" | *-* | 1.00s | *-* | *-* | Special Status: Sitting ("`High`", target="", point="") |

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values

| Property | Meaning |
| --- | --- |
| stack=N | Maximum Stack Layers (default 1) |
| no-upd | a stack over the maximum is discarded (no Overlapping Data Update) |
| shared(ext=S,max=M) | Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on |
| no-mix(limit=N,strategy) | different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time) |
| no-record | first applier is not overwritten (Record Latest Applier is off; without no-mix) |

# File `sharedmode_before.gia`

## Statuses (2)

| Status | Graph | Duration | Lists | Properties | Effects |
| --- | --- | --- | --- | --- | --- |
| 1077936129<br>"**New Status**" | *-* | 1.00s | *-* | *-* | Move to designated location (Run, x=0.00, z=0.00, radius=0.00) |
| 1077936130<br>"**New Status\_1**" | *-* | 1.00s | *-* | *-* | Special Status: Sitting ("`High`", target="", point="") |

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values

| Property | Meaning |
| --- | --- |
| stack=N | Maximum Stack Layers (default 1) |
| no-upd | a stack over the maximum is discarded (no Overlapping Data Update) |
| shared(ext=S,max=M) | Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on |
| no-mix(limit=N,strategy) | different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time) |
| no-record | first applier is not overwritten (Record Latest Applier is off; without no-mix) |

# File `sharedmode_before.gil`

## Statuses (2)

| Status | Graph | Duration | Lists | Properties | Effects |
| --- | --- | --- | --- | --- | --- |
| 1077936129 /(default)/<br>"**New Status**" | *-* | 1.00s | *-* | *-* | Move to designated location (Run, x=0.00, z=0.00, radius=0.00) |
| 1077936130 /(default)/<br>"**New Status\_1**" | *-* | 1.00s | *-* | *-* | Special Status: Sitting ("`High`", target="", point="") |

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values

| Property | Meaning |
| --- | --- |
| stack=N | Maximum Stack Layers (default 1) |
| no-upd | a stack over the maximum is discarded (no Overlapping Data Update) |
| shared(ext=S,max=M) | Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on |
| no-mix(limit=N,strategy) | different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time) |
| no-record | first applier is not overwritten (Record Latest Applier is off; without no-mix) |

# File `status_vfx.gia`

## Statuses (2)

| Status | Graph | Duration | Lists | Properties | Effects |
| --- | --- | --- | --- | --- | --- |
| 1077936129<br>"**Ref\_bare**" | *-* | 1.00s | *-* | *-* | Mount Special Effects (10011168)<br>Mount Special Effects (1199570946 "**VFX Tool**")<br>Trigger Skill on Timer (skill=1098907649 "**Custom Skill**", interval=0.00, slot=Normal Attack, check\_key=false) |
| 1077936130<br>"**Ref\_filtered**" | Filters:<br>'*1*'<br>'*2*'<br>'*3*' | 1.00s | *-* | *-* | Mount Special Effects (10011168, filter='*1*')<br>Mount Special Effects (1199570946 "**VFX Tool**", filter='*2*')<br>Trigger Skill on Timer (skill=1098907649 "**Custom Skill**", interval=0.00, slot=Normal Attack, check\_key=false, filter='*3*') |

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values

| Property | Meaning |
| --- | --- |
| stack=N | Maximum Stack Layers (default 1) |
| no-upd | a stack over the maximum is discarded (no Overlapping Data Update) |
| shared(ext=S,max=M) | Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on |
| no-mix(limit=N,strategy) | different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time) |
| no-record | first applier is not overwritten (Record Latest Applier is off; without no-mix) |
