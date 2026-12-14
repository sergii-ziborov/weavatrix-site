import { renderToStaticMarkup } from 'react-dom/server'
import { copyFile, mkdir, writeFile } from 'node:fs/promises'
import { products, notes } from './content.mjs'

const domain = 'https://weavatrix.com'
const output = process.env.WEAVATRIX_OUTPUT || 'dist'
const prefix = process.env.WEAVATRIX_PATH_PREFIX || ''
const account = 'https://github.com/sergii-ziborov'

const glyphs = {
  graph: <><path d="M10 15l12 9 14-12m-14 12v13M10 15l1 22 11 0"/><circle cx="10" cy="15" r="3"/><circle cx="36" cy="12" r="3"/><circle cx="22" cy="24" r="3"/><circle cx="22" cy="37" r="3"/></>,
  delta: <><path d="m24 8 16 30H8L24 8Z"/><path d="M24 23v8m-4-4h8"/></>,
  wave: <><path d="M4 25h9l5-13 9 25 5-12h12"/><path d="M4 37h7m24-25h9"/></>,
  loom: <><path d="M10 8v32M19 8v32M29 8v32M38 8v32M8 13h32M8 24h32M8 35h32"/><path d="m10 13 9 11 10 11 9-11" className="signal"/></>,
}

function Icon({ kind }) {
  return <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">{glyphs[kind]}</svg>
}

function Layout({ title, description, path, children }) {
  return <html lang="en">
    <head><meta charSet="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
      <title>{title}</title><meta name="description" content={description}/>
      {path && <link rel="canonical" href={domain + path}/>}
      {prefix && <meta name="robots" content="noindex"/>}
      <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"/>
      <link rel="stylesheet" href="/assets/site.css"/>
      <meta property="og:title" content={title}/><meta property="og:description" content={description}/>
      <meta property="og:image" content={domain + '/assets/weavatrix-hero.webp'}/>
    </head>
    <body>
      <a className="skip" href="#main">Skip to content</a>
      <header className="top"><div className="wrap nav">
        <a className="brand" href="/"><Icon kind="graph"/>Weavatrix</a>
        <nav aria-label="Primary"><a href="/#products">Products</a><a href="/blog">Field notes</a><a className="source" href={account + '/weavatrix-rust'}>GitHub <span aria-hidden="true">↗</span></a></nav>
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
    <section className="hero"><div className="wrap hero-inner">
      <div className="eyebrow"><i/> THE WEAVATRIX TOOLKIT</div>
      <h1>Read the code.<br/><em>See what changes.</em></h1>
      <p>Inspect a repository, plan a refactor, gather evidence for an agent, or run a model on your own hardware.</p>
      <a className="button" href="#products">Explore the tools <span aria-hidden="true">↓</span></a>
      <div className="hero-index" aria-hidden="true">SOURCE / CHANGE / INFERENCE / CONTEXT</div>
    </div></section>
    <section className="wrap section" id="products">
      <div className="section-title"><span className="eyebrow">PRODUCTS</span><h2>Four tools, four jobs.</h2></div>
      <div className="product-grid">{products.map(p => <article className="card" key={p.slug}>
        <div className="card-head"><div className="icon"><Icon kind={p.glyph}/></div><span className="license">{p.license}</span></div>
        <p className="eyebrow">{p.category}</p><h3><a href={'/' + p.slug}>{p.name}</a></h3>
        <p className="summary">{p.summary}</p>
        <a className="card-link" href={'/' + p.slug}>Explore {p.slug === 'cortex' ? 'Cortex Loom' : p.name.split(' ').at(-1)} <span aria-hidden="true">↗</span></a>
      </article>)}</div>
    </section>
    <section className="wrap section notes-preview">
      <div className="section-title"><span className="eyebrow">FIELD NOTES</span><h2>How the tools behave.</h2></div>
      <div className="note-list">{notes.map(n => <a key={n.id} href={'/blog#' + n.id}><span className="eyebrow">{n.topic}</span><strong>{n.title}</strong><span aria-hidden="true">↗</span></a>)}</div>
      <a className="text-link" href="/blog">Read the field notes →</a>
    </section>
  </>
}

function Product({ product: p }) {
  return <article className="wrap reading product-detail">
    <a className="back" href="/#products">← All products</a>
    <div className="detail-icon icon"><Icon kind={p.glyph}/></div>
    <div className="eyebrow">{p.category}</div><h1>{p.name}</h1><p className="lead">{p.summary}</p>
    <div className="detail-meta"><span>{p.license}</span><span>{p.availability}</span></div>
    <p>{p.overview}</p>
    {p.command && <section><h2>Start the MCP server</h2><pre><code>{p.command}</code></pre></section>}
    <section><h2>{p.slug === 'hetero' ? 'Runtime' : 'Ways to use it'}</h2>
      <div className="variants">{p.tools.map(([label, detail, link]) => <div key={label}>
        <h3>{label}</h3><p>{detail}</p>{link && <a className="text-link" href={link}>Source and setup ↗</a>}
      </div>)}</div>
    </section>
  </article>
}

function Blog() {
  return <section className="wrap reading"><a className="back" href="/">← Weavatrix</a>
    <div className="eyebrow">JOURNAL</div><h1>Field notes</h1>
    <p className="lead">Short notes on source evidence, benchmarks and running models locally.</p>
    {notes.map(n => <article className="article" id={n.id} key={n.id}>
      <div className="eyebrow">{n.topic}</div><h2>{n.title}</h2><p><strong>{n.intro}</strong></p><p>{n.body}</p>
      <a className="text-link" href={n.link[0]}>{n.link[1]} ↗</a>
    </article>)}
  </section>
}

async function page(path, title, description, content, filename) {
  const directory = output + path
  await mkdir(directory, { recursive: true })
  await writeFile(directory + '/' + (filename ?? 'index.html'), '<!doctype html>' +
    renderToStaticMarkup(<Layout path={filename ? null : path} title={title} description={description}>{content}</Layout>)
      .replaceAll(/href="\/(?!\/)/g, 'href="' + prefix + '/'))
}

await page('/', 'Weavatrix — Tools for working with code and models', 'Explore Weavatrix Rust, Weavatrix Refactor, Weavatrix Hetero and Cortex Loom.', <Home/>)
for (const p of products) await page('/' + p.slug, p.name + ' — Weavatrix', p.summary, <Product product={p}/>)
await page('/blog', 'Field notes — Weavatrix', 'Technical notes on Weavatrix tools and benchmarks.', <Blog/>)
await page('/license', 'Licenses — Weavatrix', 'Source licenses and availability for Weavatrix products.', <section className="wrap reading"><h1>Licenses</h1><ul className="legal-list">{products.map(p => <li key={p.slug}><a href={'/' + p.slug}>{p.name}</a><span>{p.license} · {p.availability}</span></li>)}</ul><p>Earlier tagged releases and third-party dependencies carry their own license notices.</p></section>)
await page('/privacy', 'Privacy — Weavatrix', 'Privacy on weavatrix.com.', <section className="wrap reading"><h1>Privacy</h1><p>This site serves product information and articles. It has no sign-in, trackers or repository upload. Web infrastructure may log basic request information to operate the site.</p><p>External links take you to services with their own privacy terms.</p></section>)
await page('/security', 'Security — Weavatrix', 'Security reporting for Weavatrix tools.', <section className="wrap reading"><h1>Security</h1><p>For a public repository, use its private security reporting option when available. Otherwise contact the maintainer through the repository’s security policy. Keep credentials and private source out of public issues.</p><a className="text-link" href={account + '/weavatrix/security'}>Weavatrix security page ↗</a></section>)
await page('/', 'Page unavailable — Weavatrix', 'This page is unavailable.', <section className="wrap reading"><h1>Page unavailable</h1><a className="text-link" href="/#products">Browse the products →</a></section>, '404.html')

await mkdir(output + '/assets', { recursive: true })
for (const name of ['site.css', 'weavatrix-hero.webp']) await copyFile('web/assets/' + name, output + '/assets/' + name)
await copyFile('web/assets/favicon.svg', output + '/assets/favicon.svg')
const urls = ['/', ...products.map(p => '/' + p.slug), '/blog', '/license', '/privacy', '/security']
await writeFile(output + '/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.map(path => `<url><loc>${domain}${path}</loc></url>`).join('') + '</urlset>')
await writeFile(output + '/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`)
