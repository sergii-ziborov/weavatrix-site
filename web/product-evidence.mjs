const repo = 'https://github.com/sergii-ziborov'

export const productEvidence = {
  rust: {
    methods: [
      ['go_to_definition / find_references', 'Locate a declaration and inspect its callers at concrete source lines.'],
      ['change_impact / select_tests', 'Trace affected code and find tests worth running for the change.'],
      ['trace_api_contract', 'Follow API contracts through the supported HTTP, GraphQL, gRPC and event surfaces.'],
      ['verify_architecture', 'Check the repository against its declared architecture and inspect violations.'],
    ],
    scope: 'Measured on Apple M4 and one pinned 236-file checkout. The installed MCP and standalone Rust engine used different engine versions.',
    benchmarks: [
      ['MCP 1.17.20 · spawn through first graph result', '71.9 ms median'],
      ['MCP 1.17.20 · definition / references on loaded graph', '0.13 / 0.32 ms median'],
      ['Engine 2.17.23 · in-process graph build', '22.9 ms median'],
    ],
    source: [`${repo}/weavatrix/blob/main/docs/benchmarks.md`, 'MCP samples and setup'],
    other: [`${repo}/weavatrix-rust/blob/main/docs/benchmarks.md`, 'Rust engine samples'],
  },
  refactor: {
    methods: [
      ['rename_symbol / rename_related_symbols', 'Preview a rename, inspect the edits and confirm the write against that plan.'],
      ['change_signature / move_file / organize_imports', 'Prepare an edit plan for review.'],
      ['delete_readiness', 'Review evidence and prerequisites before removing a declaration.'],
      ['apply_edit_plan / rollback_last_apply', 'Apply a validated plan or reverse the last applicable transaction.'],
    ],
    scope: 'Historical August 2026 Codex fixture. The rename profile and full surface used different Refactor versions. The fixed catalog count does not measure the entire agent context or establish an improvement for the current release.',
    benchmarks: [
      ['1.0.6 rename profile · fixed catalog', '485 o200k_base tokens'],
      ['1.0.5 full surface · fixed catalog', '9,331 o200k_base tokens'],
      ['TypeScript, Rust and Python protocol runs', '12/12 checks in each of nine runs'],
    ],
    source: [`${repo}/weavatrix-site/blob/4cd7bb4/site/refactor.html#L108`, 'Historical fixture and outcomes'],
    other: [`${repo}/weavatrix-refactor/blob/main/contract/refactor-tools.v1.json`, 'Native tool contract'],
  },
  hetero: {
    methods: [
      ['Prefill', 'Process prompt tokens and build the state used for generation. Execution routes vary by model and backend.'],
      ['Decode', 'Generate tokens sequentially using a selected runtime. Compare token IDs against the reference for exactness claims.'],
      ['CPU, Metal and WebGPU', 'Native runtime backends. Support and performance depend on the model and machine.'],
      ['Whisper server', 'Serve speech transcription separately from language-model decoding.'],
    ],
    scope: 'Historical research on Apple M4 with Qwen3-0.6B and 16 generated tokens. Values compare complete compute against Ollama F16, with six paired runs per prompt length. The source repository is private.',
    benchmarks: [
      ['32-token context · complete compute', '5.48% slower'],
      ['512-token context · complete compute', '9.70% faster'],
      ['2,048-token context · complete compute', '3.97% faster'],
    ],
    source: [`${repo}/weavatrix-site/blob/4cd7bb4/site/hetero.html#L56`, 'Published research record and limitations'],
  },
  cortex: {
    methods: [
      ['prepare', 'Turn a task into a packet containing scoped repository evidence.'],
      ['expand', 'Request a missing evidence facet such as callers.'],
      ['report --last', 'Inspect the last packet and its evidence coverage.'],
      ['doctor', 'Check the local setup and available backends.'],
    ],
    scope: 'Historical August 2026 fixture with four tasks and a 4,000-token budget per task. Token values use the workspace estimate. No model ran and task success was not measured.',
    benchmarks: [
      ['Cortex targeted · context / expected facts', '14,898 tokens · 18/24 facts'],
      ['Weavatrix planned · context / expected facts', '52,087 tokens · 18/24 facts'],
      ['Naive file sweep · context / expected facts', '74,519 tokens · 24/24 facts'],
    ],
    source: [`${repo}/cortex-loom/blob/main/docs/benchmark.md`, 'Fixture, results and limitations'],
    other: [`${repo}/cortex-loom/blob/main/docs/cli.md`, 'CLI command reference'],
  },
}
