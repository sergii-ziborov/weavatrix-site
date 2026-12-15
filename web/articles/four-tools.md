## Pick the tool for the next engineering decision

The December 2026 Weavatrix site rebuild grouped four active products by the work they do. Weavatrix Rust finds evidence about source. Weavatrix Refactor prepares and applies reviewed source changes. Cortex Loom organizes repository evidence for a coding task. Hetero measures and runs model inference on local hardware. These responsibilities describe where to start, which output to expect and what must be checked before taking the next step.

A concrete example is a retry policy change in a service. First identify the function and where callers enter. Check the shape of the configuration, the current error behavior and the tests capable of confirming it. If the task spans several modules, a context packet can collect the evidence that a coding agent needs. When the proposed patch includes moving or renaming a symbol, prepare a refactor plan and review it before making a write. If the service happens to run a local model, a runtime investigation can continue separately with the same user-facing workload as an inference fixture.

That separation is useful even within one conversation. A graph lookup can establish the location of a declaration. It describes code, so the result is evidence for a possible change. A packet can say which requirements are covered and where evidence is missing. Neither operation provides write authority. A refactoring preview describes an explicit intervention. A performance comparison describes behavior under its recorded workload. Every output can be accurate in its own scope without becoming an answer to the other questions.

### Follow a definition and confirm the path

Start with Weavatrix Rust if the immediate question is what the code does. Ask the native MCP host for its advertised tool list after opening the desired workspace. Use an exact definition lookup to locate the declaration. If a returned candidate is ambiguous, choose using the file or source location. Find the references and identify the enclosing callers. Read one representative caller to see how it builds parameters and handles the result.

For an API change, trace the public boundary too. A repository can register a handler through a CLI table, a router, a configuration file or a generated wrapper. The body of a Rust function shows only part of that behavior. Check the actual route or command schema and inspect where a caller prepares its input. If the setup relies on dynamic registration or a deployment configuration that is unavailable, keep the gap visible. You can still verify the parts that the checkout reveals.

When a change affects an architectural rule, compare the declared rule to a source-level witness. A graph can show import and dependency relationships or clusters of module-level edges. An aggregate diagram helps find the region. The actionable case is a particular module or import with a concrete source span. Save that reference along with the contract revision. Another developer can then judge the rule and code together rather than trying to reproduce the investigation from a vague diagram.

### Pick a usable source analysis surface

A coding agent can connect to the native MCP host. A Rust application can link the engine to run in process. The separate JavaScript analysis project serves workflows that need its supported local tools. The native MCP version 1.17.20 was verified to expose 66 operations in its full profile, and the standalone engine report describes 2.17.23. Use release-specific claims. A running executable's tool list and schema are better inputs for automation than a general product brochure.

The full analysis catalog contains graph orientation, change impact, source context, quality checks, API tracing, architecture checks, Git operations and domain-specific inspection. A task about one definition usually needs only a small subset. Begin with the operation that answers the question, and keep the repository and revision explicit. The same graph can support broader questions later without making an agent consume the entire graph for each lookup.

<!-- figure -->

## Package context when the question grows

Use Cortex Loom when a coding task requires evidence from several parts of a project. A task about error classification may need a definition, a caller, a configuration value and a test. Prepare a packet with those requirements in mind. Review the report to see which facts it could find and whether it could show exact source. Expand a specific missing facet when you know what question is still open. Avoid replacing a clear one-file lookup with a lengthy multi-step procedure when the task is already narrow.

Cortex relies on Weavatrix for repository facts and owns evidence selection and coverage. It can return a compact packet while recording the evidence it did not establish. That difference matters in handoffs. A packet can be passed to someone else with its task, revision and source anchors, so they understand what was confirmed by tools and where their judgment is needed. A reasonable handoff includes any requirement that needs a human or an execution test, such as identifying the deployment profile or running a fixture.

An evidence packet is an input to an agent. It does not finish the task by itself. When a packet says a retry limit came from a configuration file, read where that value is applied and verify at least one execution route. If a graph identifies a test candidate, inspect the assertion or run the test instead of marking the requirement verified. Coverage of declared facts is narrower than proof that the system satisfies all its requirements. Keeping that difference visible allows a small context to remain useful.

### Preserve precise scope in a larger change

Consider moving an internal helper from a CLI package into a shared engine crate. Source navigation can show callers and the public import surface. A packet can gather the ownership, dependency rule and representative tests across packages. The proposed move may modify file paths and dependencies as well as function names. Record which behavior must remain identical before planning the change. If an external consumer needs compatibility, decide whether an export follows the helper or remains at the old path as a supported bridge.

Have the agent explain where the proposed change will affect package boundaries. Directory grouping and artifact packaging can disagree. A workspace may build locally when a moved module is accidentally omitted from a distributed archive. Include a package build as a verification step if the change affects release layout. If the code is only read through an MCP tool, a protocol check may also be needed to verify that exposed input and output shapes remain stable. Such checks complement a compile run.

The evidence packet need not include every configuration and release note in the repository. Select what supports the changes under discussion, and keep unrelated open work out of a source-writing operation. When a crucial file changed since the packet was produced, refresh the source evidence before basing a new plan on its spans. In a shared repository, this is a normal part of collaboration. An earlier successful query is a record of an earlier state.

### Distinguish package availability from licensing

The current four-product site lists licenses and availability individually. Weavatrix Rust, the native Weavatrix analysis MCP, Weavatrix Refactor and their documented JavaScript variants are available under MIT in their current public repositories. Current Cortex Loom source is MIT as well. Its public source includes the CLI, MCP and related workspace code, while release and registry entries have their own published histories. The Hetero source repository is private and uses Apache-2.0. Public research notes can be read without granting access to that repository.

A label in a product card should communicate both facts where they differ. Public source availability determines whether someone can inspect a repository through the provided public link. A license describes the permissions attached to access and distribution within its terms. Previously released builds and third-party code retain their own notices. For installation and distribution decisions, follow the actual project license and release documentation rather than inferring availability from a speed chart or repository name.

<!-- figure -->

## Bring in the source-writing tool when the plan needs it

If the task defines a change to source, use the tool whose contract includes preparing and applying that change. Weavatrix Refactor's native MCP has 16 documented operations in the version checked for the site. Some can produce a rename plan and then accept an explicit confirmation. Some produce an edit plan for verification. Others advise about a delete or provide transaction operations. Check the tool schema for how to refer to spans, how to pass a plan and how confirmation works.

Use the preview to review impact. Check the declaration, representative callers, imports and tests. If a plan touches generated files or package metadata, verify which file is the true owner of the change. Cut unrelated edits from the operation. When two different changes are needed, make them separately reviewable. A small transaction is easier to check, and if it needs rollback later the person restoring source can identify its intended scope.

If the tree changed after the preview, plan again against the current files. For any automatic write, verify the diff after applying it. Run project-specific compilation and tests through their usual entry points. When changing how a command is published, test the installed or built artifact in addition to a development entry point. Report confirmed outcomes accurately. A graph result pointing at a test is a reason to execute that test, and an approved preview does not replace post-change verification.

### Measure performance on the right boundary

For repository analysis, the December example reported cold installed MCP startup through first graph stats, warm definition and reference calls, and separate in-process Rust measurements. These numbers come from a pinned 236-file fixture on Apple M4. They help someone estimate the operation's observed latency in that scenario. They do not measure the total time for an agent to understand and finish a task. A team can build a matching fixture around a recent change to verify whether the tool improves its own workflow.

For context selection, evaluate fact recall with token count. Cortex Loom's early experiment showed how a targeted packet could return the same required facts as a broader planned query arm with fewer estimated input tokens in that fixture. It also showed missing facts and failed-closed cases. That context is part of the result. If you need to prove lower overall model cost or higher task success, run the agent on the same task and record its actual prompt, result and verification behavior.

The historical Refactor benchmark measured a small rename catalog and checked protocol behavior. That helps explain why a narrower profile is sometimes appropriate. It does not give a general guarantee of cheaper coding tasks. An agent can take more turns to settle ambiguous references or run extra checks. A sound comparison keeps those calls in the record and scores the output against the user's requested edit. Numbers become comparable when they describe the same boundary and workload.

<!-- figure -->

## Evaluate Hetero as an inference runtime

Hetero belongs in the workflow only when the engineering task has a model runtime component. If a local application is slow at first token, evaluate the actual model, prompt configuration, hardware and route. Separate prefill and decode. Compare against a reference with a clearly defined output contract. The historical Hetero site reported both slower and faster contexts on an Apple M4 fixture, and kept approximate experiments where the quality gate failed out of the default path described in that report.

A repository analysis can help locate a runtime call or find the settings used to start a model. It does not measure what happened on a GPU. Execute that path with a fixed model and prompt and record latency, tokens and quality in the same run. If a routing policy moves one phase and leaves the other intact, measure the whole request as well as the winning phase. User-visible delay can include weight loading, scheduling, request transfer, tokenization and result delivery.

For a service that supports both local LLM inference and speech transcription, evaluate those capabilities with different fixtures. A Whisper transcription can involve audio length, timestamp accuracy and segmentation, while a language-model generation exercise may use greedy token agreement and decode throughput. A hardware result for one of these workflows does not automatically describe the other. Keep the methods available and accurately named so users can compare the metrics that apply to their system.

### Leave behind records a reader can reproduce

A completed investigation should give the corrected behavior, the code location, the operations used and the tests that passed. A performance experiment should give model or repository identities, hardware, software versions, inputs, repeated samples and a scope statement. Write these summaries with enough detail that a teammate can reproduce them without reading the whole agent conversation. Link to exact fixture commits and source references where possible, and preserve prior reports under their original version headings.

Archive links and product pages serve a related purpose. An old address should direct a reader to the corresponding current page or to the archived project when the product is retired. A historical field note should retain the timing and versions it measured even when the latest release changes. Putting a date beside a claim helps readers distinguish historical evidence from current behavior. The new blog is organized around project milestones, with its current publication date shown independently of the events it discusses.

One effective onboarding task for the toolkit is a small real change. Ask the agent to find a definition and caller, gather the few facts required to understand their interaction, preview any cross-file rename, and run the checks that cover the resulting behavior. If the issue involves model latency, do a separate pinned inference experiment. Compare the results to the sources, not to what a tool count might imply. You can then decide which product belongs in the normal workflow on the basis of observed evidence.

The site has individual references for [Weavatrix Rust](/rust), [Weavatrix Refactor](/refactor), [Hetero](/hetero) and [Cortex Loom](/cortex), with representative methods and scoped benchmark results. Readers who want the chronology can start with [the repository graph field note](/blog/evidence-graph) or see [all essays](/blog). Use linked raw reports for quantitative claims and the project repositories for the current operation contract. The four products become easier to choose once the output expected from each step is clear.

### A quick routing exercise for a project team

Take four recent requests and assign each one to its first evidence-producing step. For “who calls this handler,” start with the graph. For “rename this symbol across all affected packages,” start with the definition and a refactoring preview. For “give the next agent the context required to assess these retry cases,” identify the required facts and prepare a Cortex packet. For “why does the output stream stall when context grows,” reproduce the model scenario and measure prefill, decode and any interference from another workload. This exercise tests whether the site descriptions point to the same tools a teammate would actually choose.

Sometimes a request changes category once evidence arrives. A presumed Rust performance issue may trace to an oversized model invocation, or a source lookup may uncover a repetitive rename suited to a transaction. Move to the appropriate tool when the question changes. Carry the source path, version and assumption forward so the new operation has a grounded starting point. Do not carry an implied permission to write or a benchmark target from the previous stage automatically.

Keep this mapping short when sharing it internally. Add one example repository, one expected answer and one link to the relevant operation reference per product. Someone new to the toolkit should be able to verify a source claim or run a matching fixture in minutes. That is a better introduction than an exhaustive diagram that leaves the next step unstated.
