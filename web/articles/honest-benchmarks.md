## Decide what is being timed

On July 30, 2026, the Weavatrix site recorded measurements for the early native release. The setup was an installed tool talking over its normal protocol boundary. That was an important distinction for anyone using the results to decide whether to attach the tool to an editor or keep a process alive. A tight Rust loop and a process launched by an agent can both be interesting measurements, but they answer different engineering questions. Record the boundary before running either experiment so later interpretation does not depend on remembering which step was included.

A useful first question is how long a user waits after asking the tool to inspect a repository. In a freshly started MCP process, that delay may contain process launch, protocol initialization, catalog listing, graph loading and the first tool response. If you use a one-time package invocation that needs to download or install the package, that cost is another part of the experience. Measure it separately. Otherwise a network or registry cache change can overpower the difference between two releases, and a reader will not know which behavior was actually improved.

The second question is how quickly the same session answers a follow-up. Once the graph exists, a definition lookup can be short. That time does not tell you how long it took to build the snapshot. Likewise, a graph-statistics request is different from a reference traversal, and a bounded result can be much smaller than a tool's default output over a large repository. Control the operation, repository and output options before comparing timings. Include the number of samples and identify whether one measure is a mean and another a median.

### Choose an answer you can inspect

A benchmark can finish quickly because it returned an error or the wrong definition. Make the correctness criterion part of the harness. Select a repository revision and a symbol where the expected file and line are known. Record its real caller and the kind of relationship you expect. Use those source facts to validate each timed result. A protocol response that merely parses as JSON is a useful health check, but it does not verify the answer. A request that silently drops references could look faster and be less useful.

In the December 2026 check, the fixture was the native host repository at commit 3a10a19. The indexed corpus contained 236 files, 1,764 graph nodes and 3,421 edges. The definition check expected build_parallel_server in src/mcp/server/parallel.rs at line 69. The reference check expected a call in serve_mcp at src/main.rs line 59. Both lines were checked against the fixture in the harness. This design makes the example inspectable even after the working tree advances and the line numbers move in main.

A benchmark for another question should use evidence appropriate to that question. If you measure change impact, specify the source change and expected impacted paths. If you time a contract trace, name the known route, handler and client or document the relation the fixture is meant to test. If a tool can legitimately return an unknown, distinguish that result from a known successful answer. An intentionally ambiguous fixture is a useful correctness check, but should be labeled separately if timing it yields different control flow or response sizes.

### Pin the versions that actually ran

Record the installed CLI, engine version, language runtime and architecture. A product can ship one engine while an independent engine benchmark uses another. A source checkout can contain work that has not been published. Verify the executable version and initialize response instead of assuming they match the package filename. If the tool has profiles, record the active one and the catalog it advertised. That observation is more informative than treating a changing README count as the runtime source of truth.

Some comparisons involve several machines or several build modes. Record release optimization settings when available and avoid mixing a local debug build with an installed production binary. If a dedicated accelerator uses a different implementation, specify the backend. For repository analysis, collect file count and graph size at a minimum. Two checkouts of the same project can differ substantially if fixtures, generated output or ignored paths are included in one but omitted in the other.

<!-- figure -->

## Separate cold work from warm work

The December host test ran on an Apple M4 with 24 GiB of RAM using macOS 27.2 and Node.js 24.22.3. It invoked the installed Weavatrix 1.17.20 package over stdio. The package used engine 2.17.18. Three host processes used independent temporary home directories. They shared the operating system's file cache. A claim of a fresh process is accurate under that setup. A claim that the measurements started from a completely cold disk is not supported by the method.

The median time from spawn through initialization, tool listing and the first graph result was 71.861 ms. This measurement had three samples. For the loaded graph, there were 60 graph_stats calls and 15 calls each for the two lookup tools. The medians were 0.79 ms for graph_stats, 0.13 ms for go_to_definition and 0.32 ms for find_references. All 30 source lookups passed the fixture checks. The per-call timings use the existing harness's hundredth-of-a-millisecond resolution. Keep that precision in mind when reading the last reported digit.

The standalone engine run used Weavatrix Rust 2.17.23 against the same repository checkout. It opened a new graph three times within one process. The median graph build was 22.901 ms. It reported the mean of 1,000 graph_stats calls as 596.521 microseconds, the mean of three unchanged refreshes as 6.186 ms and the mean of five search calls as 3.109 ms. Those are in-process results. The graph build excludes subprocess startup and a protocol conversation, and the two executables used different engine versions.

It is tempting to subtract the Rust median from the MCP median and call the remainder protocol overhead. The experiment did not hold the engine version constant or expose identical timed phases across executables. A valid overhead comparison would arrange the same engine, input, options and machine under both entry points. It would decide whether to include encoding, decoding and shell launch, and would measure those phases explicitly. The published measurements remain useful as direct observations about two ways the software was invoked.

### Expect caches to change the shape of the results

Caches are real features of a deployed system. A live workflow often reuses binaries, filesystem pages and graph data. Measure them instead of trying to wish them away. Define a fresh process with no application cache, a fresh graph within a process, and a warm request against an existing graph as separate conditions. The operating system may still cache file blocks and executable pages. Explain how the test controls or shares those caches and avoid presenting a warm disk experiment as a power-on measurement.

For paired comparisons, alternate the run order when practical. If one implementation always starts second, it may benefit from reading the same files after another process. If one run consumes memory aggressively, the following run may suffer from pressure. Interleaving runs on the same machine over a narrow time window reduces some of that drift. Record power settings, concurrency and variation when they could matter. Large tails can reveal contention in real use, and reporting a median alone cannot reveal those tails.

Different users experience different tail behavior. A developer opening a single repository early in the morning may care about cold setup. A coding agent using a server for a long session may care about several exact lookups in sequence. A busy editor opening many projects can trigger competing work, where an isolated latency result is only a lower-bound scenario. Choose the reporting statistics that fit the user question. Do not infer throughput from a short sequential loop unless concurrency and the service limits were part of the tested workload.

<!-- figure -->

## Compare equivalent work before comparing speed

A comparison becomes fairer when both sides return enough evidence to support the same conclusion. Imagine testing an index against text search for the call to build_parallel_server. Search can locate a unique call string quickly. The graph can report an enclosing caller and a source reference. If your actual task is “which file contains this call,” both may suffice. If it is “which references resolve to this definition despite a duplicate label,” a plain string match needs extra work to reach the same standard. Specify how the test scores each completed answer.

Token estimates have a similar trap. The advertised MCP catalog consumes some context under specific client behavior. Tool results consume other context. An agent may repeat a lookup or use a supplemental search, and its own reasoning or conversation can add further tokens. A fixed token count for a catalog tells you about that catalog under a particular tokenizer. It is not the total cost of finishing a task. Measure the complete agent loop if that is the claim, and keep utility or task success in the evaluation.

In tests of memory or context compression, count both what you included and what would be needed to answer. A tiny result that omits the deciding fact can be more expensive in practice when it triggers several follow-up calls. Conversely, a result containing every unrelated neighbor may use tokens and obscure the one caller the agent needs. Use source-verified expected facts to score both systems. Report partial results, timeouts and failed validations beside the medians instead of excluding them silently.

### Preserve a readable raw record

A raw run should be small enough for a maintainer to inspect. Keep the fixture revision, software versions, CPU and OS information, active profile and exact arguments. Record times with the reported unit and save the expected and observed source facts in a reproducible form. Add graph size and the scope of the filesystem scan when possible. Record whether you verified the advertised tool list and whether the process shut down normally. Anonymous numeric rows detached from their configuration will be difficult to interpret when the next release changes.

For externally published performance reports, keep the scripts and evidence close. A reader can reproduce the exact revision if it is public and the package version is available. If a workload uses private source, a public substitute or a sanitized fixture can make the method inspectable without claiming the two corpora are identical. Keep archived reports available when a new methodology replaces them. A report with a smaller fixture and different operation mix should have a new date and a distinct heading so older numbers retain their meaning.

Use the data to direct an engineering decision. If timing is dominated by startup, investigate initialization and graph lifecycle. If warm reference lookups are slow, inspect query scope and the amount of evidence returned. If a protocol run has a correctness failure, resolve the schema or evidence first, even when the successful samples appear competitive. This division helps avoid changing unrelated layers when one measurement regresses. It also makes results useful to teammates who need to decide what to optimize.

<!-- figure -->

## Design a benchmark that could change your mind

Start by writing a falsifiable statement. “This package finds one known definition and caller on a clean checkout and completes the first result within a target on this machine” can be tested. “This agent is faster” needs a task, an execution mode and a definition of completion. Include a negative or ambiguous case if the operation claims to distinguish it. Keep a separate case where the baseline performs well, such as a unique literal search. That case tells you how often more structure buys something useful.

A reasonable small suite has at least a correctness probe, a first-use timing and a warm workload. Keep the probe outside the samples if it includes extra verification steps, but verify every response inside the workload against a cost-appropriate invariant. Try a corpus with repeated names to check disambiguation. Try a corpus with weak static evidence to see how unknown or partial results are represented. Document which claims remain unmeasured. You can add more repositories after the first suite shows consistent results.

Repeatability also depends on the machine state outside the process. Record background jobs if they are significant. An M4 on battery or under a sustained CPU workload may have a different response distribution than a quiet machine connected to power. Running on a remote CI worker can add load variance and different disks. For a release check, select a reasonable sample count with enough repetitions to see occasional outliers, and keep the set of measured tasks small enough to run when the code ships.

If the new result looks surprisingly fast, read the output and review the harness. A missing step, smaller fixture or earlier return can change the workload. If it looks slow, inspect parsing, process startup, a cache miss, test concurrency and the actual response size before changing source. Save all valid samples to allow a second reviewer to see the distribution. Record any discarded trials with their reason. The raw record is especially valuable when one unusually slow sample explains a user's report.

### How to present the result to a user

Put the practical scope first. One pinned repository, one set of versions and one machine produced the published December figures. Point readers to a direct operational example and the raw methodology. Include a sentence about what the example does establish. It verified a known Rust declaration and caller through the real MCP boundary and reported the timing distribution for repeated requests. That is a useful baseline for navigation. More outcome data would be needed to predict overall coding time or token savings on another team.

A team can adapt the fixture to its own work by selecting a recent change and writing a short expected-evidence list. Use the same versioned checkout when measuring alternative mechanisms. Keep the pass criterion independent of the tool's preferred output format. Evaluate whether a reviewer can verify the answer by following the provided source, and whether the agent dealt with unsupported or incomplete edges transparently. Then record performance alongside correctness. A time measurement is valuable when the operation's result is worth waiting for.

The measured runs described here are linked from the [native MCP benchmark report](https://github.com/sergii-ziborov/weavatrix/blob/main/docs/benchmarks.md) and the [standalone engine results](https://github.com/sergii-ziborov/weavatrix-rust/blob/main/docs/benchmarks.md). The reports carry the versions and raw results so a reader can reproduce a lookup or compare a later release under a different scope without losing track of what each number means.

### Record the worst result alongside the typical one

A handful of cold starts does not justify a precise claim about the ninety-ninth percentile. Report all three samples or their range and median. For the warm calls, preserve individual observations in addition to the headline number. This makes it possible to notice cases where a graph refresh or operating system event affected one request. Readers doing performance work can decide whether to use a larger repeated trial to characterize those conditions. An apparent outlier can be the main issue for a developer relying on interactive latency.

Use a separate stress scenario when the question concerns reliability under a stream of requests. Define its operating conditions and run duration. Record failures, memory changes, request timeouts and whether the process stayed responsive at the end. A bounded smoke test can prove startup and typical operation speed on a fixture. Long-lived process behavior requires more evidence. Both tests are useful when the report gives each a name that reflects what it really measures.

If you improve the benchmark harness, keep a note of the change in the report. An extra protocol transport step, a timestamp moved from spawn to initialization, or a switch in the choice of median can change the reported series without changing the engine. Version the harness along with the fixture. This lets a maintainer distinguish an engineering improvement from a correction to the measurement procedure.
