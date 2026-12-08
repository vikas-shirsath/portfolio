import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { origin, pages, profileSchema, render, shareImage } from '../node_modules/.tmp/portfolio-ssr/prerender.js'

const outputDir = resolve('dist')
const template = await readFile(resolve(outputDir, 'index.html'), 'utf8')
const escape = (value) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char])

for (const { path, title, description } of pages) {
  const url = new URL(path, origin).href
  const home = path === '/'
  const metadata = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<link rel="canonical" href="${escape(url)}">`,
    `<meta property="og:type" content="${home ? 'profile' : 'website'}">`,
    '<meta property="og:site_name" content="Vikas Shirsath Portfolio">',
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:url" content="${escape(url)}">`,
    `<meta property="og:image" content="${escape(shareImage)}">`,
    '<meta property="og:image:alt" content="Portrait of Vikas Shirsath">',
    '<meta name="twitter:card" content="summary">',
  ]

  if (home) {
    const schema = JSON.stringify(profileSchema).replaceAll('<', '\\u003c')
    metadata.push(`<script type="application/ld+json">${schema}</script>`)
  }

  const html = template
    .replace('<title>Vikas Shirsath</title>', () => metadata.join('\n    '))
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`)
  const filename = home ? 'index.html' : `${path.slice(1)}.html`
  const output = resolve(outputDir, filename)
  await mkdir(dirname(output), { recursive: true })
  await writeFile(output, html)
}

const sitemap = pages.map(({ path }) => `  <url><loc>${escape(new URL(path, origin).href)}</loc></url>`)
await writeFile(resolve(outputDir, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemap,
  '</urlset>\n',
].join('\n'))
await writeFile(resolve(outputDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`)

console.log(`Pre-rendered ${pages.length} pages and generated the sitemap.`)
