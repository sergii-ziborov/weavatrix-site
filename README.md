# Weavatrix website

<img src="https://weavatrix.com/assets/weavatrix-mark.png" alt="Weavatrix" width="64" height="64">

Four product pages, a small journal and site policies. React renders the pages
at build time. Axum serves the files and old URL redirects under Tokio.

```sh
npm ci
npm run build
cargo run --locked
```

Open http://127.0.0.1:18943. Edit the product list and journal in
`web/content.mjs`. The site uses no database and sends no client-side
JavaScript. Change the origin with `WEAVATRIX_BIND` and the build directory
with `WEAVATRIX_DIST`.

## Hetzner

Build using `npm ci && npm run build` and `cargo build --locked --release` on
a Linux build host, or cross-compile for the target GNU/Linux architecture.
Package the binary together with `dist/` in a dated directory under
`/opt/weavatrix-site/releases`. Update the `current` symlink and restart
the included systemd unit. Confirm `/healthz` and the product pages before
switching DNS. Roll back by pointing `current` to the previous release.

For a preview under the existing GetHostwatch TLS host, build the additional
directory with `WEAVATRIX_PATH_PREFIX=/weavatrix WEAVATRIX_OUTPUT=preview npm run build`,
set `WEAVATRIX_PREVIEW_DIST`, and include `deploy/nginx-preview.conf` in the
TLS virtual host. Preview pages have a noindex policy and canonical links to
weavatrix.com.

The included HTTP virtual host accepts ACME challenges for both domains.
After pointing the domains to this server, issue a certificate for
`weavatrix.com` and `www.weavatrix.com`, configure their TLS reverse proxy
and redirect HTTP and www to the canonical HTTPS URL.

The site source is MIT licensed.

### Journal and old URLs

Each Markdown essay lives in `web/articles/` with a metadata record in
`web/articles/index.mjs`. Build-time checks require at least 2,500 prose words
and three images per essay. The archive displays historical milestone dates
and the date the resulting essays were published. React builds the index,
individual articles, RSS, canonical metadata, and a sitemap with article
images. The HTML lists the article links without JavaScript.

Path redirects are in `deploy/redirects.tsv`. The home and journal pages use
small scripts for legacy URL fragments, since browsers omit fragments from
HTTP requests. Legacy favicon and Apple touch icon URLs still resolve.

### Production TLS

The production virtual host is in `deploy/nginx-https.conf`. The current
certificate covers the apex and www. Both A records point at the Hetzner
origin without proxying. Certbot uses the dedicated ACME webroot on port 80
for renewal while other HTTP traffic redirects to the canonical HTTPS URL.
The existing server deploy hook reloads Nginx after a successful renewal.
