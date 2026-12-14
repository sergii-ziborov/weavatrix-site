import { build } from 'esbuild'
import { rm } from 'node:fs/promises'

await build({
  entryPoints: ['web/site.jsx'],
  outfile: 'web/.render.mjs',
  bundle: true,
  packages: 'external',
  platform: 'node',
  format: 'esm',
  jsx: 'automatic',
  define: { 'process.env.NODE_ENV': '"production"' },
})
try {
  await import('./.render.mjs')
} finally {
  await rm(new URL('.render.mjs', import.meta.url), { force: true })
}
