# File `stage_0.gil`

## Statuses (0)

(none)

# File `stage_012379.gil`

## Statuses (1)

| Status | Graph | Duration | Lists | Properties | Effects |
| --- | --- | --- | --- | --- | --- |
| 1077936129 /Import Assets/<br>"**New Status**" | *-* | 1.00s | *-* | *-* | *-* |

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values

| Property | Meaning |
| --- | --- |
| stack=N | Maximum Stack Layers (default 1) |
| no-upd | a stack over the maximum is discarded (no Overlapping Data Update) |
| shared(ext=S,max=M) | Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on |
| no-mix(limit=N,strategy) | different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time) |
| no-record | first applier is not overwritten (Record Latest Applier is off; without no-mix) |

# File `stage_1.gil`

## Statuses (0)

(none)

# File `stage_2.gil`

## Statuses (0)

(none)

# File `stage_3.gil`

## Statuses (0)

(none)

# File `stage_6.gil`

## Statuses (0)

(none)

# File `stage_7.gil`

## Statuses (0)

(none)

# File `stage_9.gil`

## Statuses (1)

| Status | Graph | Duration | Lists | Properties | Effects |
| --- | --- | --- | --- | --- | --- |
| 1077936129 /(default)/<br>"**New Status**" | *-* | 1.00s | *-* | *-* | *-* |

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values

| Property | Meaning |
| --- | --- |
| stack=N | Maximum Stack Layers (default 1) |
| no-upd | a stack over the maximum is discarded (no Overlapping Data Update) |
| shared(ext=S,max=M) | Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on |
| no-mix(limit=N,strategy) | different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time) |
| no-record | first applier is not overwritten (Record Latest Applier is off; without no-mix) |
