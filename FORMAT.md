
# The Miliastra Wonderland file formats (`.gia`, `.gil`, and the shared-creation files `.gilh`, `.gis`, `.gils`)

A guide for anyone who wants to parse these files. Everything here was observed by decoding real files (game versions 7.0.0 to 7.2.0); where something is a guess, it says so. Field numbers refer to
[`schema/gia.merged.proto`](schema/gia.merged.proto), which is the machine-readable companion of this document. Conventions: "root N" = top-level
protobuf field N of a payload; `a.b.c` = nested field numbers; all container integers are big-endian, protobuf is standard (little-endian fixed-width).

Not decoded by this project's reader (listed at the end): the interior of most non-graph resources, struct default values, the animations, branches and status events of a skill timeline, factions. Beyond mode has up to 16 players and 30 factions (8 and 15 in game versions before 7.3.0); classic mode has 4 players.

## 1. Two files, one container

| File | What it is |
|---|---|
| `.gia` | An *export*: one or more resources (node graphs, usually with the declarations they depend on). Payload message `AssetBundle`. |
| `.gil` | A whole *stage save*. Payload message `GilFile`; its node-graph section reuses the `.gia` messages. |
| `.gip`, `.gir` | Same container framing (file types 1 and 4); not covered here. |

### Container

```
offset  size
0       u32   file size − 4
4       u32   container schema version  = 1
8       u32   head tag                  = 0x0326
12      u32   file type                 1 GIP, 2 GIL, 3 GIA, 4 GIR, 6 GIS, 7 GILH, 8 GILS
16      u32   payload length            = file size − 24
20      ...   protobuf payload
−4      u32   tail tag                  = 0x0679
```

A `.gia` starts `0000033b 00000001 00000326 00000003 00000327 …` (a 831-byte file with a 807-byte payload). There is no compression and no
encryption: the payload is plain protobuf.

**Telling `.gia` from `.gil` by content.** The file-type field is reliable in the files observed, and the payload can confirm it: an `AssetBundle`
only has root fields 1–5, while a level has dozens (up to 49) and always root 10 (node graphs). A reader can trust the header and let a clearly
contradicting payload win, with a warning. Do not use the file name: exports may be renamed. The three shared-creation file types (6, 7, 8) are told by the header alone: a `.gilh` payload is a level with root fields 1–5 only in places, and a `.gis` payload is `{ 1, 2 }`, which the content check would take for a `.gia` (section 7, "Shared creation files").

## 2. `.gia`: the `AssetBundle`

| Field | Meaning |
|---|---|
| 1 `resources` (repeated) | The resources that were asked for when exporting. **Repeated**: one entry per exported graph or asset. |
| 2 `dependencies` (repeated) | Definitions the exported graphs need: composite declarations and bodies, signal declarations, struct definitions. |
| 3 `export_tag` | `{UID}-{TIME}-{FILE_ID}-\{export file name}`. Contains the exporting account's UID; this project masks it by default. |
| 4 `mode_flag` | Present with value 1 in *classic* mode; absent in the default ("Beyond") mode. |
| 5 `engine_version` | e.g. `"7.0.0"`. |

A `ResourceEntry` has `identity` (1, a locator), `reference_list` (2, locators of the definitions it needs), `internal_name` (3),
`resource_class` (5) and one payload field: 13 node graph, 14 declaration (`NodeInterface`), 22 struct definition. Other resources (prefabs,
entities, configs, UI, …) use payload fields 11–29, whose content is not interpreted here. Wrapping: a graph payload is
`13 → 1 → 1 → NodeGraph`, a declaration is `14 → 1 → 1 → NodeInterface`, a struct is `22 → 1 → StructureDefinition`.

* A definition can be *primary* or *dependency*: do not rely on the slot. (A composite or struct exported on its own is primary.)
* **GUIDs are file-local.** The game renumbers them on every export and import: `1610612737` is a composite in one file, a "Send Signal" declaration
  in another, an "Assemble Structure" in a third. Never join across files by GUID; join on names (signals, structs, composites).
* **Resource classes** (`ResourceClass` in the proto) say what a resource is: 9 entity node graph, 10 boolean filter graph, 11 skill graph,
  12 composite declaration (also listen-signal and struct nodes), 14 signal declaration (send), 22 status graph, 23 class graph, 29 structure,
  46 item graph, 47 integer filter graph, 51–53 creation graphs, 64 character-control skill graph; 1 prefab (`OBJECT`), 3 `OBJECT_ENTITY`,
  4 `CREATION_ENTITY`, … Unknown numbers occur after game updates; keep them as numbers.
* A `.gia` entity resource (class 3) carries the entity definition in payload field 12, with the same layout as a root-5 entry of a `.gil`
  (see section 8).

## 3. Locators: how things are identified

`ResourceLocator` appears everywhere: `{1 source_domain, 2 service_domain, 3 kind, 4 asset_guid, 5 runtime_id}`.

* `source_domain` (origin): 10000 user-defined, 10001 system (built in).
* `service_domain` (category) says which engine module owns the thing. For node graphs and nodes:

| service domain | graph kind | `.gia` class |
|---|---|---|
| 20000 | server, basic (entity graph) | 9 |
| 20003 | server, status | 22 |
| 20004 | server, class | 23 |
| 20005 | server, item | 46 |
| 20001 | client, boolean filter | 10 |
| 20002 | client, character skill | 11 |
| 20006 | client, integer filter | 47 |
| 20007 | client, creation status decision | 51 |
| 20008 | client, creation skill | 52 |
| 20009 | client, creation status | 53 |
| 20010 | client, character control skill | 64 |

Server domains are 20000, 20003, 20004, 20005; every other graph domain is client. This decides how type ids are read (section 5).
* `kind`: 21001 ordinary node graph, 21002 composite body, 22000 *syscall* (a built-in node), 22001 *generated stub* (a node generated from a
  declaration), 15 struct, and values such as 1 / 2 / 8 / 9 for prefab / entity / UI / preset point.
* `asset_guid` (4) points at a savable asset; `runtime_id` (5) is a logic-level id. For user assets they are equal; for built-in nodes only
  `runtime_id` exists and is the node's id. Rule of thumb: if the thing can be spawned in a scene it has a guid; if it is logic or a definition it has an id.

### Id numbers

An id the editor shows (a graph, config or prefab id, the guid of an entity) is a 32-bit number: bit 31 = 0, bit 30 = 1, bit 29 = 0, bits 22-28 the type, bits 16-21 the section of the shared creation mode, bits 0-15 a counter. The editable range is therefore 1073741824 (`0x40000000`) to 1610612735 (`0x5FFFFFFF`); every type owns a block of 4194304 numbers (first id = 1073741824 + type * 4194304). There is one type table for configs and one for entities.

| Config type | Meaning | First id |
|---|---|---|
| 0 | Invalid | 1073741824 |
| 1 | Unit status | 1077936128 |
| 2 | Client node graph | 1082130432 |
| 4 | Class | 1090519040 |
| 5 | Class growth curve | 1094713344 |
| 6 | Custom skill | 1098907648 |
| 7 | Energy | 1103101952 |
| 8 | Normal item, equipment item | 1107296256 |
| 10 | Resource and currency | 1115684864 |
| 11 | Item inventory | 1119879168 |
| 12 | Equipment type | 1124073472 |
| 13 | Equipment tag | 1128267776 |
| 14 | Equipment affix | 1132462080 |
| 15 | Shop template | 1136656384 |
| 19 | Equipment template | 1153433600 |
| 20 | Shield | 1157627904 |
| 21 | Scan template | 1161822208 |
| 24 | Paid DLC | 1174405120 |
| 25 | Free DLC | 1178599424 |
| 26 | Ambient light source | 1182793728 |
| 27 | Environment | 1186988032 |
| 28 | Creation skill | 1191182336 |
| 30 | VFX tool | 1199570944 |
| 31 | Skill attribute group | 1203765248 |
| 32 | Skill variable | 1207959552 |
| 33 | Reward DLC | 1212153856 |
| 34 | Stage objective | 1216348160 |
| 35 | Custom mini-map | 1220542464 |
| 36 | Custom mini-map image resource | 1224736768 |
| 37 | Character control skill | 1228931072 |

| Entity type | Meaning | First id |
|---|---|---|
| 0 | Invalid | 1073741824 |
| 1 | Object (including prefabs) | 1077936128 |
| 2 | Creation | 1082130432 |
| 5 | Stage | 1094713344 |

The resources of a level carry these numbers as their guids. Observed in games 7.0.0 to 7.2.0: the entities of a player and of a character use the types 3 and 4, and server graphs, interface layouts and preset points use type 0 although the tables call it invalid. The ids of native (built-in) objects are small numbers outside the range.

## 4. Node graphs

`NodeGraph`: `identity` (1), `display_name` (2), `nodes` (3), `port_mappings` (4, composites only), `comments` (5), `blackboard` (6),
`affiliations` (7), and two rarely seen optionals (100 entry slot index, 101 evaluation interval).

### Nodes

`NodeInstance`: `index` (1), `shell_ref` (2), `kernel_ref` (3, optional), `pins` (4), `x_pos` / `y_pos` (5, 6), `attached_comment` (7),
`context_declaration` (8), `signal_version` (9), `using_structs` (10), `status_node_extension` (11).

* **`index` is the handle** wires refer to. Indices have holes (deleted nodes) and are not positions in the list.
* **Shell and kernel.** The *shell* is the node as the editor shows it; the *kernel* is the implementation it runs as. For ordinary nodes they
  are the same id and `kernel_ref` may be absent. For *generic* ("variant") nodes such as `Equal`, the shell id is the generic node and the kernel id
  selects the concrete variant (`Equal` shell 14 → kernel 16 for entities). Kernel ids are **not unique across server and client**, so a variant must
  be looked up in *that node's own* variant table, not in a global kernel table.
* **What `shell_ref.runtime_id` means** depends on `shell_ref.kind`: for 22000 it is a built-in node id (server ids start at 1, client ids at
  200000); for 22001 it is the **GUID of a declaration in the same file** (a composite call, signal send/listen, struct assemble/split/modify).
* Client graphs: execution nodes were seen with kernel 2000 (execution), 2001 (graph start), 4000+ in status graphs.
* `comments` with no coordinates are not free-floating: the comment is attached to a node (`attached_comment`). Free comments have `x_pos` / `y_pos`.
  This project treats a node's attached comment as user-writable metadata (see lint suppression in `TECHNICAL.md`).

### Pins

`PinInstance`: `shell_sig` (1) and `kernel_sig` (2) are `{kind, index}`, `value` (3), `type` (4), `connections` (5), `binding_meta` (6),
`persistent_pin_uid` (7).

Pin kinds: 1 in-flow, 2 out-flow, 3 in-param (data input), 4 out-param (data output), 5 meta "RPC opcode" (carries the signal name on signal
nodes), 6 meta "topic name", 13–16 struct operations. Some client execution nodes (Double Branch, Set Local Variable, Interrupt Current Skill, …) store
a meta pin of kind 5 (the slot of an internal RPC id), index 0, that the editor shows nothing for; it holds no value or an unedited int 0.

* **Pins are sparse.** A node lists only pins that carry a value or a wire, and a value is stored only once the user has edited it: an unedited pin has no
  entry at all and means the node's default. For a Boolean pin whose default is true, such as *Trigger Event* on the two Set Variable nodes, the file
  stores only the edited `false` (a stored `true` is not observed). The defaults themselves are not in the file:
  this project keeps them as data in `data/ref-rules.json` (`triggerDefault`). A pin object cannot be assumed to exist, and pins are identified by
  `(kind, index)`, not by list position. Indices have holes, and some nodes use indices well beyond what the editor shows (7.0 *Modify Structure*
  nodes reach 9+).
* Index meaning: `shell_sig.index` is the slot in the node as drawn; `kernel_sig.index` is the slot in the kernel's parameter list. Names for
  built-in nodes come from the node database by *shell* index.
* **Wires are stored once**, on one end only, and not on every pin kind: a flow wire is stored on the source's **out-flow** pin
  (`connections` lists target nodes with the target pin's `shell` / `kernel` signature); a data wire is stored on the consumer's **in-param** pin
  (listing the source). In-flow and out-param pins carry no connections. No wire has a counterpart on the other end. A parser that wants a full edge list normalises both into source → target and deduplicates.
* Connection anomalies exist in principle (wires to missing nodes); keep and report them instead of failing.
* `type` (4) is a type id whose numbering depends on the graph's domain (section 5). On *event* nodes (`When … Changes`) pin types are unreliable
  defaults. For graph variables the type comes from the declaration, not from the pins.
* `persistent_pin_uid` exists only on dynamic nodes (composite, signal, struct). When a declaration is edited and its pins reordered, the uid is
  how the editor finds the old wires again, so for user-defined nodes match pins by `(kind, index)` first and by uid second.
* **Placeholder pins:** a 100-input `Assembly List` node is stored with about 100 type-only pins with no value and no wire. They carry no information. The hidden `in#0` `Count` says how many of them are real; like every value it is stored only once edited, so without it the database's default holds (1 for a list, 2 for a dictionary: a freshly placed node with its first slot or key/value pair wired has no `Count`). `Get Entity Type List` has ten such slots and the same `Count` (default 1).
* **Name pins.** The name of a variable, timer or signal is a plain string literal on an input pin: `Get/Set Node Graph Variable` pin 0,
  `Get/Set Custom Variable` pin 1, timers pin 1, and for signals the meta pin (kind 5) of every call site. `When … Variable Changes` and
  `When Timer Is Triggered` carry the name only as an **output**, so they listen to *any* name; to know which names they handle you have to follow
  their execution flow (see `TECHNICAL.md` for how this project does it).
* **Local variables have no name at all**: identity is the wire between `Get Local Variable` and `Set Local Variable` (pin type `Loc`).

### Graph variables, comments, affiliations

`blackboard` entries are the graph variables: `var_name` (2), `base_type` (3, server type id), `storage_value` (4, a value), `is_public` (5),
`schema_ref_id` (6, the struct id for struct variables), and `container_key_type` / `container_value_type` (7 / 8, only meaningful for maps).
`affiliations` list struct declarations a graph depends on (`info.struct_id.struct_id`).

## 5. Types and values

### Two numbering schemes

`PinInstance.type`, `TypeDefinition` and graph variables use **server** type ids in a server-domain graph and **client** ids in a client one;
`TypeDefinition.backend` (1 server, 2 client) says which. Server ids grew historically (scattered: `Int 3`, `IntList 8`); client ids pair each
type with its list (`Int 3`, `IntList 4`). A parser must pick the table from the graph's service domain.

| Server | | | | Client | | |
|---|---|---|---|---|---|---|
| 1 Entity | 2 Guid | 3 Int | 4 Bool | 1 Entity | 3 Int | 5 Bool |
| 5 Float | 6 String | 12 Vector | 14 Enum | 7 Float | 9 String | 11 Vector |
| 17 Faction | 20 Config | 21 Prefab | 25 Struct | 13 Enum | 14 Guid | 16 Faction |
| 27 Dict | 16 Local-var ref | 28 Snapshot ref | 30 Cred | 18 Config | 19 Prefab | 26 Cred |

Server list types: Guid 7, Int 8, Bool 9, Float 10, String 11, Entity 13, Vector 15, Enum 18, Config 22, Prefab 23, Faction 24, Struct 26, Cred 31.
Client list types: Entity 2, Int 4, Bool 6, Float 8, String 10, Vector 12, Guid 15, Enum 17, Config 20, Prefab 21, Faction 25, Cred 27.
`Cred` is the player credential type (a reference to a player account; `Cred` in reports, `LCred` for the list in the pseudocode). A list default holds ten zero elements until it is filled in the editor. The client ids 21–25 (and struct 22, struct list 23, dict 24) are named in `model.mjs` but the proto's `ClientTypeId` stops at 20.

### `TypedValue`

`{1 widget, 2 is_value_set, 3 client_inline, 4 type_def, 5 tracker, <one of 101–112>}`; the value is one of:
`101 id`, `102 int`, `104 float`, `105 string`, `106 enum`, `107 vector`, `108 struct`, `109 list`, `110 poly`, `111 pair`, `112 map`.

* **`is_value_set = 0`** means the user has not edited the value: it still holds the engine default (for example enum 101 on `Less Than`). Treat it as
  "no value" for display; keep it for completeness.
* **Booleans are enums** (`val_enum`; type tag 4 on the server, 5 on the client): 0 = No, 1 = Yes.
* **Enum integers are not unique across families** (0 and 1 collide everywhere). Which family applies depends on the node and pin, which the
  built-in node database knows; without it, list all candidate names.
* **`poly` wrapper:** generic input pins wrap their value: `chosen_type_index` is an index into the node's variant list, present with or without a
  literal. `actual_value` holds the real value.
* A `struct` value's `tracker.identity.local_index` numbers struct values within one graph (the editor displays `StructName_index`).
* Floats are 32-bit; `Int` is 32-bit; ids are 64-bit (use BigInt or strings beyond 2⁵³).
* `client_inline` (field 3 of a value) holds a client-side binding. It first appears in 7.1.0 files and is only partly modelled; this
  project does not use it.

## 6. User-defined nodes: declarations

User-defined things are stored as **declarations** (`NodeInterface`, resource classes 12 and 14), and each call site is an ordinary node of
shell kind 22001 whose `runtime_id` is the declaration's GUID. A declaration has `id` (4: `shell_ref`, `kernel_ref`, `graph_ref`, `signal_version`),
pin lists `inflows` (100), `outflows` (101), `inputs` (102), `outputs` (103), `meta_pins` (106), an `impl` (107) and the generic title `name` (200),
`description` (201), `template_root` (203), `template_sub` (204). Pin *names* live in the declaration and are user data.
`impl.category` says what it is:

| category | what | `impl` field |
|---|---|---|
| 1000 | composite | none; the body is a separate graph |
| 1001 | send signal | 101 `send_signal` |
| 1002 | listen signal | 102 `listen_signal` |
| 1003 | struct assemble | 104 = the struct's id |
| 1004 | struct split | 105 = the struct's id |
| 1005 | struct modify | 106 = the struct's id |

### Composites

* The declaration has category 1000. The **body** is a graph with locator kind 21002. The declaration's `id.graph_ref` (`id.graph`) points at the body; the GUIDs of the two
  usually differ (they do in a `.gil` and in `.gia` files of game 7.1.0 and later). Match through `graph_ref` first and fall back to equal GUIDs (equal GUIDs are how the declaration and body of the earliest `.gia` exports are linked).
* `NodeGraph.port_mappings` connect the declaration's external pins to inner nodes: each is
  `{external_port {kind, index}, internal_target_node_handle, internal_port_shell, internal_port_kernel}`, with external kinds 1 in-flow, 2 out-flow,
  3 in-param, 4 out-param. The external pin's *name* is in the declaration's pin list.
* Two call nodes may point at the same declaration. A body can call other composites. A body has no owner graph: a variable accessed inside it
  belongs to whichever graph the composite is called from, and a name arriving through an input port can differ per call site.
* The composite's description is `description` (201) of the **declaration**; the body has none. Empty descriptions are absent.

### Signals

A signal's identity is its **name**. It is stored in the declaration (`impl.send_signal.signal_name` or `listen_signal.signal_name`) *and* as a string
literal on the meta pin (kind 5) of every call site; a `.gil` also keeps a signal table (root 10.5). A signal is declared **three** times with one
name: a server send declaration, a server listen declaration, and a client "send to server graph" twin of the send declaration. The send pair
(always both present) names each other as `client_node` and share the same `server_node`; the twin's generic title is "Send Signal to Server Node
Graph". The two halves differ in the service domain of their own id: the one living in the server node's domain is the "real" one. The same pair
exists in a `.gia`, with renumbered ids. Signal parameters are the declaration's pins.

### Structs

A struct definition is a resource of class 29 (locator kind 15; GUIDs start at 1077936129 in the files observed): `StructureDefinition` with
`genericField` (1) and `concreteField` (2, identical), `structVersion` (3), and a field list: each field has `varName` (501), `varType` (502, server type
id), `varIndex` (503) and a type description in `typedef1` / `typedef3` (for struct- or container-typed fields). Assemble / split / modify nodes are
class-12 declarations whose `impl` carries the struct's GUID. *Modify* nodes have paired "is set" and value pins per field. Pin names
are user/exporter data: in one observed file the modify-structure flag pins are named in Chinese.

## 7. `.gil`: the level payload

`GilFile` has about 45 numbered sections. **Interpreted or at least identified:**

| root | content | notes |
|---|---|---|
| 2 | level name | |
| 4 | templates: `{1 guid, 2 config id, 6 components[]}` | prefabs, creation templates, player and character templates |
| 5 | entities: `{1 guid, 5/6/7 components[]}` | placed entities, plus player, character and level entities |
| 6 | **folder index** | section 9 below |
| 7 | terrain: `{1 guid, 2 {1 name}}` | |
| 8 | prefab *editing area* | instances of the prefab currently open for editing `{1 guid, 2 {1 prefab guid}, …}`; saved prefabs live only in root 4, an unsaved draft exists only here. Not decoded, and not listed |
| 9 | UI: entries `{501 guid, 504 parent layout, 505[] → 12 → 501 name}` | no parent = layout, parent = control |
| 10 | **node graphs** | below |
| 11 | level settings: `3.2` respawn points `{2 guid, 501 name}`, `5.1` preset points `{1 guid, 501 name}` | factions and score settings not decoded |
| 12 | global timers `{1 name}` | **no GUID** |
| 15 | configs: `{1 guid, 2 config type, 4 components[]}` | skills, statuses, items, classes, … (type table below) |
| 16 | config *drafts* | the editor's working copy of configs of root 15: `{1 guid, 2 guid, 3 components[]}`, under the same GUIDs; see "Config drafts". Not read |
| 18 / 30 / 32 / 33 | cameras / unit tags / paths / deployment groups | named entries |
| 31 | `1 {1 guid, 2 {1: 1, 2 slot*, 501 name}}` (in-game saves), `3 {1 guid, 100 {1 {501 name}}}` (temporary in-game save data) | see "In-game saves" |
| 54 / 55 | mirrored saves / player notifications | see "Mirrored saves" |
| 1 / 52 / 53 | stage id (a shared stage gets a new one at each save) / id the stage was created with / creation time (unix seconds) | the stage id is also the number in the file names of an export |
| 51 | 1 for a stage in shared creation mode | |
| 44 | scene-generation templates `{13 name, 14 guid}`: field 1 = kind A, field 2 = kind B | |
| 42 / 43 | classic-mode flag / engine version | same meaning as `AssetBundle` 4 / 5 |
| 25, 29, 36, 40, … | peripheral systems, editor info, language texts, save time (40, unix seconds), … | present, not decoded |

Everything not in this table exists in the schema as `opaque_N` or shows up as an unknown field.

**Node-graph section (root 10):** `1` = `{1: NodeGraph}` ordinary graphs (kind 21001); `2` = `{1: NodeInterface}` declarations; `3` = the composite
palette (section 9); `4` = `{1: NodeGraph}` composite bodies (kind 21002); `5` = signal table; `6` = `StructureDefinition` entries directly; `7` = 1.
These are the same messages a `.gia` holds, without the `ResourceEntry` wrapper: **no `resource_class`** and no primary/dependency split.
Consequences: the class of a graph must be derived from its service domain; composite body GUID ≠ declaration GUID; and **GUIDs are allocated per kind**,
so a graph and a composite declaration may share a number.

### Deriving classes in a level

A level has no `resource_class`, so a parser derives it:

* **Graphs:** from the service domain (table in section 3).
* **Declarations:** send-signal declarations → 14; everything else (composite, listen signal, struct nodes) → 12.
* **Configs (root 15):** from the entry's `config type`: 1 unit status (7), 4 class (17), 6 skill (8), 7 skill resource (16), 9 item (26),
  17 shop template (30), 18 scan tag (45), 22 shield (39), 26 environment configuration (49), 27 light source (48), 28 custom creation skill (54),
  30 skill variable (60), 32 VFX tool (58), 36 control skill (65). Types 5 (growth curve) and 12 (inventory template) have no `.gia` class.
  (Class numbers in parentheses are the `.gia` `ResourceClass` values.)
* **Templates and entities, from the GUID band.** The game allocates GUIDs in blocks of 2²² starting at `0x40000000`; the block index is
  `(guid − 0x40000000) >> 22`. Templates (root 4): band 1 object (prefab), 2 creation, 3 player template, 4 character template. Entities (root 5):
  band 1 object entity, 2 creation entity, 3 player entity, 4 character entity, 5 level entity. A projectile is a band-1 template whose base config
  id is `10003001` (**one observed file, heuristic**).
* Other sections map to fixed classes (terrain 5, UI controls 15 / layouts 20, preset points 6, global timers 24, cameras 13, unit tags 44,
  save data 41, paths 38, deployment groups 43, scene templates 55 / 56). Respawn points have no `.gia` class.
* **Names** come from the components: the component with `kind == 1` holds the name at field 11 (`{1: name}`).

Differences between a stage and a `.gia` export of the same graphs: when a `.gia` is imported into a stage, the game renumbers its GUIDs (`1610612737…` →
`1073741825…`); apart from that, the graph content is identical. The same stage in another locale
differs in the stored names of default resources.

### Shared creation files

A stage in shared creation mode (root 51 = 1) is saved as several files. The game exports a folder with `<id>.gil` (the whole stage, as in standard mode), `beyond_level_slice/<id>.gilh` and `<id>_1.gis` to `<id>_64.gis`,
`beyond_level_setting/local_setting.gils` and an empty `external_lua_file/`. `<id>` is the stage id (root 1).

| file | container type | payload |
|---|---|---|
| `.gilh` | 7 | a `GilFile` with the core sections only: folder index (6), level settings (11, partly), global timers and other peripheral sections (12, 14, 21, 22, 23, 25, 29, 35, 36, 38), the composite palette (10.3) and signal table (10.7), and the scalars 1, 39–43, 51–53 |
| `.gis` | 6 | `{ 1: section index (0-based; absent for 0), 2: GilFile slice }`; the slice holds the content of one of the 64 sections (roots 4, 5, 7, 8, 9, 10.1 / 2 / 4 / 6, 11, 15–18, 20, 27, 30–33, 44, 48–50, 54, 55, …). The file `<id>_N.gis` is section index N − 1, the editor's section N |
| `.gils` | 8 | local settings of the editing session: `1` stage id, `2` `{ 1: 1 }`, `3.1` component names (as root 22), `5.1` one entry per section `{ 1: index (0 omitted), 2: name, 3, 4, 5, 6: used }`, `5.2` the index of the section being edited, `6` creation time, `7` = 909814789, `8` origin id |

**Merging.** Concatenating the bytes of every root field of the `.gilh` and of the 64 slices, in that order, gives the root fields of the `.gil`. A reader must therefore treat a repeated singular message field as protobuf does (merge,
not replace): every slice repeats a marker (`9.503 = 1` in the UI section, `11.5 = {}` in the level settings). A `.gilh` or a single `.gis` is a valid but incomplete level: references to things in other sections cannot be
resolved. A resource lives in the section given by bits 16 to 21 of its GUID (`(guid >>> 16) & 63`, index 0 to 63).

The values of the three flags of a section in `.gils` (3, 4, 5) are not understood; the section being edited has `3 = 1` in the files observed, and the first section's category is 10.

**Config drafts (root 16).** What the editor shows for a config is its entry in root 16; root 15 holds what was last saved. It is the counterpart of root 8 for the things of root 15 (statuses, skills, …). An entry is `{1: guid, 2: guid (again), 3: component*}`, against `{1: guid, 2: config type, 4: component*}` in root 15. The components are laid out as in root 15, except that the name component (kind 1) is empty (`11 = {}`). Only part of the configs have an entry, and an entry without unsaved edits equals its config apart from the name. In two exports of one stage, taken before and after saving an edited status, the edits are only in root 16 in the first one and in both sections in the second. Saving also changes roots 15, 40 (the save time, unix seconds) and 46.

## 8. Components, mounts and static entities

Entities, templates and configs hold **component lists** (several repeated fields per entry: root 4 uses 6/7/8, root 5 uses 5/6/7, root 15 uses
4/5). A component is `{1: kind, <payload field>: payload}`, where the payload field depends on the kind: kind 1 → 11, kind 3 → 13, kind 6 → 21.
Observed kinds: 1 (name), 3 (graph mount), 6 (status), 21 / 73 (skill config), 35 (skill timeline), and in dynamic lists 14, 18, 19, 40, … (hit effects, unit status, …; meanings not decoded).

### Graph mounts

A **mount** says which graph is attached to which host. It is a component of kind 3, payload (field 13):
`{1: {1: {1: 1, 2: <graph guid>, 501: <graph service domain>}, [501: "PlayerBP"|"AvatarBP"]}}*`.

* Found in entities and templates (root 5 / 4), the stage entity and class configs (root 15, type 4).
* The graph is identified by **GUID plus service domain**: GUIDs repeat across kinds.
* The per-graph `501` label exists **only on classes**: `PlayerBP` = runs on the Player, `AvatarBP` = on the Character. A class graph of either
  kind can sit under either label: one test class has all four combinations.
* A player or character *template* is two separate root-4 entries (GUID bands 3 and 4), so the entry itself says which side a graph is on.
  Player and character *entities* (root 5, bands 3 and 4) repeat their template's mounts.
* **Status graph:** a status config (type 1) holds, at component kind 6 → field 21 → 1 → 1 → 2, the message `{1: 1, 2: <guid>, 501: 20003}`. A status with
  no graph has the same message with only `501: 20003`. A status has at most one graph.
* The same graph can be mounted on several identical hosts (same class and name); every host has its own entry.
* **Values of published graph variables.** A host that sets a published variable of its graph stores it in the slot, after the graph reference, as a repeated
  `2: variable`: `{1: {…graph reference…}, 2: {2: name, 4: value, 5: 1, 6: declared type}*}`. It is the message of a custom variable (see below) without the
  type id in field 3 (the type is the value's own `4.1`); only the value of a published variable can be set, never its type or whether it exists. Observed rules:
  * A prefab (or template) lists only the variables whose value it changed from the graph's; a mount without any `2` holds the graph's own values. A value that is set
    back to the graph's value is not listed (the editor drops the entry).
  * An **entity stores the values it ends up with** for every variable that differs from the *graph's* value, whether it inherited the difference from its prefab or set it
    itself: an entity of an edited prefab that changes nothing repeats the prefab's list, and one that restores the graph's values has no `2` at all. So the entity's list is not a
    delta of the prefab's; comparing with the prefab means reading both lists against the graph's defaults (a variable that is not listed has the graph's value).
  * A zero value is a stored entry with an empty payload (`Faction` = 0 is `27: {}`), not an absent entry.
  * Neither a private variable nor a variable the graph does not have is listed; the Entity type cannot be given a value, so it is not listed.
  * The mount of a `.gia` entity or template is in the same lists as in a `.gil` (entity `12 → 1`: lists 5 / 6 / 7; template `11 → 1`: 6 / 7 / 8); a player / character template of a `.gia` (classes 18 / 19) says which side its graphs are on.

### Local filters

A **local filter** is a Boolean or integer filter graph (service domains 20001 and 20006, resource classes 10 and 47) that a component of an entity, prefab or projectile, or a
scan tag, unit status or VFX tool config, uses to decide whether a feature applies. The component stores a reference `{1: 1, 2: <graph guid>}`; a filter that is not chosen is an empty message or
absent. Next to the reference is the **type of filter** that was selected, `13` (Boolean) or `57` (integer): the folder family of the graph (section 9), so it tells the graph's
service domain, which the reference itself does not carry. The GUID of the reference and that domain identify the graph, as for a mount. An integer filter's list of accepted
integers is stored in the same item (packed varints) and is not read.

The filters of a **unit status** are parameters of its effects (see "Unit statuses"); a VFX, a VFX tool and a skill are referred to in the same way, so only the effect and the position tell a filter apart.

Component kinds are numbered per list: in the lists of entities and templates (root 5 / 4) kind 6 is an effect player, in a config (root 15) kind 6 is a status. Observed in game 7.2.0:

| Component | Kind → payload field | Item holding a reference | Reference | Type |
|---|---|---|---|---|
| Tab | 17 → 27 | each `2` (one per tab) | `6` | `504` |
| Text bubble | 28 → 39 | each `501` (one per bubble) | `504` | `605` |
| Nameplate | 27 → 38 | each `501` (one per nameplate) | `504` | `605` |
| On-hit detection (prefab, projectile) | 12 → 22 | the payload | `6` | `503` |
| Loot | 36 → 47 | the payload | `3` | `501` |
| Effect player | 6 → 16 | each `1` (one per effect) | `8` | `507` |
| Character disruptor device | 15 → 25 | each `1` (one per device) | `5` | `505` |
| Creation disruptor device | 48 → 58 | each `1` (one per device) | `3` | `505` |
| Scan tag (root 15 config) | 55 → 67 | `1` → `501` | `501` | `512` |
| Unit status effect (root 15 config) | 6 → 21 | `1` → `3` → `1` (one per effect; `2` is its settings) | `12` | none: Boolean only (20001) |
| VFX tool track (root 15 config) | 90 → 82 | `1` → `1` → `11` → `3` (one per track) | `12` of the item, `3` of the track item | `2` |

* Scan tags are configs of the level, not components: each one is a root-15 entry whose component list (field 4) holds the scan component.
* The same filter can be chosen in several items of one component; every host lists it once.
* Player and character entities repeat the filters of their template, like the mounts.
* A site without a type field accepts one kind of filter only (a unit status effect: Boolean); the service domain is then fixed by the site.
* A VFX tool's tracks can choose the same filter; the tool lists it once.
* In a `.gia` the config is at resource field `15 → 1` and has the same layout as a root-15 entry, so scan tags, statuses and VFX tools give the same filters as in a `.gil`.

### Unit statuses

A status config (root 15, config type 1; resource class 7 of a `.gia`, at field `15 → 1`) is `{1: guid, 2: 1, 4: component*}`. The component of kind 6 holds
in field `21 → 1` the status itself. A field with the zero value is absent.

| Field | Holds |
|---|---|
| `1` settings | `1` initial duration in seconds (float, default 1), `2` status graph, `4` infinite duration, `5` maximum stack layers (default 1), `6` overlapping data update (default true), `7` stack shared duration, `8` extended duration (float), `9` maximum duration (float, default 1, stored also while the limit is off), `10` maximum extended duration limit |
| `2` coexistence | `1` stack from different applier sources (default true), `2` same name update strategy (absent Cannot Update, 1 Minimum Time Remaining, 2 Earliest Update Time, 3 Earliest Application Time), `3` record latest applier (default true), `4` coexistence limit (default 1) |
| `3` effects | `1`: `{1: effect id, 2: parameter*}`, one per effect in the editor's order; `2`: not read |
| `4` replacement status list | `1*`: `{1: 1, 2: status guid}` |
| `5` yielding status list | the same |

A setting that another one makes inapplicable keeps its stored value.

An **effect id** is `effect number * 10000 + option`, the option being the choice of the effect's dropdown (1 for an effect without one). A value effect
whose number is taken from a dictionary at run time has an effect number of its own (for example 2 and 172 for Movement SPD Adjustment Rate) and one
parameter of type 11. A **parameter** is `{1: type, value field, 10, 12, 13}`; an untouched value is absent:

| Type | Value | Holds |
|---|---|---|
| 2 | `3` | enum value |
| 3 | `4` | integer |
| 4 | `5` | float |
| 5 | `6` | boolean |
| 6 | `7` | string |
| 7 | `8` | vector |
| 8 | `8` | set of enum values (packed varints) |
| 9 | `9*` | list of strings |
| 10 | `12` `{1: 1, 2: guid}` | reference; a built-in VFX is `12: {2: id}` with type 3 and the id in `4` |
| 11 | `13` `{1: key, 2: float}` | a value with the dictionary key that overrides it |

Element and reaction options are numbered in the order of the editor's dropdown, not by the enum:

| Effects | Options from 1 |
|---|---|
| Elemental DMG Bonus, Elemental RES, Elemental DMG Immunity | Physical, Pyro, Hydro, Dendro, Electro, Cryo, Anemo, Geo |
| Elemental Effects | Pyro, Hydro, Dendro, Electro, Cryo, Anemo, Geo |
| Transformative Reaction DMG Bonus | Swirl (Pyro, Cryo, Hydro, Electro), Superconduct, Electro-Charged, Burning; 9 Overloaded, Shatter, Bloom, Burgeon, Hyperbloom (8 is not used) |
| Amplifying Reaction DMG Bonus | Vaporize, Melt |
| Catalyze Reaction DMG Bonus | Aggravate, Spread |
| Bloom Reaction RES | Bloom, Burgeon, Hyperbloom |
| Monitor Elemental Reactions (event target) | Self, Trigger, Owner, Top Level Owner, Stage |
| Move to designated location | 走 (walk), 跑 (run) |

The parameters of Monitor Movement Rate are the comparison, the Monitor Speed Value and the Trigger CD; those of Move to designated location are X, Z and
Radius. The effect numbers with their parameters are listed in `data/status-effects.json`.

### Skills

A skill is a config (root 15 type 6 character skill, 36 character control skill, 28 custom creation skill; `.gia` classes 8, 65, 54, where the config is at
resource field `15 → 1`, laid out like a root-15 entry). The graphs a skill calls are not a mount: they are the node graph events of its timeline, in two components.

* **Skill config** (component kind 21, payload field 30, for a character or control skill; kind 73, payload field 78, for a creation skill). The payload is `{1: config}`.
  * Character and control skills: `config.1.4` is the skill type: character 1 hold, 2 normal, 3 combo, 4 aiming, 5 set, 6 air; control 1 hold, 2 normal. An **instant**
    skill has no such field.
    `config.1.7` is 20001 for every type.
  * An **instant** skill has no animation and no timeline entries; its graphs are the events `config.5 = [{1: graph guid, 2: event id}]` (character and control) or
    `config.4` (creation).
  * A creation skill has no type field that separates instant from normal; `config.1.1` is 20001 for a normal and 20023 for an instant one, and an instant skill has no
    animation slot. This project goes by the slots.
* **Timeline** (component kind 35, payload field 45): `{1: timeline}`, in the timeline
  * `2` = tracks `{1: name, 2: kind (1 node graph event track, 2 status track), 6: track id, ...}`; a track that is a loop segment also has `7: 1`, `8: start`, `9: duration`, `11: loop count`.
  * `3` = **animation slots**, in the order the timeline lists them: `{1: index within its branch, 2: animation id, 5: branch id, 6: slot id}`. A slot of the main line has no `5`;
    slots of a branch carry the branch's id (`11` = branches `{1: id, 2: name}`, `14` = the branch track). The length of a slot is the length of its animation, an asset of the game: not in the file.
  * `4` = **start events** `{1: graph guid, 3: event id, 4: slot id}`: node graphs called when the slot begins.
  * `5` = **end events** (same layout): called when the slot ends.
  * `6` = **node graph events** `{1: graph guid, 4: time (float, ms) within the slot, 5: event id, 6: slot id, 7: track id}`: called at that moment of the slot.
  * `7` = status events (no graph), `8` / `13` = combo transitions and the combo track, `9` / `10` / `12` / `16` / `17` = settings; not read.
  * Event ids and slot ids are allocated in creation order (steps of 7 from 268435457 for slots, 1073741825 for events), so they do not give the timeline order.
* Every graph a skill calls is one of the events above; the same graph may be called several times (every call is its own event). A skill's `reference_list` (a `.gia`) names the same graphs unordered.
* The graphs of a character skill are in domain 20002, of a control skill 20010, of a creation skill 20008.

The order that reads naturally for a person is the slots in list order, and inside a slot the start events, the node graph events by time, the end events. Different slots cannot be put on one clock, since
their lengths are not stored.

### Custom variables

The variables a prefab, entity, template or the stage declares (name, type, initial value) are a component of **kind 1 in the dynamic component list**
(root 5 field 7, root 4 field 8, a `.gia` entity's `12 → 1` field 7, a template's `11 → 1` field 8), the one that also has `2: 1`; the kind-1 component of the other lists is the name.
Its payload (field 11) is `{1: variable}*`. An entity or template without variables has the component with an empty payload (`08 01 10 01 5a 00`), which is why a static native
entity's "single kind-1 component" (below) is this one. The stage entity (root 5, band 5) has it too.

    variable    = { 2: name, 3: type id, 4: value, 5: 1, 6: { 1: type id, 2: type info } }
    value       = { 1: type id, 2: type info, <10 + type id>: payload }
    type info   = struct / list of structs: { 1: 1, 2: struct id }   dictionary: { 2: selector, 502: key type, 503: value type } (not read)
                  anything else: empty

The type ids are the **server** ids of section 5 (1 Ety, 2 Gid, 3 Int, 4 Bol, 5 Flt, 6 Str, 7 L<Gid>, 8 L<Int>, 9 L<Bol>, 10 L<Flt>, 11 L<Str>, 12 Vec, 13 L<Ety>, 15 L<Vec>,
17 Fct, 20 Cfg, 21 Pfb, 22 L<Cfg>, 23 L<Pfb>, 24 L<Fct>, 25 Struct, 26 L<Struct>, 27 Dict, 30 Cred, 31 L<Cred>). A value of type T has its payload in field **10 + T** (Str 16, L<Str> 21, Struct 35, Dict 37, Cred 40, L<Cred> 41; a list of credentials is packed varints).
Payloads:

| Type | Payload |
|---|---|
| Str / Int / Bol / Ety / Gid / Fct | `{1: element}`: string / varint (an Int is an int32, a negative one sign-extended to 10 bytes) / 0 or 1 / varint |
| Flt | `{1: fixed32}` |
| Vec | `{1: {1: x, 2: y, 3: z}}`, fixed32 each; a zero component is left out |
| Cfg / Pfb | `{1: {2: id}}` (the inner message is empty for 0) |
| lists | `{1: element}*`; Int, Bol, Ety, Gid, Fct and Flt lists are **packed** (one length-delimited `1`, varints / fixed32), Str, Vec, Cfg and Pfb lists repeat the field |
| Struct | `{1: field value}*, 501: struct id, 502: {2: 28, 4: n}`; each field is a value (type id, payload) with its name in 501 |
| L<Struct> | `{1: struct value}*, 501: struct id`; an element is a whole value (`{1: 25, 2: type info, 35: {…}}`) |
| Dict | `{501: key, 502: value, 503: key type id, 504: value type id, 505: n}`; key and value are whole values; the key / value type is Str (6) when the type id is left out in the *declared type* (field 6) |

An absent element is the zero value (`""`, 0, false, a zero vector, id 0, an empty list, and a dictionary without `501`). Every type occurs in observed files. A dictionary with several pairs repeats `501` / `502` (the *i*-th key goes with the *i*-th value); values may be lists or structs. Not known: the selector in a dictionary's type info (`66` for a Str key, 46 Int, 26 Gid, 106 Cfg,
126 Pfb, 86 Fct, 6 Ety), field 5 (always 1 in the files observed), the struct field `502`, and whether a `.gia` can hold the stage (no observed `.gia` has one; a stage's variables are known only from `.gil`).
The editor cannot give an Entity variable a value, so Entity values and Entity-keyed dictionaries read as empty.

The save variables of a level are not in this list but in root 31 ("In-game saves", below).

A creation entity (`.gia` class 4) names its creation prefab like an object entity (`12 → 1 → 2 → 1`).

### In-game saves

Root 31 lists the level's in-game saves, each a resource of class 41 (named by `501`). The entry layout is `1 { 1: guid, 2: { 1: 1, 2: slot*, 501: name } }`; an older layout has the single
entry `3 { 1: guid, 2: 1, 100: { 1: { 501: name } } }` ("Temporary In-game Save Data") and no slots.

    slot = { 1: index, 2: { 1: 1, 2: struct id }, 3: n, 4: name }

A slot is a **save variable**: a list of the structs with the id in `2.2`, named by `4`, with no initial content. `1` counts the slots of a save from 1; `3` is 1 or 2 in the files observed (not decoded).
Several saves may hold slots of the same name.

### Mirrored saves

Root 54 lists the level's mirrored saves (class 41, like in-game saves). Entry: `1 { 1: guid, 2: body }` with

    body = { 1: kind, 2: { 1: 1, 2: generated struct id }, 3: variable name, 501: save name, 502: content slot, 503: "Primary Key" }
    content slot = { 1: 2, 2: { 1: 1, 2: data struct id }, 3, 4: "Data Content" }

The editor generates a structure for each mirrored save (fields Primary Key: Int and Data Content: list of the data struct) and a variable on the players named `2_mirror_1` (like `1_chip_1` for in-game saves). Unlike a save slot, the variable is of type Struct (struct id = the generated struct), not a list. Entry `2 { 1: guid, 2: { 501: name } }` is the temporary playtest data of the save. Root 55 lists player notifications: `1 { 1: guid, 2: { 2: 1, 3: { 1: 1, 2: struct id }, 4: 1, 5: 1, 501: name } }`.

No template or entity refers to a save: a player template of a level with saves is stored exactly like one of a level without. The editor offers the save variables on the players, and a graph reads and writes one
with the custom-variable nodes on a player entity, by the slot's name.

### Static vs dynamic entities

The game distinguishes *static* entities (no stage limit) from *dynamic* ones (counted against the 3000 limit). In a root-5 entry (a template's root-4
entry: field 8) a **dynamic component list** is held in field 7: hit effects, unit status, …. The rule that fits all observed files:

> an entity is dynamic if its dynamic list holds a component whose kind is **not 1**.

* A native static entity may have a list with exactly one component, kind 1 (`08 01 10 01 5a 00`). Dynamic ones have kinds like
  18, 1, 3, 19, 6, 14 (18, 3, 19 when stripped of everything removable; 40, 1, 3 for players).
* Base config ids do **not** decide it: a static entity converted to dynamic keeps its static config id (e.g. 20001430), and dynamic natives use others (20001856).
* Converting between static and dynamic in the editor adds or removes the list. Creation entities always have it.
* Whether the list can ever disappear entirely for a dynamic entity is unknown. Prefabs (class 1) are not classified.
* In a `.gia` the entity definition is in the resource's field 12: `12 → 1 = {1 guid, 2 {1 base config, 2 1}, 5 [components], 6 [components], 7 [dynamic components], 8 base config}`;
  the rule is the same.

## 9. Folders: where the editor filed things

**Folder index = root 6** (a `.gil` only; a `.gia` has no information on where a graph was saved).
`{1: family entry}*`, an entry = `{1: family id, 2: root node, 3: default tab}`. Both nodes are `{1: name, 3: number, 4: custom folder*, 5: item*}`; an item is
`{1: type code, 2: guid}`. The root node is named `root` and holds the custom folders (`4: {1: "New Folder", 3: n, 5: items}`); the default tab holds
the items that are in no folder. **The name of the default tab is localised** (`"Uncategorized Tab"` in an English client, `"Default Category"`,
`"Player Template"`, `"Class"` in some families), so it cannot be compared against. The `3` numbers are 1 for the root, 2 for the default tab and 3, 4, 5, … for the
custom folders in the order they were created.

**Order, as the editor lists things:**

* **Custom folders** are listed in the order they are stored (= creation order), not alphabetically. The default tab is told by its place in the index (`DEFAULT_TAB_RANK`), not by its name, which is localized; the tool prints it as `/(default)/` (`folderLabel` in `model.mjs`).
* **Items inside a folder** are listed in the stored order of the folder's item list for everything except graphs. That order is the order they were
  *moved into* the folder, not their GUID order. **Graphs are the exception: the editor sorts them alphabetically inside a folder.**
* **The default tab comes first for graphs and last for every other kind of resource** (prefabs, statuses, skills, …).
* The graph kinds are listed in their own tabs; this project lists them in the order entity, status, class, item, composites, character skill, creation
  skill, creation status, creation decision, boolean filter, integer filter, control skill.

Families seen, with the type code of their items:

| family | what | type code | notes |
|---|---|---|---|
| 4 | entity graphs | 800 | service domain 20000 |
| 13 | boolean filter graphs | 2100 | 20001 |
| 14 | character skill graphs | 2200 | 20002 |
| 15 | status graphs | 2300 | 20003 |
| 16 | class graphs | 2400 | 20004 |
| 20 | item graphs | 4300 | 20005 |
| 57 | integer filter graphs | 6300 | 20006 |
| 58 | creation decision | 20007 | 6600 |
| 59 | creation skill | status | 20008 | 6700 |
| 60 | creation status | 20009 | 6800 |
| 67 | character control skill graphs | 7400 | 20010 |
| 6 | prefabs (templates, root 4 band 1) | 100 | custom folders and a default tab |
| 11 | status configs (root 15, type 1) | 1900 | same |
| 12 | skills (root 15, type 6) | 2800 | same |
| 61 | custom creation skills (root 15, type 28) | 6900 | same |
| 68 | character control skills (root 15, type 36) | 7500 | same |
| 3 | every entity and prefab instance | 100 / 200 / 400 | only a default tab; repeats the prefabs of family 6 |
| 9, 10, 22, 56, 204, 35, 109, 110 | player templates, classes, … | 1700, 1800, 3800, 5400, 6400, 3000 | a default tab only; not decoded |

* **An item is keyed by family *and* type *and* GUID.** GUIDs repeat across kinds (a prefab and a status config can both be `1077936129`), and the type
  code alone is not enough either: family 3 lists the prefabs again with the same code 100 as family 6, in its own default tab, so reading by type alone
  puts every prefab in the default tab.
* Every graph is in exactly one folder or tab.
* The other families (ui, entities, …) have tabs of their own; most hold nothing in the files observed and are not decoded.
* **Composite folders live elsewhere.** Root 10 field 3 is the *palette*: `3: {1: 2, 2: {1: "Composite Node", 2: {1: <folder name>, 3: {1: <locator>}*}*}}`, where the locator is of kind 22001 and its `runtime_id` (5) is the **declaration's** id, the one a
  call node carries as its shell id. **It is not the body's GUID**: the two can be equal in a small file, which hides the difference
  (the palette's own name is not a folder). The folders are stored in the order the editor lists them. Only composites in a **custom** folder are listed; a
  composite in no folder is not listed at all and sits in the default tab, which is listed first, alphabetically by the composite's name (the name is that
  of its declaration; the body has none). Composite bodies are not in root 6.

## 10. Known gaps and uncertainties

* Struct field **default values** (`TypeDef3` fields 21 / 35 / 36) and map/struct typed defaults: kept as raw bytes.
* The interior of non-graph resources (prefabs, terrain, UI, cameras, …): only name, class and GUID are read, plus mounts, local filters, the dynamic flag and the custom variables of entities and templates. Of a skill only the type and the graph calls of its timeline are read (see "Skills").
* `val_struct` / `val_map` literal *pin values* are implemented from the schema but no observed file contains one, so that path is untested; so are
  struct-typed graph variables and client-side composite/struct usage.
* The projectile-versus-object split rests on one observed base-config id. Class 41 (save data) has no name in the `.gia` enum.
* `client_inline` (see section 5) and a second layer inside signal declarations appear in 7.1.0 files and are not decoded; `.gil` root 50 (`{2: 1}`) and root 41 (5 in standard stages, 4 in shared ones) are not understood. Files of 7.2.0 have field 103 inside a node's `context_declaration` (3 bytes, `12 01 01`), also not decoded. Signal declarations of 7.3.0 carry field 4 in `send_signal` / `listen_signal` (a resource reference) and field 108 in `impl` (`{1: signal name, 2: the same reference}`), not decoded.
* The dynamic-list rule (section 8) is based on a few files.
* Struct variable definitions of generated structures carry fields that are kept as raw bytes (`TypeDef3` 15, 17, 22 and field 4 of a variable, 1). Of the newly exportable systems (peripheral system with score groups, achievements and leaderboard; background music; stage settings; mirrored save playtest data; player notifications) a `.gia` holds resources in kinds 32, 33, 34, 37 and 38, not decoded. The three flag values of a section in `.gils` (`flag_3`, `category`, `flag_5`) are shown raw.
* All observations come from game versions 7.0.0 to 7.3.0 and files saved by them. The editor's UI language affects stored default names and the default-tab name.
