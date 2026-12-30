import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { test } from 'node:test'
import { newApp, newWebApp, rubro } from './app.mjs'

test('add in a blood-web app copies the web component, its styles and its namespace', (t) => {
  const app = newWebApp(t, { name: 'shop' })
  const { code, out } = rubro('add', 'sortable', '--project', app.root)
  assert.equal(code, 0)
  assert.deepEqual(readdirSync(app.at('ui')).sort(), ['sortable.blood', 'sortable.css', 'sortable.js', 'theme.css'])
  assert.match(readFileSync(app.at('ui/sortable.blood'), 'utf8'), /^namespace shop\.rubro\n/)
  assert.match(out, /added {4}ui\/sortable\.css/)
  assert.match(out, /load the styles: sortable\.css, theme\.css/)
})

test('add says which scripts the page has to load, and only then', (t) => {
  const app = newWebApp(t)
  const { out } = rubro('add', 'menu', '--project', app.root)
  assert.ok(existsSync(app.at('ui/modal.js')) && existsSync(app.at('ui/arrows.js')))
  assert.match(out, /scripts, with type="module": arrows\.js, modal\.js/)
  assert.doesNotMatch(rubro('add', 'card', '--project', app.root).out, /scripts/)
})

test('styles you changed stop add, and diff shows them', (t) => {
  const app = newWebApp(t)
  rubro('add', 'editable', '--project', app.root)
  const css = app.at('ui/theme.css')
  writeFileSync(css, readFileSync(css, 'utf8').replace('#c4122f', '#0055ff'))
  const again = rubro('add', 'editable', '--project', app.root)
  assert.match(readFileSync(css, 'utf8'), /#0055ff/)
  assert.match(again.out + again.err, /theme/)
  const { code, out } = rubro('diff', '--project', app.root)
  assert.equal(code, 0)
  assert.match(out, /#0055ff/)
  assert.match(out, /editable\.css: same/)
})

test('what only the other kit has says where it is for, and copies nothing', (t) => {
  const app = newApp(t)
  assert.match(rubro('add', 'arrows', '--project', app.root).err, /"arrows" is only there for blood-web, and this app uses Blood Native/)
  assert.ok(!existsSync(app.at('src/ui')))
})

test('a Blood Native app that also has a package.blood at the top stays one', (t) => {
  const app = newApp(t)
  app.write('package.blood', 'Package { name: "tools" }\n')
  assert.equal(rubro('add', 'theme', '--project', app.root).code, 0)
  assert.ok(existsSync(app.at('src/ui/theme.blood')))
})
