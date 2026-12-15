const source = (name) => 'https://github.com/sergii-ziborov/' + name

export const libraries = [
  ['Weavatrix Git', 'Read revisions, diffs and file contents from Git. Available as a Rust library, MCP server and native npm package.', 'weavatrix-git'],
  ['Weavatrix Scan', 'Discover repository files using ignore rules and build a stable manifest with paths, sizes and optional content hashes.', 'weavatrix-scan'],
  ['Weavatrix Search', 'Search repository contents with literal or regex queries and return matches with line numbers and source offsets within configurable limits.', 'weavatrix-search'],
  ['Weavatrix Graph', 'Store typed graph edges, source spans and provenance, then traverse or serialize the resulting graph.', 'weavatrix-graph'],
  ['Weavatrix Entity Index', 'Resolve typed IDs and aliases using an entity index for Node.js, Bun, browsers and edge runtimes.', 'weavatrix-entity-index'],
  ['Weavatrix Edit', 'Validate and apply disjoint source replacements with UTF-8 boundary checks.', 'weavatrix-edit'],
  ['Weavatrix Clone', 'Find exact and near-duplicate code fragments and review where the matches occur.', 'weavatrix-clone'],
].map(([name, description, repo]) => ({ name, description, url: source(repo) }))

export const apps = [
  {
    slug: 'desktop', name: 'Weavatrix Desktop', platform: 'Native Rust app · macOS preview',
    description: 'See how local services connect, then open a service, module or source file to explore its internal graph.',
    methods: [
      ['Service maps', 'Explore services from several local repositories. Inspect Compose declarations, static HTTP route matches and typed contracts at their source locations.'],
      ['Modules and towers', 'Open nested diagrams of modules and symbols. Switch to towers to see how the indexed files are distributed.'],
      ['Repository reports', 'Inspect code health, duplicates, coverage, HTTP endpoints and Git change impact.'],
      ['MCP', 'Use the native stdio server to query service maps, module maps and repository evidence from your coding client.'],
    ],
    pricing: 'The native edition is in development. Direct distribution is planned to be free, with a US$2.99 Mac App Store edition.',
    benchmark: {
      summary: 'Weavatrix Desktop 0.2.0 at 07b4ec4, native macOS arm64 release build on Apple M4. The bundled example has three small repositories. CLI timing includes process startup, scanning and JSON output. Warm MCP timing measures a request for the cached map over stdio.',
      rows: [
        ['Build the service map via CLI, 11 runs', '42.90 ms'],
        ['Read the cached map over MCP, 50 requests', '0.014 ms'],
      ],
    },
    screenshots: [
      ['desktop-service-map.webp', 'The native Weavatrix Desktop service map shows three example repositories, a data store and source evidence.'],
      ['desktop-module-map.webp', 'The native Weavatrix Desktop module map shows dependencies between HTTP, model and storage code.'],
      ['desktop-towers.webp', 'Weavatrix Desktop towers represent the amount of indexed source in each node.'],
      ['desktop-symbols.webp', 'A source-file drill-down shows functions, call links and their source locations.'],
    ],
  },
  {
    slug: 'ios', name: 'Weavatrix for iPhone and iPad', platform: 'iOS · iPadOS',
    description: 'Clone a Git repository onto your device and inspect its source and relationships in SwiftUI.',
    methods: [
      ['Clone', 'Enter an HTTPS Git repository URL. GitHub sign-in lets you access repositories authorized for your account.'],
      ['Map', 'Build the repository graph on the device and navigate its files and symbols.'],
      ['Inspect', 'Read a source snippet from the local checkout and follow the surrounding graph.'],
    ],
    pricing: 'Free and MIT-licensed.',
    screenshots: [
      ['iphone-weavatrix.webp', 'The Weavatrix repository library on iPhone.'],
      ['ipad-weavatrix.webp', 'Weavatrix displaying a repository graph on iPad.'],
    ],
    url: source('RepoLens'),
  },
]
