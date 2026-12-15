## A model run has several distinct costs

The Hetero research section arrived on the Weavatrix site in August 2026. It published measurements for different execution paths on Apple M4, including cases where moving work failed to improve latency or failed a quality gate. That mix is important. An accelerator can improve one stage of inference while making the full request slower. Two runs using a model of the same name can use different weight formats, kernels or decoding settings. A comparison has to state exactly which variation passed and what the numbers cover.

A typical generation request processes input tokens, then produces output one token at a time, unless a specialized decoding strategy changes how many candidates are processed together. Prefill works over the supplied prompt and populates the intermediate state used later. Decode advances generation. Time to first token is one user-facing measurement, while time per output token describes the rhythm after generation starts. Lists of tokens per second may aggregate across requests or stages. Keep the definition near the value so the result can be compared to the experience it claims to describe.

The work also includes loading weights, preparing kernels, obtaining a model from disk, moving intermediate data and negotiating any network path for distribution. Some of those costs disappear from a warm benchmark because the model and execution plan are already loaded. They may be central to a person launching a local tool for the first time. Report whether the model was resident and distinguish engine compute from full client-visible wall time. Both tell a useful story when the boundary is explicit.

### Fix the inputs before routing work

Select an exact model snapshot, weight format and tokenizer. Keep prompt text or token IDs, context settings and output limit fixed across implementations. A single prompt can tokenize differently under a different chat template. A shifted prefix affects attention, memory occupation and the number of prompt positions processed. If you compare two engines, record both the input token count and any settings that cause one to add a template around the user's content. A model label on its own is insufficient to reproduce an inference run.

Greedy decoding is a useful initial contract because you can compare returned token IDs and evaluate an exact result on a fixed input. Greedy agreement means the equal output tokens were observed under the tested settings. It need not imply identical intermediate floating-point values. A near tie in logits can make a minor numeric difference change the selected token. After the first differing choice, later tokens no longer represent the same prefix, so generation can diverge quickly. Report the first divergence and its context if you want to understand the cause.

An approximate run needs its own acceptance criteria. Weight quantization or a mixed placement policy can change numerical behavior. Decide what accuracy means for the deployment. It may include exact checks on a trusted reference corpus and a separate task-oriented evaluation. If the mode is advertised as exact, the exact contract takes priority. If it is explicitly approximate, describe the quality budget and the corpus rather than asking a speed value to stand in for that evidence. Keep deployment defaults aligned with the quality checks that passed.

### Account for transfer and synchronization

Routing part of a graph to another device adds coordination. Some work can benefit from specialized kernels. Crossing a device boundary can require passing data or waiting for a queue, even when the devices share a logical memory pool. The exact cost depends on the hardware, runtime and representation of activations. A microbenchmark of a matrix multiply does not include all this overhead. To decide whether routing is worthwhile, measure the actual pipeline and report which stage is gaining time.

Short prompts can behave differently from long prompts. An execution setup may have a fixed cost that matters on a tiny context and becomes minor when many prompt tokens are processed. At the same time, longer contexts may change kernel selection, attention memory and paging behavior. Use several lengths that represent your workload instead of choosing the one that makes the best chart. A paired design gives each system the same prompt and settings within a comparable machine state.

<!-- figure -->

## Read the Apple M4 comparison carefully

The August site published a historical experiment with Qwen3-0.6B on Apple M4 on AC power. Each request generated 16 tokens. There were six paired repetitions at each of three context lengths, yielding 18 exact-prompt pairs. The experiment rotated system order and recorded source, executable, model, asset and cost-map identities. The table compared a qualified Hetero route with Ollama F16. Those details matter because a different model, build or power state would make the question different.

For the 32-token context, the qualified Metal route measured complete compute 5.48 percent slower than Ollama F16. For 512 tokens, the Core AI M512 route measured complete compute 9.70 percent faster. For 2,048 tokens, the Core AI SDPA M2048 route measured complete compute 3.97 percent faster. The longer context had a prefill advantage in each of six repetitions as reported on the site. It did not establish the broader 20 percent compute improvement goal. The published table retained slow tails, which is useful when interpreting a small number of runs.

These are comparisons of a research setup from that period. They are not current release claims for every model supported by the runtime. The source repository remains private and its license is Apache-2.0. The old site's published report and its limitations can be reviewed at the pinned public revision. If you need to reproduce an independently runnable test without access to Hetero source or its exact binaries, distinguish parts of the method you can reproduce from the proprietary or unavailable artifacts you cannot inspect.

### Keep exact and approximate cases separate

The same research page described a Q8 projection experiment. In some contexts it improved complete compute against the F16 control, and the decode step could be faster. A portable strict quality screen passed only two of four cases, so that mode stayed explicit and out of the default path in the published account. The baseline also changed the interpretation. Compared against Ollama Q4_K_M instead of F16, the same configuration did not meet the 20 percent target at any context length in the report.

Use two separate tables for experiments with different numeric contracts. Place quality and performance checks together within each table so a reader can see whether a faster result is eligible for use. State whether an “exact” comparison tracks output token IDs for greedy continuation, a tolerance on logits, or a stricter bit-for-bit condition on intermediate values. Those are distinct contracts and may have different evidence. The word exact needs a measurable object and a specified reference.

A similar distinction holds for system features. A runtime may support CPU, Metal and WebGPU while exposing particular fast paths on only some hardware. A graph placement result on Apple hardware does not establish behavior on a PC running a WebGPU backend. Even within one hardware family, kernel availability, memory capacity and device state can differ. Keep the platform named throughout the result. If you add a new backend, reproduce the same inputs and quality checks there before promising the same guarantees.

### Find the loss before changing the schedule

Break measured delay into phases and compare the phase where the route loses. If prefill improves while decode regresses, consider whether running the accelerator only for prefill gives a better complete request. If the compute step is faster and client wall time is worse, inspect staging costs, queueing and data movement. If fast samples alternate with slow ones, check whether multiple jobs overlap, memory pressure grows or a controller applies a different placement. Prefer a measurement that identifies the bottleneck over a large aggregate benchmark without phase evidence.

The historical report retained examples where attractive internal results did not become a deployable policy. Per-layer routing could amplify small differences across multiple transitions. Running background prefill beside interactive decode could degrade per-output-token latency while improving aggregate throughput. Those outcomes matter differently depending on whether the objective is a steady interactive stream or a high number of batch completions. Define that objective before deciding what counts as a successful schedule.

Keep the user-visible interval in the test. A chat client can tolerate moderate first-token delay if its stream then stays smooth, or it may require snappy prefill for small requests. A transcription workflow may care about total completion time and timestamps instead. The right test series reflects the actual application. Add a dedicated scenario for two simultaneous requests only if the deployment expects them. A single-job speedup cannot establish how two models share memory and execution resources in the same runtime.

<!-- figure -->

## Build a reproducible reference

A practical trial begins with a recorded application scenario. Choose a small number of model and prompt configurations and write the expected metrics before measuring. Pick a typical short prompt, a median context and a longer context representative of the tool. Fix the generation length and stopping behavior. Save prompts in a format that lets you confirm the actual tokens passed to the model. For tasks involving private user data, create public fixtures that preserve the relevant token counts and structure. Report the substitution clearly.

Run both systems under similar conditions. Warm up the runtime when the target use case assumes resident models. Separately measure process startup and load if they affect the user. Keep devices at a stable power configuration and record any concurrent workload. Alternate which engine runs first and include enough repetitions to see variation. If models cannot coexist in memory, record unloading behavior and how the test handles it. The time spent loading and evicting models can dominate a workload even when per-token decode is quick.

Monitor memory as well as time. Weight storage is only one part of the working set. Intermediate tensors, attention state and temporary allocations can determine which context lengths are practical. An execution route might trade memory, throughput and numeric accuracy in a way that suits a single machine but fails a different deployment. If you report support for a model or context length, include how it was loaded, what available memory was measured and whether the test completed without swapping or other fallback behavior.

Publish the raw records with the summary. Each row should identify device, backend, model artefact, prompt configuration, phase timings, output length and the quality check. Show failed or skipped comparisons with their reason. State whether a noisy run was retained. Six pair samples in one context characterize the particular experiment. They can suggest next measurements, but a general reliability claim needs a wider range of conditions and evidence over time.

### Use limits to guide the next test

A correct result at one model size is a reason to widen the fixture carefully. Change one factor first, such as a longer prompt or a different device, while keeping the other settings constant. Verify that the output remains within the defined quality contract before comparing timing. This makes it possible to identify whether a performance change comes from the hardware, the data layout or an unintended difference in the workload. If multiple factors must change together, explain which separate effects the resulting experiment cannot isolate.

Treat early failures as diagnostic information. A memory ceiling identifies an upper bound for that configuration. A rare mismatched continuation tells you which inputs might deserve dedicated quality tests. A large increase in latency at a particular context length may point to a kernel boundary or a paging threshold. A scheduler that is exact but slower can still provide a useful control for another experiment. Save those records instead of collapsing results into a pass or fail badge.

<!-- figure -->

## Where Hetero fits in the toolkit

Hetero explores where model computation should run. Weavatrix Rust works with evidence about source repositories. Cortex Loom can use that repository evidence to prepare a task, and Refactor has its own review and write path. Keeping these responsibilities separate allows each system to report a meaningful boundary. A local inference run does not automatically improve a graph lookup or give an agent permission to edit files. Its value comes from suitable model workloads, explicit hardware conditions and quality checks that can be reproduced.

The local runtime also has a Whisper speech component. Review speech and language-model timings under different fixtures. Speech workloads care about real-time factor, audio segmentation, timestamp behavior and transcription quality. Their results do not transfer to text generation by sharing a device. Evaluate models against the relevant reference and runtime assumptions. If you publish a combined hardware report, label each workload so readers can tell which measurements relate to their task.

A useful deployment decision can be simple. If interactive latency is the priority, measure time to first output and per-token jitter on the actual machine. If batch throughput matters, run simultaneous jobs with an explicit queue and record completed work per unit time. If exact output is required, compare continuation tokens for the exact model and prompt settings used in production. If a CPU-only fallback is needed, test that configuration as a separate mode and record its resource requirements.

### Publish claims readers can act on

Give the model, device and workload beside every prominent timing. If a result applies to one selected route, name the route. Clarify which comparison baseline was used and keep compute time distinct from the user-visible interval. The historical Hetero table is useful because it records both successful and slower cases on the same model, rather than presenting a universal favorable ratio. Readers can see where the experiment made progress and where it left questions.

For examples of the evidence retained from those tests, consult the [archived Hetero research page](https://github.com/sergii-ziborov/weavatrix-site/blob/4cd7bb4/site/hetero.html#L56). For the current project summary and license, use the [Hetero product page](/hetero). Expect future experiments to use different models, runtime versions or hardware. Carry the scope forward with the results so later readers can distinguish a measured improvement from a broader hypothesis about local inference.

### Save a comparison matrix the next run can reuse

For each row, keep the model checksum, backend, input length, output length and decoding contract. Add columns for prefill, time to first output, steady decode and complete request when both sides can report them consistently. Mark phases that a baseline tool cannot expose rather than approximating them from a different interval. A row should state whether the model was resident and whether it reused cached prompt state. These conditions decide whether two numbers can be compared or simply belong next to each other as separate observations.

A useful quality report can also include the number of prompts that agreed at every output position, the position of the first difference on failed cases, and the inputs that exercise known edge conditions. For exact greedy checks, document the reference and any matching of tokenizers or stop conditions. For approximate modes, choose a task-oriented measure connected to deployment behavior. An acceptable result on a short prompt does not provide enough evidence about a wider context distribution where the backend may change kernels.

Finally, leave enough information to understand a change in relative position over time. A new build of either engine can move the baseline. A faster control may make a previously preferred route less attractive even if the route itself did not slow down. Preserve the comparison versions and raw records so a future maintainer can identify that situation and decide whether the old routing rule still has a measurable advantage.
