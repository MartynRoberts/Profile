import { readFile, writeFile } from 'node:fs/promises'
import { render } from '../dist-ssr/entry-server.js'

const output = new URL('../dist/index.html', import.meta.url)
const shell = await readFile(output, 'utf8')
const placeholder = '<div id="root"></div>'

if (!shell.includes(placeholder)) {
  throw new Error('The homepage HTML is missing its React mount point.')
}

const markup = render()
for (const content of ['id="experience"', 'Senior Front-End Developer', 'id="projects"', 'Transfer Dashboard', 'MiniStore', 'href="/martyn-roberts-cv.pdf"']) {
  if (!markup.includes(content)) {
    throw new Error(`Prerendered homepage is missing ${content}.`)
  }
}

await writeFile(output, shell.replace(placeholder, () => `<div id="root">${markup}</div>`))
