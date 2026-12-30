// Adds every component alone to an empty package and lets Blood check them all, which
// proves that `needs` in both registries is complete. Needs Blood and `npm ci` in gallery.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { kits, parts } from '../lib/registry.mjs'
import { checkAll, rubro } from './app.mjs'

for (const kit of ['native', 'web']) {
  test(`${kit}: every component compiles alone`, (t) => {
    const names = Object.keys(kits[kit].components).filter((name) => parts(name, kit).includes(name))
    checkAll(t, kit, names, (name, root) => assert.equal(rubro('add', name, '--project', root).code, 0))
  })
}
