// The examples compile, and every link of the built site goes somewhere.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { newApp, rubro } from '../test/app.mjs'
import { site } from './config.mjs'

// BLOOD_NATIVE=<path to blood-native.mjs> checks the examples against another version.
const at = (path) => fileURLToPath(new URL(path, import.meta.url))
const examples = readdirSync(at('examples')).filter((file) => !file.endsWith('_tests.blood'))

for (const file of examples) {
  test(`the example ${file} compiles`, (t) => {
    const app = newApp(t)
    const source = readFileSync(at(`examples/${file}`), 'utf8')
    app.write('src/main.blood', source)
    const tests = at(`examples/${file.replace('.blood', '_tests.blood')}`)
    if (existsSync(tests)) app.write('src/main_tests.blood', readFileSync(tests, 'utf8'))
    const used = readdirSync(at('../gallery/src/ui')).filter((name) => !name.includes('_tests')).filter((name) => source.includes(`rubro.${name.replace('.blood', '')}`))
    assert.equal(rubro('add', ...used.map((name) => name.replace('.blood', '')), '--project', app.root).code, 0)
    for (const [command, args] of [[process.execPath, [process.env.BLOOD_NATIVE ?? at('../gallery/node_modules/blood-native/bin/blood-native.mjs'), 'sync']], ['blood', ['check']]]) {
      const { status, stdout, stderr, error } = spawnSync(command, args, { cwd: app.root, encoding: 'utf8' })
      assert.equal(status, 0, `${error ?? ''}${stdout}${stderr}`)
    }
  })
}

const dist = at('dist')
const pages = existsSync(dist) ? readdirSync(dist, { recursive: true }).filter((path) => path.endsWith('.html') && !path.startsWith('demo')) : []

test('every link goes somewhere', { skip: !pages.length && 'build the site first' }, () => {
  const ids = (html) => new Set([...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]))
  const missing = []
  for (const page of pages) {
    const html = readFileSync(join(dist, page), 'utf8')
    const { pathname } = new URL(site.url)
    for (const [, link] of html.matchAll(/ (?:href|src)="([^"]+)"/g)) {
      if (/^(https?:|data:)/.test(link)) continue
      const [path, hash] = link.replaceAll('&amp;', '&').split('#')
      let file = path.startsWith(pathname) ? join(dist, path.slice(pathname.length)) : path ? join(dist, dirname(page), path) : join(dist, page)
      if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
      if (!existsSync(file)) missing.push(`${page}: ${link}`)
      else if (hash && !hash.startsWith('/') && !ids(readFileSync(file, 'utf8')).has(hash)) missing.push(`${page}: ${link} has no such place in ${relative(dist, file)}`)
    }
  }
  assert.deepEqual(missing, [])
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
