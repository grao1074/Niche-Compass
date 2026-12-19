// Writes a static HTML file for every page so search engines and link previews
// see real content without running JavaScript. Runs after the client and SSR builds.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const root = resolve(import.meta.dirname, '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')

const { render, headTags, pages, urlFor, NAV_VIEWS, LAST_RESEARCHED } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
)
const template = await readFile(join(dist, 'index.html'), 'utf8')

const fill = page =>
  template.replace('<!--app-head-->', headTags(page)).replace('<!--app-html-->', render(page))

for (const page of NAV_VIEWS) {
  const file = join(dist, pages[page].slug, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, fill(page))
  console.log('prerendered', page, '->', file.slice(root.length + 1))
}
await writeFile(join(dist, '404.html'), fill('notfound'))
console.log('prerendered notfound -> dist/404.html')

// Sitemap: lastmod follows the research snapshot date the content is based on.
const lastmod = new Date(`${LAST_RESEARCHED} UTC`).toISOString().slice(0, 10)
const urls = NAV_VIEWS.map(
  page => `  <url><loc>${urlFor(page)}</loc><lastmod>${lastmod}</lastmod></url>`
).join('\n')
await writeFile(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
)
console.log('wrote dist/sitemap.xml')

await rm(ssrDir, { recursive: true, force: true })
