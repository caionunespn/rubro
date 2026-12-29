import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { newApp, rubro } from './app.mjs'

const read = (app, path) => readFileSync(app.at(path), 'utf8')

test('add copies a component and what it needs', (t) => {
  const app = newApp(t)
  const { code, out } = rubro('add', 'card', '--project', app.root)
  assert.equal(code, 0)
  assert.deepEqual(readdirSync(app.at('src/ui')).sort(), ['card.blood', 'theme.blood'])
  assert.match(read(app, 'src/ui/card.blood'), /^namespace app\.rubro$/m)
  assert.match(out, /added +src\/ui\/card\.blood/)
})

test('add uses the name and the folder of the app', (t) => {
  const app = newApp(t, { name: 'shop', src: 'blood' })
  assert.equal(rubro('add', 'chip', '--project', app.root).code, 0)
  assert.match(read(app, 'blood/ui/chip.blood'), /^namespace shop\.rubro$/m)
  assert.ok(!existsSync(app.at('src')))
})

test('add keeps a file you changed and copies nothing else', (t) => {
  const app = newApp(t)
  app.write('src/ui/card.blood', 'mine')
  const { code, err } = rubro('add', 'card', 'chip', '--project', app.root)
  assert.equal(code, 1)
  assert.match(err, /Nothing was copied.*card/)
  assert.equal(read(app, 'src/ui/card.blood'), 'mine')
  assert.deepEqual(readdirSync(app.at('src/ui')), ['card.blood'])
})

test('add --force replaces the file you asked for, never your theme', (t) => {
  const app = newApp(t)
  app.write('src/ui/card.blood', 'mine')
  app.write('src/ui/theme.blood', 'my colors')
  const { code, out } = rubro('add', 'card', '--force', '--project', app.root)
  assert.equal(code, 0)
  assert.match(read(app, 'src/ui/card.blood'), /pub fn card</)
  assert.equal(read(app, 'src/ui/theme.blood'), 'my colors')
  assert.match(out, /kept +src\/ui\/theme\.blood, with your changes/)
})

test('add again changes nothing, also with Windows line ends', (t) => {
  const app = newApp(t)
  rubro('add', 'card', '--project', app.root)
  app.write('src/ui/card.blood', read(app, 'src/ui/card.blood').replaceAll('\n', '\r\n'))
  const { code, out } = rubro('add', 'card', '--project', app.root)
  assert.equal(code, 0)
  assert.match(out, /same +src\/ui\/card\.blood/)
  assert.doesNotMatch(out, /added|replaced/)
})

test('add updates a file from an older version, and still stops at one you changed', (t) => {
  const older = readFileSync(new URL('item-0.1.4.blood', import.meta.url), 'utf8').replaceAll('\r\n', '\n')
  const app = newApp(t, { name: 'shop' })
  const mine = older.replace('namespace app.rubro', 'namespace shop.rubro').replaceAll('\n', '\r\n')
  app.write('src/ui/item.blood', mine)
  assert.match(rubro('diff', 'item', '--project', app.root).out, /item: from an older version.*`rubro add item` updates it/)
  const { code, out } = rubro('add', 'item', '--project', app.root)
  assert.equal(code, 0)
  assert.match(out, /updated +src\/ui\/item\.blood/)
  assert.match(read(app, 'src/ui/item.blood'), /pub fn item_value</)

  app.write('src/ui/item.blood', mine.replace('48.0', '56.0'))
  const again = rubro('add', 'item', '--project', app.root)
  assert.equal(again.code, 1)
  assert.match(again.err, /Nothing was copied.*item/)
  assert.doesNotMatch(rubro('diff', 'item', '--project', app.root).out, /older version/)
})

test('diff shows your line and the line of Rubro', (t) => {
  const app = newApp(t)
  rubro('add', 'card', '--project', app.root)
  app.write('src/ui/theme.blood', read(app, 'src/ui/theme.blood').replace('0xC4122F', '0x0055FF'))
  const { code, out } = rubro('diff', '--project', app.root)
  assert.equal(code, 0)
  assert.match(out, /card: same/)
  assert.match(out, /^-.*0x0055FF/m)
  assert.match(out, /^\+.*0xC4122F/m)
})

test('diff runs no other program than Git, and says when Git fails', (t) => {
  const app = newApp(t)
  rubro('add', 'card', '--project', app.root)
  app.write('src/ui/card.blood', 'mine\n')
  const before = { ...process.env }
  t.after(() => { for (const key of ['GIT_EXTERNAL_DIFF', 'GIT_CONFIG_COUNT']) before[key] === undefined ? delete process.env[key] : process.env[key] = before[key] })
  process.env.GIT_EXTERNAL_DIFF = 'echo pwned'
  assert.match(rubro('diff', 'card', '--project', app.root).out, /^-mine$/m)
  process.env.GIT_CONFIG_COUNT = 'not a number'
  const { code, err } = rubro('diff', 'card', '--project', app.root)
  assert.equal(code, 1)
  assert.match(err, /Git could not compare card/)
})

test('diff of an app without components says so', (t) => {
  assert.match(rubro('diff', '--project', newApp(t).root).out, /No Rubro components in src\/ui yet/)
})

test('mistakes get an answer and exit code 1', (t) => {
  const app = newApp(t)
  const cases = [
    [['add', 'crad', '--project', app.root], /no component called "crad"/],
    [['add', 'toString', '--project', app.root], /no component called "toString"/],
    [['add', '../lib/cli', '--project', app.root], /no component called/],
    [['add', '--project', app.root], /Say what to add/],
    [['diff', 'card', '--project', app.root], /does not exist/],
    [['add', 'card', '--project', app.at('src')], /No package\.json here/],
    [['remove'], /no command called "remove"/],
    [['add', 'card', '--forse'], /forse/],
  ]
  for (const [args, message] of cases) {
    const { code, err } = rubro(...args)
    assert.equal(code, 1, args.join(' '))
    assert.match(err, message)
  }
  assert.ok(!existsSync(app.at('src/ui')))
})

test('list, version and help', () => {
  assert.match(rubro('list').out, /^card +\S/m)
  assert.match(rubro('--version').out, /^\d+\.\d+\.\d+$/)
  assert.match(rubro().out, /rubro add <name/)
})
