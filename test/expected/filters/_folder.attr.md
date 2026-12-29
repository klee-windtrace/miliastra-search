# FILE `filters_a.gil`

## Statuses

(none)

# FILE `filters_b.gia`

## Statuses

1077936129 "**Status\_Crea**" Filters: '*Creation Invisible*', '*Enable Outline Effect*', '*Enable Transparency Effect*', '*Attack DMG Adjustment*', '*DMG Taken Adjustment*' 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;Creation Invisible (filter='*Creation Invisible*'); Enable Outline Effect (faction color, filter='*Enable Outline Effect*'); Enable Transparency Effect (faction color, filter='*Enable Transparency Effect*'); Attack DMG Adjustment (filter='*Attack DMG Adjustment*'); DMG Taken Adjustment (filter='*DMG Taken Adjustment*')<br>
1077936130 "**Status\_Char**" Filters: '*Character Hidden*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;Character Hidden (filter='*Character Hidden*', mute\_audio=false, hide\_vfx=false)<br>
1077936131 "**Status\_Obj**"  Filters: '*Object Invisible*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;Object Invisible (filter='*Object Invisible*')

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values<br>
stack=N&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Maximum Stack Layers (default 1)<br>
no-upd&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; a stack over the maximum is discarded (no Overlapping Data Update)<br>
shared(ext=S,max=M)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on<br>
no-mix(limit=N,strategy) different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time)<br>
no-record&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; first applier is not overwritten (Record Latest Applier is off; without no-mix)

# FILE `filters_c.gil`

## Statuses

1077936129 /(default)/"**Status\_Crea**" Filters: '*Creation Invisible*', '*Enable Outline Effect*', '*Enable Transparency Effect*', '*Attack DMG Adjustment*', '*DMG Taken Adjustment*' 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;Creation Invisible (filter='*Creation Invisible*'); Enable Outline Effect (faction color, filter='*Enable Outline Effect*'); Enable Transparency Effect (faction color, filter='*Enable Transparency Effect*'); Attack DMG Adjustment (filter='*Attack DMG Adjustment*'); DMG Taken Adjustment (filter='*DMG Taken Adjustment*')<br>
1077936130 /(default)/"**Status\_Char**" Filters: '*Character Hidden*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;Character Hidden (filter='*Character Hidden*', mute\_audio=false, hide\_vfx=false)<br>
1077936131 /(default)/"**Status\_Obj**"  Filters: '*Object Invisible*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;Object Invisible (filter='*Object Invisible*')

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values<br>
stack=N&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Maximum Stack Layers (default 1)<br>
no-upd&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; a stack over the maximum is discarded (no Overlapping Data Update)<br>
shared(ext=S,max=M)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on<br>
no-mix(limit=N,strategy) different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time)<br>
no-record&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; first applier is not overwritten (Record Latest Applier is off; without no-mix)
