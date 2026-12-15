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
    slug: 'desktop', name: 'Weavatrix Desktop', platform: 'macOS · Windows · Linux',
    description: 'Open a local Git repository and explore its structure from an Electron workspace.',
    methods: [
      ['Repository maps', 'Build a local graph and inspect relationships across modules and repositories.'],
      ['Code analysis', 'Review dependency findings and duplicated source fragments beside the relevant files.'],
      ['MCP', 'Connect a repository to a compatible coding client and query source evidence over stdio.'],
    ],
    pricing: 'MIT source license. Direct distribution is free. The Mac App Store edition is priced at US$2.99 and is in preparation.',
    benchmark: {
      summary: 'Bundled Weavatrix JS 0.3.15 over MCP stdio on Apple M4 and Node 22.16.0, against weavatrix-site at 7211fa5. LSP precision was off. This measures the MCP backend lifecycle and requests.',
      rows: [
        ['Start the process and initialize, 5 runs', '254.20 ms'],
        ['Rebuild the same graph, 5 runs', '93.18 ms'],
        ['Warm get_node for Layout, 50 verified lookups', '0.580 ms'],
      ],
    },
    screenshots: [
      ['desktop-graph.webp', 'Weavatrix Desktop showing the Relationships graph of the Weavatrix site repository.'],
      ['desktop-health.webp', 'Weavatrix Desktop showing method health and source locations.'],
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
