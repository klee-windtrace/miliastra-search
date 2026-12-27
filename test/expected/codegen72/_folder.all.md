# INFO

## FILE `codetest_3.gia`

format&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;gia<br>
detected\_by&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;header<br>
file\_size&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;11438<br>
container\_file\_type&nbsp;&nbsp;&nbsp;&nbsp;gia<br>
engine\_version&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;7.2.0<br>
mode&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;beyond<br>
export\_name&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;codetest\_3.gia<br>
node\_db\_version&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;7.3.0<br>
resources&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;10<br>
primary&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;7<br>
dependencies&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;3<br>
graphs&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;7<br>
nodes&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;46<br>
composite\_bodies&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;3<br>
declarations&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;3<br>
structs&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0<br>
mounts&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;0<br>
unresolved\_node\_types&nbsp;&nbsp;0<br>
CLASS ENTITY\_NODE\_GRAPH class=9 count=7 size=10.32 kb (92.40%)<br>
CLASS COMPOSITE\_NODE\_DECL class=12 count=3 size=0.77 kb (6.90%)

---

# DUMP

**GRAPH** '*Composite with event*' ENTITY\_NODE\_GRAPH class=9 guid='`1073741827`' kind=21001 service=20000 nodes=9<br>
**GRAPH** '*Cycle with no entry*' ENTITY\_NODE\_GRAPH class=9 guid='`1073741826`' kind=21001 service=20000 nodes=12<br>
**GRAPH** '*Dead composite*' ENTITY\_NODE\_GRAPH class=9 guid='`1073741825`' kind=21001 service=20000 nodes=10<br>
**GRAPH** '*Nested event*' ENTITY\_NODE\_GRAPH class=9 guid='`1073741828`' kind=21001 service=20000 nodes=4<br>
**GRAPH** '<u>\<composite\></u>*Naive execution delay*' ENTITY\_NODE\_GRAPH class=9 guid='`1610612738`' kind=21002 service=20000 nodes=6 role=dependency decl='`1610612738`'<br>
**GRAPH** '<u>\<composite\></u>*Test Delay Print*' ENTITY\_NODE\_GRAPH class=9 guid='`1610612739`' kind=21002 service=20000 nodes=3 role=dependency decl='`1610612739`'<br>
**GRAPH** '<u>\<composite\></u>*Wrapped (Custom Variable)*' ENTITY\_NODE\_GRAPH class=9 guid='`1610612737`' kind=21002 service=20000 nodes=2 role=dependency decl='`1610612737`'

---

# REFS

`composite`&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "**Naive execution delay**"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **5** call: \['*Composite with event*'; '<u>\<composite\></u>*Test Delay Print*'\]<br>
`composite`&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "**Test Delay Print**"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **3** call: \['*Nested event*'\]<br>
`composite`&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "**Wrapped (Custom Variable)**"&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **10** call: \['*Composite with event*'; '*Cycle with no entry*'; '*Dead composite*'\]<br>
`custom_variable`  "**\<dynamic\>**" (*Int*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** get: \['*Dead composite*'\], **1** set: \['*Dead composite*'\]<br>
`custom_variable`  "**1**" (*Int*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** get: \['*Dead composite*'\], **1** set: \['*Dead composite*'\]<br>
`custom_variable`  "**2**" (*Int*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** get: \['*Dead composite*'\], **1** set: \['*Dead composite*'\]<br>
`custom_variable`  "**4**" (*Int*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** get: \['*Dead composite*'\], **1** set: \['*Dead composite*'\]<br>
`custom_variable`  "**5**" (*Int*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** get: \['*Dead composite*'\], **1** set: \['*Dead composite*'\]<br>
`custom_variable`  "**A**" (*Int*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** get: \['*Cycle with no entry*'\], **0** set: \[\], **1** trigger: \['*Cycle with no entry*'\]<br>
`custom_variable`  "**B**" (*Int*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** get: \['*Cycle with no entry*'\], **0** set: \[\], **1** trigger: \['*Cycle with no entry*'\]<br>
`custom_variable`  "**X**" (*Int*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** get: \['*Composite with event*'\], **0** set: \[\], **1** trigger: \['*Composite with event*'\]<br>
`custom_variable`  "**Y**" (*Int*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** get: \['*Composite with event*'\], **0** set: \[\], **1** trigger: \['*Composite with event*'\]<br>
`custom_variable`  "**Z**" (*Int*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** get: \['*Composite with event*'\], **0** set: \[\], **1** trigger: \['*Composite with event*'\]<br>
`timer`&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "**1**" (*onetime*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** start: \['*Composite with event*'\], **0** stop: \[\], **1** listen: \['*Composite with event*'\]<br>
`timer`&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "**2**" (*onetime*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** start: \['*Composite with event*'\], **0** stop: \[\], **1** listen: \['*Composite with event*'\]<br>
`timer`&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "**3**" (*onetime*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** start: \['*Composite with event*'\], **0** stop: \[\], **1** listen: \['*Composite with event*'\]<br>
`timer`&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "**4**" (*onetime*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **1** start: \['*Composite with event*'\], **0** stop: \[\], **1** listen: \['*Composite with event*'\]<br>
`timer`&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; "**Delay**" (*onetime*)&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **3** start: \['*Nested event*'\], **0** stop: \[\], **3** listen: \['*Nested event*'\]

---

# CALLS

## signal calls

(none)

## composite calls

**Naive execution delay**\<"1"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Composite with event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0007  in(0) \<= When\_Entity\_Is\_Created\$0008; Delay = 1.00; Timer\_Name = "`1`"&nbsp;&nbsp;out(0) =\> '*Wrapped (Custom Variable)*'\<"X"\>\$0018<br>
**Naive execution delay**\<"2"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Composite with event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0010  in(0) \<= '*Wrapped (Custom Variable)*'\<"Y"\>\$0019; Delay = 2.00; Timer\_Name = "`2`"&nbsp;&nbsp;out(0) =\> *void*<br>
**Naive execution delay**\<"3"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Composite with event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0012  in(0) \<= Double\_Branch\$0013 out(Yes); Delay = 3.00; Timer\_Name = "`3`"&nbsp;&nbsp;out(0) =\> '*Wrapped (Custom Variable)*'\<"Z"\>\$0020<br>
**Naive execution delay**\<"4"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Composite with event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0021  in(0) \<= *void*; Delay = 4.00; Timer\_Name = "`4`"&nbsp;&nbsp;out(0) =\> *void*<br>
**Naive execution delay**\<"Delay"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Test Delay Print*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  in(0) \<= Print\_String\$0004; Delay \<= In.Delay; Timer\_Name = "`Delay`"&nbsp;&nbsp;out(0) =\> Print\_String\$0003<br>
**Test Delay Print**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Nested event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  in(0) \<= *void*; Delay = 1.00&nbsp;&nbsp;out(0) =\> *void*<br>
**Test Delay Print**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Nested event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0008  in(0) \<= When\_Entity\_Is\_Created\$0007; Delay = 2.00&nbsp;&nbsp;out(0) =\> '*Test Delay Print*'\$0009<br>
**Test Delay Print**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Nested event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0009  in(0) \<= '*Test Delay Print*'\$0008; Delay = 3.00&nbsp;&nbsp;out(0) =\> *void*<br>
**Wrapped (Custom Variable)**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Dead composite*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0009  in(0) \<= *void*; Target\_Entity \<= When\_Entity\_Is\_Created\$0004.Event\_Source\_Entity; Variable\_Name \<= Data\_Type\_Conversion\$0007; Variable\_Value = 3; Trigger\_Event = false&nbsp;&nbsp;out(0) =\> *void*; dropped: Variable\_Value<br>
**Wrapped (Custom Variable)**\<"1"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Dead composite*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  in(0) \<= When\_Entity\_Is\_Created\$0004; Target\_Entity = null (default); Variable\_Name = "`1`"; Variable\_Value = 1; Trigger\_Event = false&nbsp;&nbsp;out(0) =\> Print\_String\$0006; dropped: Variable\_Value<br>
**Wrapped (Custom Variable)**\<"2"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Dead composite*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0008  in(0) \<= *void*; Target\_Entity = null (default); Variable\_Name = "`2`"; Variable\_Value = 2; Trigger\_Event = false&nbsp;&nbsp;out(0) =\> *void*; used: Variable\_Value<br>
**Wrapped (Custom Variable)**\<"4"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Dead composite*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0010  in(0) \<= *void*; Target\_Entity = null (default); Variable\_Name = "`4`"; Variable\_Value = 4; Trigger\_Event = false&nbsp;&nbsp;out(0) =\> *void*; dropped: Variable\_Value<br>
**Wrapped (Custom Variable)**\<"5"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Dead composite*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0013  in(0) \<= Print\_String\$0011; Target\_Entity = null (default); Variable\_Name = "`5`"; Variable\_Value = 5; Trigger\_Event = false&nbsp;&nbsp;out(0) =\> Print\_String\$0014; dropped: Variable\_Value<br>
**Wrapped (Custom Variable)**\<"A"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  in(0) \<= Finite\_Loop\$0003 out(Loop\_Body); Target\_Entity = null (default); Variable\_Name = "`A`"; Variable\_Value \<= Finite\_Loop\$0003; Trigger\_Event = true&nbsp;&nbsp;out(0) =\> Multiple\_Branches\$0004; used: Variable\_Value<br>
**Wrapped (Custom Variable)**\<"B"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0017  in(0) \<= Finite\_Loop\$0016 out(Loop\_Body); Target\_Entity = null (default); Variable\_Name = "`B`"; Variable\_Value \<= Finite\_Loop\$0016; Trigger\_Event = true&nbsp;&nbsp;out(0) =\> Multiple\_Branches\$0015; used: Variable\_Value<br>
**Wrapped (Custom Variable)**\<"X"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Composite with event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0018  in(0) \<= '*Naive execution delay*'\<"1"\>\$0007; Target\_Entity = null (default); Variable\_Name = "`X`"; Variable\_Value = 0; Trigger\_Event = true&nbsp;&nbsp;out(0) =\> *void*; dropped: Variable\_Value<br>
**Wrapped (Custom Variable)**\<"Y"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Composite with event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0019  in(0) \<= *void*; Target\_Entity = null (default); Variable\_Name = "`Y`"; Variable\_Value = 0; Trigger\_Event = true&nbsp;&nbsp;out(0) =\> '*Naive execution delay*'\<"2"\>\$0010; dropped: Variable\_Value<br>
**Wrapped (Custom Variable)**\<"Z"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Composite with event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0020  in(0) \<= '*Naive execution delay*'\<"3"\>\$0012, Double\_Branch\$0013 out(No); Target\_Entity = null (default); Variable\_Name = "`Z`"; Variable\_Value = 0; Trigger\_Event = true&nbsp;&nbsp;out(0) =\> *void*; dropped: Variable\_Value

## event nodes

**When\_Entity\_Is\_Created**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Composite with event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0008  out(0) =\> '*Naive execution delay*'\<"1"\>\$0007; dropped: Event\_Source\_Entity, Event\_Source\_GUID<br>
**When\_Entity\_Is\_Created**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  out(0) =\> Finite\_Loop\$0003 in(0); dropped: Event\_Source\_Entity, Event\_Source\_GUID<br>
**When\_Entity\_Is\_Created**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Dead composite*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  out(0) =\> '*Wrapped (Custom Variable)*'\<"1"\>\$0003; used: Event\_Source\_Entity; dropped: Event\_Source\_GUID<br>
**When\_Entity\_Is\_Created**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Nested event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0007  out(0) =\> '*Test Delay Print*'\$0008; dropped: Event\_Source\_Entity, Event\_Source\_GUID<br>
**When\_Timer\_Is\_Triggered**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Naive execution delay*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  out(0) =\> Double\_Branch\$0002; used: Timer\_Name; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Timer\_Sequence\_ID, Number\_of\_Loops, context\_GUID

## execution node calls

**Break\_Loop**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  in(0) \<= Multiple\_Branches\$0004 out(3)&nbsp;&nbsp;out(0) =\> Finite\_Loop\$0003 in(Break\_Loop)<br>
**Break\_Loop**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0014  in(0) \<= Multiple\_Branches\$0015 out(3)&nbsp;&nbsp;out(0) =\> Finite\_Loop\$0016 in(Break\_Loop)<br>
**Clear\_List**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0007  in(0) \<= *void*; List = undefined (default)&nbsp;&nbsp;out(0) =\> Finite\_Loop\$0016 in(0)<br>
**Double\_Branch**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Composite with event*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0013  in(0) \<= *void*; Condition = true&nbsp;&nbsp;out(Yes) =\> '*Naive execution delay*'\<"3"\>\$0012; out(No) =\> '*Wrapped (Custom Variable)*'\<"Z"\>\$0020<br>
**Double\_Branch**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Naive execution delay*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  in(0) \<= When\_Timer\_Is\_Triggered\$0001; Condition \<= Equal\$0003&nbsp;&nbsp;out(Yes) =\> exit(0); out(No) =\> *void*<br>
**Finite\_Loop**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  in(0) \<= When\_Entity\_Is\_Created\$0001; in(Break\_Loop) \<= Break\_Loop\$0005; Loop\_Start\_Value = 1; Loop\_Termination\_Value = 5&nbsp;&nbsp;out(Loop\_Body) =\> '*Wrapped (Custom Variable)*'\<"A"\>\$0002; out(Loop\_Complete) =\> Settle\_Stage\$0006; used: Current\_Loop\_Value<br>
**Finite\_Loop**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0016  in(0) \<= Clear\_List\$0007; in(Break\_Loop) \<= Break\_Loop\$0014; Loop\_Start\_Value = 1; Loop\_Termination\_Value = 5&nbsp;&nbsp;out(Loop\_Body) =\> '*Wrapped (Custom Variable)*'\<"B"\>\$0017; out(Loop\_Complete) =\> Settle\_Stage\$0013; used: Current\_Loop\_Value<br>
**Multiple\_Branches**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  in(0) \<= '*Wrapped (Custom Variable)*'\<"A"\>\$0002; Control\_Expression \<= '*Wrapped (Custom Variable)*'\<"A"\>\$0002&nbsp;&nbsp;out(Default) =\> *void*; out(3) =\> Break\_Loop\$0005<br>
**Multiple\_Branches**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0015  in(0) \<= '*Wrapped (Custom Variable)*'\<"B"\>\$0017; Control\_Expression \<= '*Wrapped (Custom Variable)*'\<"B"\>\$0017&nbsp;&nbsp;out(Default) =\> *void*; out(3) =\> Break\_Loop\$0014<br>
**Print\_String**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Dead composite*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  in(0) \<= '*Wrapped (Custom Variable)*'\<"1"\>\$0003; String \<= Data\_Type\_Conversion\$0007&nbsp;&nbsp;out(0) =\> *void*<br>
**Print\_String**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Dead composite*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0011  in(0) \<= *void*; String = "" (default)&nbsp;&nbsp;out(0) =\> '*Wrapped (Custom Variable)*'\<"5"\>\$0013<br>
**Print\_String**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Dead composite*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0014  in(0) \<= '*Wrapped (Custom Variable)*'\<"5"\>\$0013; String = "" (default)&nbsp;&nbsp;out(0) =\> *void*<br>
**Print\_String**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Test Delay Print*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  in(0) \<= '*Naive execution delay*'\<"Delay"\>\$0002; String = "`Two`"&nbsp;&nbsp;out(0) =\> exit(0)<br>
**Print\_String**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Test Delay Print*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  in(0) \<= entry(0); String = "`One`"&nbsp;&nbsp;out(0) =\> '*Naive execution delay*'\<"Delay"\>\$0002<br>
**Set\_Custom\_Variable**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Wrapped (Custom Variable)*'&nbsp;&nbsp; \$0001  in(0) \<= entry(0); Target\_Entity \<= In.Target\_Entity; Variable\_Name \<= In.Variable\_Name; Variable\_Value \<= In.Variable\_Value; Trigger\_Event \<= In.Trigger\_Event&nbsp;&nbsp;out(0) =\> exit(0)<br>
**Settle\_Stage**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  in(0) \<= Finite\_Loop\$0003 out(Loop\_Complete); Success = false (default)&nbsp;&nbsp;out(0) =\> *void*<br>
**Settle\_Stage**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Cycle with no entry*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0013  in(0) \<= Finite\_Loop\$0016 out(Loop\_Complete); Success = false (default)&nbsp;&nbsp;out(0) =\> *void*<br>
**Start\_Timer**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Naive execution delay*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  in(0) \<= entry(0); Target\_Entity \<= Get\_Self\_Entity\$0006; Timer\_Name \<= In.Timer\_Name; Loop = false; Timer\_Sequence \<= Assembly\_List\$0005&nbsp;&nbsp;out(0) =\> *void*

## data node reads

**Assembly\_List**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Naive execution delay*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  \_0 \<= In.Delay&nbsp;&nbsp;used: List<br>
**Data\_Type\_Conversion**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Dead composite*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0007  Input \<= '*Wrapped (Custom Variable)*'\<"2"\>\$0008&nbsp;&nbsp;used: Output<br>
**Equal**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Naive execution delay*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  Input\_1 \<= When\_Timer\_Is\_Triggered\$0001.Timer\_Name; Input\_2 \<= In.Timer\_Name&nbsp;&nbsp;used: Result<br>
**Get\_Custom\_Variable**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Wrapped (Custom Variable)*'&nbsp;&nbsp; \$0002  Target\_Entity \<= In.Target\_Entity; Variable\_Name \<= In.Variable\_Name&nbsp;&nbsp;used: Variable\_Value<br>
**Get\_Self\_Entity**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Naive execution delay*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  &nbsp;&nbsp;used: Self\_Entity

---

# WARNS

## findings

*INFO*  dynamic-reference: \[1\] **Set Custom Variable** `in#1` "Variable Name" in graph '*Dead composite*': name is computed at runtime (Data Type Conversion output "Output" is computed at runtime); cannot be resolved statically<br>
*INFO*  dynamic-reference: \[2\] **Get Custom Variable** `in#1` "Variable Name" in graph '*Dead composite*': name is computed at runtime (Data Type Conversion output "Output" is computed at runtime); cannot be resolved statically

---

## unused resources

ENTITY\_NODE\_GRAPH guid='`1073741827`' '*Composite with event*'<br>
ENTITY\_NODE\_GRAPH guid='`1073741826`' '*Cycle with no entry*'<br>
ENTITY\_NODE\_GRAPH guid='`1073741825`' '*Dead composite*'<br>
ENTITY\_NODE\_GRAPH guid='`1073741828`' '*Nested event*'

---

## limits

composites: 3/1000 declared

---

## top graphs by node count:

'*Composite with event*': 39/3000 nodes<br>
'*Nested event*': 31/3000 nodes<br>
'*Dead composite*': 20/3000 nodes<br>
'*Cycle with no entry*': 16/3000 nodes
