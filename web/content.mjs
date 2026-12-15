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
