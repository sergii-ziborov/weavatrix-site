## A code question needs a source location

The first Weavatrix commit in July 2026 described a code graph and a way to inspect what a change could affect. The practical motivation was a familiar exchange with a coding agent. Ask where a server is wired up, and the answer often starts with a plausible interpretation of a filename. That interpretation may be a reasonable search lead. It becomes useful for review when you can open the declaration and the caller, read their surrounding code and tell whether they are part of the path you intend to change.

A repository graph gives that process a structure. It can represent a source file, a function, a module or a package as an entity, then associate relations such as a call or an import with those entities. A query can follow the relevant relation without making the caller restate every filename as a text search. The useful output is a short path with enough source evidence to check it. A diagram showing thousands of entities has a different purpose. It helps with orientation, but leaves the original question open until you can point to the code.

Consider a Rust function that builds an MCP server. The function itself tells you which handlers are assembled. A caller may reveal the options used by a command-line invocation. Another caller might use a test configuration. In a review, “this function has two callers” and “this path is used at launch” are separate statements. A reference result can seed the second investigation. You still need to check how the calling function is reached, which flags or feature conditions apply, and how the program behaves when initialization fails.

### Give each claim a size you can verify

An evidence trail works best when the unit of review is small. Put the declaration and the relevant call sites in the same packet. Keep a path and a line for each. Name whether the relationship is an import, a direct call, a resolved reference or a candidate inferred from available syntax. If you must infer a connection across a configuration file, show the registration alongside the candidate. The person picking up the task should be able to check that small packet against the exact revision without reproducing your entire investigation.

A location alone can establish that a string or construct exists. It takes more to show that a call resolves to a specific function. For example, a test might declare its own function with the same name as a public helper. A search for the identifier will find both. An exact graph identity or a result that uses the source position can help distinguish them. If the graph returns several candidates, that is useful information about the query. It gives you the next question to ask and keeps an uncertain edge from being presented as a fact.

This also affects the language to use in a pull request. “I found no direct call sites in the scanned Rust source” makes the scope of the observation visible. “This function is unused” claims considerably more. The code could be called through a trait, consumed from another workspace, or compiled only for one feature combination. Those possibilities carry different next steps. Check an API declaration or build target for an external entry point. Inspect the selected trait implementation for dispatch. Run the relevant test or build if the answer depends on a condition that static evidence cannot resolve.

### What the graph has to store

Three details decide whether graph output can help a human reviewer. The first is identity. A short function label is readable, while a repository-scoped identity can distinguish two equivalent spellings. The second is provenance. A graph edge should explain enough about its extraction or resolution to judge what the edge supports. The third is revision. A source span is a coordinate in the content that was indexed. A checkout that has acquired new imports or reordered declarations since the scan can make that coordinate misleading.

Line numbers are convenient for opening a file. Character columns can make repeated labels on a single line usable. The file path is most portable when it is relative to the checked-out repository, and repository identity matters whenever the agent has several workspaces at hand. A good review packet contains the root or repository name plus a revision identifier and any indication that the working tree differs. This lets a recipient work out whether a link points to a published commit or to local content they cannot access.

Keep relations separate from ownership. A source file may own a declaration, import a helper and call another function. Those three edges mean different things. A directory can contain a file that contains a type without every operation on the type becoming a relation to the directory itself. Architecture views often group those edges into a module-level summary. That summary is useful for locating concentrations of coupling. Open the individual witness edges to see whether each step in the grouping describes a real code dependency.

<!-- figure -->

## Check a function using the real host

A short Weavatrix MCP evaluation used the Rust host checkout identified by commit 3a10a19. The harness asked for build_parallel_server by label. The go_to_definition tool resolved the declaration at src/mcp/server/parallel.rs on line 69. The find_references tool identified the call from serve_mcp at src/main.rs on line 59. Before timing either action, the harness looked at those exact lines in source. The check was deliberately modest. It established that those two answers matched the fixture, then measured repeated calls on the loaded graph.

Those results are worth reproducing once because they force the tool and the reviewer to agree on a concrete claim. Open the results in the editor. Notice whether the result includes the declaration itself among the reference rows and separate that row from usage. Check the kind of each returned relation. The caller is more useful than a list of all matching labels because it gives you the enclosing function and a file. If your next task is to change the server entry point, serve_mcp becomes a starting point for looking at launch parameters and error handling.

The installed MCP host in that run was weavatrix 1.17.20. Its full profile advertised 66 tools and used engine 2.17.18. Those numbers describe that released pair. The Rust library later documented a 2.17.23 engine run. An agent that receives a new checkout or a different executable should ask the running MCP server for its actual catalog. The catalog also describes accepted inputs. Passing a field called symbol looks natural, but the example takes label. Checking the schema avoids spending a turn guessing which wrapper expects which name.

### Use search when you need breadth

Text search has a straightforward failure model. A match tells you that a string occurs in a selected corpus. Searching for a rare error message can get you to its owner faster than building a new graph. Searches also find usages in templates and comments that an operation focused on typed references may intentionally exclude. Graph queries earn their keep when ownership, relation kind or follow-up traversal matters. You can start with search, use source positions to disambiguate the result, then ask the graph for references or neighbors on that entity.

Try a simple two-pass pattern when onboarding to an unfamiliar repository. Search for a named feature or a public API surface. Read the two or three most plausible files and choose one entry point. Ask for the definition and references for that entry point. Finally, trace the most relevant inbound edge and the first outbound dependency. A few facts usually suffice to choose a next file or test. If the query returns a broad partial result, narrow the name or path before increasing the result budget.

When preparing a refactor, use a complementary order. Identify the declaration precisely, collect likely references, and search for names or string-based registrations outside the graph's coverage. Then compare that evidence with the preview produced by Weavatrix Refactor. A reference map is allowed to be informative without being complete enough to authorize a write. Preserve the writing tool's explicit confirmation boundary. Review source spans and the list of affected files before applying a multi-file plan.

### Make unknown evidence visible

Automatic extraction has practical limits. A generated source directory can arrive after the index was built. A trait object or dynamically loaded module may hide its target behind a runtime choice. A SQL table name can be assembled from configuration. An HTTP client can interpolate a route fragment received at runtime. A static graph can represent the source that assembles such a value or show a declared contract. It cannot observe every execution environment by reading the repository.

Make unknowns specific. “The target depends on a deployment value” is a useful reason to inspect deployment configuration. “No source path to the route was found” invites a check for generated files or a different route root. “The graph stopped after a configured edge limit” points to an explicit parameter or a smaller subgraph. An empty list without the search scope is difficult to use. A bounded list paired with its stopping condition can guide a deliberate second request.

<!-- figure -->

## Follow a change through the code

Imagine a handler is getting a new optional argument. Start from its declaration and list direct callers. Identify the interface that exposes the handler, such as a CLI parser, a registry or a route. Find whether a compatibility alias points to the same implementation and inspect tests covering the existing argument behavior. Save separate claims for the wire boundary and the implementation. A test that invokes a function with a typed value can pass while the parser still rejects the serialized input. A graph can lead you to both surfaces. Only the respective execution verifies each claim.

The first pass may establish that two entry points reach the handler. The second pass should assess the branch where the new behavior matters. Explain what would change if the option is absent, how invalid input is handled, and which errors should retain their previous meaning. Incompatibility can be introduced by an otherwise tiny source change when an optional field is accidentally added to a required schema or a response property changes type. Source evidence makes these surfaces visible before the diff is written.

For a larger change, organize the evidence as a path from entry point to behavior. Put edge types next to the source references. A call from a controller to a repository can be an ordinary dependency, while a match from a configuration key to a module may be a candidate. A test path is another relation, with its own limitations. Show where the code belongs, what depends on it and which checks actually execute the path. Each of those facts answers a different review question.

### Compare an architectural rule against its evidence

An architecture rule may say that a domain package cannot import infrastructure directly. A graph can identify cross-layer imports and provide their source paths. A comparison needs the declared policy and the evidence that supplied both sides. If a package is categorized by its directory name alone, treat that categorization as provisional. Verify how repository owners define component responsibility, and check if an exclusion or compatibility boundary is explicitly documented.

The strongest checks spell out what a violation contains. Record an origin, a destination, a relation that the rule prohibits and any exceptions considered. That level of detail allows teams to distinguish a direct dependency from an aggregate visual effect where several independent files contribute edges to one module pair. Module diagrams help prioritize discussion, but a policy exception needs a specific source dependency. A reproducible witness is a better input to review than a percentage purporting to summarize the design.

When several rules refer to the same import, keep one source location as the shared evidence and list the rules separately. Removing a redundant import can resolve all applicable checks, but temporarily suppressing one rule may leave the others in force. This separation also helps when a rule evolves. The result of a run should identify the contract and revision used, so a later reader can distinguish a policy change from a code change.

### Test a negative result on purpose

A useful trial contains a function that genuinely has no callers inside the scanned repository and another function that has a caller just outside a default search boundary. Ask the engine similar questions about both. The difference in the answer shows whether exclusions and visibility are understandable to the reviewer. If tests are filtered, turn that filter off for a specific follow-up and confirm that the expected test reference appears in the larger scope. This is a better exercise than asking the engine to enumerate every symbol and assuming that a plausible total reveals coverage.

Try the same exercise with a file changed after the session starts. Check whether the graph refresh policy captures the edit under your actual workload. Save an example where the architecture policy changes without the code changing as well. If a practice relies on revision-aware evidence, both the source revision and the policy revision matter. When you discover a mismatch, request a fresh graph and compare the result before claiming there is a behavioral regression.

<!-- figure -->

## Make the evidence travel with the work

An agent often hands off work to another agent or a human after making the first local change. Preserve a concise description of the question, the repository revision, the declaration or component queried, the confirmed edges and any unresolved case. Avoid pasting an unbounded graph. An engineering review usually needs a few source excerpts, a pointer to the contract and a record of how the known path was checked. The exhaustive graph can stay available to reproduce deeper queries.

You can structure that handoff in four small paragraphs. The first states the decision and scope. The second shows the direct evidence with file and line. The third explains open questions and the next verification that could settle them. The fourth records actual test outcomes. In particular, separate test candidates from passed tests. If no test has run, leave the candidate list as work to do. A reviewer can follow that distinction quickly even when the original discussion is unavailable.

Weavatrix Rust and the native MCP host support different integrations. A Rust program can own the analysis session and decide how to expose operations and serialize the evidence. An agent can connect through the MCP host and select a profile matched to the job. Independently versioned JavaScript tools give teams another integration path when their workflow already runs on Node. Compare the methods and output contracts in the version you actually use. A shared operation name is a useful point of orientation that still leaves room for differences in arguments, result fields and language coverage.

### Check the useful property first

The July repository graph idea remains useful when it makes a small engineering decision easier to verify. Ask for a declaration, an inbound call, a contract path or a test candidate. Record whether the result gives a source span. Open the file and compare it to the claim. If it points to the right code with enough detail, advance the task. If it returns another candidate or a bounded unknown, use that information to tighten the next check. The graph saves time where it reduces the distance between a question and something you can inspect.

Teams can measure that property locally. Pick a recent change where there was a genuine question about ownership or impact. Choose a pinned checkout and save two or three expected facts established in code. Record whether the agent found them, how it dealt with an ambiguous symbol and what tests it chose. Include one case where text search works well and another where the relation matters more than the name. Such an evaluation is small enough to repeat when the engine changes, and useful enough to inform a decision about adding it to a project.

Include the same standard in your documentation. If an example claims to show a reference through a mock implementation, specify the file, definition and test that demonstrate it. If an architecture diagram compresses details, link to the narrower verification. If a release changes an earlier extraction limitation, show a fixture that exercises the change. These examples give future maintainers a way to tell whether later changes preserve the capability they care about.

For concrete timing data and the source checks from the fixture described here, see the [Weavatrix MCP benchmark](https://github.com/sergii-ziborov/weavatrix/blob/main/docs/benchmarks.md). For definitions of operations and input fields, consult the [native MCP catalog](https://github.com/sergii-ziborov/weavatrix#the-66-operations). Keep these two kinds of documentation close in a workflow, so an advertised feature and an observed result remain distinguishable.
