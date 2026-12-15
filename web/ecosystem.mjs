const source = (name) => 'https://github.com/sergii-ziborov/' + name

export const libraries = [
  ['Weavatrix Git', 'Read revisions, diffs and file contents from Git. Available as a Rust library, MCP server and native npm package.', 'weavatrix-git'],
  ['Weavatrix Graph', 'Store typed graph edges, source spans and provenance, then traverse or serialize the resulting graph.', 'weavatrix-graph'],
  ['Weavatrix Entity Index', 'Resolve typed IDs and aliases using an entity index for Node.js, Bun, browsers and edge runtimes.', 'weavatrix-entity-index'],
  ['Weavatrix Edit', 'Validate and apply disjoint source replacements with UTF-8 boundary checks.', 'weavatrix-edit'],
  ['Weavatrix Clone', 'Find exact and near-duplicate code fragments and review where the matches occur.', 'weavatrix-clone'],
  ['Weavatrix Quality', 'Connect requirements and changed files to tests, coverage and verification evidence for a specific revision.', 'weavatrix-quality'],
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
