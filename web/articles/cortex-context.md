## Start with a task a packet can answer

Cortex Loom entered its public repository on August 2, 2026. The project used Weavatrix for facts about a repository and added a layer concerned with the task a coding agent was about to perform. The distinction is practical. An index can tell you where to look and offer evidence about declarations, callers, dependencies and related source. The agent still has to decide which of those facts matter now. A context packet turns that decision into an explicit list of requirements, together with the evidence that met them and the gaps that remain.

Consider a task to investigate an application's retry failure. A broad repository overview might list modules, dependency relationships and files changing most often. The task probably needs narrower facts. Which loop retries the request? What classification makes it eligible for another attempt? Where is the retry budget read? Which error is returned when the budget is exhausted? What test covers that boundary? Describe the desired facts in the task rather than assuming a list of repository symbols will answer them.

The packet can help carry this work to an agent without opening thousands of lines for every question. It also makes it easier to review a summary later. If the answer claims a retry occurs only on one error class, the evidence should point to the condition and the caller. If a configuration value could override the default, include the definition and path where the configuration is applied. A compact explanation without a link to its inputs is harder to check, even when it sounds precise.

### Write requirements at the right granularity

An evidence requirement should describe something a reviewer can check. “Understand the retry code” is a useful task title, but vague as a criterion. “Show where the retry budget is decremented” names a specific fact. “Determine whether the budget is per request or shared across requests” may require two pieces of evidence. You may need to trace initialization and see which object owns the mutable state. Define the requirement so that a plausible but incomplete excerpt cannot satisfy it.

Choose an appropriate level of exactness. A module map may suffice for orientation. A definition from the correct source file is more useful when quoting a function's accepted arguments. A test name may help identify a behavioral contract, but requires inspection or execution before it can be treated as proof of that behavior. A configuration source may require checking a fallback path as well as its declaration. Labeling the nature of the evidence helps a downstream agent use it responsibly.

Keep requirements separate even when one excerpt supports several. A condition inside a loop may establish both its maximum attempts and the terminal error. The relation between those statements is important. A requirement can be missing because the packet includes the right file but the wrong section. It can also be genuinely unresolved because the answer depends on a deployment setting unavailable in the checkout. Group these cases by what would close the gap, so an agent can choose a useful expansion rather than broadening every request.

### Use the CLI as a reproducible entry point

The documented deterministic workflow starts from a local checkout. Build the CLI from source and use doctor to inspect which capabilities are available. Run prepare with the repository path, a task file and a context limit. Read the packet and its coverage result. The expand command can request a facet such as callers when the first pass leaves a specific question. The report command gives access to the most recent packet's status. Check the release's CLI reference for arguments and actual response fields before using it in automation.

A task file gives the record a durable starting point. Keep the repository and revision visible. Use plain wording, precise symbols where you know them, and a short list of facts needed to begin work. Include the kind of output expected from the coding agent, such as a diagnosis, a proposed patch or a review of the current behavior. The packet can contain evidence about any of those actions. The task still needs the agent to make choices and verify the result.

Keep the budget reasonable for the task. A short question about one exact method usually benefits from a compact response and one or two source fragments. A proposed change across packages may need route declarations or contracts, dependency edges and several definition excerpts. A small initial packet is useful when the agent can request one missing fact. A large packet makes sense when the requirements really span more of the repository. Let the task requirements determine what should take space.

<!-- figure -->

## Read the coverage report with the sources

A coverage result compares evidence to the requirements declared for the task. A covered item means the tool found evidence that met the stated requirements according to that run's rules. A missing item invites a narrower follow-up. Contradictory facts can reflect competing definitions, differing routes or results anchored to inconsistent inputs. Stale evidence points to a revision or freshness mismatch. Treat each status as a useful description of the research state, and inspect the source before relying on an important conclusion.

If a rule says the exact source of a definition is required, a similar symbol in another module cannot satisfy that rule. A generic code excerpt can appear relevant while referring to a different API layer. Look at the declaration's file, source span and revision first. For a caller requirement, check whether the response lists actual call sites or references classified as imports, declarations or candidates. Weavatrix provides the graph and source facts. The packet should make their original meaning available after selecting a smaller subset.

An empty or incomplete packet sometimes gives the clearest next action. If it could not find the named definition, spell the identifier precisely or add a repository path. If it found the definition but no delegation path, request callers or an API trace. If graph evidence stops at a dynamic callback, search the runtime registration or test fixture. These are more productive follow-ups than asking the agent to regenerate a much bigger summary. Record which follow-up actually closed the gap for use in future evaluations.

### Distinguish lack of evidence from opposing evidence

A missing call site may be missing because the relevant package is not part of the selected checkout. Another possibility is that the call is made through an implementation chosen at runtime. A third is that there genuinely is no such relation in the workspace. These possibilities carry different implications for a patch. A packet can show that a query did not establish the claim. It cannot replace testing or source inspection needed to distinguish the causes in a real system.

Contradictions deserve the same care. Suppose two configuration files both refer to a retry limit and give different values. Their values might apply in different environments. The packet can retain both and show the original files while specifying that the active profile is unresolved. Do not merge them into a single plausible default. In a review, using the wrong environment's limit can lead to a patch that passes unit tests while failing under the deployed profile.

Developer-facing summaries should keep the consequence of the unknown close to its evidence. For example, a missing deployment setting blocks a claim about current production behavior but can still allow a source-level refactor with a test fixture. A missing declaration blocks writing a rename plan because the target is unresolved. A missing historical explanation may not block a straightforward code review. Separate these cases so the agent can continue work that the evidence supports.

### Know what a context budget counts

The August 2026 Cortex experiments compared the size and fact coverage of several approaches on four tasks. At a 4,000-token budget per task, the targeted Cortex variant reported 14,898 estimated tokens in aggregate and 18 of 24 expected facts. Planned Weavatrix results delivered the same 18 facts at 52,087 estimated tokens. A naive sweep delivered all 24 expected facts at 74,519 estimated tokens. These results illustrate tradeoffs in this corpus. They measure selected context and fact recall under the fixture's estimator. No coding model ran to demonstrate successful outcomes or overall token savings.

Raw context volume can be misleading without the expected facts. An initial round had a variant that returned a small amount of context but failed closed on three of four tasks. That result mattered because it showed where the original method was unhelpful. The later task-directed routing selected more precise operations and divided the budget among those calls. Reporting successes without showing the earlier failure would hide why the methodology changed and which limits it still had.

Evaluate a packet on the facts someone needs to act. A compact packet with every required fact is competitive under an explicit budget. A compact packet missing the deciding fact indicates work to do. A large result can be justified if it finds critical evidence that smaller approaches omit. The question for an integration is whether better focused evidence changes the time and effort needed to prepare the task. A fixture that scores source facts gives a way to examine that question before a more expensive end-to-end agent experiment.

<!-- figure -->

## Compare the packet with direct Weavatrix calls

If the task is a simple source lookup, the direct tool can be the shortest route. Ask for the definition using a precise label, then open the file. Cortex can help when the task naturally has multiple evidence requirements and the agent needs to share or revisit the result. A single packet can keep those requirements together while allowing the agent to narrow missing facets. Decide which integration you want by comparing ordinary working patterns, not the maximum number of tools in an advertised catalog.

Parts of the workflow can use both. Begin with a packet to establish where the relevant system lives and what facts are missing. Use a direct Weavatrix operation to inspect an exact route when the packet identifies its location. Expand the packet with that new evidence if its interface supports the requested facet. In a review note, keep the distinction between claims directly confirmed in source and claims that were inferred while following the graph. An agent can use both without treating all outputs as equivalent.

Cortex owns context selection and coverage. It does not take over a code review or authorize edits. Its documented Refactor support is preview-only. If your evidence leads to a proposed change, use the appropriate source-writing workflow with its own review gate and confirmation. After making a change, run the relevant tests and verify that packet evidence tied to the original revision still applies where you use it. A patch may change the location or meaning of a previously correct symbol.

### Use the packet to make omissions explicit in a handoff

Suppose you are writing a short handoff for an agent that will implement a change across a public library and a command-line wrapper. Include the existing API declaration, each known caller, the configuration conversion or parsing code, and a representative test. If only the library is checked out, say that the CLI wrapper is a separate open requirement. Give the recipient enough information to ask for the missing repository or check an integration fixture without duplicating all the work already done.

A coverage report can also be a useful review artifact when a task spans several sessions. Save the scoped question and repository revision alongside the packet. Later you can compare what was originally requested with what the resulting diff touched. A missing requirement that later caused a regression is a concrete fixture for future improvement. A requirement that was reported missing but turned out irrelevant suggests the task framing can be tightened. Either observation is more useful than testing context tools purely by whether they generate persuasive summaries.

When preparing a packet for another repository user, share the smallest set of source fragments needed for the request. Some facts can be represented as file spans that a collaborator can open locally. Explicit snippets help when a problem depends on a subtle code expression. Choose accordingly, and check how your agent host stores prompts and attachments before including private source. The local CLI can gather evidence locally. The output remains subject to however the user or calling application shares it.

<!-- figure -->

## Evaluate the workflow on a real task

Pick a recent issue with concrete evidence that can be reconstructed from a known checkout. List several facts the agent needed and attach verified source anchors. Run a broad file-based baseline, a focused set of direct Weavatrix queries, and Cortex Loom on the same task. Count the context each delivers and the expected facts present. Score whether sources are actionable independently of whether the prose makes a plausible recommendation. Add one task that depends on dynamic wiring or an unsupported case so the evaluation checks how unknowns are presented.

Compare context at the same boundary. If you estimate tokens using a workspace formula, use that same formula across all measured inputs and label it as an estimate. If a model host exposes tokenizer output, measure the actual prompts there and state which tool catalogs or system text were included. If you want to measure engineering outcomes, run the agent workflow separately, define what passing means, and record whether tests and review evidence meet that requirement.

A good first-use criterion is that the packet enables a reviewer to pick a sensible next action. It should identify entry points, demand only the evidence appropriate to the question and reveal meaningful gaps. If it consistently hides critical unknowns, inspect its requirement or routing setup before using the output for a wider decision. If it emits too much data for a simple task, choose a narrower operation or improve the task description. Context efficiency comes from preserving useful evidence under constraints, not just reducing the length of an answer.

For the actual early experiment and its methodology, read the [Cortex Loom benchmark](https://github.com/sergii-ziborov/cortex-loom/blob/main/docs/benchmark.md). The [CLI reference](https://github.com/sergii-ziborov/cortex-loom/blob/main/docs/cli.md) documents how to prepare and expand a packet. The current public source is MIT licensed. The command-line program and MCP can be built from the repository. Check the project's installation guide for published components and version requirements before planning a rollout.

### Decide when to expand

Set an explicit stopping condition when an agent can ask for additional evidence. For a review, stop once the requirements needed to assess the proposed change are supported or the remaining items have specific owners and next actions. For an investigation, spend a second request on the gap most likely to alter the diagnosis. Expanding all facets equally can crowd out the results needed now. A bounded expansion makes the packet useful even if the underlying repository is large.

For a concrete example, suppose the early packet shows the retry loop and its default policy, but the question is whether an environment override is respected. Expand the configuration application path, then inspect the caller that constructs the retry settings. If it is absent from the checkout, identify that dependency in the handoff. If it exists, include the actual merge rule and keep the original default as a separate fact. This approach preserves history within the investigation and lets a reviewer verify why a conclusion changed after the first packet.

When a repo evolves, prepare a new packet for the same question on the new revision and compare which requirements changed. A different file path may simply reflect an intentional move. A disappearing edge may reflect a discontinued integration or more limited extraction. Recheck the affected source before interpreting the difference. The useful deliverable is the revised evidence and an explanation of what it supports.
