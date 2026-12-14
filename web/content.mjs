const github = (name) => `https://github.com/sergii-ziborov/${name}`

export const products = [
  {
    slug: 'rust', name: 'Weavatrix Rust', category: 'Repository analysis', glyph: 'graph',
    license: 'MIT', availability: 'Public source',
    summary: 'Follow definitions, callers and dependencies back to their source before you edit.',
    overview: 'Build a local graph of files, symbols and relationships. Query exact source locations, inspect change impact and test candidates, trace API contracts, or check architecture rules.',
    tools: [
      ['Rust engine and CLI', 'Embed the protocol-independent engine in a Rust program, or call operations from the terminal.', github('weavatrix-rust')],
      ['Native MCP', 'The Weavatrix MCP server gives coding agents access to the graph. The 1.17.20 full profile exposes 66 tools and bundles engine 2.17.18.', github('weavatrix')],
      ['JavaScript', 'A separately versioned JavaScript engine and MCP with 34 local analysis tools.', github('weavatrix-js')],
    ],
    command: 'npx -y weavatrix@1.17.20 mcp . --profile=all',
  },
  {
    slug: 'refactor', name: 'Weavatrix Refactor', category: 'Source changes', glyph: 'delta',
    license: 'MIT', availability: 'Public source',
    summary: 'Preview edits across files, confirm the transaction and roll it back if needed.',
    overview: 'Use source evidence to prepare renames and edit plans. The native MCP exposes 16 operations, including preview and confirmation for renames, plan producers for other changes, edit verification and rollback.',
    tools: [
      ['Native MCP', 'Preview a rename, inspect the proposed changes and confirm before writing.', github('weavatrix-refactor')],
      ['Rust library', 'Build and validate refactoring plans in a Rust program.', github('weavatrix-rust-refactor')],
      ['JavaScript', 'The independently maintained JavaScript refactoring implementation.', github('weavatrix-refactor-js')],
    ],
  },
  {
    slug: 'hetero', name: 'Weavatrix Hetero', category: 'Local inference', glyph: 'wave',
    license: 'Apache-2.0', availability: 'Private source',
    summary: 'Run language models locally across CPU and GPU backends and measure the result.',
    overview: 'Hetero is a Rust runtime for local and distributed inference. Its repository includes CPU, Metal and WebGPU backends, model-specific decoding checks and a Whisper speech server.',
    tools: [
      ['Native runtime', 'Supported backends and decoding guarantees depend on the model and execution path. The source repository is private.', null],
    ],
  },
  {
    slug: 'cortex', name: 'Cortex Loom', category: 'Agent context', glyph: 'loom',
    license: 'MIT', availability: 'Public source',
    summary: 'Turn a task into a compact evidence packet with source references and visible gaps.',
    overview: 'Cortex Loom uses Weavatrix to gather repository facts for a specific task. It tracks where each fact came from and reports requirements that are covered, missing, contradictory or stale.',
    tools: [
      ['CLI and MCP', 'Build the CLI and MCP server from source. The deterministic path runs locally without a hosted Cortex service or a model download.', github('cortex-loom')],
      ['Agent skill', 'Use the bundled skill to prepare and expand evidence while working with a coding agent.', github('cortex-loom') + '#connect-a-coding-agent'],
    ],
  },
]

export const notes = [
  {
    id: 'catalog-is-not-context', title: 'Give the agent the tools it needs', topic: 'WEAVATRIX RUST',
    intro: 'Choose an MCP profile for the task and check the tool list after connecting.',
    body: 'Use the full profile to explore a repository and choose a smaller profile when you need a specific domain. Start a source lookup with go_to_definition, then use find_references to inspect the call sites. Use Refactor to preview a change across files and inspect the plan before confirming.',
    link: ['/rust', 'See the native and JavaScript tools'],
  },
  {
    id: 'measured-speed', title: 'What the lookup benchmark measures', topic: 'BENCHMARK',
    intro: 'The December 2026 run checked one definition and its caller against a pinned Rust checkout.',
    body: 'On Apple M4, MCP 1.17.20 took a median 71.9 ms from process launch through the first graph result. On the loaded graph, definition and reference lookups took 0.13 ms and 0.32 ms. The standalone 2.17.23 engine built the graph in a median 22.9 ms. The runs used different engine versions and cannot isolate transport overhead.',
    link: [github('weavatrix') + '/blob/main/docs/benchmarks.md', 'Read the fixture, samples and methodology'],
  },
  {
    id: 'heterogeneous-inference', title: 'Scope a local inference claim', topic: 'WEAVATRIX HETERO',
    intro: 'A reproducible inference result includes the model, machine, backend and decoding settings.',
    body: 'Hetero exercises several execution paths across CPU and GPU. Report correctness and timing for the configuration actually exercised. A bit-identical result on one path establishes agreement for that model and fixture.',
    link: ['/hetero', 'See the runtime and license'],
  },
]
