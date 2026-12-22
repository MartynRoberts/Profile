import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { render } from '../dist-ssr/entry-server.js'
import { caseStudies } from '../src/data/caseStudies.js'

const output = new URL('../dist/index.html', import.meta.url)
const shell = await readFile(output, 'utf8')
const placeholder = '<div id="root"></div>'

if (!shell.includes(placeholder)) {
  throw new Error('The homepage HTML is missing its React mount point.')
}

const markup = render()
for (const content of ['id="experience"', 'Senior Front End Developer', 'id="projects"', 'Transfer Dashboard', 'MiniStore', 'href="/martyn-roberts-cv.pdf"']) {
  if (!markup.includes(content)) {
    throw new Error(`Prerendered homepage is missing ${content}.`)
  }
}

const mount = (html, body) => html.replace(placeholder, () => `<div id="root">${body}</div>`)
const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')
const metaBlock = /<!-- page-meta:start -->[\s\S]*?<!-- page-meta:end -->/
const origin = 'https://martynroberts.dev'

if (!metaBlock.test(shell)) {
  throw new Error('The HTML shell is missing its page metadata block.')
}

await writeFile(output, mount(shell, markup))
await mkdir(new URL('../dist/projects/', import.meta.url), { recursive: true })

for (const study of caseStudies) {
  const title = escapeHtml(`${study.title} Case Study | Martyn Roberts`)
  const description = escapeHtml(study.summary)
  const canonical = origin + study.path
  const image = `${origin}/projects/${study.slug}-social.png`
  const alt = escapeHtml(`${study.title} by Martyn Roberts`)
  const metadata = `<meta name="description" content="${description}">
    <meta name="author" content="Martyn Roberts">
    <link rel="canonical" href="${canonical}">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="Martyn Roberts">
    <meta property="og:url" content="${canonical}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:image" content="${image}">
    <meta property="og:image:alt" content="${alt}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${image}">
    <meta name="twitter:image:alt" content="${alt}">`

  const page = shell.replace(metaBlock, () => metadata)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  await writeFile(new URL(`../dist${study.path}.html`, import.meta.url), mount(page, render(study.path)))
}
