## Start with the work the agent needs to do

The Weavatrix site published an MCP catalog field note in September 2026. It examined how much information an agent needs to choose a tool and how much it needs to verify a result. Both can occupy part of a conversation's context. A catalog describes operations and their inputs. A result describes what happened for a particular request. Reducing the first does not automatically control the second. A useful setup has a plan for both.

A full catalog is convenient when exploring a new domain or discovering how the product fits a project. An agent working only on a source-level rename needs fewer kinds of capability. It may use read-only navigation to gather evidence and a refactor profile to preview the edit. A task that examines multiple API surfaces has a different shape. It may need contract tracing, source search and exact symbol lookup. Decide what the agent should be able to do before selecting its server configuration.

Record what the installed process actually advertises. MCP tools have a name, a description and an input schema. The Weavatrix native package tested in December was 1.17.20 and advertised 66 operations under its full profile. Descriptions and fields may vary across versions and other profiles. The JavaScript lineup is separately maintained. If an agent produces a call against an unknown method, inspect the live list and the active process identity before assuming the implementation failed. A configuration mismatch can look like a tool defect.

### Choose tools by question

Map a question to the smallest operation that can yield evidence. “Where is this method defined” suggests an exact definition lookup. “Which function calls it” asks for references and their enclosing call sites. “Can I change this module without affecting the CLI” requires a path from an entry point through dependencies, and likely test selection or impact analysis. “Which configuration files define a particular workflow” may ask for a domain-specific inventory. Each case has a distinct expected result and a different need for context.

Use the tool's schema to select arguments. A name that makes sense in your mental model may differ from the field accepted by the protocol. In one verified example, the request to find a definition used label for build_parallel_server. Sending symbol instead produced an input error. The tool list gives the agent the accepted argument surface; the example fixture helps confirm how the tool responds. Exact requests save time here because repeated guesses waste messages and provide no new evidence.

A search result should remain navigable. Ask for a bounded number of matches and include enough surrounding context to identify the content. If a match names a method but not a file, request the location. If a graph result shows multiple entities with similar labels, narrow the query with a file path or source coordinate. If you need structure, ask for a graph-supported relation instead of a longer raw search excerpt. A useful sequence alternates between discovery and exact checks as the task becomes more specific.

### Separate access from availability

An advertised writing tool deserves an explicit review boundary. Reading source to understand a change is a separate action from applying a cross-file edit. Connecting Weavatrix Rust for navigation does not cause the engine to rewrite the files it analyzes. The separate Refactor product has preview and write operations governed by its own contracts. Configure the agent so a plan is shown and checked before the appropriate confirmation. Do not infer write approval from a successful analysis or a recommendation in a tool result.

Agent packages may include several tools, profiles and instructions. Check which executable and workspace each uses. Ensure the repository root is deliberate in environments with multiple worktrees. If an agent uses a tool against a sibling checkout, a relevant-looking symbol may still belong to the wrong branch. Include the active repository and revision in the evidence. This is particularly useful when the user opens a new task that inherits a running server from another editor session.

<!-- figure -->

## Measure the catalog in the client that will use it

A raw JSON tool list is one possible unit for a size calculation. Agent clients may process, hide or dynamically expose tool definitions in different ways. Some can defer loading tools until a model requests them. Others place available tool schemas into a recurring prompt segment or make them searchable through a tool-discovery function. A reported number of catalog tokens depends on the tokenizer and on exactly what strings were counted. Record both the serialization and client behavior when measuring this cost.

The historical Refactor comparison recorded 9,331 catalog tokens for the earlier full surface and 485 for the rename profile, using the stated o200k_base tokenizer. The site tied those figures to Weavatrix 1.0.5 and 1.0.6 respectively, in its August fixture. It also reported 12 of 12 protocol checks for each of nine test runs across TypeScript, Rust and Python in that setup. These numbers support a specific observation about a narrower profile and those checks under those versions. They are useful without being generalized to every future tool catalog.

That fixture also matters because protocol correctness and agent outcomes were distinct. A protocol run can verify that valid tool requests return expected kinds of results. An end-to-end Codex task can require the model to select a call, interpret the evidence, apply a change and verify the result. A client may use the smaller catalog yet produce more follow-up messages. The historical table included wall times and context totals that did not simply align with the difference in fixed catalog size. Keep the reported units and conditions attached.

To measure the catalog in a new environment, capture the observed list after initialization. Choose a common normalization that keeps descriptions and schemas and removes transport wrappers only if those wrappers are absent from the model input. Count that representation with the tokenizer intended for your model. Capture a second configuration using the same executable version, workspace and client. This isolates the expected profile change better than comparing a new release on one side with an earlier release on the other.

### Measure returned evidence separately

A tool that returns a thousand source lines may have a compact schema. A tool with a verbose description may return a single location. For context budgets, the size of each result matters along with the number of calls. An agent can follow a useful link from a short result and inspect only the source it needs. A long packet can be appropriate when the user asks for broad impact across modules. The output should match the expected breadth and show what was omitted.

Record what a result contains in a way that lets you score usefulness. For a definition check, expect one file and source span. For reference checks, expect at least a known caller and note whether declarations themselves are included. For a contract trace, require useful evidence from both ends when the question needs both. If output is truncated, record the stop reason and whether a continuation exists. A smaller payload that dropped the crucial call site is a failure for this task even if it looks attractive in a token-count table.

An output limit can reduce noise when the tool knows which rows to preserve. Setting a very small limit before disambiguating a task can hide legitimate candidates. Use the result's own metadata to decide what a follow-up should change. If the response identified many similar labels, use a file path. If it hit a defined reference limit and needs a wider caller set, request another page. If it reported a graph that does not include a checkout, switch roots or rebuild instead of increasing a response budget.

<!-- figure -->

## Build a practical configuration for daily work

For a local coding environment, start by connecting the analysis server on a known repository. Use the profile documented for the specific tool package you installed. Confirm that tools/list returns the expected family of operations. Run a short test against one known declaration and caller. This checks process startup and your understanding of the schema while anchoring the session to the intended repository. For a CLI install, record the version and the command that starts the MCP process so another person can reproduce it.

For teams that apply refactors with agent help, keep the available read-only operations and refactor operations legible in the client. A developer can use source navigation ahead of a change, then request a preview from Refactor when needed. Pair the writable configuration with a review step appropriate to your environment. Explain how to inspect edited files and how rollback works under the relevant tool version. Releasing a tool to an agent environment is more useful when users know how to tell a proposed edit from an applied one.

For a specialized investigation, look at the domain profiles documented by the host. An n8n export task needs to find specific nodes and their context. A Mermaid task may need diagram relationships rather than file imports. A Web3 ABI task can involve consumers and expected call contracts. Use the profile that exposes the supported domain operations and add generic code context when the question crosses the boundary. Verify availability by asking the running server, since names and profiles can evolve as extraction improves.

Keep configuration examples small. A page can show one native command, where the repository argument goes, and what the profile controls. Put more options behind links to the full operation reference. An engineer debugging a real setup needs to know whether the server should use stdio, what cwd it starts in and which repo it actually analyzes. Avoid combining all available flags in a single example if several of those flags are irrelevant to the scenario.

### Compare configurations on a real issue

Construct a test based on an issue the team has already solved. Start from a pinned checkout and record the expected definition, a caller, and one downstream contract or test. Run an agent with the full configuration and another with the narrower profile. Count returned evidence, judge completeness against the source checklist, and record wall time across the same requested steps. Repeat enough to distinguish one decoding or scheduling fluctuation from a profile effect. Report which tools the agent actually used as well as which tools were available.

Add a case that might expose a downside. A narrow rename setup might have too little evidence for a question involving an HTTP route or dynamically configured task. A broad setup may increase selection errors or redundant operations. Check how each approach behaves when the expected answer requires tools outside the chosen set. An agent that transparently asks for a different operation or does an honest local search can still complete the work. These outcomes are more useful to configuration decisions than a stand-alone catalog size ranking.

Review output under the same constraints a developer would face. Do not give one setup the expected answer in prompt examples and leave the other to infer the task. Use comparable models and runtime settings. If you need to measure installed-tool startup, exclude package downloads unless both entry points include them. If you aim to measure a complete task, include failed calls and retries. Save the original prompt, fixture and observed behavior so later runs can explain differences.

<!-- figure -->

## Update profiles as operations evolve

A changing project can add methods, remove overlaps or alter response schemas. Verify each important workflow against installed versions when upgrading. Have a small smoke test assert both that the tools you need are present and that they accept the expected parameters. If a method was moved to a different profile or package, adjust the reference rather than matching it by name in stale documentation. This avoids a failure where the files look compatible and the process advertises something different after startup.

Pin examples in documentation when they depend on a version. State what the count refers to, such as the full catalog of a native host release or an operation set in a Rust library build. Distinguish the raw engine's feature availability from methods advertised through MCP. A Rust application calling the engine directly can expose its own subset without constructing a protocol catalog. A JavaScript integration may use different method names or a different set of language extractors. Test the integration surface used by the intended audience.

Maintain a quick source lookup example throughout changes. The December build_parallel_server fixture is useful because a maintainer can check two fixed source lines. A multi-step smoke test can include an intentionally wrong argument and a missing symbol so callers see the input and resolution boundaries as well. For tools with write capability, test the preview stage on a disposable fixture and verify that no source bytes change before confirmation. Pair source-level correctness checks with protocol tests to detect surprises caused by recent packaging changes.

### Make the important information easy to find

A strong profile description communicates what the agent can do, what scope is expected, and what evidence a typical call returns. It links to any special prerequisites or permission gates. Put enough information near installation instructions that a user can start one session and confirm one tool. Keep the detailed schema around for tooling and advanced users. This balance lets someone browse a product page without needing to parse dozens of operation definitions at once.

The historical token example is in the [original September field note](https://github.com/sergii-ziborov/weavatrix-site/blob/4cd7bb4/site/blog.html#L53). The current [Weavatrix host README](https://github.com/sergii-ziborov/weavatrix) lists the supported profiles and groups the verified 1.17.20 operations. The [December source lookup benchmark](/blog/honest-benchmarks) shows how one fixture was checked and timed. Use those sources together when comparing setups. The profile determines availability, the schema specifies arguments, and the observed results establish how a particular task actually went.

### Audit the instructions around the tools too

A client often supplies filesystem instructions, project skills or a repository guide alongside the tool catalog. Those materials can be more important than the difference between two method counts. Check whether the same instruction is repeated in the MCP description, an agent skill and a project file. Consolidating the guidance can make behavior clearer without taking a useful operation away. A short instruction to inspect source spans and verify writes can carry more value than a long explanation copied into several contexts.

Also check the lifetime of the instructions. A machine-level agent configuration may be reused across many repositories, while a project guide belongs to one checkout. A rule that is sensible for one package can mislead work in a sibling workspace if the agent cannot tell where it applies. Identify the active root and keep project-specific paths or test commands close to the source repository. This helps interpret failures where an agent used a correct tool with the wrong local assumptions.

For a practical audit, record a representative session with one source question, an intentionally ambiguous query and a follow-up for missing evidence. Look for oversized tool results, repeated calls and instructions that contributed no new information. Adjust schema availability or tool arguments only after locating the actual cause. The goal is to make each call answer a clear question and return evidence that can be checked, while preserving access to broader capabilities when the task warrants them.
