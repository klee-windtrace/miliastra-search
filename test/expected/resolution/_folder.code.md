# FILE `string_resolution.gil`

**GRAPH** '*Badwired*' ENTITY\_NODE\_GRAPH (guid 1073741835)<br>
'*Badwired*'/VAR **Var\_1** : *Str* public=false = '`Correct_1`'<br>
'*Badwired*'/VAR **Var\_2** : *Str* public=false = ''<br>
'*Badwired*'/\[1\] **Stop Global Timer** (313) @(322,-302)<br>
'*Badwired*'/\[1\] **Stop Global Timer** (313) COMMENT '`1`'<br>
'*Badwired*'/\[1\] **Stop Global Timer** (313) `out.flow#0` -\> \[7\] **Multiple Branches** (3) `in.flow#0`<br>
'*Badwired*'/\[1\] **Stop Global Timer** (313) `in#1` "Timer Name" \<- \[2\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Badwired*'/\[2\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-245,-251)<br>
'*Badwired*'/\[2\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" \<- \[8\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Badwired*'/\[2\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Badwired*'/\[3\] **Stop Global Timer** (313) @(331,27.666666)<br>
'*Badwired*'/\[3\] **Stop Global Timer** (313) COMMENT '`2`'<br>
'*Badwired*'/\[3\] **Stop Global Timer** (313) `out.flow#0` -\> \[7\] **Multiple Branches** (3) `in.flow#0`<br>
'*Badwired*'/\[3\] **Stop Global Timer** (313) `in#1` "Timer Name" \<- \[4\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Badwired*'/\[4\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-215,19)<br>
'*Badwired*'/\[4\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`Var_2`' : *Str*<br>
'*Badwired*'/\[4\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Badwired*'/\[7\] **Multiple Branches** (3) @(824,-34)<br>
'*Badwired*'/\[8\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-786.8571,-299.85715)<br>
'*Badwired*'/\[8\] **Get Local Variable** (18/2656) `in#0` "Initial Value" \<- \[9\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Badwired*'/\[8\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str* *(also wired)*<br>
'*Badwired*'/\[8\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Badwired*'/\[9\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1275.1904,-353.90475)<br>
'*Badwired*'/\[9\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Badwired*'/\[9\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Badwired*'/\[10\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-769.7143,-654.1429)<br>
'*Badwired*'/\[10\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[9\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Badwired*'/\[10\] **Set Local Variable** (19/2674) `in#1` "Value" \<- \[16\] **Get Corresponding Value From List** (128/129) `out#0` "Value" : *Str*<br>
'*Badwired*'/\[10\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Var_1`' : *Str* *(also wired)*<br>
'*Badwired*'/\[11\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(-607.3333,173.2381)<br>
'*Badwired*'/\[11\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" \<- \[12\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Badwired*'/\[11\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`Correct_2`' : *Str*<br>
'*Badwired*'/\[11\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'*Badwired*'/\[12\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1126.381,451.57144)<br>
'*Badwired*'/\[12\] **Get Local Variable** (18/2656) `in#0` "Initial Value" \<- \[13\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Badwired*'/\[12\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str* *(also wired)*<br>
'*Badwired*'/\[12\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Badwired*'/\[13\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1108.0476,242.5238)<br>
'*Badwired*'/\[13\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Badwired*'/\[13\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Badwired*'/\[14\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-1129.238,-79.38095)<br>
'*Badwired*'/\[14\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[13\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Badwired*'/\[14\] **Set Local Variable** (19/2674) `in#1` "Value" \<- \[17\] **Get Corresponding Value From List** (128/129) `out#0` "Value" : *Str*<br>
'*Badwired*'/\[14\] **Set Local Variable** (19/2674) `in#1` "Value" = '`1`' : *Str* *(also wired)*<br>
'*Badwired*'/\[15\] **Assembly List** (169/170) variant=C\<T:Str\> @(-1029.4286,-962.8571)<br>
'*Badwired*'/\[15\] **Assembly List** (169/170) `in#0` "Count" = 2 : *Int*<br>
'*Badwired*'/\[15\] **Assembly List** (169/170) `in#1` "0" = '`Var_1`' : *Str*<br>
'*Badwired*'/\[15\] **Assembly List** (169/170) `in#2` "1" = '`Var_2`' : *Str*<br>
'*Badwired*'/\[15\] **Assembly List** (169/170) `out#0` "List" = \[\] : *L\<Str\>*<br>
'*Badwired*'/\[16\] **Get Corresponding Value From List** (128/129) variant=C\<T:Str\> @(-518,-935.7143)<br>
'*Badwired*'/\[16\] **Get Corresponding Value From List** (128/129) `in#0` "List" \<- \[15\] **Assembly List** (169/170) `out#0` "List" : *L\<Str\>*<br>
'*Badwired*'/\[16\] **Get Corresponding Value From List** (128/129) `in#0` "List" = \[\] : *L\<Str\>* *(also wired)*<br>
'*Badwired*'/\[16\] **Get Corresponding Value From List** (128/129) `in#1` "ID" = 0 : *Int*<br>
'*Badwired*'/\[16\] **Get Corresponding Value From List** (128/129) `out#0` "Value" = '' : *Str*<br>
'*Badwired*'/\[17\] **Get Corresponding Value From List** (128/129) variant=C\<T:Str\> @(-1522.2858,-28.571428)<br>
'*Badwired*'/\[17\] **Get Corresponding Value From List** (128/129) `in#0` "List" \<- \[15\] **Assembly List** (169/170) `out#0` "List" : *L\<Str\>*<br>
'*Badwired*'/\[17\] **Get Corresponding Value From List** (128/129) `in#0` "List" = \[\] : *L\<Str\>* *(also wired)*<br>
'*Badwired*'/\[17\] **Get Corresponding Value From List** (128/129) `in#1` "ID" = 1 : *Int*<br>
'*Badwired*'/\[17\] **Get Corresponding Value From List** (128/129) `out#0` "Value" = '' : *Str*<br>
**GRAPH** '*Chain*' ENTITY\_NODE\_GRAPH (guid 1073741828)<br>
'*Chain*'/\[1\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-357.0833,9.666667)<br>
'*Chain*'/\[1\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[9\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Chain*'/\[1\] **Set Local Variable** (19/2674) `in#1` "Value" \<- \[2\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Chain*'/\[1\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Changed`' : *Str* *(also wired)*<br>
'*Chain*'/\[2\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-370.5,-443.83334)<br>
'*Chain*'/\[2\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`Name`' : *Str*<br>
'*Chain*'/\[2\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Chain*'/\[3\] **Start Timer** (79) @(355.09525,-880.7381)<br>
'*Chain*'/\[3\] **Start Timer** (79) `out.flow#0` -\> \[5\] **Print String** (1) `in.flow#0`<br>
'*Chain*'/\[3\] **Start Timer** (79) `in#1` "Timer Name" \<- \[17\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Chain*'/\[5\] **Print String** (1) @(924.381,-816.9286)<br>
'*Chain*'/\[9\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-374.61353,-195.34283)<br>
'*Chain*'/\[9\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Chain*'/\[9\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Chain*'/\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-460.6007,486.67343)<br>
'*Chain*'/\[17\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Chain*'/\[17\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Chain*'/\[18\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-431.0705,755.683)<br>
'*Chain*'/\[18\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Chain*'/\[18\] **Set Local Variable** (19/2674) `in#1` "Value" \<- \[9\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Chain*'/\[18\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Agree`' : *Str* *(also wired)*<br>
'*Chain*'/\[19\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-14.282959,749.62024)<br>
'*Chain*'/\[19\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Chain*'/\[19\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Name`' : *Str*<br>
**GRAPH** '*Compose*' ENTITY\_NODE\_GRAPH (guid 1073741826)<br>
'*Compose*'/VAR **G\_Const** : *Str* public=false = '`Init`'<br>
'*Compose*'/VAR **G\_Empty** : *Str* public=false = ''<br>
'*Compose*'/VAR **G\_Set** : *Str* public=false = ''<br>
'*Compose*'/VAR **G\_Disagree** : *Str* public=false = '`One`'<br>
'*Compose*'/VAR **G\_Same** : *Str* public=false = ''<br>
'*Compose*'/VAR **G\_Diff** : *Str* public=false = ''<br>
'*Compose*'/\[2\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-528,-428)<br>
'*Compose*'/\[2\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`Initial`' : *Str*<br>
'*Compose*'/\[2\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Compose*'/\[4\] **When Entity Is Created** (71) @(-943.03015,-723.7595)<br>
'*Compose*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[11\] **Reads** (1610612737) `in.flow#0`<br>
'*Compose*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[11\] **Reads** (1610612737) `in.flow#1`<br>
'*Compose*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[11\] **Reads** (1610612737) `in.flow#2`<br>
'*Compose*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[11\] **Reads** (1610612737) `in.flow#3`<br>
'*Compose*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[11\] **Reads** (1610612737) `in.flow#4`<br>
'*Compose*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[11\] **Reads** (1610612737) `in.flow#5`<br>
'*Compose*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[11\] **Reads** (1610612737) `in.flow#6`<br>
'*Compose*'/\[6\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-522.03015,-173.7595)<br>
'*Compose*'/\[6\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Compose*'/\[6\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Compose*'/\[7\] **Settle Stage** (77) @(643.96985,-436.75952)<br>
'*Compose*'/\[8\] **Sets** (1610612739) user=COMPOSITE @(643.51544,511.17487)<br>
'*Compose*'/\[8\] **Sets** (1610612739) `in#0` "Local Variable" \<- \[12\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Compose*'/\[8\] **Sets** (1610612739) `in#1` "Local Variable" \<- \[9\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Compose*'/\[8\] **Sets** (1610612739) `in#2` "Local Variable" \<- \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Compose*'/\[8\] **Sets** (1610612739) `in#3` "Local Variable" \<- \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Compose*'/\[8\] **Sets** (1610612739) `in#4` "Local Variable" \<- \[44\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Compose*'/\[8\] **Sets** (1610612739) `in#5` "Local Variable" \<- \[44\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Compose*'/\[9\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-934.6135,-22.009506)<br>
'*Compose*'/\[9\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Compose*'/\[9\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Compose*'/\[10\] **Gets** (1610612738) user=COMPOSITE @(1547.919,113.86646)<br>
'*Compose*'/\[11\] **Reads** (1610612737) user=COMPOSITE @(65.62181,-500.12265)<br>
'*Compose*'/\[11\] **Reads** (1610612737) `out.flow#0` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Compose*'/\[11\] **Reads** (1610612737) `out.flow#1` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Compose*'/\[11\] **Reads** (1610612737) `out.flow#2` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Compose*'/\[11\] **Reads** (1610612737) `out.flow#3` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Compose*'/\[11\] **Reads** (1610612737) `out.flow#4` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Compose*'/\[11\] **Reads** (1610612737) `out.flow#5` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Compose*'/\[11\] **Reads** (1610612737) `out.flow#6` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Compose*'/\[11\] **Reads** (1610612737) `in#0` "Timer Name" \<- \[2\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Compose*'/\[11\] **Reads** (1610612737) `in#1` "Timer Name" \<- \[6\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Compose*'/\[11\] **Reads** (1610612737) `in#2` "Timer Name" \<- \[9\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Compose*'/\[11\] **Reads** (1610612737) `in#3` "Timer Name" \<- \[17\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Compose*'/\[11\] **Reads** (1610612737) `in#4` "Timer Name" \<- \[12\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Compose*'/\[11\] **Reads** (1610612737) `in#5` "Timer Name" \<- \[44\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Compose*'/\[12\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-496.63547,343.83255)<br>
'*Compose*'/\[12\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`Src`' : *Str*<br>
'*Compose*'/\[12\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Compose*'/\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1178.6007,657.3401)<br>
'*Compose*'/\[17\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Compose*'/\[17\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Compose*'/\[21\] **When Entity Is Destroyed** (373) @(1069.7429,-548.54266)<br>
'*Compose*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[22\] **Pause Timer** (80) `in.flow#0`<br>
'*Compose*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[26\] **Pause Timer** (80) `in.flow#0`<br>
'*Compose*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[27\] **Pause Timer** (80) `in.flow#0`<br>
'*Compose*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[29\] **Pause Timer** (80) `in.flow#0`<br>
'*Compose*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[33\] **Pause Timer** (80) `in.flow#0`<br>
'*Compose*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[35\] **Pause Timer** (80) `in.flow#0`<br>
'*Compose*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[38\] **Pause Timer** (80) `in.flow#0`<br>
'*Compose*'/\[22\] **Pause Timer** (80) @(2108.3142,-852.82837)<br>
'*Compose*'/\[22\] **Pause Timer** (80) COMMENT '`"Init"`'<br>
'*Compose*'/\[22\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Compose*'/\[22\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[10\] **Gets** (1610612738) `out#2` "Variable Value" : *Str*<br>
'*Compose*'/\[24\] **Break Loop** (6) @(2804.2666,-536.876)<br>
'*Compose*'/\[26\] **Pause Timer** (80) @(2130.8738,-544.79266)<br>
'*Compose*'/\[26\] **Pause Timer** (80) COMMENT '`no value`'<br>
'*Compose*'/\[26\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Compose*'/\[26\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[10\] **Gets** (1610612738) `out#0` "Variable Value" : *Str*<br>
'*Compose*'/\[27\] **Pause Timer** (80) @(2159.3857,-229.01884)<br>
'*Compose*'/\[27\] **Pause Timer** (80) COMMENT '`no var`'<br>
'*Compose*'/\[27\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Compose*'/\[27\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[10\] **Gets** (1610612738) `out#1` "Variable Value" : *Str*<br>
'*Compose*'/\[29\] **Pause Timer** (80) @(2159.0525,96.98116)<br>
'*Compose*'/\[29\] **Pause Timer** (80) COMMENT '`"Change"`'<br>
'*Compose*'/\[29\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Compose*'/\[29\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[10\] **Gets** (1610612738) `out#6` "Variable Value" : *Str*<br>
'*Compose*'/\[33\] **Pause Timer** (80) @(2158.5525,421.31448)<br>
'*Compose*'/\[33\] **Pause Timer** (80) COMMENT '`disagree`'<br>
'*Compose*'/\[33\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Compose*'/\[33\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[10\] **Gets** (1610612738) `out#5` "Variable Value" : *Str*<br>
'*Compose*'/\[35\] **Pause Timer** (80) @(2204.8857,732.98114)<br>
'*Compose*'/\[35\] **Pause Timer** (80) COMMENT '`"Correct"`'<br>
'*Compose*'/\[35\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Compose*'/\[35\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[10\] **Gets** (1610612738) `out#4` "Variable Value" : *Str*<br>
'*Compose*'/\[38\] **Pause Timer** (80) @(2231.5242,1075.5337)<br>
'*Compose*'/\[38\] **Pause Timer** (80) COMMENT '`different`'<br>
'*Compose*'/\[38\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Compose*'/\[38\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[10\] **Gets** (1610612738) `out#3` "Variable Value" : *Str*<br>
'*Compose*'/\[44\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1499.7849,1182.7832)<br>
'*Compose*'/\[44\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Compose*'/\[44\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
**GRAPH** '*Custom*' ENTITY\_NODE\_GRAPH (guid 1073741834)<br>
'*Custom*'/VAR **Var** : *Str* public=false = ''<br>
'*Custom*'/\[11\] **Test2** (1610612741) user=COMPOSITE @(-82.85714,-96.42857)<br>
'*Custom*'/\[11\] **Test2** (1610612741) `out.flow#0` "Yes" -\> \[13\] **Send Signal** (300000) `in.flow#0`<br>
'*Custom*'/\[11\] **Test2** (1610612741) `in#0` "Condition" = true : *Bol*<br>
'*Custom*'/\[11\] **Test2** (1610612741) `in#1` "String" = '`C`' : *Str*<br>
'*Custom*'/\[12\] **Test1** (1610612740) user=COMPOSITE @(-75.90476,-537.7381)<br>
'*Custom*'/\[12\] **Test1** (1610612740) `out.flow#0` -\> \[13\] **Send Signal** (300000) `in.flow#0`<br>
'*Custom*'/\[12\] **Test1** (1610612740) `in#0` "Str1" = '`A`' : *Str*<br>
'*Custom*'/\[12\] **Test1** (1610612740) `in#1` "Str2" = '`B`' : *Str*<br>
'*Custom*'/\[12\] **Test1** (1610612740) `in#2` "Int3" = 0 : *Int*<br>
'*Custom*'/\[13\] **Send Signal** (300000) @(351.42856,-361.7857)<br>
'*Custom*'/\[15\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(-464.2857,299.64285)<br>
'*Custom*'/\[15\] **Set Node Graph Variable** (323/326) `out.flow#0` -\> \[19\] **Test4** (1610612742) `in.flow#0`<br>
'*Custom*'/\[15\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" \<- \[17\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Custom*'/\[15\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`D`' : *Str*<br>
'*Custom*'/\[16\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-485.7143,719.6429)<br>
'*Custom*'/\[16\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" \<- \[17\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Custom*'/\[16\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Custom*'/\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-968.5714,548.2143)<br>
'*Custom*'/\[17\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`Var`' : *Str*<br>
'*Custom*'/\[17\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Custom*'/\[19\] **Test4** (1610612742) user=COMPOSITE @(-48.57143,303.92856)<br>
'*Custom*'/\[19\] **Test4** (1610612742) `out.flow#0` -\> \[13\] **Send Signal** (300000) `in.flow#0`<br>
'*Custom*'/\[19\] **Test4** (1610612742) `in#0` "String" \<- \[16\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Custom*'/\[25\] **Test5** (1610612743) user=COMPOSITE @(354.1905,519.24603)<br>
'*Custom*'/\[25\] **Test5** (1610612743) `out.flow#0` -\> \[13\] **Send Signal** (300000) `in.flow#0`<br>
'*Custom*'/\[25\] **Test5** (1610612743) `in#1` "Variable Name" = '`E`' : *Str*<br>
'*Custom*'/\[25\] **Test5** (1610612743) `in#2` "Variable Value" = '`F`' : *Str*<br>
**GRAPH** '*Mount\_1*' ENTITY\_NODE\_GRAPH (guid 1073741829)<br>
'*Mount\_1*'/VAR **G\_Over** : *Str* public=true = '`Older`'<br>
'*Mount\_1*'/\[1\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-17,-206)<br>
'*Mount\_1*'/\[1\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Over`' : *Str*<br>
'*Mount\_1*'/\[1\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Mount\_1*'/\[2\] **Resume Timer** (81) @(488.5,-273.75)<br>
'*Mount\_1*'/\[2\] **Resume Timer** (81) COMMENT '`not mounted`'<br>
'*Mount\_1*'/\[2\] **Resume Timer** (81) `out.flow#0` -\> \[3\] **Forwarding Event** (190) `in.flow#0`<br>
'*Mount\_1*'/\[2\] **Resume Timer** (81) `in#1` "Timer Name" \<- \[1\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Mount\_1*'/\[3\] **Forwarding Event** (190) @(971,-245)<br>
**GRAPH** '*Mount\_2*' ENTITY\_NODE\_GRAPH (guid 1073741831)<br>
'*Mount\_2*'/VAR **G\_Over** : *Str* public=true = '`Older`'<br>
'*Mount\_2*'/\[1\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-17,-206)<br>
'*Mount\_2*'/\[1\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Over`' : *Str*<br>
'*Mount\_2*'/\[1\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Mount\_2*'/\[2\] **Resume Timer** (81) @(488.5,-273.75)<br>
'*Mount\_2*'/\[2\] **Resume Timer** (81) COMMENT '`one edited mount`'<br>
'*Mount\_2*'/\[2\] **Resume Timer** (81) `out.flow#0` -\> \[3\] **Forwarding Event** (190) `in.flow#0`<br>
'*Mount\_2*'/\[2\] **Resume Timer** (81) `in#1` "Timer Name" \<- \[1\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Mount\_2*'/\[3\] **Forwarding Event** (190) @(1012.8571,-277.14285)<br>
**GRAPH** '*Mount\_3*' ENTITY\_NODE\_GRAPH (guid 1073741832)<br>
'*Mount\_3*'/VAR **G\_Over** : *Str* public=true = '`Older`'<br>
'*Mount\_3*'/\[1\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-17,-206)<br>
'*Mount\_3*'/\[1\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Over`' : *Str*<br>
'*Mount\_3*'/\[1\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Mount\_3*'/\[2\] **Resume Timer** (81) @(488.5,-273.75)<br>
'*Mount\_3*'/\[2\] **Resume Timer** (81) COMMENT '`two different edits`'<br>
'*Mount\_3*'/\[2\] **Resume Timer** (81) `out.flow#0` -\> \[3\] **Forwarding Event** (190) `in.flow#0`<br>
'*Mount\_3*'/\[2\] **Resume Timer** (81) `in#1` "Timer Name" \<- \[1\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Mount\_3*'/\[3\] **Forwarding Event** (190) @(983,-262)<br>
**GRAPH** '*Source*' ENTITY\_NODE\_GRAPH (guid 1073741825)<br>
'*Source*'/VAR **G\_Const** : *Str* public=false = '`Init`'<br>
'*Source*'/VAR **G\_Empty** : *Str* public=false = ''<br>
'*Source*'/VAR **G\_Set** : *Str* public=false = ''<br>
'*Source*'/VAR **G\_Disagree** : *Str* public=false = '`One`'<br>
'*Source*'/VAR **G\_Same** : *Str* public=false = ''<br>
'*Source*'/VAR **G\_Diff** : *Str* public=false = ''<br>
'*Source*'/\[1\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-917.0833,183)<br>
'*Source*'/\[1\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[9\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Source*'/\[1\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Changed`' : *Str*<br>
'*Source*'/\[2\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-528,-428)<br>
'*Source*'/\[2\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`Initial`' : *Str*<br>
'*Source*'/\[2\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Source*'/\[3\] **Stop Timer** (82) @(37,-534)<br>
'*Source*'/\[3\] **Stop Timer** (82) COMMENT '`"Initial"`'<br>
'*Source*'/\[3\] **Stop Timer** (82) `out.flow#0` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Source*'/\[3\] **Stop Timer** (82) `in#1` "Timer Name" \<- \[2\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Source*'/\[4\] **When Entity Is Created** (71) @(-943.03015,-723.7595)<br>
'*Source*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[3\] **Stop Timer** (82) `in.flow#0`<br>
'*Source*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[5\] **Stop Timer** (82) `in.flow#0`<br>
'*Source*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[8\] **Stop Timer** (82) `in.flow#0`<br>
'*Source*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[11\] **Stop Timer** (82) `in.flow#0`<br>
'*Source*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[14\] **Stop Timer** (82) `in.flow#0`<br>
'*Source*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[16\] **Stop Timer** (82) `in.flow#0`<br>
'*Source*'/\[4\] **When Entity Is Created** (71) `out.flow#0` -\> \[45\] **Stop Timer** (82) `in.flow#0`<br>
'*Source*'/\[5\] **Stop Timer** (82) @(35.96982,-215.7595)<br>
'*Source*'/\[5\] **Stop Timer** (82) COMMENT '`no set value`'<br>
'*Source*'/\[5\] **Stop Timer** (82) `out.flow#0` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Source*'/\[5\] **Stop Timer** (82) `in#1` "Timer Name" \<- \[6\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Source*'/\[6\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-522.03015,-173.7595)<br>
'*Source*'/\[6\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Source*'/\[6\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Source*'/\[7\] **Settle Stage** (77) @(643.96985,-436.75952)<br>
'*Source*'/\[8\] **Stop Timer** (82) @(64.96982,-845.7595)<br>
'*Source*'/\[8\] **Stop Timer** (82) COMMENT '`"Const"`'<br>
'*Source*'/\[8\] **Stop Timer** (82) `out.flow#0` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Source*'/\[8\] **Stop Timer** (82) `in#1` "Timer Name" = '`Const`' : *Str*<br>
'*Source*'/\[9\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-934.6135,-22.009506)<br>
'*Source*'/\[9\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Source*'/\[9\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Source*'/\[10\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1640.6666,-475.66666)<br>
'*Source*'/\[10\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Empty`' : *Str*<br>
'*Source*'/\[10\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Source*'/\[11\] **Stop Timer** (82) @(27.96982,79.74049)<br>
'*Source*'/\[11\] **Stop Timer** (82) COMMENT '`"Changed"`'<br>
'*Source*'/\[11\] **Stop Timer** (82) `out.flow#0` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Source*'/\[11\] **Stop Timer** (82) `in#1` "Timer Name" \<- \[9\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Source*'/\[12\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-496.63547,343.83255)<br>
'*Source*'/\[12\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`Src`' : *Str*<br>
'*Source*'/\[12\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Source*'/\[13\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-494.81958,557.4135)<br>
'*Source*'/\[13\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[12\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Source*'/\[13\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Dst`' : *Str*<br>
'*Source*'/\[14\] **Stop Timer** (82) @(36.18595,382.24924)<br>
'*Source*'/\[14\] **Stop Timer** (82) COMMENT '`contradicting`'<br>
'*Source*'/\[14\] **Stop Timer** (82) `out.flow#0` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Source*'/\[14\] **Stop Timer** (82) `in#1` "Timer Name" \<- \[12\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Source*'/\[16\] **Stop Timer** (82) @(54.22074,748.6139)<br>
'*Source*'/\[16\] **Stop Timer** (82) COMMENT '`"Agree"`'<br>
'*Source*'/\[16\] **Stop Timer** (82) `out.flow#0` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Source*'/\[16\] **Stop Timer** (82) `in#1` "Timer Name" \<- \[17\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Source*'/\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1008.6007,724.0068)<br>
'*Source*'/\[17\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Source*'/\[17\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Source*'/\[18\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-991.0705,929.0163)<br>
'*Source*'/\[18\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Source*'/\[18\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Agree`' : *Str*<br>
'*Source*'/\[19\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-574.28296,922.95355)<br>
'*Source*'/\[19\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[17\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Source*'/\[19\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Agree`' : *Str*<br>
'*Source*'/\[21\] **When Entity Is Destroyed** (373) @(1069.7429,-548.54266)<br>
'*Source*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[22\] **Pause Timer** (80) `in.flow#0`<br>
'*Source*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[26\] **Pause Timer** (80) `in.flow#0`<br>
'*Source*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[27\] **Pause Timer** (80) `in.flow#0`<br>
'*Source*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[29\] **Pause Timer** (80) `in.flow#0`<br>
'*Source*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[33\] **Pause Timer** (80) `in.flow#0`<br>
'*Source*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[35\] **Pause Timer** (80) `in.flow#0`<br>
'*Source*'/\[21\] **When Entity Is Destroyed** (373) `out.flow#0` -\> \[38\] **Pause Timer** (80) `in.flow#0`<br>
'*Source*'/\[22\] **Pause Timer** (80) @(2108.3142,-852.82837)<br>
'*Source*'/\[22\] **Pause Timer** (80) COMMENT '`"Init"`'<br>
'*Source*'/\[22\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Source*'/\[22\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[23\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Source*'/\[23\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1570.3381,-1011.28076)<br>
'*Source*'/\[23\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Const`' : *Str*<br>
'*Source*'/\[23\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Source*'/\[24\] **Break Loop** (6) @(2804.2666,-536.876)<br>
'*Source*'/\[25\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1599.5643,-233.24504)<br>
'*Source*'/\[25\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Unknown`' : *Str*<br>
'*Source*'/\[25\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Source*'/\[26\] **Pause Timer** (80) @(2130.8738,-544.79266)<br>
'*Source*'/\[26\] **Pause Timer** (80) COMMENT '`no value`'<br>
'*Source*'/\[26\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Source*'/\[26\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[10\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Source*'/\[27\] **Pause Timer** (80) @(2159.3857,-229.01884)<br>
'*Source*'/\[27\] **Pause Timer** (80) COMMENT '`no var`'<br>
'*Source*'/\[27\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Source*'/\[27\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[25\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Source*'/\[28\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1137.7191,34.31449)<br>
'*Source*'/\[28\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Set`' : *Str*<br>
'*Source*'/\[28\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`Change`' : *Str*<br>
'*Source*'/\[28\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'*Source*'/\[29\] **Pause Timer** (80) @(2159.0525,96.98116)<br>
'*Source*'/\[29\] **Pause Timer** (80) COMMENT '`"Change"`'<br>
'*Source*'/\[29\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Source*'/\[29\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[30\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Source*'/\[30\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1657.7191,137.64783)<br>
'*Source*'/\[30\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Set`' : *Str*<br>
'*Source*'/\[30\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Source*'/\[31\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1142.5524,439.31448)<br>
'*Source*'/\[31\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Disagree`' : *Str*<br>
'*Source*'/\[31\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`Two`' : *Str*<br>
'*Source*'/\[31\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'*Source*'/\[32\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1636.5524,385.31448)<br>
'*Source*'/\[32\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Disagree`' : *Str*<br>
'*Source*'/\[32\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Source*'/\[33\] **Pause Timer** (80) @(2158.5525,421.31448)<br>
'*Source*'/\[33\] **Pause Timer** (80) COMMENT '`disagree`'<br>
'*Source*'/\[33\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Source*'/\[33\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[32\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Source*'/\[34\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1660.8857,616.98114)<br>
'*Source*'/\[34\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Same`' : *Str*<br>
'*Source*'/\[34\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Source*'/\[35\] **Pause Timer** (80) @(2204.8857,732.98114)<br>
'*Source*'/\[35\] **Pause Timer** (80) COMMENT '`"Correct"`'<br>
'*Source*'/\[35\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Source*'/\[35\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[34\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Source*'/\[36\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1103.1715,884.98114)<br>
'*Source*'/\[36\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Same`' : *Str*<br>
'*Source*'/\[36\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`Correct`' : *Str*<br>
'*Source*'/\[36\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'*Source*'/\[37\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1540.0286,913.26685)<br>
'*Source*'/\[37\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Same`' : *Str*<br>
'*Source*'/\[37\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`Correct`' : *Str*<br>
'*Source*'/\[37\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'*Source*'/\[38\] **Pause Timer** (80) @(2231.5242,1075.5337)<br>
'*Source*'/\[38\] **Pause Timer** (80) COMMENT '`different`'<br>
'*Source*'/\[38\] **Pause Timer** (80) `out.flow#0` -\> \[24\] **Break Loop** (6) `in.flow#0`<br>
'*Source*'/\[38\] **Pause Timer** (80) `in#1` "Timer Name" \<- \[41\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Source*'/\[39\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1559.9529,1331.6765)<br>
'*Source*'/\[39\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Diff`' : *Str*<br>
'*Source*'/\[39\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`2`' : *Str*<br>
'*Source*'/\[39\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'*Source*'/\[40\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(1157.0957,1349.3907)<br>
'*Source*'/\[40\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Diff`' : *Str*<br>
'*Source*'/\[40\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`1`' : *Str*<br>
'*Source*'/\[40\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'*Source*'/\[41\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(2025.7872,1392.7811)<br>
'*Source*'/\[41\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Diff`' : *Str*<br>
'*Source*'/\[41\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Source*'/\[42\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-565.46716,1421.73)<br>
'*Source*'/\[42\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[44\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Source*'/\[42\] **Set Local Variable** (19/2674) `in#1` "Value" = '`New`' : *Str*<br>
'*Source*'/\[43\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-982.2547,1427.7926)<br>
'*Source*'/\[43\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[44\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Source*'/\[43\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Old`' : *Str*<br>
'*Source*'/\[44\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-999.7849,1222.7832)<br>
'*Source*'/\[44\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Source*'/\[44\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Source*'/\[45\] **Stop Timer** (82) @(63.036533,1247.3903)<br>
'*Source*'/\[45\] **Stop Timer** (82) COMMENT '`replaced`'<br>
'*Source*'/\[45\] **Stop Timer** (82) `out.flow#0` -\> \[7\] **Settle Stage** (77) `in.flow#0`<br>
'*Source*'/\[45\] **Stop Timer** (82) `in#1` "Timer Name" \<- \[44\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
**GRAPH** '*Wired*' ENTITY\_NODE\_GRAPH (guid 1073741833)<br>
'*Wired*'/VAR **Var\_1** : *Str* public=false = '`Correct_1`'<br>
'*Wired*'/VAR **Var\_2** : *Str* public=false = ''<br>
'*Wired*'/\[1\] **Stop Global Timer** (313) @(322,-302)<br>
'*Wired*'/\[1\] **Stop Global Timer** (313) COMMENT '`1`'<br>
'*Wired*'/\[1\] **Stop Global Timer** (313) `out.flow#0` -\> \[7\] **Multiple Branches** (3) `in.flow#0`<br>
'*Wired*'/\[1\] **Stop Global Timer** (313) `in#1` "Timer Name" \<- \[2\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Wired*'/\[2\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-245,-251)<br>
'*Wired*'/\[2\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" \<- \[8\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Wired*'/\[2\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Wired*'/\[3\] **Stop Global Timer** (313) @(331,27.666666)<br>
'*Wired*'/\[3\] **Stop Global Timer** (313) COMMENT '`2`'<br>
'*Wired*'/\[3\] **Stop Global Timer** (313) `out.flow#0` -\> \[7\] **Multiple Branches** (3) `in.flow#0`<br>
'*Wired*'/\[3\] **Stop Global Timer** (313) `in#1` "Timer Name" \<- \[4\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Wired*'/\[4\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-215,19)<br>
'*Wired*'/\[4\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`Var_2`' : *Str*<br>
'*Wired*'/\[4\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Wired*'/\[7\] **Multiple Branches** (3) @(824,-34)<br>
'*Wired*'/\[8\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-786.8571,-299.85715)<br>
'*Wired*'/\[8\] **Get Local Variable** (18/2656) `in#0` "Initial Value" \<- \[9\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Wired*'/\[8\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str* *(also wired)*<br>
'*Wired*'/\[8\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Wired*'/\[9\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1275.1904,-353.90475)<br>
'*Wired*'/\[9\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Wired*'/\[9\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Wired*'/\[10\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-769.7143,-654.1429)<br>
'*Wired*'/\[10\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[9\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Wired*'/\[10\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Var_1`' : *Str*<br>
'*Wired*'/\[11\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(-607.3333,173.2381)<br>
'*Wired*'/\[11\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" \<- \[12\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Wired*'/\[11\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`Correct_2`' : *Str*<br>
'*Wired*'/\[11\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'*Wired*'/\[12\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1126.381,451.57144)<br>
'*Wired*'/\[12\] **Get Local Variable** (18/2656) `in#0` "Initial Value" \<- \[13\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Wired*'/\[12\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str* *(also wired)*<br>
'*Wired*'/\[12\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Wired*'/\[13\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-1108.0476,242.5238)<br>
'*Wired*'/\[13\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'*Wired*'/\[13\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Wired*'/\[14\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-1129.238,-79.38095)<br>
'*Wired*'/\[14\] **Set Local Variable** (19/2674) `in#0` "Local Variable" \<- \[13\] **Get Local Variable** (18/2656) `out#0` "Local Variable" : *Loc*<br>
'*Wired*'/\[14\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Var_2`' : *Str*<br>
**GRAPH** '<u>\<composite\></u>*Gets*' ENTITY\_NODE\_GRAPH (guid 1610612738, decl 1610612738)<br>
'<u>\<composite\></u>*Gets*'/PORTMAP `ext.out#0` "Variable Value" -\> \[1\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value"<br>
'<u>\<composite\></u>*Gets*'/PORTMAP `ext.out#1` "Variable Value" -\> \[25\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value"<br>
'<u>\<composite\></u>*Gets*'/PORTMAP `ext.out#2` "Variable Value" -\> \[23\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value"<br>
'<u>\<composite\></u>*Gets*'/PORTMAP `ext.out#3` "Variable Value" -\> \[41\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value"<br>
'<u>\<composite\></u>*Gets*'/PORTMAP `ext.out#4` "Variable Value" -\> \[34\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value"<br>
'<u>\<composite\></u>*Gets*'/PORTMAP `ext.out#5` "Variable Value" -\> \[32\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value"<br>
'<u>\<composite\></u>*Gets*'/PORTMAP `ext.out#6` "Variable Value" -\> \[30\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value"<br>
'<u>\<composite\></u>*Gets*'/\[1\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(0,-828)<br>
'<u>\<composite\></u>*Gets*'/\[1\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Empty`' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[1\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[23\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-50.91413,-1135.1472)<br>
'<u>\<composite\></u>*Gets*'/\[23\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Const`' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[23\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[25\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(-41.687935,-535.4448)<br>
'<u>\<composite\></u>*Gets*'/\[25\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Unknown`' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[25\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[30\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(36.46685,13.7813635)<br>
'<u>\<composite\></u>*Gets*'/\[30\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Set`' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[30\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[32\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(15.300103,261.44803)<br>
'<u>\<composite\></u>*Gets*'/\[32\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Disagree`' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[32\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[34\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(39.633476,493.1147)<br>
'<u>\<composite\></u>*Gets*'/\[34\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Same`' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[34\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[41\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1.201633,902.248)<br>
'<u>\<composite\></u>*Gets*'/\[41\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`G_Diff`' : *Str*<br>
'<u>\<composite\></u>*Gets*'/\[41\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
**GRAPH** '<u>\<composite\></u>*Reads*' ENTITY\_NODE\_GRAPH (guid 1610612737, decl 1610612737)<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in.flow#0` -\> \[45\] **Stop Timer** (82) `in.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in.flow#1` -\> \[16\] **Stop Timer** (82) `in.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in.flow#2` -\> \[14\] **Stop Timer** (82) `in.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in.flow#3` -\> \[3\] **Stop Timer** (82) `in.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in.flow#4` -\> \[11\] **Stop Timer** (82) `in.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in.flow#5` -\> \[8\] **Stop Timer** (82) `in.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in.flow#6` -\> \[5\] **Stop Timer** (82) `in.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.out.flow#0` -\> \[11\] **Stop Timer** (82) `out.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.out.flow#1` -\> \[3\] **Stop Timer** (82) `out.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.out.flow#2` -\> \[16\] **Stop Timer** (82) `out.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.out.flow#3` -\> \[5\] **Stop Timer** (82) `out.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.out.flow#4` -\> \[14\] **Stop Timer** (82) `out.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.out.flow#5` -\> \[8\] **Stop Timer** (82) `out.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.out.flow#6` -\> \[45\] **Stop Timer** (82) `out.flow#0`<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in#0` "Timer Name" -\> \[3\] **Stop Timer** (82) `in#1` "Timer Name"<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in#1` "Timer Name" -\> \[5\] **Stop Timer** (82) `in#1` "Timer Name"<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in#2` "Timer Name" -\> \[11\] **Stop Timer** (82) `in#1` "Timer Name"<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in#3` "Timer Name" -\> \[16\] **Stop Timer** (82) `in#1` "Timer Name"<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in#4` "Timer Name" -\> \[14\] **Stop Timer** (82) `in#1` "Timer Name"<br>
'<u>\<composite\></u>*Reads*'/PORTMAP `ext.in#5` "Timer Name" -\> \[45\] **Stop Timer** (82) `in#1` "Timer Name"<br>
'<u>\<composite\></u>*Reads*'/\[3\] **Stop Timer** (82) @(-8.621812,-657.2107)<br>
'<u>\<composite\></u>*Reads*'/\[3\] **Stop Timer** (82) COMMENT '`"Initial"`'<br>
'<u>\<composite\></u>*Reads*'/\[5\] **Stop Timer** (82) @(-9.651994,-338.9702)<br>
'<u>\<composite\></u>*Reads*'/\[5\] **Stop Timer** (82) COMMENT '`no set value`'<br>
'<u>\<composite\></u>*Reads*'/\[8\] **Stop Timer** (82) @(19.348007,-968.9702)<br>
'<u>\<composite\></u>*Reads*'/\[8\] **Stop Timer** (82) COMMENT '`"Const"`'<br>
'<u>\<composite\></u>*Reads*'/\[8\] **Stop Timer** (82) `in#1` "Timer Name" = '`Const`' : *Str*<br>
'<u>\<composite\></u>*Reads*'/\[11\] **Stop Timer** (82) @(-17.65199,-43.4702)<br>
'<u>\<composite\></u>*Reads*'/\[11\] **Stop Timer** (82) COMMENT '`"Changed"`'<br>
'<u>\<composite\></u>*Reads*'/\[14\] **Stop Timer** (82) @(-9.435861,259.03854)<br>
'<u>\<composite\></u>*Reads*'/\[14\] **Stop Timer** (82) COMMENT '`contradicting`'<br>
'<u>\<composite\></u>*Reads*'/\[16\] **Stop Timer** (82) @(8.598929,625.4032)<br>
'<u>\<composite\></u>*Reads*'/\[16\] **Stop Timer** (82) COMMENT '`"Agree"`'<br>
'<u>\<composite\></u>*Reads*'/\[45\] **Stop Timer** (82) @(17.414722,1124.1796)<br>
'<u>\<composite\></u>*Reads*'/\[45\] **Stop Timer** (82) COMMENT '`replaced`'<br>
**GRAPH** '<u>\<composite\></u>*Sets*' ENTITY\_NODE\_GRAPH (guid 1610612739, decl 1610612739)<br>
'<u>\<composite\></u>*Sets*'/PORTMAP `ext.in#0` "Local Variable" -\> \[13\] **Set Local Variable** (19/2674) `in#0` "Local Variable"<br>
'<u>\<composite\></u>*Sets*'/PORTMAP `ext.in#1` "Local Variable" -\> \[1\] **Set Local Variable** (19/2674) `in#0` "Local Variable"<br>
'<u>\<composite\></u>*Sets*'/PORTMAP `ext.in#2` "Local Variable" -\> \[19\] **Set Local Variable** (19/2674) `in#0` "Local Variable"<br>
'<u>\<composite\></u>*Sets*'/PORTMAP `ext.in#3` "Local Variable" -\> \[18\] **Set Local Variable** (19/2674) `in#0` "Local Variable"<br>
'<u>\<composite\></u>*Sets*'/PORTMAP `ext.in#4` "Local Variable" -\> \[42\] **Set Local Variable** (19/2674) `in#0` "Local Variable"<br>
'<u>\<composite\></u>*Sets*'/PORTMAP `ext.in#5` "Local Variable" -\> \[43\] **Set Local Variable** (19/2674) `in#0` "Local Variable"<br>
'<u>\<composite\></u>*Sets*'/\[1\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-337.82483,253.92206)<br>
'<u>\<composite\></u>*Sets*'/\[1\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Changed`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[13\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(244.43889,428.33557)<br>
'<u>\<composite\></u>*Sets*'/\[13\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Dst`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[18\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-628.4787,633.27167)<br>
'<u>\<composite\></u>*Sets*'/\[18\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Agree`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[19\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-258.35782,603.8756)<br>
'<u>\<composite\></u>*Sets*'/\[19\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Agree`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[28\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(234.20366,-1491.8604)<br>
'<u>\<composite\></u>*Sets*'/\[28\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Set`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[28\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`Change`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[28\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'<u>\<composite\></u>*Sets*'/\[31\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(239.03691,-1086.8604)<br>
'<u>\<composite\></u>*Sets*'/\[31\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Disagree`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[31\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`Two`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[31\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'<u>\<composite\></u>*Sets*'/\[36\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(-100.343956,-634.52704)<br>
'<u>\<composite\></u>*Sets*'/\[36\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Same`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[36\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`Correct`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[36\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'<u>\<composite\></u>*Sets*'/\[37\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(336.5131,-606.24133)<br>
'<u>\<composite\></u>*Sets*'/\[37\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Same`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[37\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`Correct`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[37\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'<u>\<composite\></u>*Sets*'/\[39\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(356.4374,-187.8317)<br>
'<u>\<composite\></u>*Sets*'/\[39\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Diff`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[39\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`2`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[39\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'<u>\<composite\></u>*Sets*'/\[40\] **Set Node Graph Variable** (323/326) variant=C\<T:Str\> @(-46.41976,-170.11746)<br>
'<u>\<composite\></u>*Sets*'/\[40\] **Set Node Graph Variable** (323/326) `in#0` "Variable Name" = '`G_Diff`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[40\] **Set Node Graph Variable** (323/326) `in#1` "Variable Value" = '`1`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[40\] **Set Node Graph Variable** (323/326) `in#2` "Trigger Event" = false : *Bol*<br>
'<u>\<composite\></u>*Sets*'/\[42\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(240.45798,1172.6521)<br>
'<u>\<composite\></u>*Sets*'/\[42\] **Set Local Variable** (19/2674) `in#1` "Value" = '`New`' : *Str*<br>
'<u>\<composite\></u>*Sets*'/\[43\] **Set Local Variable** (19/2674) variant=C\<T:Str\> @(-279.6629,1085.3813)<br>
'<u>\<composite\></u>*Sets*'/\[43\] **Set Local Variable** (19/2674) `in#1` "Value" = '`Old`' : *Str*<br>
**GRAPH** '<u>\<composite\></u>*Test1*' ENTITY\_NODE\_GRAPH (guid 1610612740, decl 1610612740)<br>
'<u>\<composite\></u>*Test1*'/PORTMAP `ext.out.flow#0` -\> \[4\] **Monitor Signal** (300001) `out.flow#0`<br>
'<u>\<composite\></u>*Test1*'/PORTMAP `ext.in#0` "Str1" -\> \[1\] **Get Local Variable** (18/2656) `in#0` "Initial Value"<br>
'<u>\<composite\></u>*Test1*'/PORTMAP `ext.in#1` "Str2" -\> \[2\] **Get Local Variable** (18/2656) `in#0` "Initial Value"<br>
'<u>\<composite\></u>*Test1*'/PORTMAP `ext.in#2` "Int3" -\> \[3\] **Get Local Variable** (18/20) `in#0` "Initial Value"<br>
'<u>\<composite\></u>*Test1*'/\[1\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-8.761905,-199.5238)<br>
'<u>\<composite\></u>*Test1*'/\[1\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'<u>\<composite\></u>*Test1*'/\[1\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'<u>\<composite\></u>*Test1*'/\[2\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-2.7619047,0.47619048)<br>
'<u>\<composite\></u>*Test1*'/\[2\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'<u>\<composite\></u>*Test1*'/\[2\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'<u>\<composite\></u>*Test1*'/\[3\] **Get Local Variable** (18/20) variant=C\<T:Int\> @(11.523809,199.04762)<br>
'<u>\<composite\></u>*Test1*'/\[3\] **Get Local Variable** (18/20) `in#0` "Initial Value" = 0 : *Int*<br>
'<u>\<composite\></u>*Test1*'/\[3\] **Get Local Variable** (18/20) `out#1` "Value" = 0 : *Int*<br>
'<u>\<composite\></u>*Test1*'/\[4\] **Monitor Signal** (300001) @(461,-23)<br>
**GRAPH** '<u>\<composite\></u>*Test2*' ENTITY\_NODE\_GRAPH (guid 1610612741, decl 1610612741)<br>
'<u>\<composite\></u>*Test2*'/PORTMAP `ext.in.flow#0` -\> \[6\] **Print String** (1) `in.flow#0`<br>
'<u>\<composite\></u>*Test2*'/PORTMAP `ext.out.flow#0` "Yes" -\> \[9\] **Double Branch** (2) `out.flow#0` "Yes"<br>
'<u>\<composite\></u>*Test2*'/PORTMAP `ext.out.flow#1` "No" -\> \[9\] **Double Branch** (2) `out.flow#1` "No"<br>
'<u>\<composite\></u>*Test2*'/PORTMAP `ext.in#0` "Condition" -\> \[9\] **Double Branch** (2) `in#0` "Condition"<br>
'<u>\<composite\></u>*Test2*'/PORTMAP `ext.in#1` "String" -\> \[6\] **Print String** (1) `in#0` "String"<br>
'<u>\<composite\></u>*Test2*'/\[6\] **Print String** (1) @(-178.57143,-5)<br>
'<u>\<composite\></u>*Test2*'/\[6\] **Print String** (1) `out.flow#0` -\> \[9\] **Double Branch** (2) `in.flow#0`<br>
'<u>\<composite\></u>*Test2*'/\[9\] **Double Branch** (2) @(178.57143,5)<br>
**GRAPH** '<u>\<composite\></u>*Test4*' ENTITY\_NODE\_GRAPH (guid 1610612742, decl 1610612742)<br>
'<u>\<composite\></u>*Test4*'/PORTMAP `ext.in.flow#0` -\> \[14\] **Print String** (1) `in.flow#0`<br>
'<u>\<composite\></u>*Test4*'/PORTMAP `ext.out.flow#0` -\> \[14\] **Print String** (1) `out.flow#0`<br>
'<u>\<composite\></u>*Test4*'/PORTMAP `ext.in#0` "String" -\> \[14\] **Print String** (1) `in#0` "String"<br>
'<u>\<composite\></u>*Test4*'/\[14\] **Print String** (1) @(0,0)<br>
**GRAPH** '<u>\<composite\></u>*Test5*' ENTITY\_NODE\_GRAPH (guid 1610612743, decl 1610612743)<br>
'<u>\<composite\></u>*Test5*'/PORTMAP `ext.in.flow#0` -\> \[23\] **Set Custom Variable** (22/23) `in.flow#0`<br>
'<u>\<composite\></u>*Test5*'/PORTMAP `ext.out.flow#0` -\> \[23\] **Set Custom Variable** (22/23) `out.flow#0`<br>
'<u>\<composite\></u>*Test5*'/PORTMAP `ext.in#0` "Target Entity" -\> \[23\] **Set Custom Variable** (22/23) `in#0` "Target Entity"<br>
'<u>\<composite\></u>*Test5*'/PORTMAP `ext.in#1` "Variable Name" -\> \[23\] **Set Custom Variable** (22/23) `in#1` "Variable Name"<br>
'<u>\<composite\></u>*Test5*'/PORTMAP `ext.in#2` "Variable Value" -\> \[23\] **Set Custom Variable** (22/23) `in#2` "Variable Value"<br>
'<u>\<composite\></u>*Test5*'/\[1\] **3D Vector Modulo Operation \_sic\_ Magnitude** (220) @(61,136)<br>
'<u>\<composite\></u>*Test5*'/\[1\] **3D Vector Modulo Operation \_sic\_ Magnitude** (220) `in#0` "3D Vector" \<- \[20\] **3D Vector Zoom \_sic\_ Scaling** (12) `out#0` "Result" : *Vec*<br>
'<u>\<composite\></u>*Test5*'/\[2\] **Equal** (14/371) variant=C\<T:Flt\> @(-1,316)<br>
'<u>\<composite\></u>*Test5*'/\[2\] **Equal** (14/371) `in#0` "Input 1" \<- \[1\] **3D Vector Modulo Operation \_sic\_ Magnitude** (220) `out#0` "Result" : *Flt*<br>
'<u>\<composite\></u>*Test5*'/\[2\] **Equal** (14/371) `in#0` "Input 1" = 0.00 : *Flt* *(also wired)*<br>
'<u>\<composite\></u>*Test5*'/\[2\] **Equal** (14/371) `in#1` "Input 2" = 0.00 : *Flt*<br>
'<u>\<composite\></u>*Test5*'/\[20\] **3D Vector Zoom \_sic\_ Scaling** (12) @(-10.333333,-137.22223)<br>
'<u>\<composite\></u>*Test5*'/\[20\] **3D Vector Zoom \_sic\_ Scaling** (12) `in#0` "3D Vector" = (1, 1, 1) : *Vec*<br>
'<u>\<composite\></u>*Test5*'/\[20\] **3D Vector Zoom \_sic\_ Scaling** (12) `in#1` "Zoom Multiplier" = 2.00 : *Flt*<br>
'<u>\<composite\></u>*Test5*'/\[23\] **Set Custom Variable** (22/23) variant=C\<T:Str\> @(110.333336,614.2222)<br>
'<u>\<composite\></u>*Test5*'/\[23\] **Set Custom Variable** (22/23) `in#2` "Variable Value" = '' : *Str*<br>
'<u>\<composite\></u>*Test5*'/\[23\] **Set Custom Variable** (22/23) `in#4` "Trigger Event" \<- \[2\] **Equal** (14/371) `out#0` "Result" : *Bol*

# FILE `test_All_Static.gia`

**DECL** "**Static\_1**" SIGNAL\_NODE\_DECL guid='`1610612737`' role=dependency<br>
DECL/**Static\_1** SEND\_SIGNAL name='`Static_1`' server\_node=1610612738 client\_node=1610612739<br>
DECL/**Static\_1** `in.flow#0` uid=1<br>
DECL/**Static\_1** `out.flow#0` uid=2<br>
DECL/**Static\_1** `meta#0` "Signal Name" uid=3<br>
**DECL** "**Static\_2**" SIGNAL\_NODE\_DECL guid='`1610612741`' role=dependency<br>
DECL/**Static\_2** SEND\_SIGNAL name='`Static_2`' server\_node=1610612742 client\_node=1610612743<br>
DECL/**Static\_2** `in.flow#0` uid=17<br>
DECL/**Static\_2** `out.flow#0` uid=18<br>
DECL/**Static\_2** `meta#0` "Signal Name" uid=19<br>
**GRAPH** '*All\_Static*' ENTITY\_NODE\_GRAPH (guid 1073741825)<br>
'*All\_Static*'/VAR **Static\_Graph** : *L\<Gid\>* public=false = \[\]<br>
'*All\_Static*'/\[1\] **When Custom Variable Changes** (36/40) variant=C\<T:Flt\> @(-335,-156)<br>
'*All\_Static*'/\[1\] **When Custom Variable Changes** (36/40) `out.flow#0` -\> \[2\] **Multiple Branches** (3/4) `in.flow#0`<br>
'*All\_Static*'/\[1\] **When Custom Variable Changes** (36/40) `out#3` "Pre-Change Value" = 0.00 : *Flt*<br>
'*All\_Static*'/\[1\] **When Custom Variable Changes** (36/40) `out#4` "Post-Change Value" = 0.00 : *Flt*<br>
'*All\_Static*'/\[2\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(117,-156)<br>
'*All\_Static*'/\[2\] **Multiple Branches** (3/4) `out.flow#1` "Static\_Var" -\> \[37\] **Set Custom Variable** (22/26) `in.flow#0`<br>
'*All\_Static*'/\[2\] **Multiple Branches** (3/4) `in#0` "Control Expression" \<- \[1\] **When Custom Variable Changes** (36/40) `out#2` "Variable Name" : *Str*<br>
'*All\_Static*'/\[2\] **Multiple Branches** (3/4) `in#0` "Control Expression" = '' : *Str* *(also wired)*<br>
'*All\_Static*'/\[4\] **When Node Graph Variable Changes** (351/357) variant=C\<T:L\<Gid\>\> @(-361.8095,352.38095)<br>
'*All\_Static*'/\[4\] **When Node Graph Variable Changes** (351/357) `out.flow#0` -\> \[7\] **Multiple Branches** (3/4) `in.flow#0`<br>
'*All\_Static*'/\[4\] **When Node Graph Variable Changes** (351/357) `out#3` "Pre-Change Value" = \[\] : *L\<Gid\>*<br>
'*All\_Static*'/\[4\] **When Node Graph Variable Changes** (351/357) `out#4` "Post-Change Value" = \[\] : *L\<Gid\>*<br>
'*All\_Static*'/\[6\] **When Timer Is Triggered** (83) @(-311.2381,-664.2857)<br>
'*All\_Static*'/\[6\] **When Timer Is Triggered** (83) `out.flow#0` -\> \[10\] **Multiple Branches** (3/4) `in.flow#0`<br>
'*All\_Static*'/\[7\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(127.690475,351.83334)<br>
'*All\_Static*'/\[7\] **Multiple Branches** (3/4) `out.flow#1` "Static\_Graph" -\> \[41\] **Set Node Graph Variable** (323) `in.flow#0`<br>
'*All\_Static*'/\[7\] **Multiple Branches** (3/4) `in#0` "Control Expression" \<- \[4\] **When Node Graph Variable Changes** (351/357) `out#2` "Variable Name" : *Str*<br>
'*All\_Static*'/\[7\] **Multiple Branches** (3/4) `in#0` "Control Expression" = '' : *Str* *(also wired)*<br>
'*All\_Static*'/\[10\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(131.0238,-663.1667)<br>
'*All\_Static*'/\[10\] **Multiple Branches** (3/4) `out.flow#1` "Static\_Timer" -\> \[34\] **Start Timer** (79) `in.flow#0`<br>
'*All\_Static*'/\[10\] **Multiple Branches** (3/4) `in#0` "Control Expression" \<- \[6\] **When Timer Is Triggered** (83) `out#2` "Timer Name" : *Str*<br>
'*All\_Static*'/\[10\] **Multiple Branches** (3/4) `in#0` "Control Expression" = '' : *Str* *(also wired)*<br>
'*All\_Static*'/\[11\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(145.46825,-1135.3889)<br>
'*All\_Static*'/\[11\] **Multiple Branches** (3/4) `out.flow#1` "Static\_Global" -\> \[31\] **Start Global Timer** (311) `in.flow#0`<br>
'*All\_Static*'/\[11\] **Multiple Branches** (3/4) `in#0` "Control Expression" \<- \[14\] **When Global Timer Is Triggered** (315) `out#2` "Timer Name" : *Str*<br>
'*All\_Static*'/\[11\] **Multiple Branches** (3/4) `in#0` "Control Expression" = '' : *Str* *(also wired)*<br>
'*All\_Static*'/\[14\] **When Global Timer Is Triggered** (315) @(-349.57144,-1134.2858)<br>
'*All\_Static*'/\[14\] **When Global Timer Is Triggered** (315) `out.flow#0` -\> \[11\] **Multiple Branches** (3/4) `in.flow#0`<br>
'*All\_Static*'/\[27\] **Monitor Signal** (1610612738) user=LISTEN\_SIGNAL signal='`Static_1`' @(-331.2381,827.381) sigver=2<br>
'*All\_Static*'/\[27\] **Monitor Signal** (1610612738) `out.flow#0` -\> \[29\] **Send Signal** (1610612741) `in.flow#0`<br>
'*All\_Static*'/\[27\] **Monitor Signal** (1610612738) `meta.rpc#0` "Signal Name" = '`Static_1`'<br>
'*All\_Static*'/\[28\] **Monitor Signal** (1610612742) user=LISTEN\_SIGNAL signal='`Static_2`' @(-317.90475,1112.381) sigver=2<br>
'*All\_Static*'/\[28\] **Monitor Signal** (1610612742) `out.flow#0` -\> \[30\] **Send Signal** (1610612737) `in.flow#0`<br>
'*All\_Static*'/\[28\] **Monitor Signal** (1610612742) `meta.rpc#0` "Signal Name" = '`Static_2`'<br>
'*All\_Static*'/\[29\] **Send Signal** (1610612741) user=SEND\_SIGNAL signal='`Static_2`' @(161.2619,822.7976) sigver=2<br>
'*All\_Static*'/\[29\] **Send Signal** (1610612741) `meta.rpc#0` "Signal Name" = '`Static_2`'<br>
'*All\_Static*'/\[30\] **Send Signal** (1610612737) user=SEND\_SIGNAL signal='`Static_1`' @(173.7619,1110.2976) sigver=2<br>
'*All\_Static*'/\[30\] **Send Signal** (1610612737) `meta.rpc#0` "Signal Name" = '`Static_1`'<br>
'*All\_Static*'/\[31\] **Start Global Timer** (311) @(724.48413,-957.6746)<br>
'*All\_Static*'/\[31\] **Start Global Timer** (311) `out.flow#0` -\> \[32\] **Stop Global Timer** (313) `in.flow#0`<br>
'*All\_Static*'/\[31\] **Start Global Timer** (311) `in#0` "Target Entity" \<- \[14\] **When Global Timer Is Triggered** (315) `out#0` "Event Source Entity" : *Ety*<br>
'*All\_Static*'/\[31\] **Start Global Timer** (311) `in#1` "Timer Name" = '`Static_Global`' : *Str*<br>
'*All\_Static*'/\[32\] **Stop Global Timer** (313) @(1300.5952,-955.59125)<br>
'*All\_Static*'/\[32\] **Stop Global Timer** (313) `in#0` "Target Entity" \<- \[14\] **When Global Timer Is Triggered** (315) `out#0` "Event Source Entity" : *Ety*<br>
'*All\_Static*'/\[32\] **Stop Global Timer** (313) `in#1` "Timer Name" \<- \[33\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*All\_Static*'/\[33\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1335.5952,-1168.0913)<br>
'*All\_Static*'/\[33\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`Static_Global`' : *Str*<br>
'*All\_Static*'/\[33\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*All\_Static*'/\[34\] **Start Timer** (79) @(622.4008,-488.64682)<br>
'*All\_Static*'/\[34\] **Start Timer** (79) `out.flow#0` -\> \[35\] **Stop Timer** (82) `in.flow#0`<br>
'*All\_Static*'/\[34\] **Start Timer** (79) `in#0` "Target Entity" \<- \[6\] **When Timer Is Triggered** (83) `out#0` "Event Source Entity" : *Ety*<br>
'*All\_Static*'/\[34\] **Start Timer** (79) `in#1` "Timer Name" = '`Static_Timer`' : *Str*<br>
'*All\_Static*'/\[34\] **Start Timer** (79) `in#2` "Loop" = false : *Bol*<br>
'*All\_Static*'/\[35\] **Stop Timer** (82) @(1113.0952,-488.09128)<br>
'*All\_Static*'/\[35\] **Stop Timer** (82) `in#0` "Target Entity" \<- \[6\] **When Timer Is Triggered** (83) `out#0` "Event Source Entity" : *Ety*<br>
'*All\_Static*'/\[35\] **Stop Timer** (82) `in#1` "Timer Name" \<- \[36\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*All\_Static*'/\[36\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1130.7738,-650.76984)<br>
'*All\_Static*'/\[36\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`Static_Timer`' : *Str*<br>
'*All\_Static*'/\[36\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*All\_Static*'/\[37\] **Set Custom Variable** (22/26) variant=C\<T:Flt\> @(687.2024,21.015873)<br>
'*All\_Static*'/\[37\] **Set Custom Variable** (22/26) `out.flow#0` -\> \[38\] **Set Custom Variable** (22/26) `in.flow#0`<br>
'*All\_Static*'/\[37\] **Set Custom Variable** (22/26) `in#0` "Target Entity" \<- \[1\] **When Custom Variable Changes** (36/40) `out#0` "Event Source Entity" : *Ety*<br>
'*All\_Static*'/\[37\] **Set Custom Variable** (22/26) `in#1` "Variable Name" = '`Static_Var`' : *Str*<br>
'*All\_Static*'/\[37\] **Set Custom Variable** (22/26) `in#2` "Variable Value" = 0.00 : *Flt*<br>
'*All\_Static*'/\[38\] **Set Custom Variable** (22/26) variant=C\<T:Flt\> @(1238.631,19.587301)<br>
'*All\_Static*'/\[38\] **Set Custom Variable** (22/26) `in#0` "Target Entity" \<- \[1\] **When Custom Variable Changes** (36/40) `out#0` "Event Source Entity" : *Ety*<br>
'*All\_Static*'/\[38\] **Set Custom Variable** (22/26) `in#1` "Variable Name" \<- \[39\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*All\_Static*'/\[38\] **Set Custom Variable** (22/26) `in#1` "Variable Name" = '`Static_Var`' : *Str* *(also wired)*<br>
'*All\_Static*'/\[38\] **Set Custom Variable** (22/26) `in#2` "Variable Value" \<- \[40\] **Get Custom Variable** (50/54) `out#0` "Variable Value" : *Flt*<br>
'*All\_Static*'/\[38\] **Set Custom Variable** (22/26) `in#2` "Variable Value" = 0.00 : *Flt* *(also wired)*<br>
'*All\_Static*'/\[38\] **Set Custom Variable** (22/26) `in#4` "Trigger Event" = false : *Bol*<br>
'*All\_Static*'/\[39\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1241.488,-193.26984)<br>
'*All\_Static*'/\[39\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`Static_Var`' : *Str*<br>
'*All\_Static*'/\[39\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*All\_Static*'/\[40\] **Get Custom Variable** (50/54) variant=C\<T:Flt\> @(1822.9166,-171.84126)<br>
'*All\_Static*'/\[40\] **Get Custom Variable** (50/54) `in#0` "Target Entity" \<- \[1\] **When Custom Variable Changes** (36/40) `out#0` "Event Source Entity" : *Ety*<br>
'*All\_Static*'/\[40\] **Get Custom Variable** (50/54) `in#1` "Variable Name" \<- \[39\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*All\_Static*'/\[40\] **Get Custom Variable** (50/54) `in#1` "Variable Name" = '`Static_Var`' : *Str* *(also wired)*<br>
'*All\_Static*'/\[40\] **Get Custom Variable** (50/54) `out#0` "Variable Value" = 0.00 : *Flt*<br>
'*All\_Static*'/\[41\] **Set Node Graph Variable** (323) @(716.1427,526.788)<br>
'*All\_Static*'/\[41\] **Set Node Graph Variable** (323) `out.flow#0` -\> \[42\] **Set Node Graph Variable** (323/329) `in.flow#0`<br>
'*All\_Static*'/\[41\] **Set Node Graph Variable** (323) `in#0` "Variable Name" = '`Static_Graph`' : *Str*<br>
'*All\_Static*'/\[42\] **Set Node Graph Variable** (323/329) variant=C\<T:L\<Gid\>\> @(1157.5713,529.64514)<br>
'*All\_Static*'/\[42\] **Set Node Graph Variable** (323/329) `in#0` "Variable Name" \<- \[43\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*All\_Static*'/\[42\] **Set Node Graph Variable** (323/329) `in#1` "Variable Value" \<- \[44\] **Get Node Graph Variable** (337/343) `out#0` "Variable Value" : *L\<Gid\>*<br>
'*All\_Static*'/\[42\] **Set Node Graph Variable** (323/329) `in#1` "Variable Value" = \[\] : *L\<Gid\>* *(also wired)*<br>
'*All\_Static*'/\[42\] **Set Node Graph Variable** (323/329) `in#2` "Trigger Event" = false : *Bol*<br>
'*All\_Static*'/\[43\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1173.4641,895.1809)<br>
'*All\_Static*'/\[43\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`Static_Graph`' : *Str*<br>
'*All\_Static*'/\[43\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*All\_Static*'/\[44\] **Get Node Graph Variable** (337/343) variant=C\<T:L\<Gid\>\> @(1635.1427,538.5499)<br>
'*All\_Static*'/\[44\] **Get Node Graph Variable** (337/343) `in#0` "Variable Name" \<- \[43\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*All\_Static*'/\[44\] **Get Node Graph Variable** (337/343) `in#0` "Variable Name" = '`Static_Graph`' : *Str* *(also wired)*<br>
'*All\_Static*'/\[44\] **Get Node Graph Variable** (337/343) `out#0` "Variable Value" = \[\] : *L\<Gid\>*

# FILE `test_resolution.gia`

**GRAPH** '*Dynamic*' ENTITY\_NODE\_GRAPH (guid 1073741826)<br>
'*Dynamic*'/VAR **name** : *Str* public=false = '`gvar3`'<br>
'*Dynamic*'/\[1\] **When Custom Variable Changes** (36) @(-527,-416)<br>
'*Dynamic*'/\[1\] **When Custom Variable Changes** (36) `out.flow#0` -\> \[5\] **Multiple Branches** (3/4) `in.flow#0`<br>
'*Dynamic*'/\[1\] **When Custom Variable Changes** (36) `out#3` "Pre-Change Value" = 0 : *Int*<br>
'*Dynamic*'/\[1\] **When Custom Variable Changes** (36) `out#4` "Post-Change Value" = 0 : *Int*<br>
'*Dynamic*'/\[2\] **When Node Graph Variable Changes** (351/356) variant=C\<T:Str\> @(-540,117)<br>
'*Dynamic*'/\[2\] **When Node Graph Variable Changes** (351/356) `out.flow#0` -\> \[8\] **Double Branch** (2) `in.flow#0`<br>
'*Dynamic*'/\[2\] **When Node Graph Variable Changes** (351/356) `out#3` "Pre-Change Value" = '' : *Str*<br>
'*Dynamic*'/\[2\] **When Node Graph Variable Changes** (351/356) `out#4` "Post-Change Value" = '' : *Str*<br>
'*Dynamic*'/\[3\] **When Timer Is Triggered** (83) @(1586,-498)<br>
'*Dynamic*'/\[3\] **When Timer Is Triggered** (83) `out.flow#0` -\> \[19\] **Double Branch** (2) `in.flow#0`<br>
'*Dynamic*'/\[4\] **When Global Timer Is Triggered** (315) @(1037.3334,-25.666666)<br>
'*Dynamic*'/\[4\] **When Global Timer Is Triggered** (315) `out.flow#0` -\> \[22\] **Settle Stage** (77) `in.flow#0`<br>
'*Dynamic*'/\[5\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(-44,-414)<br>
'*Dynamic*'/\[5\] **Multiple Branches** (3/4) `out.flow#0` "Default" -\> \[7\] **Multiple Branches** (3/4) `in.flow#0`<br>
'*Dynamic*'/\[5\] **Multiple Branches** (3/4) `out.flow#2` "var2" -\> \[6\] **Settle Stage** (77) `in.flow#0`<br>
'*Dynamic*'/\[5\] **Multiple Branches** (3/4) `in#0` "Control Expression" \<- \[1\] **When Custom Variable Changes** (36) `out#2` "Variable Name" : *Str*<br>
'*Dynamic*'/\[5\] **Multiple Branches** (3/4) `in#0` "Control Expression" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[6\] **Settle Stage** (77) @(508,-198)<br>
'*Dynamic*'/\[7\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(756,-530)<br>
'*Dynamic*'/\[7\] **Multiple Branches** (3/4) `out.flow#0` "Default" -\> \[21\] **Settle Stage** (77) `in.flow#0`<br>
'*Dynamic*'/\[7\] **Multiple Branches** (3/4) `in#0` "Control Expression" \<- \[1\] **When Custom Variable Changes** (36) `out#2` "Variable Name" : *Str*<br>
'*Dynamic*'/\[7\] **Multiple Branches** (3/4) `in#0` "Control Expression" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[8\] **Double Branch** (2) @(0,112)<br>
'*Dynamic*'/\[8\] **Double Branch** (2) `out.flow#0` "Yes" -\> \[10\] **Settle Stage** (77) `in.flow#0`<br>
'*Dynamic*'/\[8\] **Double Branch** (2) `out.flow#1` "No" -\> \[11\] **Double Branch** (2) `in.flow#0`<br>
'*Dynamic*'/\[8\] **Double Branch** (2) `in#0` "Condition" \<- \[9\] **Equal** (14) `out#0` "Result" : *Bol*<br>
'*Dynamic*'/\[9\] **Equal** (14) @(-78,446)<br>
'*Dynamic*'/\[9\] **Equal** (14) `in#0` "Input 1" \<- \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" : *Str*<br>
'*Dynamic*'/\[9\] **Equal** (14) `in#0` "Input 1" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[9\] **Equal** (14) `in#1` "Input 2" = '`gvar1`' : *Str*<br>
'*Dynamic*'/\[10\] **Settle Stage** (77) @(402,32)<br>
'*Dynamic*'/\[11\] **Double Branch** (2) @(646,258)<br>
'*Dynamic*'/\[11\] **Double Branch** (2) `out.flow#1` "No" -\> \[14\] **Multiple Branches** (3/4) `in.flow#0`<br>
'*Dynamic*'/\[11\] **Double Branch** (2) `in#0` "Condition" \<- \[12\] **Equal** (14) `out#0` "Result" : *Bol*<br>
'*Dynamic*'/\[12\] **Equal** (14) @(658,544)<br>
'*Dynamic*'/\[12\] **Equal** (14) `in#0` "Input 1" \<- \[13\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Dynamic*'/\[12\] **Equal** (14) `in#0` "Input 1" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[12\] **Equal** (14) `in#1` "Input 2" \<- \[2\] **When Node Graph Variable Changes** (351/356) `out#4` "Post-Change Value" : *Str*<br>
'*Dynamic*'/\[12\] **Equal** (14) `in#1` "Input 2" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[13\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(222,756)<br>
'*Dynamic*'/\[13\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`gvar1`' : *Str*<br>
'*Dynamic*'/\[13\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Dynamic*'/\[14\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(1414,504)<br>
'*Dynamic*'/\[14\] **Multiple Branches** (3/4) `out.flow#0` "Default" -\> \[15\] **Double Branch** (2) `in.flow#0`<br>
'*Dynamic*'/\[14\] **Multiple Branches** (3/4) `in#0` "Control Expression" \<- \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" : *Str*<br>
'*Dynamic*'/\[14\] **Multiple Branches** (3/4) `in#0` "Control Expression" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[15\] **Double Branch** (2) @(2096,540)<br>
'*Dynamic*'/\[15\] **Double Branch** (2) `out.flow#0` "Yes" -\> \[28\] **Settle Stage** (77) `in.flow#0`<br>
'*Dynamic*'/\[15\] **Double Branch** (2) `out.flow#1` "No" -\> \[29\] **Double Branch** (2) `in.flow#0`<br>
'*Dynamic*'/\[15\] **Double Branch** (2) `in#0` "Condition" \<- \[16\] **Equal** (14) `out#0` "Result" : *Bol*<br>
'*Dynamic*'/\[16\] **Equal** (14) @(2128,842)<br>
'*Dynamic*'/\[16\] **Equal** (14) `in#0` "Input 1" \<- \[17\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Dynamic*'/\[16\] **Equal** (14) `in#0` "Input 1" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[16\] **Equal** (14) `in#1` "Input 2" \<- \[18\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Dynamic*'/\[16\] **Equal** (14) `in#1` "Input 2" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1159.5,865)<br>
'*Dynamic*'/\[17\] **Get Local Variable** (18/2656) `in#0` "Initial Value" \<- \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" : *Str*<br>
'*Dynamic*'/\[17\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[17\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Dynamic*'/\[18\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1659.5,1100)<br>
'*Dynamic*'/\[18\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`name`' : *Str*<br>
'*Dynamic*'/\[18\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Dynamic*'/\[19\] **Double Branch** (2) @(2022.5,-473)<br>
'*Dynamic*'/\[19\] **Double Branch** (2) `out.flow#0` "Yes" -\> \[26\] **Settle Stage** (77) `in.flow#0`<br>
'*Dynamic*'/\[19\] **Double Branch** (2) `in#0` "Condition" \<- \[20\] **Equal** (14) `out#0` "Result" : *Bol*<br>
'*Dynamic*'/\[20\] **Equal** (14) @(2310.8333,-266.33334)<br>
'*Dynamic*'/\[20\] **Equal** (14) `in#0` "Input 1" \<- \[24\] **Create Composite Node** (1610612737) `out#0` "y" : *Str*<br>
'*Dynamic*'/\[20\] **Equal** (14) `in#0` "Input 1" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[20\] **Equal** (14) `in#1` "Input 2" \<- \[3\] **When Timer Is Triggered** (83) `out#2` "Timer Name" : *Str*<br>
'*Dynamic*'/\[20\] **Equal** (14) `in#1` "Input 2" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[21\] **Settle Stage** (77) @(1272.6666,-391.66666)<br>
'*Dynamic*'/\[22\] **Settle Stage** (77) @(1432.6666,170)<br>
'*Dynamic*'/\[23\] **Get Custom Variable** (50/51) variant=C\<T:Str\> @(1541,-91.666664)<br>
'*Dynamic*'/\[23\] **Get Custom Variable** (50/51) `in#0` "Target Entity" \<- \[3\] **When Timer Is Triggered** (83) `out#0` "Event Source Entity" : *Ety*<br>
'*Dynamic*'/\[23\] **Get Custom Variable** (50/51) `in#1` "Variable Name" = '`test`' : *Str*<br>
'*Dynamic*'/\[23\] **Get Custom Variable** (50/51) `out#0` "Variable Value" = '' : *Str*<br>
'*Dynamic*'/\[24\] **Create Composite Node** (1610612737) user=COMPOSITE @(2110.8333,37)<br>
'*Dynamic*'/\[24\] **Create Composite Node** (1610612737) `in#0` "x" \<- \[23\] **Get Custom Variable** (50/51) `out#0` "Variable Value" : *Str*<br>
'*Dynamic*'/\[26\] **Settle Stage** (77) @(2460.8333,-588)<br>
'*Dynamic*'/\[28\] **Settle Stage** (77) @(2457.5,378.66666)<br>
'*Dynamic*'/\[29\] **Double Branch** (2) @(2860.8333,622)<br>
'*Dynamic*'/\[29\] **Double Branch** (2) `in#0` "Condition" \<- \[30\] **Equal** (14) `out#0` "Result" : *Bol*<br>
'*Dynamic*'/\[30\] **Equal** (14) @(3040.8333,1015.3333)<br>
'*Dynamic*'/\[30\] **Equal** (14) `in#0` "Input 1" \<- \[31\] **Create Composite Node** (1610612737) `out#0` "y" : *Str*<br>
'*Dynamic*'/\[30\] **Equal** (14) `in#0` "Input 1" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[30\] **Equal** (14) `in#1` "Input 2" \<- \[17\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Dynamic*'/\[30\] **Equal** (14) `in#1` "Input 2" = '' : *Str* *(also wired)*<br>
'*Dynamic*'/\[31\] **Create Composite Node** (1610612737) user=COMPOSITE @(2820.8333,1435.3334)<br>
'*Dynamic*'/\[31\] **Create Composite Node** (1610612737) `in#0` "x" \<- \[35\] **Create Composite Node(1)** (1610612738) `out#0` "yy" : *Str*<br>
'*Dynamic*'/\[35\] **Create Composite Node(1)** (1610612738) user=COMPOSITE @(2337.5,1442)<br>
'*Dynamic*'/\[35\] **Create Composite Node(1)** (1610612738) `in#0` "yy" = '`gvar4`' : *Str*<br>
**GRAPH** '*Indirect*' ENTITY\_NODE\_GRAPH (guid 1073741827)<br>
'*Indirect*'/VAR **test2** : *Str* public=false = '`test4`'<br>
'*Indirect*'/\[1\] **Get Custom Variable** (50) @(-14,-200)<br>
'*Indirect*'/\[1\] **Get Custom Variable** (50) `in#0` "Target Entity" \<- \[10\] **Get Self Entity** (73) `out#0` "Self Entity" : *Ety*<br>
'*Indirect*'/\[1\] **Get Custom Variable** (50) `in#1` "Variable Name" \<- \[2\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Indirect*'/\[2\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-442,-186)<br>
'*Indirect*'/\[2\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`test1`' : *Str*<br>
'*Indirect*'/\[2\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Indirect*'/\[3\] **Get Node Graph Variable** (337) @(8,39)<br>
'*Indirect*'/\[3\] **Get Node Graph Variable** (337) `in#0` "Variable Name" \<- \[4\] **Create Composite Node** (1610612737) `out#0` "y" : *Str*<br>
'*Indirect*'/\[4\] **Create Composite Node** (1610612737) user=COMPOSITE @(-317,36)<br>
'*Indirect*'/\[4\] **Create Composite Node** (1610612737) `in#0` "x" = '`test2`' : *Str*<br>
'*Indirect*'/\[5\] **Get Current Global Timer Time** (310) @(555,89)<br>
'*Indirect*'/\[5\] **Get Current Global Timer Time** (310) `in#0` "Target Entity" \<- \[10\] **Get Self Entity** (73) `out#0` "Self Entity" : *Ety*<br>
'*Indirect*'/\[5\] **Get Current Global Timer Time** (310) `in#1` "Timer Name" \<- \[6\] **Create Composite Node(1)** (1610612738) `out#0` "yy" : *Str*<br>
'*Indirect*'/\[6\] **Create Composite Node(1)** (1610612738) user=COMPOSITE @(190,219)<br>
'*Indirect*'/\[6\] **Create Composite Node(1)** (1610612738) `in#0` "yy" \<- \[7\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Indirect*'/\[7\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-211.25,207)<br>
'*Indirect*'/\[7\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`test3`' : *Str*<br>
'*Indirect*'/\[7\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Indirect*'/\[9\] **Stop Timer** (82) @(812.5,347)<br>
'*Indirect*'/\[9\] **Stop Timer** (82) `in#0` "Target Entity" \<- \[10\] **Get Self Entity** (73) `out#0` "Self Entity" : *Ety*<br>
'*Indirect*'/\[9\] **Stop Timer** (82) `in#1` "Timer Name" \<- \[11\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Indirect*'/\[10\] **Get Self Entity** (73) @(1022.5,-0.5)<br>
'*Indirect*'/\[11\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(391.25,449.5)<br>
'*Indirect*'/\[11\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`test2`' : *Str*<br>
'*Indirect*'/\[11\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
**GRAPH** '*Static*' ENTITY\_NODE\_GRAPH (guid 1073741825)<br>
'*Static*'/VAR **name** : *Str* public=false = '`gvar3`'<br>
'*Static*'/\[1\] **When Custom Variable Changes** (36) @(-527,-416)<br>
'*Static*'/\[1\] **When Custom Variable Changes** (36) `out.flow#0` -\> \[5\] **Multiple Branches** (3/4) `in.flow#0`<br>
'*Static*'/\[1\] **When Custom Variable Changes** (36) `out#3` "Pre-Change Value" = 0 : *Int*<br>
'*Static*'/\[1\] **When Custom Variable Changes** (36) `out#4` "Post-Change Value" = 0 : *Int*<br>
'*Static*'/\[2\] **When Node Graph Variable Changes** (351/356) variant=C\<T:Str\> @(-540,117)<br>
'*Static*'/\[2\] **When Node Graph Variable Changes** (351/356) `out.flow#0` -\> \[8\] **Double Branch** (2) `in.flow#0`<br>
'*Static*'/\[2\] **When Node Graph Variable Changes** (351/356) `out#3` "Pre-Change Value" = '' : *Str*<br>
'*Static*'/\[2\] **When Node Graph Variable Changes** (351/356) `out#4` "Post-Change Value" = '' : *Str*<br>
'*Static*'/\[3\] **When Timer Is Triggered** (83) @(1586,-498)<br>
'*Static*'/\[3\] **When Timer Is Triggered** (83) `out.flow#0` -\> \[19\] **Double Branch** (2) `in.flow#0`<br>
'*Static*'/\[4\] **When Global Timer Is Triggered** (315) @(1037.3334,-25.666666)<br>
'*Static*'/\[5\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(-44,-414)<br>
'*Static*'/\[5\] **Multiple Branches** (3/4) `out.flow#0` "Default" -\> \[7\] **Multiple Branches** (3/4) `in.flow#0`<br>
'*Static*'/\[5\] **Multiple Branches** (3/4) `out.flow#2` "var2" -\> \[6\] **Settle Stage** (77) `in.flow#0`<br>
'*Static*'/\[5\] **Multiple Branches** (3/4) `in#0` "Control Expression" \<- \[1\] **When Custom Variable Changes** (36) `out#2` "Variable Name" : *Str*<br>
'*Static*'/\[5\] **Multiple Branches** (3/4) `in#0` "Control Expression" = '' : *Str* *(also wired)*<br>
'*Static*'/\[6\] **Settle Stage** (77) @(508,-198)<br>
'*Static*'/\[7\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(756,-530)<br>
'*Static*'/\[7\] **Multiple Branches** (3/4) `in#0` "Control Expression" \<- \[1\] **When Custom Variable Changes** (36) `out#2` "Variable Name" : *Str*<br>
'*Static*'/\[7\] **Multiple Branches** (3/4) `in#0` "Control Expression" = '' : *Str* *(also wired)*<br>
'*Static*'/\[8\] **Double Branch** (2) @(0,112)<br>
'*Static*'/\[8\] **Double Branch** (2) `out.flow#0` "Yes" -\> \[10\] **Settle Stage** (77) `in.flow#0`<br>
'*Static*'/\[8\] **Double Branch** (2) `out.flow#1` "No" -\> \[11\] **Double Branch** (2) `in.flow#0`<br>
'*Static*'/\[8\] **Double Branch** (2) `in#0` "Condition" \<- \[9\] **Equal** (14) `out#0` "Result" : *Bol*<br>
'*Static*'/\[9\] **Equal** (14) @(-78,446)<br>
'*Static*'/\[9\] **Equal** (14) `in#0` "Input 1" \<- \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" : *Str*<br>
'*Static*'/\[9\] **Equal** (14) `in#0` "Input 1" = '' : *Str* *(also wired)*<br>
'*Static*'/\[9\] **Equal** (14) `in#1` "Input 2" = '`gvar1`' : *Str*<br>
'*Static*'/\[10\] **Settle Stage** (77) @(402,32)<br>
'*Static*'/\[11\] **Double Branch** (2) @(646,258)<br>
'*Static*'/\[11\] **Double Branch** (2) `out.flow#1` "No" -\> \[14\] **Multiple Branches** (3/4) `in.flow#0`<br>
'*Static*'/\[11\] **Double Branch** (2) `in#0` "Condition" \<- \[12\] **Equal** (14) `out#0` "Result" : *Bol*<br>
'*Static*'/\[12\] **Equal** (14) @(658,544)<br>
'*Static*'/\[12\] **Equal** (14) `in#0` "Input 1" \<- \[13\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Static*'/\[12\] **Equal** (14) `in#0` "Input 1" = '' : *Str* *(also wired)*<br>
'*Static*'/\[12\] **Equal** (14) `in#1` "Input 2" \<- \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" : *Str*<br>
'*Static*'/\[12\] **Equal** (14) `in#1` "Input 2" = '' : *Str* *(also wired)*<br>
'*Static*'/\[13\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(222,756)<br>
'*Static*'/\[13\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`gvar1`' : *Str*<br>
'*Static*'/\[13\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Static*'/\[14\] **Multiple Branches** (3/4) variant=C\<T:Str\> @(1414,504)<br>
'*Static*'/\[14\] **Multiple Branches** (3/4) `out.flow#0` "Default" -\> \[15\] **Double Branch** (2) `in.flow#0`<br>
'*Static*'/\[14\] **Multiple Branches** (3/4) `in#0` "Control Expression" \<- \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" : *Str*<br>
'*Static*'/\[14\] **Multiple Branches** (3/4) `in#0` "Control Expression" = '' : *Str* *(also wired)*<br>
'*Static*'/\[15\] **Double Branch** (2) @(2096,540)<br>
'*Static*'/\[15\] **Double Branch** (2) `out.flow#0` "Yes" -\> \[28\] **Settle Stage** (77) `in.flow#0`<br>
'*Static*'/\[15\] **Double Branch** (2) `out.flow#1` "No" -\> \[29\] **Double Branch** (2) `in.flow#0`<br>
'*Static*'/\[15\] **Double Branch** (2) `in#0` "Condition" \<- \[16\] **Equal** (14) `out#0` "Result" : *Bol*<br>
'*Static*'/\[16\] **Equal** (14) @(2128,842)<br>
'*Static*'/\[16\] **Equal** (14) `in#0` "Input 1" \<- \[17\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Static*'/\[16\] **Equal** (14) `in#0` "Input 1" = '' : *Str* *(also wired)*<br>
'*Static*'/\[16\] **Equal** (14) `in#1` "Input 2" \<- \[18\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" : *Str*<br>
'*Static*'/\[16\] **Equal** (14) `in#1` "Input 2" = '' : *Str* *(also wired)*<br>
'*Static*'/\[17\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1159.5,865)<br>
'*Static*'/\[17\] **Get Local Variable** (18/2656) `in#0` "Initial Value" \<- \[2\] **When Node Graph Variable Changes** (351/356) `out#2` "Variable Name" : *Str*<br>
'*Static*'/\[17\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str* *(also wired)*<br>
'*Static*'/\[17\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Static*'/\[18\] **Get Node Graph Variable** (337/342) variant=C\<T:Str\> @(1659.5,1100)<br>
'*Static*'/\[18\] **Get Node Graph Variable** (337/342) `in#0` "Variable Name" = '`name`' : *Str*<br>
'*Static*'/\[18\] **Get Node Graph Variable** (337/342) `out#0` "Variable Value" = '' : *Str*<br>
'*Static*'/\[19\] **Double Branch** (2) @(2022.5,-473)<br>
'*Static*'/\[19\] **Double Branch** (2) `out.flow#0` "Yes" -\> \[26\] **Settle Stage** (77) `in.flow#0`<br>
'*Static*'/\[19\] **Double Branch** (2) `in#0` "Condition" \<- \[20\] **Equal** (14) `out#0` "Result" : *Bol*<br>
'*Static*'/\[20\] **Equal** (14) @(2310.8333,-266.33334)<br>
'*Static*'/\[20\] **Equal** (14) `in#0` "Input 1" \<- \[24\] **Create Composite Node** (1610612737) `out#0` "y" : *Str*<br>
'*Static*'/\[20\] **Equal** (14) `in#0` "Input 1" = '' : *Str* *(also wired)*<br>
'*Static*'/\[20\] **Equal** (14) `in#1` "Input 2" \<- \[3\] **When Timer Is Triggered** (83) `out#2` "Timer Name" : *Str*<br>
'*Static*'/\[20\] **Equal** (14) `in#1` "Input 2" = '' : *Str* *(also wired)*<br>
'*Static*'/\[24\] **Create Composite Node** (1610612737) user=COMPOSITE @(2110.8333,37)<br>
'*Static*'/\[24\] **Create Composite Node** (1610612737) `in#0` "x" \<- \[25\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Static*'/\[25\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1635.8334,27)<br>
'*Static*'/\[25\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '`tm`' : *Str*<br>
'*Static*'/\[25\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'*Static*'/\[26\] **Settle Stage** (77) @(2460.8333,-588)<br>
'*Static*'/\[28\] **Settle Stage** (77) @(2457.5,378.66666)<br>
'*Static*'/\[29\] **Double Branch** (2) @(2860.8333,622)<br>
'*Static*'/\[29\] **Double Branch** (2) `in#0` "Condition" \<- \[30\] **Equal** (14) `out#0` "Result" : *Bol*<br>
'*Static*'/\[30\] **Equal** (14) @(3040.8333,1015.3333)<br>
'*Static*'/\[30\] **Equal** (14) `in#0` "Input 1" \<- \[31\] **Create Composite Node** (1610612737) `out#0` "y" : *Str*<br>
'*Static*'/\[30\] **Equal** (14) `in#0` "Input 1" = '' : *Str* *(also wired)*<br>
'*Static*'/\[30\] **Equal** (14) `in#1` "Input 2" \<- \[17\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'*Static*'/\[30\] **Equal** (14) `in#1` "Input 2" = '' : *Str* *(also wired)*<br>
'*Static*'/\[31\] **Create Composite Node** (1610612737) user=COMPOSITE @(2820.8333,1435.3334)<br>
'*Static*'/\[31\] **Create Composite Node** (1610612737) `in#0` "x" \<- \[35\] **Create Composite Node(1)** (1610612738) `out#0` "yy" : *Str*<br>
'*Static*'/\[35\] **Create Composite Node(1)** (1610612738) user=COMPOSITE @(2337.5,1442)<br>
'*Static*'/\[35\] **Create Composite Node(1)** (1610612738) `in#0` "yy" = '`gvar4`' : *Str*<br>
**GRAPH** '<u>\<composite\></u>*Create Composite Node*' ENTITY\_NODE\_GRAPH (guid 1610612737, decl 1610612737) role=dependency<br>
'<u>\<composite\></u>*Create Composite Node*'/PORTMAP `ext.in#0` "x" -\> \[1\] **Get Local Variable** (18/2656) `in#0` "Initial Value"<br>
'<u>\<composite\></u>*Create Composite Node*'/PORTMAP `ext.out#0` "y" -\> \[21\] **Get Local Variable** (18/2656) `out#1` "Value"<br>
'<u>\<composite\></u>*Create Composite Node*'/\[1\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(-27,-189)<br>
'<u>\<composite\></u>*Create Composite Node*'/\[1\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str*<br>
'<u>\<composite\></u>*Create Composite Node*'/\[1\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
'<u>\<composite\></u>*Create Composite Node*'/\[21\] **Get Local Variable** (18/2656) variant=C\<T:Str\> @(1,5)<br>
'<u>\<composite\></u>*Create Composite Node*'/\[21\] **Get Local Variable** (18/2656) `in#0` "Initial Value" \<- \[1\] **Get Local Variable** (18/2656) `out#1` "Value" : *Str*<br>
'<u>\<composite\></u>*Create Composite Node*'/\[21\] **Get Local Variable** (18/2656) `in#0` "Initial Value" = '' : *Str* *(also wired)*<br>
'<u>\<composite\></u>*Create Composite Node*'/\[21\] **Get Local Variable** (18/2656) `out#1` "Value" = '' : *Str*<br>
**GRAPH** '<u>\<composite\></u>*Create Composite Node(1)*' ENTITY\_NODE\_GRAPH (guid 1610612738, decl 1610612738) role=dependency<br>
'<u>\<composite\></u>*Create Composite Node(1)*'/PORTMAP `ext.in#0` "yy" -\> \[32\] **Create Composite Node** (1610612737) `in#0` "x"<br>
'<u>\<composite\></u>*Create Composite Node(1)*'/PORTMAP `ext.out#0` "yy" -\> \[32\] **Create Composite Node** (1610612737) `out#0` "y"<br>
'<u>\<composite\></u>*Create Composite Node(1)*'/\[32\] **Create Composite Node** (1610612737) user=COMPOSITE @(0,0)
