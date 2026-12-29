# File `filters_a.gil`

## Statuses (0)

(none)

# File `filters_b.gia`

## Statuses (3)

| Status | Graph | Duration | Lists | Properties | Effects |
| --- | --- | --- | --- | --- | --- |
| 1077936129<br>"**Status\_Crea**" | Filters:<br>'*Creation Invisible*'<br>'*Enable Outline Effect*'<br>'*Enable Transparency Effect*'<br>'*Attack DMG Adjustment*'<br>'*DMG Taken Adjustment*' | 1.00s | *-* | *-* | Creation Invisible (filter='*Creation Invisible*')<br>Enable Outline Effect (faction color, filter='*Enable Outline Effect*')<br>Enable Transparency Effect (faction color, filter='*Enable Transparency Effect*')<br>Attack DMG Adjustment (filter='*Attack DMG Adjustment*')<br>DMG Taken Adjustment (filter='*DMG Taken Adjustment*') |
| 1077936130<br>"**Status\_Char**" | Filters:<br>'*Character Hidden*' | 1.00s | *-* | *-* | Character Hidden (filter='*Character Hidden*', mute\_audio=false, hide\_vfx=false) |
| 1077936131<br>"**Status\_Obj**" | Filters:<br>'*Object Invisible*' | 1.00s | *-* | *-* | Object Invisible (filter='*Object Invisible*') |

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values

| Property | Meaning |
| --- | --- |
| stack=N | Maximum Stack Layers (default 1) |
| no-upd | a stack over the maximum is discarded (no Overlapping Data Update) |
| shared(ext=S,max=M) | Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on |
| no-mix(limit=N,strategy) | different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time) |
| no-record | first applier is not overwritten (Record Latest Applier is off; without no-mix) |

# File `filters_c.gil`

## Statuses (3)

| Status | Graph | Duration | Lists | Properties | Effects |
| --- | --- | --- | --- | --- | --- |
| 1077936129 /(default)/<br>"**Status\_Crea**" | Filters:<br>'*Creation Invisible*'<br>'*Enable Outline Effect*'<br>'*Enable Transparency Effect*'<br>'*Attack DMG Adjustment*'<br>'*DMG Taken Adjustment*' | 1.00s | *-* | *-* | Creation Invisible (filter='*Creation Invisible*')<br>Enable Outline Effect (faction color, filter='*Enable Outline Effect*')<br>Enable Transparency Effect (faction color, filter='*Enable Transparency Effect*')<br>Attack DMG Adjustment (filter='*Attack DMG Adjustment*')<br>DMG Taken Adjustment (filter='*DMG Taken Adjustment*') |
| 1077936130 /(default)/<br>"**Status\_Char**" | Filters:<br>'*Character Hidden*' | 1.00s | *-* | *-* | Character Hidden (filter='*Character Hidden*', mute\_audio=false, hide\_vfx=false) |
| 1077936131 /(default)/<br>"**Status\_Obj**" | Filters:<br>'*Object Invisible*' | 1.00s | *-* | *-* | Object Invisible (filter='*Object Invisible*') |

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values

| Property | Meaning |
| --- | --- |
| stack=N | Maximum Stack Layers (default 1) |
| no-upd | a stack over the maximum is discarded (no Overlapping Data Update) |
| shared(ext=S,max=M) | Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on |
| no-mix(limit=N,strategy) | different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time) |
| no-record | first applier is not overwritten (Record Latest Applier is off; without no-mix) |
