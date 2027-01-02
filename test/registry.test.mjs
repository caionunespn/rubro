import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { components, kits, parts, source, untouched } from '../lib/registry.mjs'
import { items, text } from '../scripts/shadcn.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const ui = new URL('../gallery/src/ui/', import.meta.url)
const names = Object.keys(components)

test('the registry and the folder hold the same components', () => {
  const files = readdirSync(ui).filter((file) => file.endsWith('.blood') && !file.endsWith('_tests.blood')).map((file) => file.replace('.blood', ''))
  assert.deepEqual(names, files.sort())
})

test('the gallery has the version of the package', () => {
  const version = (file, find) => find.exec(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'))[1]
  assert.equal(version('gallery/src/package.blood', /version: "(.+)"/), version('package.json', /"version": "(.+)"/))
})

for (const name of names) {
  test(`${name} is ready to be copied`, () => {
    assert.match(readFileSync(new URL(`${name}.blood`, ui), 'utf8'), /^namespace app\.rubro\r?\n/)
    assert.ok(components[name].about)
    for (const need of components[name].needs) assert.ok(names.includes(need), `${name} needs ${need}`)
    assert.ok(untouched(name, source(name, 'shop'), 'shop'), `${name} changed: run \`npm run released\``)
    assert.ok(existsSync(new URL(`${name}_tests.blood`, ui)), `${name}_tests.blood is missing`)
  })
}

const webUi = new URL('../web/ui/', import.meta.url)
const web = Object.keys(kits.web.components)

test('the web registry and its folder hold the same components', () => {
  const files = readdirSync(webUi).filter((file) => !file.endsWith('_tests.blood') && file !== 'LICENSE')
  assert.deepEqual([...new Set(files.map((file) => file.replace(/\.(blood|css|js)$/, '')))].sort(), web)
})

for (const name of web) {
  test(`${name} for the web is ready to be copied`, () => {
    const { about, needs } = kits.web.components[name]
    assert.ok(about)
    for (const need of needs) assert.ok(web.includes(need), `${name} needs ${need}`)
    for (const part of parts(name, 'web')) assert.ok(untouched(part, source(part, 'shop', 'web'), 'shop', 'web'), `${part} changed: run \`npm run released\``)
    if (parts(name, 'web').includes(name)) {
      assert.match(source(name, 'shop', 'web'), /^namespace shop\.rubro\n/)
      assert.ok(existsSync(new URL(`${name}_tests.blood`, webUi)), `${name}_tests.blood is missing`)
    }
  })
}

test('the list for shadcn is the one of now, and each file and need in it is there', () => {
  assert.equal(readFileSync(new URL('../registry.json', import.meta.url), 'utf8').replaceAll('\r\n', '\n'), text, 'run `npm run released`')
  const all = items((name) => name, true)
  const ids = all.map((item) => item.name)
  assert.equal(new Set(ids).size, ids.length)
  for (const { name, files, registryDependencies = [] } of all) {
    for (const need of registryDependencies) assert.ok(ids.includes(need), `${name} needs ${need}`)
    for (const { path, content } of files) assert.equal(content, readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n'))
  }
})

// npm puts any README.* in the package and may show it instead of README.md, so the Portuguese one is LEIAME.md.
test('the package holds the components, and no tests or gallery', () => {
  const pack = spawnSync('npm pack --dry-run --json', { cwd: root, encoding: 'utf8', shell: true })
  const files = [JSON.parse(pack.stdout)].flat()[0].files.map((file) => file.path).sort()
  const code = ['LICENSE', 'gallery/src/ui/LICENSE', 'README.md', 'bin/rubro.mjs', 'lib/app.mjs', 'lib/cli.mjs', 'lib/colors.mjs', 'lib/registry.mjs', 'lib/theme.mjs', 'package.json', 'gallery/registry.json', 'released.json', 'web/registry.json', 'web/released.json', 'web/ui/LICENSE']
  assert.deepEqual(files, [...code, ...names.map((name) => `gallery/src/ui/${name}.blood`), ...web.flatMap((name) => parts(name, 'web')).map((part) => `web/ui/${part.includes('.') ? part : `${part}.blood`}`)].sort())
})
