import { readFile } from 'node:fs/promises'
import MarkdownIt from 'markdown-it'

const renderer = new MarkdownIt({ html: false, linkify: false, typographer: false })
const repo = 'https://github.com/sergii-ziborov'

const articles = [
  {
    slug: 'evidence-graph', period: '2026-07-14', topic: 'Weavatrix Rust',
    title: 'From source code to repository evidence',
    summary: 'Use definitions, call sites and typed graph edges to answer a code question and show exactly where the answer came from.',
    legacy: ['repository-memory'],
    reference: [`${repo}/weavatrix/commit/d9c7be0`, 'Initial Weavatrix commit'],
    alt: ['Copper source layers branching from a single graph node', 'A green signal connecting a call site to a definition', 'Layered repository map with source spans marked on its edges'],
  },
  {
    slug: 'safe-refactors', period: '2026-07-22', topic: 'Weavatrix Refactor',
    title: 'Review a refactor before it writes',
    summary: 'Follow a cross-file rename through definition, preview, approval and rollback using the native refactoring tools.',
    legacy: ['trust-boundaries'],
    reference: [`${repo}/weavatrix-site/commit/cca825c`, 'First full Refactor guide in the site repository'],
    alt: ['A caliper measuring a copper trace on a circuit board', 'A mechanical latch controlling a green signal path', 'Two routes across graphite plates showing an edit and its inverse'],
  },
  {
    slug: 'rust-engine', period: '2026-07-27', topic: 'Weavatrix Rust',
    title: 'Embed Weavatrix Rust in an application',
    summary: 'Build a repository graph in process and design an interface that keeps revisions, source locations and bounds visible.',
    legacy: [],
    reference: [`${repo}/weavatrix-site/commit/1223a49`, 'Weavatrix Rust product page added'],
    alt: ['Three detached copper plates forming an analysis pipeline', 'Exploded graphite plates connected to a line index', 'A graph module docked into a machined frame'],
  },
  {
    slug: 'honest-benchmarks', period: '2026-07-30', topic: 'Benchmarks',
    title: 'Benchmark an MCP server without losing the result',
    summary: 'Reproduce a cold start and warm lookup, verify payloads, and read Rust and MCP measurements at the correct boundary.',
    legacy: ['measured-speed'],
    reference: [`${repo}/weavatrix-site/commit/946dadd`, 'The site records the early native release benchmark'],
    alt: ['Twin copper test rigs on a measurement grid', 'Two identical test fixtures with different thermal tones', 'A signal probe following four traces on a measuring bench'],
  },
  {
    slug: 'cortex-context', period: '2026-08-02', topic: 'Cortex Loom',
    title: 'Build an evidence packet for a coding agent',
    summary: 'Convert a task into evidence requirements, gather bounded repository facts, and inspect what Cortex Loom left unresolved.',
    legacy: [],
    reference: [`${repo}/cortex-loom/commit/e44d413`, 'Initial Cortex Loom workspace import'],
    alt: ['Source tiles arranged into a compact evidence packet', 'A divided packet with one compartment left open', 'A provenance signal running back from a packet into source tiles'],
  },
  {
    slug: 'hetero-inference', period: '2026-08-24', topic: 'Weavatrix Hetero',
    title: 'Measure local inference across CPU and GPU',
    summary: 'Separate prefill, decoding and offload costs and decide what an exact greedy comparison actually verifies.',
    legacy: ['heterogeneous-inference'],
    reference: [`${repo}/weavatrix-site/commit/c135d2f`, 'Original Hetero research article'],
    alt: ['Separate processor dies connected by fine copper traces', 'Two signal paths converging at one point on graphite plates', 'Two heatsinks with ordered copper contours'],
  },
  {
    slug: 'mcp-profiles', period: '2026-09-01', topic: 'Weavatrix Rust',
    title: 'Choose an MCP profile for the task',
    summary: 'Compare a server’s advertised tools with the evidence returned by each call, and limit both kinds of context deliberately.',
    legacy: ['catalog-is-not-context'],
    reference: [`${repo}/weavatrix-site/commit/5348a5a`, 'Original MCP catalog field note'],
    alt: ['A patch panel with a few active sockets', 'An aperture revealing a section of a circuit grid', 'One illuminated lane of contacts on a dark instrument panel'],
  },
  {
    slug: 'local-repos-ios', period: '2026-09-09', topic: 'iPhone and iPad',
    title: 'From a Git URL to a local graph on iPhone',
    summary: 'Follow a repository through an HTTPS clone, an on-device graph build, and a source lookup in the Swift client.',
    legacy: [],
    reference: [`${repo}/RepoLens/commit/20fe102`, 'Initial native iPhone and iPad repository graph'],
    alt: ['A phone silhouette containing an abstract repository graph', 'A phone beside a local stack of copper source tiles', 'A graphite phone-shaped frame surrounding a network of nodes'],
  },
  {
    slug: 'javascript-variants', period: '2026-11-30', topic: 'Rust and JavaScript',
    title: 'Use the Rust and JavaScript tools where they fit',
    summary: 'Compare compatibility, evidence and write boundaries before choosing a Weavatrix or Refactor package.',
    legacy: [],
    reference: [`${repo}/weavatrix-refactor/commit/965edf2`, 'Native Refactor 1.0.17 release pin'],
    alt: ['Two independent circuit boards with matching green endpoints', 'Two test assemblies making the same input visible', 'Modular sockets facing a copper repository board'],
  },
  {
    slug: 'four-tools', period: '2026-12-15', topic: 'Project guide',
    title: 'Four tools for one development workflow',
    summary: 'Understand how Weavatrix Rust, Weavatrix Refactor, Hetero and Cortex Loom fit together and where each tool stops.',
    legacy: [],
    reference: [`${repo}/weavatrix-site/commit/d521880`, 'Four-product site rebuild'],
    alt: ['Four discrete assemblies on a graphite work surface', 'Four square tooling stations with copper details', 'Four instruments placed along a staggered timeline'],
  },
  {
    slug: 'compare-git-revisions', period: '2026-07-27', topic: 'Weavatrix Git',
    title: 'Read a diff with two revisions in view',
    summary: 'Pin a base and target, review Git paths and object IDs, then connect the changes to source locations and tests.',
    legacy: [],
    reference: [`${repo}/weavatrix-git/commit/47bc712b5d3fe4b769085910aade55f2acd35f7d`, 'Initial Weavatrix Git release'],
    alt: ['Two offset graphite plates etched with different Git trees', 'A narrow shift between matching traces on a measurement scale', 'Two parallel copper tracks meeting at a bright junction'],
  },
  {
    slug: 'verify-package-builds', period: '2026-08-03', topic: 'Packaging',
    title: 'Test the package you plan to ship',
    summary: 'Verify the archive, install it in isolation, exercise the real launcher and check what the registry or store accepted.',
    legacy: [],
    reference: [`${repo}/weavatrix/commit/27bed59`, 'Revision checks and structured npm pack output'],
    alt: ['A dark package opened to reveal a copper circuit', 'Small graphite modules arranged for inspection', 'A rectangular instrument with green probes at both ends'],
  },
  {
    slug: 'check-api-contracts', period: '2026-11-23', topic: 'Weavatrix Rust',
    title: 'Check an API contract against its implementation',
    summary: 'Follow method and path matches from a versioned contract to router registrations, code and runtime tests.',
    legacy: [],
    reference: [`${repo}/weavatrix-rust/commit/f783978`, 'Method mismatches, route precedence and bounded results'],
    alt: ['Two machined connectors meeting at gold pins', 'A copper junction held between layered graphite frames', 'An amber signal branching into two green paths'],
  },
  {
    slug: 'scope-the-index', period: '2026-08-30', topic: 'Repository evidence',
    title: 'Choose and explain the scope of an index',
    summary: 'Give repository and entity queries explicit identities, scopes and revision boundaries so a search result can be checked.',
    legacy: [],
    reference: [`${repo}/weavatrix-entity-index/commit/9c9704c5386a98b8c01b81b1fec41480b6dc2167`, 'Initial Weavatrix Entity Index commit'],
    alt: ['A graphite directory tree across stacked plates', 'A fine mesh filtering copper lines', 'Several illuminated components isolated on a dark assembly'],
  },
  {
    slug: "map-a-repository", period: "2026-07-14", topic: "Weavatrix Rust",
    title: "Map a repository one question at a time",
    summary: "Start at an observed entry point, follow calls and source, and hand off a small map another developer can verify.",
    legacy: [],
    reference: [`${repo}/weavatrix/commit/d9c7be0`, "Initial Weavatrix repository"],
    alt: ["An exploded stack of graphite source layers", "Copper blocks under an optical magnifier", "Three copper modules connected by bright green traces"],
  },
  {
    slug: "architecture-witnesses", period: "2026-09-20", topic: "Weavatrix Rust",
    title: "Make architecture rules point to real code",
    summary: "Review the source edges behind an architecture check, separate baseline findings from new regressions and keep exceptions specific.",
    legacy: [],
    reference: [`${repo}/weavatrix-rust/commit/130936e`, "Observed architecture inventory without imposing a style"],
    alt: ["Graphite compartments divided by a copper boundary", "A fine trace crosses an etched border", "Cutaway layers reveal an underlying dependency circuit"],
  },
  {
    slug: "select-relevant-tests", period: "2026-09-19", topic: "Weavatrix Quality",
    title: "Choose tests that can disprove a change",
    summary: "Connect changed behavior and source relationships to selected tests, observed coverage and a reproducible local check.",
    legacy: [],
    reference: [`${repo}/weavatrix/commit/c2ceffe`, "Clarified the coverage evidence produced by Quality"],
    alt: ["Dark test fixtures indexed by a bright green point", "A copper path between a component and two probes", "Small sockets next to a measurement instrument"],
  },
  {
    slug: "control-agent-output", period: "2026-08-15", topic: "Cortex Loom",
    title: "Give a coding agent only the evidence it needs",
    summary: "Budget tool output around one decision, preserve provenance and provide a way to expand the missing evidence.",
    legacy: [],
    reference: [`${repo}/cortex-loom/commit/0ee8868`, "Task-shaped evidence budgets"],
    alt: ["Copper evidence tiles inside a measured frame", "An optical slit illuminates one narrow strip of detail", "A green signal passes through concentric copper frames"],
  },
  {
    slug: "mobile-evidence-review", period: "2026-09-12", topic: "Weavatrix for iPhone and iPad",
    title: "Review repository evidence away from your desk",
    summary: "Use a local checkout and graph on iPhone or iPad, verify a source span and preserve the revision for follow-up.",
    legacy: [],
    reference: [`${repo}/RepoLens/commit/8c1fa7a`, "RepoLens rebuilt as Weavatrix"],
    alt: ["A dark phone beside two copper circuit traces", "A mobile frame with three connected green nodes", "A phone display with a graphite grid"],
  },
  {
    slug: "measure-speech-latency", period: "2026-08-24", topic: "Weavatrix Hetero",
    title: "Measure speech latency from audio to usable text",
    summary: "Separate startup, audio preparation and recognition, then verify transcript quality alongside latency.",
    legacy: [],
    reference: [`${repo}/weavatrix-site/commit/c135d2f`, "Published research on explicitly bounded Hetero measurements"],
    alt: ["A copper waveform over a dark timing rail", "Two stacked traces with green timing markers", "Audio test hardware with a row of green pulses"],
  },
]

export const publication = '2026-12-15'
export const journal = await Promise.all(articles.map(async article => {
  const content = (await readFile(`web/articles/${article.slug}.md`, 'utf8')).trim()
  const sections = content.split(/^<!-- figure -->\s*$/m)
  const words = renderer.parse(content, {}).flatMap(token => token.children ?? [])
    .filter(token => token.type === 'text' || token.type === 'code_inline')
    .map(token => token.content).join(' ').match(/[\p{L}\p{N}]+[’'-]?[\p{L}\p{N}]*/gu)?.length ?? 0
  if (sections.length !== 4 || words < 2500) {
    throw new Error(`${article.slug}: ${words} prose words and ${sections.length - 1} figure breaks`)
  }
  return {
    ...article,
    path: `/blog/${article.slug}`,
    fragments: sections.map(section => renderer.render(section)),
    readingMinutes: Math.ceil(words / 220),
    words,
    images: article.alt.map((alt, index) => ({ alt, path: `/assets/articles/${article.slug}-${index + 1}.webp` })),
  }
}))
