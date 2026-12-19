// Build step 3 of 3 (see "build" in package.json).
//
//   1. vite build                       -> dist/            (the browser app)
//   2. vite build --ssr entry-server    -> dist-server/     (same app, for Node)
//   3. this script                      -> dist/**/index.html with real content
//
// For every route we run the React app in Node, grab the HTML it produces,
// and paste it into the empty <div id="root"> of dist/index.html.
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const { render } = await import(pathToFileURL(join(root, 'dist-server/entry-server.js')))
const template = await readFile(join(root, 'dist/index.html'), 'utf8')

// Each page gets its own <title> and description (good for Google).
const routes = [
  {
    url: '/',
    file: 'index.html',
    title: 'Max Sanad | Web Developer & Designer',
    description:
      'Max Sanad is a web developer and designer building fast, modern websites with React, Tailwind and Node.js.',
  },
  {
    url: '/services',
    file: 'services/index.html',
    title: 'Services | Max Sanad',
    description: 'Web design and development services by Max Sanad: websites, web apps and full builds.',
  },
  {
    url: '/links',
    file: 'links/index.html',
    title: 'Links | Max Sanad',
    description: 'All the places to find Max Sanad online.',
  },
]

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')

for (const r of routes) {
  const appHtml = await render(r.url)

  const page = template
    .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
    .replace(/<title>.*?<\/title>/, `<title>${r.title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/s, `$1${attr(r.description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${attr(r.title)}$2`)

  if (!page.includes(`<div id="root">${appHtml.slice(0, 20)}`)) {
    throw new Error(`Pre-render failed for ${r.url}: root div was not found in the template`)
  }

  const out = join(root, 'dist', r.file)
  await mkdir(dirname(out), { recursive: true })
  await writeFile(out, page)
  console.log(`prerendered ${r.url.padEnd(10)} -> dist/${r.file} (${(appHtml.length / 1024).toFixed(1)} KB of HTML)`)
}
