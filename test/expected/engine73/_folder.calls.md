# FILE `classic_normal.gil`

## signal calls

(none)

## composite calls

(none)

## event nodes

(none)

## execution node calls

(none)

## data node reads

(none)

# FILE `nested_signals.gia`

## signal calls

send&nbsp;&nbsp; **S\_Inner**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*' *\[inlined via* '*Outer*' -\> '*Double*' -\> '*Wrap*'*\]* \$0004\$0019\$0002\$0002 Int2 = 0 (default); Str2 = "" (default); Cred2 = undefined (default); Bool = true<br>
send&nbsp;&nbsp; **S\_Inner**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*' *\[inlined via* '*Outer*'*\]*&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004\$0020 Int2 \<= Get\_Local\_Variable\$0004\$0001.Value; Str2 = "" (default); Cred2 = undefined (default); Bool = false<br>
send&nbsp;&nbsp; **S\_Inner**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*' *\[inlined via* '*Outer*' -\> '*Wrap*'*\]*  \$0004\$0022\$0002 Int2 = 0 (default); Str2 \<= Monitor\_Signal\<"S\_Outer"\>\$0004\$0021.Str; Cred2 = undefined (default); Bool = true<br>
send&nbsp;&nbsp; **S\_Inner**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*' *\[inlined via* '*Outer*' -\> '*Double*' -\> '*Wrap*'*\]* \$0005\$0019\$0002\$0002 Int2 = 0 (default); Str2 = "" (default); Cred2 = undefined (default); Bool = true<br>
send&nbsp;&nbsp; **S\_Inner**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*' *\[inlined via* '*Outer*'*\]*&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005\$0020 Int2 \<= Get\_Local\_Variable\$0005\$0001.Value; Str2 \<= '*Outer*'\$0004.Str; Cred2 \<= '*Outer*'\$0004.Value; Bool = false<br>
send&nbsp;&nbsp; **S\_Inner**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*' *\[inlined via* '*Outer*' -\> '*Wrap*'*\]*  \$0005\$0022\$0002 Int2 \<= '*Outer*'\$0004.Int; Str2 \<= Monitor\_Signal\<"S\_Outer"\>\$0005\$0021.Str; Cred2 = undefined (default); Bool = true<br>
send&nbsp;&nbsp; **S\_Inner**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '*Graph*' *\[inlined via* '*Unused*'*\]*&nbsp;&nbsp;&nbsp; \$0013\$0010 Int2 = 0 (default); Str2 = "" (default); Cred2 = undefined (default); Bool = false (default)<br>
listen **S\_Inner**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*' *\[inlined via* '*Unused*'*\]*&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0013\$0007 dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Int2, Str2, Cred2, Bool<br>
send&nbsp;&nbsp; **S\_Outer**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*' *\[inlined via* '*Outer*' -\> '*Double*'*\]* \$0004\$0019\$0001 Int \<= Get\_Local\_Variable\$0004\$0001.Value; Str = "" (default); Cred \<= '*Wrap*'\$0004\$0022; Bool = false (default)<br>
send&nbsp;&nbsp; **S\_Outer**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*' *\[inlined via* '*Outer*' -\> '*Double*'*\]* \$0005\$0019\$0001 Int \<= Get\_Local\_Variable\$0005\$0001.Value; Str = "" (default); Cred \<= '*Wrap*'\$0005\$0022; Bool = false (default)<br>
listen **S\_Outer**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*' *\[inlined via* '*Outer*'*\]*&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004\$0021 used: Int, Str; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Cred, Bool<br>
listen **S\_Outer**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*' *\[inlined via* '*Outer*'*\]*&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005\$0021 used: Int, Str; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Cred, Bool

## composite calls

**Double**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Outer*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0019  in(0) \<= Send\_Signal\<"S\_Inner"\>\$0020, '*Wrap*'\$0022; Cred \<= '*Wrap*'\$0022; Str = "" (default); Str2 = "" (default); Int \<= Get\_Local\_Variable\$0001.Value&nbsp;&nbsp;used: Value<br>
**Outer**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  in(0) \<= When\_Entity\_Is\_Created\$0003; Str2 = "" (default); Cred2 = undefined (default); Int2 = 0 (default)&nbsp;&nbsp;out(0) =\> *void*; out(1) =\> *void*; used: Int, Str, Value; dropped: Cred<br>
**Outer**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  in(0) \<= *void*; Str2 \<= '*Outer*'\$0004.Str; Cred2 \<= '*Outer*'\$0004.Value; Int2 \<= '*Outer*'\$0004.Int&nbsp;&nbsp;out(0) =\> *void*; out(1) =\> *void*; dropped: Int, Cred, Str, Value<br>
**Unused**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0013<br>
**Wrap**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Double*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  in(0) \<= Send\_Signal\<"S\_Outer"\>\$0001; Int2 = 0 (default); Str2 \<= In.Str2; Cred2 = undefined (default)&nbsp;&nbsp;out(0) =\> *void*; used: Value<br>
**Wrap**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Outer*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0022  in(0) \<= Send\_Signal\<"S\_Inner"\>\$0020; Int2 \<= In.Int2; Str2 \<= Monitor\_Signal\<"S\_Outer"\>\$0021.Str; Cred2 = undefined (default)&nbsp;&nbsp;out(0) =\> '*Double*'\$0019, exit(1); used: Value

## event nodes

**Monitor\_Signal**\<"S\_Inner"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Unused*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0007  out(0) =\> *void*; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Int2, Str2, Cred2, Bool<br>
**Monitor\_Signal**\<"S\_Outer"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Outer*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0021  out(0) =\> Print\_String\$0004, Send\_Signal\<"S\_Inner"\>\$0020, exit(0); used: Int, Str, Cred; dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Bool<br>
**When\_Entity\_Is\_Created**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  out(0) =\> '*Outer*'\$0004; dropped: Event\_Source\_Entity, Event\_Source\_GUID

## execution node calls

**Print\_String**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Outer*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  in(0) \<= Monitor\_Signal\<"S\_Outer"\>\$0021, entry(0); String \<= Monitor\_Signal\<"S\_Outer"\>\$0021.Str&nbsp;&nbsp;out(0) =\> Send\_Signal\<"S\_Inner"\>\$0020<br>
**Send\_Signal**\<"S\_Inner"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Outer*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0020  in(0) \<= Print\_String\$0004, Monitor\_Signal\<"S\_Outer"\>\$0021; Int2 \<= Get\_Local\_Variable\$0001.Value; Str2 \<= In.Str2; Cred2 \<= In.Cred2; Bool = false&nbsp;&nbsp;out(0) =\> '*Wrap*'\$0022, '*Double*'\$0019<br>
**Send\_Signal**\<"S\_Inner"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; **UNUSED** '<u>\<composite\></u>*Unused*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0010  in(0) \<= *void*; Int2 = 0 (default); Str2 = "" (default); Cred2 = undefined (default); Bool = false (default)&nbsp;&nbsp;out(0) =\> *void*<br>
**Send\_Signal**\<"S\_Inner"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Wrap*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  in(0) \<= entry(0); Int2 \<= In.Int2; Str2 \<= In.Str2; Cred2 \<= In.Cred2; Bool = true&nbsp;&nbsp;out(0) =\> exit(0)<br>
**Send\_Signal**\<"S\_Outer"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Double*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  in(0) \<= entry(0); Int \<= In.Int; Str \<= In.Str; Cred \<= In.Cred; Bool = false (default)&nbsp;&nbsp;out(0) =\> '*Wrap*'\$0002

## data node reads

**Get\_Local\_Variable**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Outer*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  Initial\_Value \<= Monitor\_Signal\<"S\_Outer"\>\$0021.Int&nbsp;&nbsp;used: Value; dropped: Local\_Variable<br>
**Get\_Local\_Variable**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<composite\></u>*Wrap*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  Initial\_Value \<= In.Cred2&nbsp;&nbsp;used: Value; dropped: Local\_Variable

# FILE `save_mirror.gil`

## signal calls

(none)

## composite calls

(none)

## event nodes

**When\_Entity\_Is\_Created**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  out(0) =\> Set\_Node\_Graph\_Variable\<"PlayerCred"\>\$0017; used: Event\_Source\_Entity; dropped: Event\_Source\_GUID<br>
**When\_Mirrored\_Save\_Is\_Retrieved**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0005  out(0) =\> Multiple\_Branches\$0006; used: Mirrored\_Save\_Request\_Event\_Name, Mirrored\_Save\_Request\_Result, Mirrored\_Save\_Dictionary

## execution node calls

**Double\_Branch**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0008  in(0) \<= Multiple\_Branches\$0006 out(req); Condition \<= Enumerations\_Equal\$0007&nbsp;&nbsp;out(Yes) =\> Set\_Custom\_Variable\<"2\_mirror\_1"\>\$0009; out(No) =\> *void*<br>
**Multiple\_Branches**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0006  in(0) \<= When\_Mirrored\_Save\_Is\_Retrieved\$0005; Control\_Expression \<= When\_Mirrored\_Save\_Is\_Retrieved\$0005.Mirrored\_Save\_Request\_Event\_Name&nbsp;&nbsp;out(Default) =\> *void*; out(req) =\> Double\_Branch\$0008<br>
**Print\_String**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0016  in(0) \<= Set\_Custom\_Variable\<"2\_mirror\_1"\>\$0009; String \<= Split\_Structure\<"Structure"\>\$0015.Add\_variable\_1&nbsp;&nbsp;out(0) =\> *void*<br>
**Request\_Specified\_Player\_Mirrored\_Save**&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0002  in(0) \<= Set\_Node\_Graph\_Variable\<"PlayerCredList"\>\$0018; Player\_Credential\_List \<= Get\_Node\_Graph\_Variable\<"PlayerCredList"\>\$0020; Mirrored\_Save\_Request\_Event\_Name = "`req`"&nbsp;&nbsp;out(0) =\> *void*<br>
**Set\_Custom\_Variable**\<"2\_mirror\_1"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0009  in(0) \<= Double\_Branch\$0008 out(Yes); Target\_Entity \<= Get\_Self\_Entity\$0010; Variable\_Name = "`2_mirror_1`"; Variable\_Value \<= Get\_Corresponding\_Value\_From\_List\$0012; Trigger\_Event = false&nbsp;&nbsp;out(0) =\> Print\_String\$0016<br>
**Set\_Node\_Graph\_Variable**\<"PlayerCred"\>&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0017  in(0) \<= When\_Entity\_Is\_Created\$0001; Variable\_Name = "`PlayerCred`"; Variable\_Value \<= Get\_Target\_Player\_Credential\$0004; Trigger\_Event = false&nbsp;&nbsp;out(0) =\> Set\_Node\_Graph\_Variable\<"PlayerCredList"\>\$0018<br>
**Set\_Node\_Graph\_Variable**\<"PlayerCredList"\> '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0018  in(0) \<= Set\_Node\_Graph\_Variable\<"PlayerCred"\>\$0017; Variable\_Name = "`PlayerCredList`"; Variable\_Value \<= Assembly\_List\$0003; Trigger\_Event = false&nbsp;&nbsp;out(0) =\> Request\_Specified\_Player\_Mirrored\_Save\$0002

## data node reads

**Assembly\_List**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0003  \_0 \<= Get\_Node\_Graph\_Variable\<"PlayerCred"\>\$0019&nbsp;&nbsp;used: List<br>
**Enumerations\_Equal**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0007  Enumeration\_1 \<= When\_Mirrored\_Save\_Is\_Retrieved\$0005.Mirrored\_Save\_Request\_Result; Enumeration\_2 = *Enum*(Success)&nbsp;&nbsp;used: Result<br>
**Get\_Corresponding\_Value\_From\_List**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0012  List \<= Get\_List\_of\_Values\_From\_Dictionary\$0011; ID = 0&nbsp;&nbsp;used: Value<br>
**Get\_Corresponding\_Value\_From\_List**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0014  List \<= Split\_Structure\<"Mirrored Save"\>\$0013.Data\_Content; ID = 0&nbsp;&nbsp;used: Value<br>
**Get\_List\_of\_Values\_From\_Dictionary**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0011  Dictionary \<= When\_Mirrored\_Save\_Is\_Retrieved\$0005.Mirrored\_Save\_Dictionary&nbsp;&nbsp;used: Value\_List<br>
**Get\_Node\_Graph\_Variable**\<"PlayerCred"\>&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0019  Variable\_Name = "`PlayerCred`"&nbsp;&nbsp;used: Variable\_Value<br>
**Get\_Node\_Graph\_Variable**\<"PlayerCredList"\> '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0020  Variable\_Name = "`PlayerCredList`"&nbsp;&nbsp;used: Variable\_Value<br>
**Get\_Self\_Entity**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0010  &nbsp;&nbsp;used: Self\_Entity<br>
**Get\_Target\_Player\_Credential**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0004  Target\_Player \<= When\_Entity\_Is\_Created\$0001.Event\_Source\_Entity&nbsp;&nbsp;used: Player\_Credential<br>
**Split\_Structure**\<"Mirrored Save"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0013  Mirrored\_Save \<= Get\_Corresponding\_Value\_From\_List\$0012&nbsp;&nbsp;used: Data\_Content; dropped: Primary\_Key<br>
**Split\_Structure**\<"Structure"\>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '*New Node Graph*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0015  Structure \<= Get\_Corresponding\_Value\_From\_List\$0014&nbsp;&nbsp;used: Add\_variable\_1; dropped: Add\_variable\_2, Add\_variable\_3, Add\_variable\_4

# FILE `sharedmode_after.gil`

## signal calls

(none)

## composite calls

(none)

## event nodes

(none)

## execution node calls

(none)

## data node reads

(none)

# FILE `sharedmode_before.gia`

## signal calls

(none)

## composite calls

(none)

## event nodes

(none)

## execution node calls

(none)

## data node reads

(none)

# FILE `sharedmode_before.gil`

## signal calls

(none)

## composite calls

(none)

## event nodes

(none)

## execution node calls

(none)

## data node reads

(none)

# FILE `status_vfx.gia`

## signal calls

(none)

## composite calls

(none)

## event nodes

(none)

## execution node calls

**Node\_Graph\_End\_Boolean**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*0*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  Output\_Result\_Boolean = false (default); Filter\_Return\_Type = *Enum*(Return Boolean) (default)<br>
**Node\_Graph\_End\_Boolean**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*1*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  Output\_Result\_Boolean = false (default); Filter\_Return\_Type = *Enum*(Return Boolean) (default)<br>
**Node\_Graph\_End\_Boolean**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*2*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  Output\_Result\_Boolean = false (default); Filter\_Return\_Type = *Enum*(Return Boolean) (default)<br>
**Node\_Graph\_End\_Boolean**&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; '<u>\<filter\></u>*3*'&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \$0001  Output\_Result\_Boolean = false (default); Filter\_Return\_Type = *Enum*(Return Boolean) (default)

## data node reads

(none)
