import { renderToStaticMarkup } from 'react-dom/server'
import { copyFile, mkdir, writeFile } from 'node:fs/promises'
import { products } from './content.mjs'
import { apps, libraries } from './ecosystem.mjs'
import { productEvidence } from './product-evidence.mjs'
import nativeMethods from './native-methods.json'
import refactorMethods from './refactor-methods.json'
import { journal, publication } from './articles/index.mjs'

const domain = 'https://weavatrix.com'
const output = process.env.WEAVATRIX_OUTPUT || 'dist'
const prefix = process.env.WEAVATRIX_PATH_PREFIX || ''
const account = 'https://github.com/sergii-ziborov'
const byNewest = [...journal].sort((a, b) => b.period.localeCompare(a.period))
const prettyDate = (date) => new Intl.DateTimeFormat('en', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
}).format(new Date(date))

const glyphs = {
  graph: <><path d="M10 15l12 9 14-12m-14 12v13M10 15l1 22 11 0"/><circle cx="10" cy="15" r="3"/><circle className="brand-node" cx="36" cy="12" r="3"/><circle cx="22" cy="24" r="3"/><circle cx="22" cy="37" r="3"/></>,
  delta: <><path d="m24 8 16 30H8L24 8Z"/><path d="M24 23v8m-4-4h8"/></>,
  wave: <><path d="M4 25h9l5-13 9 25 5-12h12"/><path d="M4 37h7m24-25h9"/></>,
  loom: <><path d="M10 8v32M19 8v32M29 8v32M38 8v32M8 13h32M8 24h32M8 35h32"/><path d="m10 13 9 11 10 11 9-11" className="signal"/></>,
}

function Icon({ kind }) {
  return <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">{glyphs[kind]}</svg>
}

function Layout({ title, description, path, children, article }) {
  return <html lang="en">
    <head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
      <title>{title}</title><meta name="description" content={description}/>
      {path && <link rel="canonical" href={domain + path}/>}
      {prefix && <meta name="robots" content="noindex"/>}
      <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48 96x96 256x256" type="image/x-icon"/>
      <link rel="icon" href="/assets/favicon.png" sizes="96x96" type="image/png"/>
      <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png"/>
      <link rel="stylesheet" href="/assets/site.css"/>
      <meta property="og:title" content={title}/><meta property="og:description" content={description}/>
      {path && <meta property="og:url" content={domain + path}/>}
      <meta property="og:type" content={article ? 'article' : 'website'}/>
      <meta property="og:site_name" content="Weavatrix"/>
      <meta property="og:image" content={domain + (article?.images[0].path ?? '/assets/weavatrix-hero.webp')}/>
      <meta name="twitter:card" content="summary_large_image"/>
      <link rel="alternate" type="application/rss+xml" title="Weavatrix Field Notes" href="/blog/feed.xml"/>
      {path === '/' && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@graph': [
          { '@type': 'WebSite', url: domain + '/', name: 'Weavatrix' },
          { '@type': 'Organization', url: domain + '/', name: 'Weavatrix', logo: domain + '/assets/weavatrix-mark.png' },
        ],
      }) }}/>}
      {article && <>
        <meta property="article:published_time" content={publication}/>
        <meta property="article:section" content={article.topic}/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org', '@type': 'BlogPosting',
          mainEntityOfPage: domain + article.path,
          headline: article.title, description: article.summary,
          image: article.images.map(image => domain + image.path),
          datePublished: publication, temporalCoverage: article.period,
          wordCount: article.words, inLanguage: 'en',
          author: { '@type': 'Organization', name: 'Weavatrix', url: domain },
          publisher: { '@type': 'Organization', name: 'Weavatrix', url: domain },
        }).replaceAll('<', '\\u003c') }}/>
      </>}
    </head>
    <body>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top"><div className="wrap nav">
        <a className="brand" href="/"><Icon kind="graph"/>Weavatrix</a>
        <nav aria-label="Primary">{[['Rust', '/rust'], ['Refactor', '/refactor'], ['Hetero', '/hetero'], ['Cortex Loom', '/cortex'], ['Apps', '/apps'], ['Libraries', '/libraries'], ['Blog', '/blog']].map(([label, href]) => {
          const current = path === href || href === '/blog' && Boolean(article) || href === '/apps' && apps.some(app => path === '/' + app.slug);
          return <a key={href} href={href} aria-current={current ? 'page' : undefined}>{label}</a>
        })}</nav>
        <a className="source" href={account + '/weavatrix-rust'}>GitHub <span aria-hidden="true">↗</span></a>
      </div></header>
      <main id="main">{children}</main>
      <footer><div className="wrap foot"><a className="brand" href="/"><Icon kind="graph"/>Weavatrix</a>
        <span>Tools for working with code and models.</span>
        <nav aria-label="Site information"><a href="/license">Licenses</a><a href="/privacy">Privacy</a><a href="/security">Security</a></nav>
      </div></footer>
    </body>
  </html>
}

function Home() {
  return <>
    <script src="/assets/home-links.js" defer/>
    <section className="hero"><div className="wrap hero-inner">
      <div className="eyebrow"><i/> THE WEAVATRIX TOOLKIT</div>
      <h1>Read the code.<br/><em>See what changes.</em></h1>
      <p>Inspect a repository, plan a refactor, gather evidence for an agent, or run a model on your own hardware.</p>
      <a className="button" href="#products">Explore the tools <span aria-hidden="true">↓</span></a>
      <div className="hero-index" aria-hidden="true">SOURCE / CHANGE / INFERENCE / CONTEXT</div>
    </div></section>
    <section className="wrap section" id="products">
      <span id="engines" className="anchor-alias"/><span id="features" className="anchor-alias"/>
      <div className="section-title"><span className="eyebrow">PRODUCTS</span><h2>Four tools, four jobs.</h2></div>
      <div className="product-grid">{products.map(p => <article className="card" key={p.slug}>
        <span id={p.slug} className="anchor-alias"/>{p.slug === 'rust' && <span id="core" className="anchor-alias"/>}
        <div className="card-head"><div className="icon"><Icon kind={p.glyph}/></div><span className="license">{p.license}</span></div>
        <p className="eyebrow">{p.category}</p><h3><a href={'/' + p.slug}>{p.name}</a></h3>
        <p className="summary">{p.summary}</p>
        <a className="card-link" href={'/' + p.slug}>Explore {p.slug === 'cortex' ? 'Cortex Loom' : p.name.split(' ').at(-1)} <span aria-hidden="true">↗</span></a>
      </article>)}</div>
    </section>
    <section className="wrap section notes-preview">
      <div className="section-title"><h2>Apps and libraries</h2></div>
      <div className="resource-grid">
        {apps.map(app => <a key={app.slug} href={'/' + app.slug}><strong>{app.name}</strong><span>{app.description}</span></a>)}
        <a href="/libraries"><strong>Weavatrix libraries</strong><span>Browse tools for repository scanning, code search, Git access, graphs, entity indexing, source edits and clone detection.</span></a>
      </div>
    </section>
    <section className="wrap section notes-preview">
      <span id="research" className="anchor-alias"/><span id="proof" className="anchor-alias"/><span id="benchmarks" className="anchor-alias"/>
      <div className="section-title"><span className="eyebrow">FIELD NOTES</span><h2>How the tools behave.</h2></div>
      <div className="note-list">{byNewest.slice(0, 3).map(n => <a key={n.slug} href={n.path}><span className="eyebrow">{n.topic}</span><strong>{n.title}</strong><span aria-hidden="true">↗</span></a>)}</div>
      <a className="text-link" href="/blog">Read the field notes →</a>
    </section>
  </>
}

function Product({ product: p }) {
  const evidence = productEvidence[p.slug]
  return <article className="wrap reading product-detail">
    <a className="back" href="/#products">← All products</a>
    <div className="detail-icon icon"><Icon kind={p.glyph}/></div>
    <div className="eyebrow">{p.category}</div><h1>{p.name}</h1><p className="lead">{p.summary}</p>
    <div className="detail-meta"><span>{p.license}</span><span>{p.availability}</span></div>
    <p>{p.overview}</p>
    {p.slug === 'rust' && <section id="workflow-exports"><h2>Workflow and contract formats</h2>
      <p>The full catalog includes inventory and tracing for n8n and Dify exports,
      agent packages, Mermaid diagrams and Web3 ABI files.</p>
      <a className="text-link" href={account + '/weavatrix#the-66-operations'}>See the complete operation catalog ↗</a>
    </section>}

    {p.command && <section><h2>Start the MCP server</h2><pre><code>{p.command}</code></pre></section>}
    <section><h2>{p.slug === 'hetero' ? 'Runtime' : 'Ways to use it'}</h2>
      <div className="variants">{p.tools.map(([label, detail, link]) => <div key={label}>
        <h3>{label}</h3><p>{detail}</p>{link && <a className="text-link" href={link}>Source and setup ↗</a>}
      </div>)}</div>
    </section>
    <section id="methods">
      {p.slug === 'hetero' && <span id="runtime" className="anchor-alias"/>}
      <h2>{p.slug === 'hetero' ? 'Runtime capabilities' : 'Methods'}</h2>
      <dl className="method-list">{evidence.methods.map(([name, detail]) => <div key={name}><dt>{name}</dt><dd>{detail}</dd></div>)}</dl>
      {p.slug === 'rust' && <details className="catalog"><summary>All 66 native MCP tools in 1.17.20</summary>
        <dl className="catalog-groups">{Object.entries(nativeMethods).map(([group, methods]) => <div key={group}>
          <dt>{group}</dt><dd>{methods.map(method => <code key={method}>{method}</code>)}</dd></div>)}</dl>
        <a className="text-link" href={account + '/weavatrix/blob/26ff38a/README.md#how-to-call-each-operation'}>Inputs and behavior for each tool ↗</a>
      </details>}
      {p.slug === 'refactor' && <details className="catalog"><summary>All 16 native Refactor tools</summary>
        <div className="catalog-groups">{refactorMethods.map(method => <code key={method}>{method}</code>)}</div>
        <a className="text-link" href={account + '/weavatrix-refactor#refactor-tool-contract'}>Refactor calls and confirmation ↗</a>
      </details>}
    </section>
    <section id="benchmark">
      {p.slug === 'hetero' && ['evidence', 'exact', 'q8', 'findings', 'simulations'].map(anchor => <span key={anchor} id={anchor} className="anchor-alias"/>)}
      <h2>Benchmarks</h2><p>{evidence.scope}</p>
      <div className="table-scroll"><table className="bench-table"><thead><tr><th scope="col">Measurement</th><th scope="col">Result</th></tr></thead>
        <tbody>{evidence.benchmarks.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table></div>
      <div className="benchmark-links">{[evidence.source, evidence.other].filter(Boolean).map(([href, label]) => <a key={href} className="text-link" href={href}>{label} ↗</a>)}</div>
    </section>
  </article>
}

function AppIndex() {
  return <section className="wrap reading"><h1>Apps</h1>
    <div className="resource-grid">{apps.map(app =>
      <a key={app.slug} href={'/' + app.slug}><strong>{app.name}</strong><span>{app.description}</span></a>)}</div>
  </section>
}

function AppDetail({ app }) {
  return <article className="wrap reading">
    <a className="back" href="/apps">← Apps</a>
    <div className="eyebrow">{app.platform}</div><h1>{app.name}</h1>
    <p className="lead">{app.description}</p><p>{app.pricing}</p>
    {app.url && <a className="text-link" href={app.url}>Source and build instructions ↗</a>}
    <section><h2>Screenshots</h2>
      <div className={'app-shots app-shots-' + app.slug}>{app.screenshots.map(([file, alt]) =>
        <a href={'/assets/' + file} key={file}><img src={'/assets/' + file} alt={alt} loading="lazy" decoding="async"/></a>)}</div>
    </section>
    <section><h2>What you can do</h2>
      <dl className="method-list">{app.methods.map(([name, description]) =>
        <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}</dl>
    </section>
    {app.benchmark && <section id="benchmark"><h2>Benchmark</h2>
      <p>{app.benchmark.summary}</p>
      <div className="table-scroll"><table className="bench-table">
        <thead><tr><th scope="col">Operation</th><th scope="col">Median</th></tr></thead>
        <tbody>{app.benchmark.rows.map(([operation, result]) => <tr key={operation}>
          <th scope="row">{operation}</th><td>{result}</td></tr>)}</tbody>
      </table></div>
    </section>}
    <section id="privacy"><h2>Privacy</h2>
      {app.slug === 'desktop' ? <>
        <p>The native app analyzes the folders you select on your computer. It keeps graphs in memory and saves your selected folder paths and theme in local preferences.</p>
        <p>If you run an optional Codex or Claude review, the installed client receives your prompt. MCP clients you connect can request data from the local analysis process.</p>
      </> : <>
        <p>The app clones repositories over HTTPS and analyzes their contents on your iPhone or iPad. GitHub credentials are stored in Keychain.</p>
        <a className="text-link" href={app.url + '/blob/main/PRIVACY.md'}>Read the app privacy policy ↗</a>
      </>}
    </section>
  </article>
}

function Libraries() {
  return <section className="wrap reading"><h1>Libraries</h1>
    <p className="lead">Use Weavatrix components in your own repository tooling.</p>
    <div className="resource-grid">{libraries.map(library =>
      <a key={library.name} href={library.url}><strong>{library.name} ↗</strong><span>{library.description}</span></a>)}</div>
  </section>
}

function Blog() {
  return <section className="wrap reading journal-index"><a className="back" href="/">← Weavatrix</a>
    <div className="eyebrow">JOURNAL</div><h1>Field notes</h1>
    <script src="/assets/journal-links.js" defer/>
    <p className="lead">Retrospective essays follow the project from its first repository graph to the current toolkit. Each date identifies the milestone covered in the essay.</p>
    {byNewest.map(n => <article className="journal-entry" key={n.slug}>
      {n.legacy.map(anchor => <span key={anchor} id={anchor} className="legacy-anchor"/>)}
      <a className="journal-image" href={n.path} tabIndex={-1} aria-hidden="true"><img src={n.images[0].path} alt="" width="1280" height="720" loading="lazy"/></a>
      <div><div className="eyebrow">{n.topic}</div><p className="byline"><time dateTime={n.period}>{prettyDate(n.period)}</time> · {n.readingMinutes} min</p>
        <h2><a href={n.path}>{n.title}</a></h2><p>{n.summary}</p>
        <a className="text-link" href={n.path}>Read the essay ↗</a></div>
    </article>)}
    <p className="source-note" id="search-evidence-graph"><a href={account + '/weavatrix-seo'}>Archived Search Evidence Graph project ↗</a></p>
  </section>
}

function Article({ entry }) {
  const nearby = journal.filter(other => other.slug !== entry.slug && other.topic === entry.topic).slice(0, 2)
  return <article className="wrap reading longform">
    <a className="back" href="/blog">← Field notes</a>
    <div className="eyebrow">{entry.topic}</div><h1>{entry.title}</h1>
    <p className="lead">{entry.summary}</p>
    <p className="byline">Milestone <time dateTime={entry.period}>{prettyDate(entry.period)}</time> · Published <time dateTime={publication}>{prettyDate(publication)}</time> · {entry.readingMinutes} min</p>
    <p className="source-note"><a href={entry.reference[0]}>{entry.reference[1]} ↗</a></p>
    {entry.fragments.map((fragment, i) => <div key={i}>
      {i < entry.images.length && <figure className="article-image">
        <img src={entry.images[i].path} alt={entry.images[i].alt} width="1280" height="720" loading={i ? 'lazy' : 'eager'}/>
      </figure>}
      <div className="prose" dangerouslySetInnerHTML={{ __html: fragment }}/>
    </div>)}
    {nearby.length > 0 && <section><h2>Related field notes</h2>
      <ul className="related">{nearby.map(other => <li key={other.slug}><a href={other.path}>{other.title}</a></li>)}</ul>
    </section>}
    <a className="text-link" href="/blog">All field notes →</a>
  </article>
}

async function page(path, title, description, content, filename, article) {
  const directory = output + path
  await mkdir(directory, { recursive: true })
  await writeFile(directory + '/' + (filename ?? 'index.html'), '<!doctype html>' +
    renderToStaticMarkup(<Layout path={filename ? null : path} title={title} description={description} article={article}>{content}</Layout>)
      .replaceAll(/(href|src)="\/(?!\/)/g, '$1="' + prefix + '/'))
}

await page('/', 'Weavatrix — Tools for working with code and models', 'Explore Weavatrix Rust, Weavatrix Refactor, Weavatrix Hetero and Cortex Loom.', <Home/>)
for (const p of products) await page('/' + p.slug, p.name + ' — Weavatrix', p.summary, <Product product={p}/>)
await page('/blog', 'Field notes — Weavatrix', 'Engineering articles on repository graphs, refactoring, coding-agent context and local inference.', <Blog/>)
for (const article of journal) {
  await page(article.path, article.title + ' — Weavatrix', article.summary, <Article entry={article}/>, undefined, article)
}
await page('/apps', 'Apps — Weavatrix', 'Weavatrix for desktop, iPhone and iPad.', <AppIndex/>)
await page('/libraries', 'Libraries — Weavatrix', 'Repository scanning, code search, Git access, graphs, entity indexing, source edits and clone detection.', <Libraries/>)
for (const app of apps) await page('/' + app.slug, app.name, app.description, <AppDetail app={app}/>)
await page('/license', 'Licenses — Weavatrix', 'Source licenses and availability for Weavatrix products.', <section className="wrap reading"><h1>Licenses</h1><ul className="legal-list">{products.map(p => <li key={p.slug}><a href={'/' + p.slug}>{p.name}</a><span>{p.license} · {p.availability}</span></li>)}</ul><ul className="legal-list">{apps.map(app => <li key={app.slug}><a href={'/' + app.slug}>{app.name}</a><span>MIT</span></li>)}</ul><p>Earlier tagged releases and third-party dependencies carry their own license notices.</p></section>)
await page('/privacy', 'Privacy — Weavatrix', 'Privacy on weavatrix.com.', <section className="wrap reading"><h1>Privacy</h1><p>This site serves product information and articles. It has no sign-in, trackers or repository upload. Web infrastructure may log basic request information to operate the site.</p><p>External links take you to services with their own privacy terms.</p></section>)
await page('/security', 'Security — Weavatrix', 'Security reporting for Weavatrix tools.', <section className="wrap reading"><h1>Security</h1><p>For a public repository, use its private security reporting option when available. Otherwise contact the maintainer through the repository’s security policy. Keep credentials and private source out of public issues.</p><a className="text-link" href={account + '/weavatrix/security'}>Weavatrix security page ↗</a></section>)
await page('/', 'Page unavailable — Weavatrix', 'This page is unavailable.', <section className="wrap reading"><h1>Page unavailable</h1><a className="text-link" href="/#products">Browse the products →</a></section>, '404.html')

await mkdir(output + '/assets', { recursive: true })
for (const name of ['site.css', 'weavatrix-hero.webp']) await copyFile('web/assets/' + name, output + '/assets/' + name)
for (const name of ['favicon.svg', 'favicon-32.png', 'favicon.png', 'apple-touch-icon.png', 'weavatrix-mark.png']) {
  await copyFile('web/assets/' + name, output + '/assets/' + name)
}
await copyFile('web/assets/favicon.ico', output + '/favicon.ico')
await mkdir(output + '/assets/articles', { recursive: true })
for (const article of journal) {
  for (const { path } of article.images) await copyFile('web' + path, output + path)
}
for (const app of apps) {
  for (const [file] of app.screenshots) await copyFile('web/assets/' + file, output + '/assets/' + file)
}
const legacy = Object.fromEntries(journal.flatMap(entry => entry.legacy.map(hash => [hash, prefix + entry.path])))
legacy['search-evidence-graph'] = account + '/weavatrix-seo'
async function fragmentRedirects(filename, links) {
  await writeFile(output + '/assets/' + filename, `const links = ${JSON.stringify(links)};
const anchor = location.hash.slice(1);
if (Object.hasOwn(links, anchor)) {
  const destination = links[anchor];
  const url = new URL(destination, location.origin);
  if (destination.startsWith('/')) url.search = location.search;
  location.replace(url.href);
}
`)
}
await fragmentRedirects('journal-links.js', legacy)
const homeAliases = {
  catalog: '/rust#methods', install: '/rust', examples: '/rust#methods',
  composition: '/cortex', platform: '/blog/four-tools', roadmap: '/blog/four-tools',
  online: account + '/weavatrix-online', net: account + '/weavatrix-online',
  md: account + '/weavatrix-md', seo: account + '/weavatrix-seo',
}
await fragmentRedirects('home-links.js', Object.fromEntries(Object.entries(homeAliases).map(([anchor, path]) =>
  [anchor, path.startsWith('/') ? prefix + path : path],
)))
const urls = ['/', ...products.map(p => '/' + p.slug), '/blog', '/apps', '/libraries', ...apps.map(a => '/' + a.slug), '/license', '/privacy', '/security', ...journal.map(a => a.path)]
const xml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const entries = urls.map(path => {
  const article = journal.find(a => a.path === path)
  const images = article?.images.map(image => `<image:image><image:loc>${domain}${image.path}</image:loc></image:image>`).join('') ?? ''
  return `<url><loc>${domain}${path}</loc>${article ? `<lastmod>${publication}</lastmod>` : ''}${images}</url>`
}).join('')
await writeFile(output + '/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' + entries + '</urlset>')
await writeFile(output + '/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`)
const rssItems = byNewest.map(article => `<item><title>${xml(article.title)}</title><link>${domain}${article.path}</link><guid>${domain}${article.path}</guid><description>${xml(article.summary)}</description><pubDate>${new Date(publication).toUTCString()}</pubDate></item>`).join('')
await writeFile(output + '/blog/feed.xml', '<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Weavatrix Field Notes</title><link>https://weavatrix.com/blog</link><description>Engineering articles from Weavatrix.</description>' + rssItems + '</channel></rss>')
