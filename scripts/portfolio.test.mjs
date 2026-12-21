import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import test from 'node:test'
import { caseStudies, findCaseStudy } from '../src/data/caseStudies.js'
import { roles } from '../src/data/roles.js'

const dist = new URL('../dist/', import.meta.url)
const read = path => readFile(new URL(path, dist), 'utf8')
const home = await read('index.html')
const sitemap = await read('sitemap.xml')

test('production pages have unique project routes, working links and metadata', async () => {
  assert.deepEqual(caseStudies.map(s => s.slug), [
    'master-site', 'wordpress-starter-framework', 'transfer-dashboard', 'ministore',
  ])
  const pages = new Map([['/', home]])
  for (const study of caseStudies) {
    assert.equal(findCaseStudy(study.path + '/'), study)
    assert.ok(home.includes(`href="${study.path}"`))
    assert.ok(home.includes(study.summary))
    const html = await read(study.path.slice(1) + '.html')
    assert.ok(html.includes(`<h1>${study.title}</h1>`))
    assert.ok(html.includes('href="/#work"'))
    pages.set(study.path, html)
  }

  for (const [path, html] of pages) {
    const url = 'https://martynroberts.dev' + path
    assert.ok(sitemap.includes(`<loc>${url}</loc>`))
    assert.ok(html.includes(`rel="canonical" href="${url}"`))
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.doesNotMatch(html, /noindex/i)
    assert.match(html, /lang="en-GB"/)
    const image = html.match(/property="og:image"\s+content="https:\/\/martynroberts.dev\/([^"]+)"/)[1]
    await access(new URL(image, dist))
    for (const [, ref] of html.matchAll(/(?:href|src)="([/#][^"]*)"/g)) {
      const [target, id] = ref.split('#')
      if (id) assert.ok(pages.get(target || path)?.includes(`id="${id}"`), ref)
      else if (!pages.has(target)) await access(new URL(target.slice(1), dist))
    }
  }
  const entities = [...home.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  assert.equal(entities.length, 1)
  assert.equal(JSON.parse(entities[0][1])['@type'], 'Person')
})

test('employment dates, summaries and independent disclosures are prerendered', () => {
  assert.deepEqual(roles.slice(0, 4).map(({ start, end }) => [start, end]), [
    ['2026-04', null], ['2023-07', '2026-04'], ['2016-08', '2023-07'], ['2014-10', '2023-07'],
  ])
  assert.match(home, /<details><summary>Earlier experience<\/summary>/)
  for (const [index, role] of roles.entries()) {
    const article = home.split(`<article id="${role.id}">`)[1].split('</article>')[0]
    assert.ok(article.split('<details>')[0].includes(role.summary))
    for (const date of [role.start, role.end].filter(Boolean)) {
      assert.match(article, new RegExp(`<time dateTime="${date}"`, 'i'))
    }
    if (index > 0 && index < 4) assert.match(article, /<details><summary>View achievements/)
    for (const text of role.achievements) assert.ok(article.includes(text))
  }
})
