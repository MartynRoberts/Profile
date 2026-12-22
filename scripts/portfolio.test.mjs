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
    'master-site', 'custom-wordpress-framework', 'transfer-dashboard', 'ministore',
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
    for (const [tag, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>/g)) {
      if (new URL(href, url).origin !== new URL(url).origin) {
        assert.match(tag, /\starget="_blank"/, href)
        assert.match(tag, /\srel="[^"]*\bnoopener\b/, href)
      }
    }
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

test('case study heroes preserve copy, technology order, project links and media', async () => {
  for (const study of caseStudies) {
    const html = await read(study.path.slice(1) + '.html')
    const header = html.split('<header class="case-study-header">')[1].split('</header>')[0]
    const hero = header.split('<div class="case-study-hero">')[1].split('<dl')[0]
    assert.ok(header.indexOf('href="/#work"') < header.indexOf('<h1>'))
    assert.ok(hero.includes(study.context) && hero.includes(study.description))
    assert.deepEqual([...hero.matchAll(/<li>(.*?)<\/li>/g)].map(m => m[1]), study.stack)
    const links = [study.live, study.source].filter(Boolean)
    assert.deepEqual([...hero.matchAll(/href="([^"]+)"/g)].map(m => m[1]), links)
    assert.equal(hero.includes('case-study-hero__links'), links.length > 0)
    const images = hero.match(/<img\b[^>]*>/g)
    assert.equal(images.length, study.media.variant === 'responsive' ? 2 : 1)
    assert.match(images[0], /fetchpriority="high"/i)
    assert.doesNotMatch(images[0], /loading="lazy"/)
    if (study.slug === 'master-site') {
      assert.doesNotMatch(header, /Architecture at a glance/)
      assert.match(html.split('id="architecture"')[1].split('</section>')[0], /Architecture at a glance/)
    }
  }
})

test('each case study prerenders three summary items before section navigation', async () => {
  for (const study of caseStudies) {
    const html = await read(study.path.slice(1) + '.html')
    const summaries = [...html.matchAll(/<dl class="project-summary[^"]*">([\s\S]*?)<\/dl>\s*<nav aria-label="On this page"/g)]
    assert.equal(summaries.length, 1, study.title)
    const items = [...summaries[0][1].matchAll(/<dt>(.*?)<\/dt><dd>(.*?)<\/dd>/g)]
    assert.equal(items.length, 3, study.title)
    assert.deepEqual(items.map(([, label, value]) => ({ label, value })), study.summaryItems)
  }
})

test('llms.txt links to the published profile, CV and all case studies', async () => {
  const guide = await read('llms.txt')
  assert.match(guide, /^# Martyn Roberts\n/)
  const links = [...guide.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1])
  for (const path of ['/', '/#experience', '/#skills', '/#contact', '/martyn-roberts-cv.pdf', ...caseStudies.map(s => s.path)]) {
    assert.ok(links.includes('https://martynroberts.dev' + path), path)
  }
})

test('only the first project illustration has high fetch priority', () => {
  const images = home.match(/<img\b[^>]*>/g)
  for (const [index, study] of caseStudies.entries()) {
    const tag = images.find(img => img.includes(`src="${study.illustration}"`))
    assert.ok(tag, study.title)
    assert.equal(/fetchpriority="high"/i.test(tag), index === 0)
    assert.ok(tag.includes(index === 0 ? 'loading="eager"' : 'loading="lazy"'))
  }
})

test('raster images have responsive sources that exist in the build', async () => {
  for (const page of ['index.html', ...caseStudies.map(s => s.path.slice(1) + '.html')]) {
    const html = await read(page)
    for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
      if (tag.includes('.svg"')) continue
      const sources = tag.match(/\bsrcset="([^"]+)"/i)?.[1]
      assert.ok(sources, tag)
      if (/\d+w\b/.test(sources)) assert.match(tag, /\bsizes="[^"]+"/)
      for (const candidate of sources.split(',')) {
        const [file, descriptor] = candidate.trim().split(/\s+/)
        await access(new URL(file.slice(1), dist))
        const width = file.match(/-(\d+)\.webp$/)?.[1]
        if (width && descriptor.endsWith('w')) assert.equal(descriptor, width + 'w', file)
      }
    }
  }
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

test('MiniStore keeps its summary, section links and shopping sequence in the prerendered page', async () => {
  const html = await read('projects/ministore.html')
  const ids = ['overview', 'features', 'architecture', 'decisions', 'performance', 'testing', 'front-end-value']
  const contents = html.split('aria-label="On this page"')[1].split('</nav>')[0]
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]), ids)
  const sections = [...html.matchAll(/<section id="([^"]+)"[^>]*>(.*?)<\/section>/gs)]
  assert.deepEqual(sections.map(match => match[1]), ids)
  assert.equal(html.match(/class="project-summary/g)?.length, 1)
  assert.equal(sections[1][2].match(/<figure\b/g)?.length, 3)
  assert.equal(sections[2][2].match(/<h3\b/g)?.length, 4)
  assert.equal(sections[3][2].match(/<h3\b/g)?.length, 3)
  assert.doesNotMatch(html, /Project goals|Lighthouse performance across four live pages/)
})

test('WordPress shows distinct admin and public views and links to nine sections', async () => {
  const html = await read('projects/custom-wordpress-framework.html')
  const header = html.split('<header class="case-study-header">')[1].split('</header>')[0]
  const sources = [...header.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)].map(match => match[1])
  assert.deepEqual(sources, [
    '/projects/wordpress/merebank-dashboard.webp',
    '/projects/wordpress/homepage-mobile.webp',
  ])
  const ids = ['overview', 'architecture', 'site-generation', 'frontend', 'block-editor',
    'dashboard', 'business-details', 'testing', 'reflection']
  assert.deepEqual([...header.matchAll(/href="#([^"]+)"/g)].map(match => match[1]), ids)
  assert.deepEqual([...html.matchAll(/<section id="([^"]+)"/g)].map(match => match[1]), ids)
  for (const alias of ['problem', 'starting-point', 'editing-content']) {
    assert.ok(html.includes('id="' + alias + '"'))
  }
  const study = findCaseStudy('/projects/custom-wordpress-framework')
  assert.equal(html.split('href="' + study.live + '"').length - 1, 2)
})
