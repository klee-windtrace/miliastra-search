# FILE `composite_folders.gil`

## Statuses

(none)

# FILE `graph_folders.gil`

## Statuses

1077936129 /First status tab/"**B in 1st - 01**"  *-* 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;*-*<br>
1077936132 /First status tab/"**A in 1st - 02**"  *-* 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;*-*<br>
1077936133 /Second status tab/"**B in 2nd - 03**" *-* 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;*-*<br>
1077936131 /Second status tab/"**A in 2nd - 04**" *-* 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;*-*<br>
1077936134 /(default)/"**A in def - 05**"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; *-* 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;*-*<br>
1077936130 /(default)/"**B in def - 06**"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; *-* 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;*-*

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values<br>
stack=N&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Maximum Stack Layers (default 1)<br>
no-upd&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; a stack over the maximum is discarded (no Overlapping Data Update)<br>
shared(ext=S,max=M)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on<br>
no-mix(limit=N,strategy) different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time)<br>
no-record&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; first applier is not overwritten (Record Latest Applier is off; without no-mix)

# FILE `test_folders.gia`

## Statuses

(none)

# FILE `test_folders.gil`

## Statuses

(none)

# FILE `test_mount.gil`

## Statuses

1077936129 /(default)/"**Status\_Empty**"&nbsp;&nbsp; *-*&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;*-*<br>
1077936130 /(default)/"**Status\_Mounted**" '*Mounted\_Status*' 1.00s *-*&nbsp;&nbsp;*-*&nbsp;&nbsp;*-*

### notes

Columns: guid /folder/"title", mounted Status Node Graph + any Local Filter Graphs, status duration, list of statuses yielding (having one blocks an application of this status) and replacing (this status removes them when applied), properties of status behavior, list of its effects and their values<br>
stack=N&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Maximum Stack Layers (default 1)<br>
no-upd&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; a stack over the maximum is discarded (no Overlapping Data Update)<br>
shared(ext=S,max=M)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Stack Shared Duration: all stacks end together. ext: Extended Duration, the seconds a new stack adds to the time remaining. max: Maximum Extended Duration Limit, the time remaining is extended up to M seconds; written when the limit is on<br>
no-mix(limit=N,strategy) different appliers cannot stack. limit: Coexistence Limit, how many appliers can each hold a status of their own. Same Name Status Update Strategy: no-update (Cannot Update), min-time (Minimum Time Remaining), oldest-update (Earliest Update Time), oldest-apply (Earliest Application Time)<br>
no-record&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; first applier is not overwritten (Record Latest Applier is off; without no-mix)
