# File `classic_normal.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (0)

(none)

## Execution node calls (0)

(none)

## Data node reads (0)

(none)

# File `nested_signals.gia`

## Signal calls (12)

| Role | Signal | Graph | Node ID | Pins |
| --- | --- | --- | --- | --- |
| send | **S\_Inner** | '*Graph*' *\[inlined via* '*Outer*' -\> '*Double*' -\> '*Wrap*'*\]* | \$0004\$0019\$0002\$0002 | Int2 = 0 (default)<br>Str2 = "" (default)<br>Cred2 = undefined (default)<br>Bool = true |
| send | **S\_Inner** | '*Graph*' *\[inlined via* '*Outer*'*\]* | \$0004\$0020 | Int2 \<= Get\_Local\_Variable\$0004\$0001.Value<br>Str2 = "" (default)<br>Cred2 = undefined (default)<br>Bool = false |
| send | **S\_Inner** | '*Graph*' *\[inlined via* '*Outer*' -\> '*Wrap*'*\]* | \$0004\$0022\$0002 | Int2 = 0 (default)<br>Str2 \<= Monitor\_Signal\<"S\_Outer"\>\$0004\$0021.Str<br>Cred2 = undefined (default)<br>Bool = true |
| send | **S\_Inner** | '*Graph*' *\[inlined via* '*Outer*' -\> '*Double*' -\> '*Wrap*'*\]* | \$0005\$0019\$0002\$0002 | Int2 = 0 (default)<br>Str2 = "" (default)<br>Cred2 = undefined (default)<br>Bool = true |
| send | **S\_Inner** | '*Graph*' *\[inlined via* '*Outer*'*\]* | \$0005\$0020 | Int2 \<= Get\_Local\_Variable\$0005\$0001.Value<br>Str2 \<= '*Outer*'\$0004.Str<br>Cred2 \<= '*Outer*'\$0004.Value<br>Bool = false |
| send | **S\_Inner** | '*Graph*' *\[inlined via* '*Outer*' -\> '*Wrap*'*\]* | \$0005\$0022\$0002 | Int2 \<= '*Outer*'\$0004.Int<br>Str2 \<= Monitor\_Signal\<"S\_Outer"\>\$0005\$0021.Str<br>Cred2 = undefined (default)<br>Bool = true |
| send | **S\_Inner** | **UNUSED** '*Graph*' *\[inlined via* '*Unused*'*\]* | \$0013\$0010 | Int2 = 0 (default)<br>Str2 = "" (default)<br>Cred2 = undefined (default)<br>Bool = false (default) |
| listen | **S\_Inner** | '*Graph*' *\[inlined via* '*Unused*'*\]* | \$0013\$0007 | dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Int2, Str2, Cred2, Bool |
| send | **S\_Outer** | '*Graph*' *\[inlined via* '*Outer*' -\> '*Double*'*\]* | \$0004\$0019\$0001 | Int \<= Get\_Local\_Variable\$0004\$0001.Value<br>Str = "" (default)<br>Cred \<= '*Wrap*'\$0004\$0022<br>Bool = false (default) |
| send | **S\_Outer** | '*Graph*' *\[inlined via* '*Outer*' -\> '*Double*'*\]* | \$0005\$0019\$0001 | Int \<= Get\_Local\_Variable\$0005\$0001.Value<br>Str = "" (default)<br>Cred \<= '*Wrap*'\$0005\$0022<br>Bool = false (default) |
| listen | **S\_Outer** | '*Graph*' *\[inlined via* '*Outer*'*\]* | \$0004\$0021 | used: Int, Str<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Cred, Bool |
| listen | **S\_Outer** | '*Graph*' *\[inlined via* '*Outer*'*\]* | \$0005\$0021 | used: Int, Str<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Cred, Bool |

## Composite calls (6)

| Composite | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Double** | '<u>\<composite\></u>*Outer*' | \$0019 | in(0) \<= Send\_Signal\<"S\_Inner"\>\$0020, '*Wrap*'\$0022<br>Cred \<= '*Wrap*'\$0022<br>Str = "" (default)<br>Str2 = "" (default)<br>Int \<= Get\_Local\_Variable\$0001.Value | used: Value |
| **Outer** | '*Graph*' | \$0004 | in(0) \<= When\_Entity\_Is\_Created\$0003<br>Str2 = "" (default)<br>Cred2 = undefined (default)<br>Int2 = 0 (default) | out(0) =\> *void*<br>out(1) =\> *void*<br>used: Int, Str, Value<br>dropped: Cred |
| **Outer** | '*Graph*' | \$0005 | in(0) \<= *void*<br>Str2 \<= '*Outer*'\$0004.Str<br>Cred2 \<= '*Outer*'\$0004.Value<br>Int2 \<= '*Outer*'\$0004.Int | out(0) =\> *void*<br>out(1) =\> *void*<br>dropped: Int, Cred, Str, Value |
| **Unused** | '*Graph*' | \$0013 |   |   |
| **Wrap** | '<u>\<composite\></u>*Double*' | \$0002 | in(0) \<= Send\_Signal\<"S\_Outer"\>\$0001<br>Int2 = 0 (default)<br>Str2 \<= In.Str2<br>Cred2 = undefined (default) | out(0) =\> *void*<br>used: Value |
| **Wrap** | '<u>\<composite\></u>*Outer*' | \$0022 | in(0) \<= Send\_Signal\<"S\_Inner"\>\$0020<br>Int2 \<= In.Int2<br>Str2 \<= Monitor\_Signal\<"S\_Outer"\>\$0021.Str<br>Cred2 = undefined (default) | out(0) =\> '*Double*'\$0019, exit(1)<br>used: Value |

## Event nodes (3)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **Monitor\_Signal**\<"S\_Inner"\> | '<u>\<composite\></u>*Unused*' | \$0007 | out(0) =\> *void*<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Int2, Str2, Cred2, Bool |
| **Monitor\_Signal**\<"S\_Outer"\> | '<u>\<composite\></u>*Outer*' | \$0021 | out(0) =\> Print\_String\$0004, Send\_Signal\<"S\_Inner"\>\$0020, exit(0)<br>used: Int, Str, Cred<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID, Signal\_Source\_Entity, Bool |
| **When\_Entity\_Is\_Created** | '*Graph*' | \$0003 | out(0) =\> '*Outer*'\$0004<br>dropped: Event\_Source\_Entity, Event\_Source\_GUID |

## Execution node calls (5)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Print\_String** | '<u>\<composite\></u>*Outer*' | \$0004 | in(0) \<= Monitor\_Signal\<"S\_Outer"\>\$0021, entry(0)<br>String \<= Monitor\_Signal\<"S\_Outer"\>\$0021.Str | out(0) =\> Send\_Signal\<"S\_Inner"\>\$0020 |
| **Send\_Signal**\<"S\_Inner"\> | '<u>\<composite\></u>*Outer*' | \$0020 | in(0) \<= Print\_String\$0004, Monitor\_Signal\<"S\_Outer"\>\$0021<br>Int2 \<= Get\_Local\_Variable\$0001.Value<br>Str2 \<= In.Str2<br>Cred2 \<= In.Cred2<br>Bool = false | out(0) =\> '*Wrap*'\$0022, '*Double*'\$0019 |
| **Send\_Signal**\<"S\_Inner"\> | **UNUSED** '<u>\<composite\></u>*Unused*' | \$0010 | in(0) \<= *void*<br>Int2 = 0 (default)<br>Str2 = "" (default)<br>Cred2 = undefined (default)<br>Bool = false (default) | out(0) =\> *void* |
| **Send\_Signal**\<"S\_Inner"\> | '<u>\<composite\></u>*Wrap*' | \$0002 | in(0) \<= entry(0)<br>Int2 \<= In.Int2<br>Str2 \<= In.Str2<br>Cred2 \<= In.Cred2<br>Bool = true | out(0) =\> exit(0) |
| **Send\_Signal**\<"S\_Outer"\> | '<u>\<composite\></u>*Double*' | \$0001 | in(0) \<= entry(0)<br>Int \<= In.Int<br>Str \<= In.Str<br>Cred \<= In.Cred<br>Bool = false (default) | out(0) =\> '*Wrap*'\$0002 |

## Data node reads (2)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Outer*' | \$0001 | Initial\_Value \<= Monitor\_Signal\<"S\_Outer"\>\$0021.Int | used: Value<br>dropped: Local\_Variable |
| **Get\_Local\_Variable** | '<u>\<composite\></u>*Wrap*' | \$0001 | Initial\_Value \<= In.Cred2 | used: Value<br>dropped: Local\_Variable |

# File `save_mirror.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (2)

| Node | Graph | Node ID | Outputs |
| --- | --- | --- | --- |
| **When\_Entity\_Is\_Created** | '*New Node Graph*' | \$0001 | out(0) =\> Set\_Node\_Graph\_Variable\<"PlayerCred"\>\$0017<br>used: Event\_Source\_Entity<br>dropped: Event\_Source\_GUID |
| **When\_Mirrored\_Save\_Is\_Retrieved** | '*New Node Graph*' | \$0005 | out(0) =\> Multiple\_Branches\$0006<br>used: Mirrored\_Save\_Request\_Event\_Name, Mirrored\_Save\_Request\_Result, Mirrored\_Save\_Dictionary |

## Execution node calls (7)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Double\_Branch** | '*New Node Graph*' | \$0008 | in(0) \<= Multiple\_Branches\$0006 out(req)<br>Condition \<= Enumerations\_Equal\$0007 | out(Yes) =\> Set\_Custom\_Variable\<"2\_mirror\_1"\>\$0009<br>out(No) =\> *void* |
| **Multiple\_Branches** | '*New Node Graph*' | \$0006 | in(0) \<= When\_Mirrored\_Save\_Is\_Retrieved\$0005<br>Control\_Expression \<= When\_Mirrored\_Save\_Is\_Retrieved\$0005.Mirrored\_Save\_Request\_Event\_Name | out(Default) =\> *void*<br>out(req) =\> Double\_Branch\$0008 |
| **Print\_String** | '*New Node Graph*' | \$0016 | in(0) \<= Set\_Custom\_Variable\<"2\_mirror\_1"\>\$0009<br>String \<= Split\_Structure\<"Structure"\>\$0015.Add\_variable\_1 | out(0) =\> *void* |
| **Request\_Specified\_Player\_Mirrored\_Save** | '*New Node Graph*' | \$0002 | in(0) \<= Set\_Node\_Graph\_Variable\<"PlayerCredList"\>\$0018<br>Player\_Credential\_List \<= Get\_Node\_Graph\_Variable\<"PlayerCredList"\>\$0020<br>Mirrored\_Save\_Request\_Event\_Name = "`req`" | out(0) =\> *void* |
| **Set\_Custom\_Variable**\<"2\_mirror\_1"\> | '*New Node Graph*' | \$0009 | in(0) \<= Double\_Branch\$0008 out(Yes)<br>Target\_Entity \<= Get\_Self\_Entity\$0010<br>Variable\_Name = "`2_mirror_1`"<br>Variable\_Value \<= Get\_Corresponding\_Value\_From\_List\$0012<br>Trigger\_Event = false | out(0) =\> Print\_String\$0016 |
| **Set\_Node\_Graph\_Variable**\<"PlayerCred"\> | '*New Node Graph*' | \$0017 | in(0) \<= When\_Entity\_Is\_Created\$0001<br>Variable\_Name = "`PlayerCred`"<br>Variable\_Value \<= Get\_Target\_Player\_Credential\$0004<br>Trigger\_Event = false | out(0) =\> Set\_Node\_Graph\_Variable\<"PlayerCredList"\>\$0018 |
| **Set\_Node\_Graph\_Variable**\<"PlayerCredList"\> | '*New Node Graph*' | \$0018 | in(0) \<= Set\_Node\_Graph\_Variable\<"PlayerCred"\>\$0017<br>Variable\_Name = "`PlayerCredList`"<br>Variable\_Value \<= Assembly\_List\$0003<br>Trigger\_Event = false | out(0) =\> Request\_Specified\_Player\_Mirrored\_Save\$0002 |

## Data node reads (11)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Assembly\_List** | '*New Node Graph*' | \$0003 | \_0 \<= Get\_Node\_Graph\_Variable\<"PlayerCred"\>\$0019 | used: List |
| **Enumerations\_Equal** | '*New Node Graph*' | \$0007 | Enumeration\_1 \<= When\_Mirrored\_Save\_Is\_Retrieved\$0005.Mirrored\_Save\_Request\_Result<br>Enumeration\_2 = *Enum*(Success) | used: Result |
| **Get\_Corresponding\_Value\_From\_List** | '*New Node Graph*' | \$0012 | List \<= Get\_List\_of\_Values\_From\_Dictionary\$0011<br>ID = 0 | used: Value |
| **Get\_Corresponding\_Value\_From\_List** | '*New Node Graph*' | \$0014 | List \<= Split\_Structure\<"Mirrored Save"\>\$0013.Data\_Content<br>ID = 0 | used: Value |
| **Get\_List\_of\_Values\_From\_Dictionary** | '*New Node Graph*' | \$0011 | Dictionary \<= When\_Mirrored\_Save\_Is\_Retrieved\$0005.Mirrored\_Save\_Dictionary | used: Value\_List |
| **Get\_Node\_Graph\_Variable**\<"PlayerCred"\> | '*New Node Graph*' | \$0019 | Variable\_Name = "`PlayerCred`" | used: Variable\_Value |
| **Get\_Node\_Graph\_Variable**\<"PlayerCredList"\> | '*New Node Graph*' | \$0020 | Variable\_Name = "`PlayerCredList`" | used: Variable\_Value |
| **Get\_Self\_Entity** | '*New Node Graph*' | \$0010 |   | used: Self\_Entity |
| **Get\_Target\_Player\_Credential** | '*New Node Graph*' | \$0004 | Target\_Player \<= When\_Entity\_Is\_Created\$0001.Event\_Source\_Entity | used: Player\_Credential |
| **Split\_Structure**\<"Mirrored Save"\> | '*New Node Graph*' | \$0013 | Mirrored\_Save \<= Get\_Corresponding\_Value\_From\_List\$0012 | used: Data\_Content<br>dropped: Primary\_Key |
| **Split\_Structure**\<"Structure"\> | '*New Node Graph*' | \$0015 | Structure \<= Get\_Corresponding\_Value\_From\_List\$0014 | used: Add\_variable\_1<br>dropped: Add\_variable\_2, Add\_variable\_3, Add\_variable\_4 |

# File `sharedmode_after.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (0)

(none)

## Execution node calls (0)

(none)

## Data node reads (0)

(none)

# File `sharedmode_before.gia`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (0)

(none)

## Execution node calls (0)

(none)

## Data node reads (0)

(none)

# File `sharedmode_before.gil`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (0)

(none)

## Execution node calls (0)

(none)

## Data node reads (0)

(none)

# File `status_vfx.gia`

## Signal calls (0)

(none)

## Composite calls (0)

(none)

## Event nodes (0)

(none)

## Execution node calls (4)

| Node | Graph | Node ID | Inputs | Outputs |
| --- | --- | --- | --- | --- |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*0*' | \$0001 | Output\_Result\_Boolean = false (default)<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*1*' | \$0001 | Output\_Result\_Boolean = false (default)<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*2*' | \$0001 | Output\_Result\_Boolean = false (default)<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |
| **Node\_Graph\_End\_Boolean** | '<u>\<filter\></u>*3*' | \$0001 | Output\_Result\_Boolean = false (default)<br>Filter\_Return\_Type = *Enum*(Return Boolean) (default) |   |

## Data node reads (0)

(none)
