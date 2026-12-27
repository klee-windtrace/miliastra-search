# Reference index

Scanned 3 files:

- `string_resolution.gil`
- `test_All_Static.gia`
- `test_resolution.gia`

## References

### `composite` (9)

| composite | call |
| --- | --- |
| "**Create Composite Node**" | **6**<br>'*Dynamic*'<br>'*Indirect*'<br>'*Static*'<br>'<u>\<composite\></u>*Create Composite Node(1)*' |
| "**Create Composite Node(1)**" | **3**<br>'*Dynamic*'<br>'*Indirect*'<br>'*Static*' |
| "**Gets**" | **1**<br>'*Compose*' |
| "**Reads**" | **1**<br>'*Compose*' |
| "**Sets**" | **1**<br>'*Compose*' |
| "**Test1**" | **1**<br>'*Custom*' |
| "**Test2**" | **1**<br>'*Custom*' |
| "**Test4**" | **1**<br>'*Custom*' |
| "**Test5**" | **1**<br>'*Custom*' |

### `custom_variable` (8)

| custom\_variable | Type | get | set | trigger | listen |
| --- | --- | --- | --- | --- | --- |
| "**\* (listener for any name)**" |   |   |   |   | **1**<br>'*Dynamic*' |
| "**E**" | *Str* | **0** | **0** | **1**<br>'*Custom*' |   |
| "**Static\_Var**" | *Flt* | **1**<br>'*All\_Static*' | **1**<br>'*All\_Static*' | **1**<br>'*All\_Static*' | **1**<br>'*All\_Static*' |
| "**test**" | *Str* | **1**<br>'*Dynamic*' | **0** |   |   |
| "**test1**" |   | **1**<br>'*Indirect*' | **0** |   |   |
| "**var1**" |   | **0** | **0** |   | **2**<br>'*Dynamic*'<br>'*Static*' |
| "**var2**" |   | **0** | **0** |   | **2**<br>'*Dynamic*'<br>'*Static*' |
| "**var3**" |   | **0** | **0** |   | **2**<br>'*Dynamic*'<br>'*Static*' |

### `global_timer` (6)

| global\_timer | start | stop | get-time | listen |
| --- | --- | --- | --- | --- |
| "**\* (listener for any name)**" |   |   |   | **1**<br>'*Dynamic*' |
| "**\<dynamic\>**" |   | **2**<br>'*Badwired*' |   |   |
| "**Correct\_1**" |   | **1**<br>'*Wired*' |   |   |
| "**Correct\_2**" |   | **1**<br>'*Wired*' |   |   |
| "**Static\_Global**" | **1**<br>'*All\_Static*' | **1**<br>'*All\_Static*' |   | **1**<br>'*All\_Static*' |
| "**test3**" |   |   | **1**<br>'*Indirect*' |   |

### `graph_variable` (32)

| graph\_variable | Type | Graph | get | set | trigger | listen |
| --- | --- | --- | --- | --- | --- | --- |
| "**G\_Const**" | *Str* | '*Source*' | **1** | **0** |   |   |
| "**G\_Diff**" | *Str* | '*Source*' | **1** | **2** |   |   |
| "**G\_Disagree**" | *Str* | '*Source*' | **1** | **1** |   |   |
| "**G\_Empty**" | *Str* | '*Source*' | **1** | **0** |   |   |
| "**G\_Same**" | *Str* | '*Source*' | **1** | **2** |   |   |
| "**G\_Set**" | *Str* | '*Source*' | **1** | **1** |   |   |
| "**G\_Unknown**" | *Str* | '*Source*' | **1** | **0** |   |   |
| "**G\_Const**" | *Str* | '*Compose*' | **1** | **0** |   |   |
| "**G\_Diff**" | *Str* | '*Compose*' | **1** | **2** |   |   |
| "**G\_Disagree**" | *Str* | '*Compose*' | **1** | **1** |   |   |
| "**G\_Empty**" | *Str* | '*Compose*' | **1** | **0** |   |   |
| "**G\_Same**" | *Str* | '*Compose*' | **1** | **2** |   |   |
| "**G\_Set**" | *Str* | '*Compose*' | **1** | **1** |   |   |
| "**G\_Unknown**" | *Str* | '*Compose*' | **1** | **0** |   |   |
| "**G\_Over**" | *Str* | '*Mount\_1*' | **1** | **0** |   |   |
| "**G\_Over**" | *Str* | '*Mount\_2*' | **1** | **0** |   |   |
| "**G\_Over**" | *Str* | '*Mount\_3*' | **1** | **0** |   |   |
| "**Var\_1**" | *Str* | '*Wired*' | **1** | **0** |   |   |
| "**Var\_2**" | *Str* | '*Wired*' | **1** | **1** |   |   |
| "**Var**" | *Str* | '*Custom*' | **1** | **0** | **1** |   |
| "**\<dynamic\>**" | *Str* | '*Badwired*' | **1** | **1** |   |   |
| "**Var\_1**" | *Str* | '*Badwired*' | **0** | **0** |   |   |
| "**Var\_2**" | *Str* | '*Badwired*' | **1** | **0** |   |   |
| "**Static\_Graph**" | *L\<Gid\>* | '*All\_Static*' | **1** | **1** | **1** | **1** |
| "**gvar1**" |   | '*Static*' | **0** | **0** |   | **2** |
| "**gvar3**" |   | '*Static*' | **0** | **0** |   | **1** |
| "**gvar4**" |   | '*Static*' | **0** | **0** |   | **1** |
| "**name**" | *Str* | '*Static*' | **1** | **0** |   |   |
| "**\* (listener for any name)**" |   |   |   |   |   | **1**<br>'*Dynamic*' |
| "**gvar1**" |   | '*Dynamic*' | **0** | **0** |   | **1** |
| "**name**" | *Str* | '*Dynamic*' | **1** | **0** |   |   |
| "**test2**" | *Str* | '*Indirect*' | **2** | **0** |   |   |

### `mount` (2)

| mount | entity | player |
| --- | --- | --- |
| '*Mount\_2*' | **1**<br>GIL\_LEVEL\_ENTITY:"**Stage Entity**" |   |
| '*Mount\_3*' | **1**<br>OBJECT:"**Empty Model**" | **1**<br>PLAYER\_TEMPLATE:"**Default Template**" |

### `signal` (2)

| signal | listen | send |
| --- | --- | --- |
| "**Static\_1**" | **1**<br>'*All\_Static*' | **1**<br>'*All\_Static*' |
| "**Static\_2**" | **1**<br>'*All\_Static*' | **1**<br>'*All\_Static*' |

### `timer` (15)

| timer | Type | start | stop | pause | resume | listen |
| --- | --- | --- | --- | --- | --- | --- |
| "**\<dynamic\>**" |   | **0** | **4**<br>'*Source*'<br>'*Compose*' | **6**<br>'*Compose*'<br>'*Source*' | **1**<br>'*Mount\_3*' | **1**<br>'*Dynamic*' |
| "**\<unset\>**" |   | **0** | **2**<br>'*Source*'<br>'*Compose*' | **2**<br>'*Compose*'<br>'*Source*' |   |   |
| "**Agree**" |   | **0** | **2**<br>'*Source*'<br>'*Compose*' |   |   |   |
| "**Change**" |   | **0** | **0** | **2**<br>'*Compose*'<br>'*Source*' |   |   |
| "**Changed**" |   | **0** | **2**<br>'*Source*'<br>'*Compose*' |   |   |   |
| "**Const**" |   | **0** | **2**<br>'*Source*'<br>'<u>\<composite\></u>*Reads*' |   |   |   |
| "**Correct**" |   | **0** | **0** | **2**<br>'*Compose*'<br>'*Source*' |   |   |
| "**Init**" |   | **0** | **0** | **2**<br>'*Compose*'<br>'*Source*' |   |   |
| "**Initial**" |   | **0** | **2**<br>'*Source*'<br>'*Compose*' |   |   |   |
| "**Name**" |   | **1**<br>'*Chain*' | **0** |   |   |   |
| "**Newer**" |   | **0** | **0** |   | **1**<br>'*Mount\_2*' |   |
| "**Older**" |   | **0** | **0** |   | **1**<br>'*Mount\_1*' |   |
| "**Static\_Timer**" | *onetime* | **1**<br>'*All\_Static*' | **1**<br>'*All\_Static*' |   |   | **1**<br>'*All\_Static*' |
| "**test4**" |   | **0** | **1**<br>'*Indirect*' |   |   |   |
| "**tm**" |   | **0** | **0** |   |   | **1**<br>'*Static*' |
