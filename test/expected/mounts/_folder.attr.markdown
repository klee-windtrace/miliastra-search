# File `composite_folders.gil`

## Statuses (0)

(none)

# File `graph_folders.gil`

## Statuses (6)

| Status | Graph | Duration | Lists | Properties | Effects |
| --- | --- | --- | --- | --- | --- |
| 1077936129 /First status tab/<br>"**B in 1st - 01**" | *-* | 1.00s | *-* | *-* | *-* |
| 1077936132 /First status tab/<br>"**A in 1st - 02**" | *-* | 1.00s | *-* | *-* | *-* |
| 1077936133 /Second status tab/<br>"**B in 2nd - 03**" | *-* | 1.00s | *-* | *-* | *-* |
| 1077936131 /Second status tab/<br>"**A in 2nd - 04**" | *-* | 1.00s | *-* | *-* | *-* |
| 1077936134 /(default)/<br>"**A in def - 05**" | *-* | 1.00s | *-* | *-* | *-* |
| 1077936130 /(default)/<br>"**B in def - 06**" | *-* | 1.00s | *-* | *-* | *-* |

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values

| Property | Meaning |
| --- | --- |
| stack=N | Maximum Stack Layers (default 1) |
| no-upd | a stack over the maximum is discarded (no Overlapping Data Update) |
| shared(ext=S,max=M) | Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on |
| no-mix(limit=N,strategy) | different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time) |
| no-record | first applier is not overwritten (Record Latest Applier is off; without no-mix) |

# File `test_folders.gia`

## Statuses (0)

(none)

# File `test_folders.gil`

## Statuses (0)

(none)

# File `test_mount.gil`

## Statuses (2)

| Status | Graph | Duration | Lists | Properties | Effects |
| --- | --- | --- | --- | --- | --- |
| 1077936129 /(default)/<br>"**Status\_Empty**" | *-* | 1.00s | *-* | *-* | *-* |
| 1077936130 /(default)/<br>"**Status\_Mounted**" | '*Mounted\_Status*' | 1.00s | *-* | *-* | *-* |

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values

| Property | Meaning |
| --- | --- |
| stack=N | Maximum Stack Layers (default 1) |
| no-upd | a stack over the maximum is discarded (no Overlapping Data Update) |
| shared(ext=S,max=M) | Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on |
| no-mix(limit=N,strategy) | different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time) |
| no-record | first applier is not overwritten (Record Latest Applier is off; without no-mix) |
