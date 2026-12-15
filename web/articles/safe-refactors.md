## Review the meaning of the change

The first complete Refactor guide on the Weavatrix site appeared on July 22, 2026. Its subject was a different kind of task from indexing a repository. A reader can ask what depends on a declaration and then decide what to do. A writing tool needs authority to make a specific edit. That is why the critical step in a cross-file refactor is the preview. It shows the planned intervention while there is still time to notice a mistaken symbol identity, an accidental API break, or a file owned by another generator.

A rename makes the distinction concrete. Suppose a project uses an internal Rust function named load_settings and exposes a settings key with similar spelling. A task to rename the function does not necessarily imply a settings migration. Text search may also find an unrelated helper in a test module, a documentation example and a dynamically emitted identifier. The plan should explain which of those references resolve to the declaration, how the others were handled, and whether remaining cases require a separate decision. Preparing that plan turns a vague request into an edit that can be reviewed.

Start by writing down the intended before and after behavior. For an internal rename, compilation and output should stay the same for existing callers. A public rename may require keeping an alias or documenting a breaking change. Moving a source file may require fixing imports and package exports. Changing a function signature may require revisiting defaults, return values and the call sites that rely on positional arguments. Every additional behavior should be visible before you approve the write.

### Start from one definition

Locate the initiating declaration with the analysis tools. A name and a file path may suffice. Add a source position when the file contains two symbols with the same name or when a language allows overloads or implementation blocks with repeated method names. Check all relevant references before choosing the scope. If a tool reports multiple matches, inspect the candidates. Selecting the first row encourages a mistake that a larger preview can conceal.

For example, start with a small internal function that takes a configuration value and returns a constructed service. Its module imports several types and may re-export a helper used in another crate. Check the location of the function, the locations that call it, and the public surface around it. If the project exposes both a Rust API and a CLI, search for the command name and its argument identifiers as independent concerns. Names that cross a serialized interface can have compatibility requirements different from a source-level symbol.

Find the boundary of the refactor before generating a patch. A change may involve one workspace, a single package or multiple repositories. Preview the part for which the agent has a local checkout and the authority to edit. Name downstream consumers separately when their source is unavailable. That leaves a clear follow-up action and lets a reviewer assess the chance that compiled libraries or external users still rely on the old name.

### Collect candidates from different mechanisms

Static references and source searches serve complementary purposes. A typed reference can identify the definition behind a call. Searching the old spelling can catch configuration, generated registration tables, examples and compatibility fixtures that a source extractor does not classify as normal references. A package script may construct its arguments from strings. A binding generator may be the actual owner of a checked-in output file. Inspect these cases individually. Discovering an occurrence gives you a place to investigate. It does not tell you whether changing it is correct.

Filter the candidates by intent. A method used only by a test helper may be named deliberately for clarity. A snapshot file may preserve previous external output. A changelog may be accurate only if its historical term is retained. A code generator may need a source template changed while its outputs are regenerated through the project's documented workflow. All four can contain the same spelling. Their edits belong to different mechanisms, and mixing those mechanisms makes the resulting diff harder to review.

<!-- figure -->

## Treat a preview as a proposed transaction

The native Refactor 1.0.17 product has 16 refactoring operations documented in its contract. They cover workflows with different authority and evidence. The rename tools can prepare a plan and accept confirmation through their documented protocol. Other operations produce candidate edit plans. Advisory and verification operations help inspect or assess the effects. Applying an edit and rolling it back are separate actions with their own checks. Read the running tool's schema and the repository contract before sending arguments because details can change with compatibility versions.

During review, group proposed edits by the reason they exist. The definition can change once. Import sites can change because they link to it. References may change inside a namespace or via a public re-export. Tests need the new reference when they exercise the renamed behavior. Files can also be touched because a path, manifest or build script points to a moved source file. Grouping by cause helps you spot a missing kind of edit. A preview that updates the declaration and imports but never shows a snapshot or route you expected deserves a closer look.

Verify each group against a few representative source fragments. Read one caller that uses an import at the top of a file. Read one caller that uses a qualified name. Check a test and a public entry if the rename touches either. Confirm the actual proposed replacement bytes and the surrounding syntax. This is more effective than treating the list of files as a summary of correctness. A large number of affected files can mean a central definition has many callers. It can also mean the plan searched too broadly.

A preview should show where the plan could not confidently produce edits. Treat ambiguities as review work. If an opaque callback registry or generated bridge still mentions the old name, add its handling explicitly. A warning about an unsupported language or a file outside the workspace may be expected in a mixed repository. Establish what the unsupported region does. Narrow the plan when enough evidence exists for a subset, or build the missing connection first when the writing tool would leave a broken project otherwise.

### Detect a stale plan before writing

Source files can change between preview and confirmation. Another user may save a buffer. A formatter may rewrite a line. A coding agent might apply a related edit. An edit plan should be bound to the state against which its ranges were computed. Applying raw offsets to a modified file creates a risk that the wrong characters move even when the filenames look correct. The expected hashes, spans or state information depend on the operation. Review the confirmation contract and use its ordinary verification step.

When a plan becomes stale, regenerate it from the current tree and review the new diff. An update can absorb part of the edit while invalidating the rest. For example, another branch may already have renamed the declaration but kept a compatibility alias. A stale preview may present replacements that would now erase that alias or duplicate a re-export. Comparing the changed file list between previews helps, but a reviewer still needs to inspect the revised source assumptions.

Keep confirmation scoped to the operation and repository shown in the preview. A user who approves renaming one symbol has authorized edits of that plan. Moving an unrelated module or renaming a public configuration key is a new action. In an automation, preserve the distinction by recording the reviewed plan identifier and the peer review context. An agent that must re-plan should surface the difference before seeking or reusing confirmation according to the normal contract.

<!-- figure -->

## Some changes need a wider compatibility review

A signature change is often semantically larger than its diff. Suppose a function formerly accepted a timeout and a retry count, and the new design wraps those values in an options type. A planner can update direct references, but callers may have relied on a default timeout that would now be constructed somewhere else. Tests should cover omitted options, an explicit zero value, and invalid input where the old behavior had a clear contract. Check any serialized form that mirrors those settings. Public callers may pass fields by name through a binding even if Rust callers pass a struct directly.

A move has its own failure modes. Source imports may be correct while the package manifest excludes the new path. A relative URL in documentation may still reference the old directory. A runtime plugin loader might look up a bare filename. Generated exports may regenerate from a registry that did not move. Review the differences at the relevant entry points, and run the real build or packaging step if the change affects shipped artifacts. Tests of a source tree and tests of the packaged command answer different questions.

Planning an extraction requires deciding how to preserve dependencies. A function moved into a new module can expose a previously private type or lead to an import cycle. Look at which caller now owns the abstraction and which direction the new dependency goes. If the repository has an architecture rule, check the rule against the planned module relationship. This can make the lift to a separate module sensible or reveal that a narrower function in the existing component would retain the correct boundary.

A delete plan should examine path ownership and entry points. A function may have no direct calls in the current workspace yet serve as a public export, a registration target or a compatibility shim. A script can refer to it from a vendor integration. Decide how much evidence is needed to remove a piece, and record which dynamic contexts were checked. Static reference evidence can narrow the questions, but care is needed whenever a name crosses a runtime or public boundary.

### Confirm, inspect the working tree and verify execution

After approval, apply exactly the reviewed plan. Inspect the result independently, starting with the changed file set and a diff. Look at unexpected modifications and revert only the operation you own if something diverged. If the tree contained background changes, compare against the snapshot taken immediately before the action. This avoids treating pre-existing work as part of the refactor. Keep any local files and untracked artifacts outside the scope of the tested change.

Next, verify the intended behavior through ordinary entry points. For a rename, a compiler usually catches unresolved typed names. It will not identify every string-mapped registration or a documented API contract that is no longer accurate. Run targeted tests covering the normal path, and test a startup or integration path if the name is used in registration. If an example command is part of the user contract, exercise that actual command. The usual path should behave the same for a purely internal rename.

Automated checks can also verify the presence of compatibility behavior. For a public export migration, call both the old and approved new surfaces, or test that the old entry reports a deliberate deprecation. For a serialization change, assert expected fields and defaults. For an import move, execute a clean package or production build so the previous file path cannot be accidentally loaded from a stale cache. Distinguish test execution from a graph tool's test recommendations when recording the result.

<!-- figure -->

## Keep rollback concrete

The Refactor tools include ways to reverse a supported transaction. Use rollback as a deliberate operation when a verified write needs to be undone. Its scope should be inspectable. The reviewed edits may have been followed by unrelated work or user modifications, so restoring arbitrary files from a full reset is a different action. Confirm both which changes the rollback proposes to restore and whether the current state still matches the transaction assumptions.

A durable review record contains the original revision, the plan, the files affected, the reason for the write and the verification outcome. If the rollback is needed in a later session, that record helps you separate one transaction from subsequent work. It also helps explain a regression when the intended refactor was sound and the failure came from a separate deployment or generated artifact. Retain a concise list of open concerns when those concerns did not justify enlarging the transaction.

For a team trying the workflow, choose a genuinely small internal rename first. Pick a function with a few plain callers, an import alias and one test fixture. Inspect a preview, compare the changed ranges with source, then apply in a dedicated branch and verify the same output. Introduce a controlled conflict in a duplicate checkout to see how stale plans are detected. Test a rollback on disposable changes, then compare the entire tree to the state before confirmation. This exercises the boundaries that count in ordinary use.

If the team relies on JavaScript tooling, run the same conceptual exercise with the versioned [Weavatrix Refactor JS project](https://github.com/sergii-ziborov/weavatrix-refactor-js). Check the actual supported language and the contracts of the exposed operations before comparing results to the native implementation. Independently maintained variants can have different capabilities and payload shapes. A common naming convention eases onboarding while preserving the need to read each interface's documentation.

### Give the review a clean ending

A finished refactor can be described in a short review note. State what moved or changed names, show the old and new entry points when relevant, mention compatibility decisions, and list the checks that ran. Anything deferred belongs in a sentence describing the remaining owner or integration. A reviewer should be able to open the source and see where the edit matters without reconstructing the entire chat that produced it. The preview and tests are evidence for that note, with their boundaries made explicit.

Use [the Refactor tool contract](https://github.com/sergii-ziborov/weavatrix-refactor/blob/main/contract/refactor-tools.v1.json) to check the current operation names and gates, and [the project README](https://github.com/sergii-ziborov/weavatrix-refactor) for supported profiles and examples. Treat the source revision, the installed release and the specific plan as part of the review context. That discipline keeps operations repeatable across different repositories and makes the consequences of each approved edit visible to the people who maintain the code.

### How a reviewer can challenge a plan

Ask a colleague to verify a plan without reading the conversation that generated it. Give them the request, the intended scope, and the proposed patch. They should be able to locate the declaration and one affected call site independently. If they cannot tell why a file is in the plan, update the explanation or remove the edit. If the plan touches a generated file, find the command or source template that owns it. A mechanical edit becomes risky when nobody can identify who will maintain the relevant artifact after that change lands.

A useful review can stop at the first contradicted assumption. Suppose a test reported as a caller actually uses a mock with the same spelling. Record that discrepancy and revisit the target identity before checking all the other sites. Do the same when a supposedly internal module is listed in the shipped package exports. These facts change the plan, while a long discussion of indentation or ordering can wait until the scope is understood. A preview gives the team a cheap point to catch a mistaken premise.

In a shared branch, use a concise change note so other contributors can choose when to rebase. Identify the renamed entry point and any compatibility period. When a generated artifact changes, include the command that recreated it so someone else can verify the patch. The refactor becomes easier to maintain when the mechanics are reproducible from the versioned tree.
