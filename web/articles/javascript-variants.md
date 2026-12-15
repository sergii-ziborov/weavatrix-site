## Choose a product and an implementation separately

The native Refactor 1.0.17 release recorded a November 2026 pin to engine 2.17.17 and refactor crate 0.1.13. By then the Weavatrix family had two independent choices for a developer. The first was the task. Repository exploration and source rewriting have different consequences even when they understand some of the same language constructs. The second was the implementation and integration surface. Native Rust and the JavaScript variants can fit different environments, with separate packages and operation contracts.

The distinction between product and implementation prevents confusing version claims. Weavatrix Rust is the analysis engine and can be embedded in a Rust application. The native MCP host exposes engine-backed tools to coding agents. Weavatrix JS is a separately versioned JavaScript implementation with a local analysis catalog of its own. Weavatrix Refactor handles planned edits and explicit write workflows. Refactor JS is the JavaScript line for that product. Having both language variants does not imply that a method in one is available with identical arguments in the other.

The useful question for a team is which operations need to be reliable in its actual repositories. A project that mostly runs TypeScript can start by inspecting definitions and refactors in its existing JavaScript environment. A Rust integration may need an in-process snapshot, chosen crate features or native language support. A mixed repo may have both sets of requirements. Test that mixed case on a representative checkout before assuming that the language a tool is written in determines every language it can analyze.

### Name the four common integration jobs

Source navigation needs definitions and callers with exact files and lines. A browser or editor view may want repository and module summaries. CI code may need machine-readable architecture evidence or change impact. Refactoring needs a way to produce and verify an edit plan and to apply the approved plan. These are separate actions. An installation guide can show which package owns each entry point so the engineering team does not connect a writing tool merely because it needs a map of the code.

If your application runs directly in Rust, ask whether it should own a Rust engine session or communicate with an MCP host process. Owning a session gives a Rust program in-process access to the graph and lets the host control the desired feature set, storage and integration. The MCP process gives agents a standard protocol and a tool catalog with argument definitions. The npm installer can distribute native binaries as part of an MCP package. Installation through npm alone therefore does not tell you whether the executable is JavaScript.

A JavaScript workflow may use a process or an import depending on its package and integration design. For a public CI environment with Node and a locked dependency set, a JS distribution can be a natural fit when it supplies the needed operations. For a developer who already uses a native MCP setup based on the Rust engine, switching to JavaScript just because the analyzed repo uses TypeScript may not improve the workflow. Check the actual operation and extraction support on both surfaces and preserve the evidence contract your callers rely on.

### Confirm the independent catalogs

The native analysis host 1.17.20 advertised 66 methods in its full MCP profile. The JavaScript analysis line documents 34 local read-only tools in its applicable profile. These counts refer to different packages and versions. More operations can open more kinds of query, but it does not settle whether a particular repository question is handled well. Read the installed catalog and run one fixture that checks the exact required capability. This is especially important with profiles, because two copies of the same binary can legitimately advertise different inventories.

The native Refactor contract lists 16 tools in its verified published schema. They include complete rename workflows, plan-producing operations, and mechanisms for verification and rollback. Verify the JavaScript line against its own reference when a task needs a specific operation. For example, a team's use of TypeScript symbol renames may rely on language-aware behavior and package setup. A general file edit plan and a semantic rename are different tools for that need even if both can eventually update the same text.

<!-- figure -->

## Begin with the same fixture

Use one checkout that both candidate implementations can read. Pin its revision, record whether the worktree has local changes, and choose a symbol with a verified definition and caller. Include an import alias or re-export when that matters in your code. Use the direct evidence from source as the expected result. Ask each implementation its corresponding question, even if the method name or argument representation differs. Score the answer according to paths, line numbers and the described evidence.

A small fixture can include an unrelated symbol with the same spelling. This reveals whether a tool finds references, searches strings, or returns a candidate requiring a narrower file or position. Verify the expected behavior when the available information is ambiguous. A warning or multiple candidates are sensible results when a definition has not been resolved. A client that chooses the first result silently may make the workflow seem easier while passing a bad identifier to the next operation.

Also test an operation that crosses a package boundary. A local import in one file is useful but may not exercise the behavior your workspace depends on. In a monorepo, include a path alias, a public package export or a dependent workspace. If your project uses CSS, SQL or generated files for runtime configuration, pick one such case and document whether and how the tool sees it. Different language versions may support some of these patterns under distinct constraints. Use a hard case along with examples that both systems can answer reliably.

### Compare outputs at the point of use

A tool can return useful information in an incompatible shape. A client may expect a field containing a source file and line, while a result from another implementation nests those values under a span. Do not treat working output in an interactive editor as an argument that an existing automation can switch packages unchanged. Inspect return shapes and mark fields that are optional, nullable or present only at certain detail levels.

Provider-specific metadata may matter too. A Rust result can tell you which graph revision supplied an edge. A JavaScript result can provide context that depends on a different representation of the graph. If an agent only consumes the file and line, much of that difference may be irrelevant. If a CI decision depends on provenance, classification or ambiguity metadata, emulating the old field names without preserving the old meaning would be misleading. Compare the data where it is used and include any needed adapter in the upgrade plan.

Keep observable constraints explicit. Report whether the selected operation reads from disk, retains a graph in memory, may access the network, or writes to source only through an approved transaction. The response schema alone may not cover those operational details. The native analysis tools leave source files unchanged, and certain tools can write their own cache or fetch selected Git content. A version of a JavaScript server described as local can have a different network boundary from another package with a supplemental online product. Check the actual profile and release notes.

### Verify both the runtime and the package graph

Transitive packages can pin their own engine versions. A product that bundles a lower-level crate or library may remain on an older release with a stable interface. An installed tool can choose platform-specific artifacts. These layers tell you why two installations named in the same guide may behave differently. Record package versions and executable versions separately so debugging starts from the environment that ran rather than the newest tag visible in a repository.

A lockfile helps recreate an environment, but also verify which command the agent actually launches. A globally installed binary can shadow a local version. An execution wrapper can download a native binary that differs by operating system and architecture. An editor may still hold a background process connected to an earlier checkout or profile. Restart the appropriate process after changing a pin, capture tools/list and repeat one source check. This makes the migration observable before users run a larger task against it.

When documenting a setup, name the supported installation path and version for each example. If a command uses npx with a pinned package, include the package name and version. If a Rust program adds a crate, show the crate name and features rather than copying a package launcher command. If Refactor needs a particular agent setup, link to its plugin or protocol reference. These smaller distinctions reduce the friction that would otherwise lead users to choose a tool based on a confusing umbrella label.

<!-- figure -->

## Evaluate a write operation without changing the comparison

A fair refactoring comparison starts with the same clean fixture and intended behavior. Choose a change within both tools' documented scope. A cross-file TypeScript rename with a few import styles is a useful example if both implementations support it. Record the definition, related callers and files you expect to remain untouched. Preview the change in two independent copies so one operation does not change the input for the other.

Compare the proposed edit locations to source. Count a good plan by whether it changes the intended ranges and avoids the unrelated matches, rather than by the number of files it touches. Check that the preview does not itself alter source. If a tool reports an unsupported use site, preserve that information in the result. A simpler transaction with an explicit unresolved path can be safer than a broader patch that silently guesses. Ask what kind of evidence would settle the unresolved case and decide if the task can proceed.

After reviewing a plan, apply it under the normal gate in the disposable fixture. Confirm that the actual diff matches the proposal. Run the repository's compiler and targeted tests. Inspect a relevant package or launch command if the change touches a public entry point. Then try rollback under expected conditions and compare the resulting tree to the pre-apply state. Introduce a separate local edit in another fixture if the tool advertises drift checks. Only evaluate a successful undo in the circumstances it supports.

The test should also reveal how an agent presents uncertainty. If the plan reports an ambiguous target, observe whether the client prompts for a location or automatically expands the scope. If one implementation uses a different plan shape, the user interface should still make the file list and classification clear. Engineers who review migrations care about the evidence behind a change and what it did to a real tree. Catalog similarity alone is a weaker signal for this decision.

### Separate startup from tooling fit

Node and native toolchains lead to different operations costs depending on how a team installs and runs software. A process spawned for every request has different performance than a host with an existing graph. A Rust library embedded into a service avoids a child process but requires that service to own state and integration. A JavaScript package may be simpler in an environment with a maintained npm registry mirror and production scripts already built around Node. Evaluate the end-to-end path, including deployment and updates, as well as operation timings.

For performance comparisons, measure equivalent tasks on the same hardware and repository. Keep initial installation, startup and warm queries separate. Include evidence checks for the outcomes returned by both tools. If one tool performs a typed traversal and another returns a ranked source search, specify which facts each answer contains. A faster response with different coverage can still be suitable for some tasks. The important step is to explain its coverage before giving the team a choice based on elapsed time alone.

If a migration gives only a small speed improvement, weigh it against the maintenance cost of package setup, pins and adapters. If one line uniquely supports the evidence required by a workflow, focus the evaluation on that difference. A team might keep an existing JS workflow for a subset of TypeScript tasks while adding the native engine for a Rust integration. Distinct entry points can coexist when their purpose and versions remain clear.

<!-- figure -->

## Make a mixed setup legible

Document the entry point for each group of users. An engineer who wants source evidence should be able to find the appropriate installation and methods on the Weavatrix Rust product page. A developer who wants a transaction that can write validated changes should go to Refactor. A JavaScript maintainer can then follow the independently versioned variant link. Explain any version constraints for a pipeline that depends on a stable response shape or requires confirmation in a particular agent client.

Test the public and internal boundaries at upgrades. Keep fixture checks for advertised operations, unsupported fields, a real definition and caller, and a typical write preview where relevant. Capture an engine revision when available and a repository revision in the test data. Verify that the configured root and feature selections still match your deployment. If a plugin begins shipping a different embedded version, update the matrix and repeat the checks rather than reusing prior output as evidence.

A useful team record can fit in a small table with columns for product, installation, version, operation and validated evidence. Note the independent benchmark result only when its conditions match the question. Link to package documentation for broader details and avoid copying outdated method lists downstream when the server can supply its own. Over time, this approach gives a team a reliable way to keep native and JavaScript options available without confusing their guarantees.

The current product entry points are [Weavatrix Rust](/rust) and [Weavatrix Refactor](/refactor). Independent JavaScript source lives in [weavatrix-js](https://github.com/sergii-ziborov/weavatrix-js) and [weavatrix-refactor-js](https://github.com/sergii-ziborov/weavatrix-refactor-js). The November release pin mentioned here belongs to the native Refactor line. Use the documented versions and fixture checks when evaluating a real transition, especially when the next step will modify source instead of reading it.

### Plan the operational handover

If a team adds the native package while keeping JavaScript integrations active, make both entry points unambiguous in their configuration files and logs. Capture the effective repository root and tool identity for a sample run. If the host supports several MCP profiles, name the configured server instances so users can tell which offers analysis and which can produce a write plan. Test the normal editor startup path instead of relying on a separate shell command with a different working directory.

Avoid editing an existing automation's package pin and its expected response contract without keeping a clear baseline. In one integration branch, run the old setup on the pinned fixture and save the outputs relevant to callers. Then change the implementation, run the same workflow, and compare. Where a response changed from a direct field to a nested span, adjust the integration explicitly and verify downstream links. Where an operation returned wider or narrower coverage, revisit the expected facts before treating the change as formatting.

Have a rollback path for adoption. Keep the prior config and release pin available while validating the new setup. Preserve any user-facing identifiers on which another script depends, or document their intentional removal. This lets the team test one package without making all existing workflows adopt its assumptions at once. A careful handover is compatible with allowing both lines to remain useful on their own terms.
