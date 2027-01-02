// The examples compile, and every link of the built site goes somewhere.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { kits } from '../lib/registry.mjs'
import { linked } from '../lib/theme.mjs'
import { blood, checkAll, rubro } from '../test/app.mjs'
import { site } from './config.mjs'

const at = (path) => fileURLToPath(new URL(path, import.meta.url))

for (const [kit, folder] of [['native', 'examples'], ['web', 'examples/web']]) {
  test(`${kit}: every example compiles`, (t) => {
    const files = readdirSync(at(folder)).filter((file) => file.endsWith('.blood'))
    const names = files.filter((file) => !file.endsWith('_tests.blood')).map((file) => file.replace('.blood', ''))
    const { app, folders } = checkAll(t, kit, names, (name, root, write) => {
      const source = readFileSync(at(`${folder}/${name}.blood`), 'utf8')
      write('main.blood', source)
      if (files.includes(`${name}_tests.blood`)) write('main_tests.blood', readFileSync(at(`${folder}/${name}_tests.blood`), 'utf8'))
      const used = Object.keys(kits[kit].components).filter((name) => source.includes(`rubro.${name}`))
      assert.equal(rubro('add', name, ...used, '--project', root).code, 0)
    })
    for (const [i, name] of names.entries()) if (kit === 'web' && files.includes(`${name}_tests.blood`)) blood(app, 'blood', 'test', folders[i])
  })
}

const dist = at('dist')
const pages = existsSync(dist) ? readdirSync(dist, { recursive: true }).filter((path) => path.endsWith('.html') && !/^(demo|stories)/.test(path)) : []

test('every link goes somewhere', { skip: !pages.length && 'build the site first' }, () => {
  const ids = (html) => new Set([...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]))
  const missing = []
  for (const page of pages) {
    const html = readFileSync(join(dist, page), 'utf8')
    const { pathname } = new URL(site.url)
    for (const [, link] of html.matchAll(/ (?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|data:)/.test(link) && !link.startsWith(site.url)) continue
      const [address, hash] = link.replace(site.url, pathname).replaceAll('&amp;', '&').split('#')
      const [path] = address.split('?')
      let file = path.startsWith(pathname) ? join(dist, path.slice(pathname.length)) : path ? join(dist, dirname(page), path) : join(dist, page)
      if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
      if (!existsSync(file)) missing.push(`${page}: ${link}`)
      else if (hash && !hash.startsWith('/') && !linked(hash) && !ids(readFileSync(file, 'utf8')).has(hash)) missing.push(`${page}: ${link} has no such place in ${relative(dist, file)}`)
    }
  }
  assert.deepEqual(missing, [])
})

test('every link to the catalog opens a component that is in it', { skip: !pages.length && 'build the site first' }, () => {
  const page = readFileSync(join(dist, 'stories/index.html'), 'utf8')
  assert.ok(existsSync(join(dist, page.match(/property="og:image" content="([^"]+)"/)[1].slice(site.url.length))))
  const catalog = JSON.parse(/id="catalog">(.*?)<\/script>/s.exec(page)[1])
  const there = new Set(catalog.components.filter((component) => component.stories.length).map(({ id }) => id))
  const asked = new Set(pages.flatMap((page) => [...readFileSync(join(dist, page), 'utf8').matchAll(/stories\/\?story=([\w/]+)/g)].map(([, id]) => id)))
  assert.ok(asked.size > 0)
  assert.deepEqual([...asked].filter((id) => !there.has(id)), [])
})

test('the registry for shadcn has every item it names', { skip: !pages.length && 'build the site first' }, () => {
  const json = (name) => JSON.parse(readFileSync(join(dist, `r/${name}.json`), 'utf8'))
  const { items } = json('registry')
  assert.equal(items.length, Object.values(kits).flatMap((kit) => Object.keys(kit.components)).length)
  for (const { name, files, registryDependencies = [] } of items) {
    assert.ok(files.every((file) => !file.content), `${name} has its code in the list`)
    assert.ok(json(name).files.every((file) => file.content), `${name} has no code`)
    for (const need of registryDependencies) assert.ok(need.startsWith(`${site.url}r/`) && existsSync(join(dist, need.slice(site.url.length))), `${name} needs ${need}`)
  }
})

test('search engines and social cards get what they need', { skip: !pages.length && 'build the site first' }, () => {
  const seen = { title: new Map(), description: new Map() }
  const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8')
  for (const page of pages.filter((path) => path !== '404.html' && !path.startsWith('google'))) {
    const html = readFileSync(join(dist, page), 'utf8')
    const url = html.match(/rel="canonical" href="([^"]+)"/)[1]
    assert.equal(url, site.url + page.replaceAll('\\', '/').replace('index.html', ''))
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), `${page} is not in the sitemap`)
    for (const [kind, text] of [['title', html.match(/<title>([^<]+)/)[1]], ['description', html.match(/name="description" content="([^"]+)"/)[1]]]) {
      const key = `${html.match(/lang="([^"]+)"/)[1]} ${text}`
      assert.ok(!seen[kind].has(key), `${page} has the ${kind} of ${seen[kind].get(key)}`)
      seen[kind].set(key, page)
    }
    const image = html.match(/property="og:image" content="([^"]+)"/)[1].slice(site.url.length)
    assert.ok(existsSync(join(dist, image)), `${page}: ${image} is missing`)
    const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1])
    assert.ok(data['@graph'].length >= 2)
  }
})

test('no page has an id twice', { skip: !pages.length && 'build the site first' }, () => {
  const twice = pages.flatMap((page) => {
    const ids = [...readFileSync(join(dist, page), 'utf8').matchAll(/ id="([^"]+)"/g)].map((match) => match[1])
    return ids.filter((id, i) => ids.indexOf(id) !== i).map((id) => `${page}: ${id}`)
  })
  assert.deepEqual(twice, [])
})
