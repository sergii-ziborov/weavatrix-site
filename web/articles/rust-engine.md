## Own the analysis session

By July 27, 2026, the site had a page for the embeddable Weavatrix Rust engine. That milestone matters to people who want repository evidence inside a tool they already own. A desktop editor, a review service and a command-line script can share a graph engine while making very different decisions about session lifetime, error handling and how much detail to show a user. The Rust library makes it possible to put that boundary inside your application instead of starting an MCP server for every analysis request.

A useful integration starts with an explicit repository root. You may ask the user to select a directory, pass it as a command-line argument or provide it as part of a job definition. Resolve the intended root and make it visible in the interface. If the program can switch between repositories, treat that switch as a deliberate selection. Editors often contain nested workspaces and concurrent worktrees. Opening a parent directory by accident can change discovery behavior and the set of files included in the graph. Labeling the root early saves time when a query contains an unexpected path.

Once the engine owns a repository, it can expose a snapshot or execute specific operations. An application that needs an overview might begin with graph counts and a module map. Another program might ask for a definition and several incoming file dependencies without serializing the entire graph. Plan the interface around the smallest result that answers the user's question. Large raw snapshots are useful for export, diagnostics and offline analysis. They are usually too large to serve as the ordinary response of an interactive interface.

### Match the entry point to the integration

The native library and the separate MCP host are distinct integration surfaces. The Rust API lets a caller own initialization and its thread model. The host defines a protocol boundary and a tool catalog for agents. A CLI is convenient for shell automation and simple manual diagnosis. Benchmarks for these entry points should be interpreted separately. A median for a warm operation in one process does not include parsing a protocol envelope, launching a binary or opening a first graph. Pick a boundary that fits the host application and measure it on that boundary.

For source-aware review in a Rust application, the smallest starting point is to open a repository and call one operation with a JSON object. The library documentation for engine version 2.17.23 shows the crate setup and the available feature selections. The public operation dispatcher accepts the engine, an operation name and arguments. The engine also offers APIs for snapshots that avoid treating the MCP tool surface as the only way to integrate. If you need strongly typed results in your own application, define the types you actually use and keep a way to inspect the underlying evidence on demand.

Here is the logical order for a first integration. Open a pinned fixture. Call graph_stats to confirm the graph exists. Call go_to_definition with a label for a known symbol. Verify the result's repository, file and line against source. Call find_references and confirm one known caller. Test the same operations with an ambiguous label. The result should either indicate the ambiguity or show you how to identify the desired candidate through a more precise argument. Keep the interface honest about that distinction.

### Keep features explicit

A default build targets the current general-purpose catalog. An application with constraints may need a smaller feature set. An embedded or mobile integration might choose a build without optional network functionality. A local CLI can deliberately include Git or other features that its operators expect. Check the feature names and operation availability in the version you ship. If an application exposes a user-selectable operation, tie availability to a checked capability rather than silently returning nothing on installations that lack it.

Features also affect platform dependencies and build targets. Cross-compiling a library for iOS is not automatically the same as compiling its command-line application for a developer laptop. The device may have a different filesystem, different networking requirements, and different expectations for where user data can reside. Verify on the actual target that the linked features compile, a graph builds from a small checkout, and the resulting source locations can be presented without paths leaking from build fixtures.

<!-- figure -->

## Model a snapshot as evidence at a revision

A graph is the engine's current representation of the scanned corpus. It has a scope and time. If a server prepares a response and files change before the editor opens the reported line, verify whether the response reports an outdated revision or the current snapshot. The visible graph may include local, uncommitted files that a remote reviewer cannot access. Preserve that distinction in any shareable result. A commit hash is useful anchoring information, but a dirty worktree cannot always be reconstructed from that hash alone.

A practical export contains a repository identifier, the applicable revision or worktree state, the graph version and the result schema. It may also carry extraction metadata, excluded paths and recorded limits. Consumers can use that information to decide if a cached answer still applies to a question asked on a slightly different checkout. Treat freshness as a property of the indexed data. An operation returning successful JSON does not imply the files remained unchanged throughout an unrelated workflow.

An application can present freshness cheaply. Put the repository label and revision at the top of the result. Show whether the graph was built or reused. Display exclusions and bounds alongside graph-level statistics. When the user navigates to a location, allow rechecking the referenced file. If a repository is edited frequently, define when the graph is refreshed and surface when indexing a changed tree is in progress. A quiet, stale answer is costlier in review than an explicit wait for the relevant revision.

### Choose what to retain in memory and on disk

A local analysis session may keep the graph in memory for fast repeated calls. A service may retain multiple sessions, each tied to a distinct checkout. A mobile application may run an analysis on a background task and store a compact graph for offline browsing. Those are hosting decisions. Define how many graphs can be active, what can be rebuilt, and which files are safe to discard. Include the source inputs, index state and exported results in your storage model as separate resources.

For often-visited checkouts, a pinned session can reduce repeated builds. Keep its key specific enough to avoid confusing two roots or two worktrees of the same repository. The display name alone is a poor key. One developer can have a release worktree and a feature worktree with the same package name. A key that uses the canonical path and separately checks revision or indexed freshness makes this relationship visible. If a consumer asks about another root, prefer a distinct session or an explicit root change.

Processing failures should have different lifetimes. If the input path no longer exists, retire or mark the session and let the user choose a new directory. If a query was invalid, keep the session and show a schema or validation error. If the graph is building, return a state that the caller can distinguish from a failure. If analysis hits a bound, you may still have evidence to display. Avoid translating all of these into an empty graph. It deprives the user of the information needed to correct the problem.

### Keep concurrency outside the assumptions of a caller

An interactive application can receive a new selection while a previous query is still in flight. Because opening and querying a repository can involve disk and CPU work, use background execution appropriate to the host's runtime. Control access to an engine's mutable state according to its documented API. Preserve the request's repository and operation so the result cannot appear under a newly selected tab. The standalone library does not require your application to adopt the native MCP server's exact parallelism model.

One safe structure is to associate each job with the root and a request identifier. Store the selected root in the view state. When a result arrives, display it only in the context that requested it. If a new checkout supersedes a previous one and the old work cannot be cancelled cheaply, discard its UI result once it finishes and release the relevant temporary resources. This pattern also applies to cached lookups. An inexpensive cache lookup can race with a user switching projects, so attach context to results independently of operation cost.

<!-- figure -->

## Design the output around the reviewer

The graph carries more information than most screens can display at once. A useful repository overview might show files, symbols and module relationships. A detail pane can show one selected node, its incoming and outgoing witnesses, and the source snippet that produced the result. The safest default is to distinguish a summary from evidence by providing a clear path to the specific file. This helps the user evaluate a relationship without interpreting every arrow in a graph visualization.

For an architecture view, use modules for orientation and concrete relationships for review. Do not discard distinctions among containment, import, dependency and call just because the view draws them with similar lines. Filtering by relation can reveal why an apparent cycle exists. A component diagram may summarize edges that originate in different files, and that summary can be valuable, but it does not imply that a single source-level call cycle has been verified. Provide the source witnesses when the answer will influence an architecture diagnosis.

An API tool needs the same discipline. A route inventory might report path strings, methods and locations. A trace may follow a server handler into related calls and match a client declaration according to available syntax. A dynamic route or configuration-derived base URL may remain unresolved. Expose the unknown in the return shape. An application can give the user a next action such as selecting a narrower route or inspecting the configuration file that holds the missing value. Rendering a partial result is often more useful than pretending the trace is complete.

### Handle bounded responses purposefully

A bounded result can stop because of the requested page size, a token budget, a graph traversal limit, or a restriction on source files. Make the stop reason comprehensible. A “show more” control is appropriate when a continuation cursor is available. A narrower filter is appropriate when the result is too broad to inspect usefully. An explicit larger traversal is appropriate when the new context justifies examining more edges. Each control should preserve the initial request where possible so a later page does not silently change scope.

Do not count a cache hit as independent evidence. It makes presentation faster. If the user is comparing two versions of a file, use the defined revision or fresh query for each side. Label which snapshot is on the left and which is on the right. This is particularly important for architecture baselines. A comparison against the latest local snapshot may answer a different question than a comparison against the last released commit, even when the filenames are identical.

For longer source snippets, avoid retaining text that you do not need. A repository viewer might display one excerpt around a symbol and let the user open the file for more. A CI report might store relative spans and no snippets in its durable record. An agent context builder can include source fragments only when they support a requested fact. The right data retention policy depends on your application and the repositories it serves. The graph's provenance allows you to expose useful links without needing to duplicate all of the source in every interface.

<!-- figure -->

## Follow the normal entry points when testing

Test on a small fixture that reflects the application's expected usage. If you build a desktop tool, choose a repository through the same file picker or opening path a user will use, build the index, select a graph node and open its source. If your tool is a service, start it with the normal configuration, make a request for a pinned root and verify the returned repository identifier and location. For a CLI, run the installed artifact rather than an imported test module when you want timing or packaging claims.

Add a fixture with similar symbol names in separate files and a known ambiguous result. Add another where a file or fixture is deliberately ignored. Confirm both that the desired definition is found and that ignored data is handled according to your published interface. Verify a modified file, a root switch and a cold start. Check that your app knows how to communicate an invalid request. These cases measure how well the user can interpret results even when the engine cannot settle the question in a single call.

Performance gates should reflect the application. Measure initial graph construction separately from steady-state lookups. Include UI responsiveness or server queueing if those factors affect users. Record hardware, corpus, version and known cache state so later measurements can be compared sensibly. A median for small fixtures tells you about the common warm path. A larger or heavily connected graph may stress extraction or traversal in a different way. Add a representative repository once the small fixtures establish correctness.

### Keep the integration maintainable

Pin the version used for examples and verify the actual operation names and input signatures. The current engine catalogue described on the site is checked against its binary. An older release can differ even if the same operation name appears in both. Save a handful of result fixtures that represent the parts of the schema your application truly relies on, and confirm them when upgrading. Avoid creating new assumptions about optional fields simply because they always appeared in your first example.

A small host-specific adapter can translate engine errors and results into your own interface. Keep it close to the normal entry point and avoid reimplementing extraction, resolution or graph traversal in the UI. Code that builds a second approximation of the graph for convenience can make the view disagree with analysis at exactly the moment a user wants to check a claim. If your interface derives fields such as display groups or counts, distinguish those derivations from engine evidence and retain the links needed to inspect their inputs.

Start with the [library README and operation reference](https://github.com/sergii-ziborov/weavatrix-rust), then reproduce the [engine benchmark](https://github.com/sergii-ziborov/weavatrix-rust/blob/main/docs/benchmarks.md) if you need a baseline. The graph is useful as a component when the surrounding program makes repository identity, revision and limits legible. Those details decide whether a fast result can be used by a developer who has to edit, review or explain the software afterward.

When adding the engine to an existing application, write down one capability you expect to remove from the old architecture. A command that previously spawned a separate analysis process might become a direct library call. A tool that rendered a static repository diagram could start offering the underlying source spans. Measure that change as a concrete improvement in the hosting application's workflow. Keep an observable fallback for repositories that exceed its supported limits. It gives maintainers a way to use the application while investigating a slow or incomplete analysis.

A useful operations log can be small. Store the engine version, the normalized root identifier, the request family, elapsed time and a bounded status field. Keep full source text out of telemetry unless the user deliberately requests diagnostic export. These fields suffice to distinguish a slow graph build from repeated warm calls, or an input error from a modified checkout. On a mobile target, the user usually needs the same facts expressed in plain language near the repository card.
