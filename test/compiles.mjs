// Adds every component alone to an empty app and lets Blood check it, which
// proves that `needs` in registry.json is complete. Needs Blood and `npm ci` in gallery.
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { components } from '../lib/registry.mjs'
import { newApp, rubro } from './app.mjs'

const bloodNative = fileURLToPath(new URL('../gallery/node_modules/blood-native/bin/blood-native.mjs', import.meta.url))

for (const name of Object.keys(components)) {
  test(`${name} compiles alone in an app called shop`, (t) => {
    const app = newApp(t, { name: 'shop' })
    app.write('src/main.blood', `namespace shop

@derive(Eq, std.Json)
pub struct State { count: u64 = 0 }

@derive(Eq)
pub enum Msg { Tap }

pub fn on(mut s: State, move msg: Msg, mut cmds: native.Cmds<Msg>) {
    let _ = cmds
    match move msg { .Tap => { s.count += 1 } }
}

pub fn draw(s: State, mut v: native.View<Msg>) { v.text("count", "\${s.count}", native.Style {}) }
`)
    assert.equal(rubro('add', name, '--project', app.root).code, 0)
    for (const [command, args] of [[process.execPath, [bloodNative, 'sync']], ['blood', ['check']]]) {
      const { status, stdout, stderr, error } = spawnSync(command, args, { cwd: app.root, encoding: 'utf8' })
      assert.equal(status, 0, `${error ?? ''}${stdout}${stderr}`)
    }
  })
}
