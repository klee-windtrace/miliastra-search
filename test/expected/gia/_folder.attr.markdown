# File `sample_0_main.gia`

## Statuses (0)

(none)

# File `sample_1.gia`

## Statuses (0)

(none)

# File `sample_2.gia`

## Statuses (0)

(none)

# File `sample_3.gia`

## Statuses (0)

(none)

# File `sample_4.gia`

## Statuses (0)

(none)

# File `sample_5.gia`

## Statuses (0)

(none)

# File `sample_6.gia`

## Statuses (0)

(none)

# File `sample_7.gia`

## Statuses (0)

(none)

# File `sample_8.gia`

## Statuses (0)

(none)

# File `sample_9.gia`

## Statuses (1)

| Status | Graph | Duration | Lists | Properties | Effects |
| --- | --- | --- | --- | --- | --- |
| 1077936129<br>"**New Status**" | *-* | 1.00s | *-* | *-* | *-* |

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values

| Property | Meaning |
| --- | --- |
| stack=N | Maximum Stack Layers (default 1) |
| no-upd | a stack over the maximum is discarded (no Overlapping Data Update) |
| shared(ext=S,max=M) | Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on |
| no-mix(limit=N,strategy) | different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time) |
| no-record | first applier is not overwritten (Record Latest Applier is off; without no-mix) |
