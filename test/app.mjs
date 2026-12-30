import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { run } from '../lib/cli.mjs'

// An empty Blood Native app in a folder of its own, gone after the test.
export function newApp(t, { name = 'app', src = 'src' } = {}) {
  const root = mkdtempSync(join(tmpdir(), 'rubro-'))
  t.after(() => rmSync(root, { recursive: true, force: true, maxRetries: 3 }))
  const write = (path, text) => {
    mkdirSync(dirname(join(root, path)), { recursive: true })
    writeFileSync(join(root, path), text)
  }
  write('package.json', JSON.stringify(src === 'src' ? {} : { 'blood-native': { app: src } }))
  write(`${src}/package.blood`, `Package {
    name: "${name}"
    deps: [Dep { name: "native", source: .Path { path: "../.blood-native/native" } }]
}
`)
  return { root, write, at: (path) => join(root, path) }
}

// An empty blood-web app. It has no package.json, and its package.blood is at the top.
export function newWebApp(t, { name = 'app' } = {}) {
  const app = newApp(t)
  rmSync(app.at('package.json'))
  rmSync(app.at('src'), { recursive: true })
  app.write('package.blood', `Package {
    name: "${name}"
    src: "."
    entry: "${name}.bw_call"
    deps: [Dep { name: "web", source: .Git { url: "https://github.com/anomalyco/blood-web.git", rev: "84b98590412bd3a321cf437b4eb7f6838eec04ff", path: "pkg/web" }, caps: [] }]
    ffi: Ffi { symbols: ["bw_call"] }
}
`)
  return app
}

const here = (path) => fileURLToPath(new URL(path, import.meta.url))

// An app that draws one text.
const EMPTY = {
  native: `namespace app

@derive(Eq, std.Json)
pub struct State { count: u64 = 0 }

@derive(Eq)
pub enum Msg { Tap }

pub fn on(mut s: State, move msg: Msg, mut cmds: native.Cmds<Msg>) {
    let _ = cmds
    match move msg { .Tap => { s.count += 1 } }
}

pub fn draw(s: State, mut v: native.View<Msg>) { v.text("count", "\${s.count}", native.Style {}) }
`,
  web: `namespace app

pub enum Msg { Tap }

pub fn draw(mut v: web.View<Msg>) { v.p { v => v.text("Hello") } }

/// The entry that package.blood names.
pub fn bw_call() {}
`,
}

// Lets Blood check many packages at once: `fill` gets a folder of its own for each name.
// A package sees only its own files, but what all of them use compiles only once.
// BLOOD_NATIVE=<path to blood-native.mjs> checks them with another version.
export function checkAll(t, kit, names, fill) {
  const native = kit === 'native'
  const app = native ? newApp(t) : newWebApp(t)
  const src = native ? 'src/' : ''
  app.write(`${src}main.blood`, EMPTY[kit])
  if (native) blood(app, process.execPath, process.env.BLOOD_NATIVE ?? here('../gallery/node_modules/blood-native/bin/blood-native.mjs'), 'sync')
  else for (const file of ['workspace.blood', 'package.lock']) app.write(file, readFileSync(here(`../web/${file}`), 'utf8'))

  const manifest = readFileSync(app.at(`${src}package.blood`), 'utf8')
  const folders = names.map((name) => `only/${name}${native ? '/src' : ''}`)
  for (const [i, name] of names.entries()) {
    if (native) app.write(`only/${name}/package.json`, '{}')
    app.write(`${folders[i]}/package.blood`, manifest.replace('name: "app"', `name: "only_${name}"`).replace('"../.blood-native', '"../../../.blood-native')
      .replace(/^ {4}entry: .*\n/gm, ''))
    fill(name, app.at(`only/${name}`), (file, text) => app.write(`${folders[i]}/${file}`, text.replace(/^namespace app$/m, `namespace only_${name}`)))
  }
  const deps = names.map((name, i) => `Dep { name: "only_${name}", source: .Path { path: "${native ? '../' : ''}${folders[i]}" }${native ? '' : ', caps: []'} }`)
  app.write(`${src}package.blood`, manifest.replace('deps: [', `deps: [${deps.join(', ')}, `))
  const workspace = readFileSync(app.at('workspace.blood'), 'utf8')
  app.write('workspace.blood', workspace.replace('members: [', `members: [${folders.map((folder) => `"${folder}", `).join('')}`))
  blood(app, 'blood', 'check')
  return { app, folders }
}

// Runs a command in the folder of an app, and fails with what it printed.
export function blood(app, command, ...args) {
  const { status, stdout, stderr, error } = spawnSync(command, args, { cwd: app.root, encoding: 'utf8', maxBuffer: 1e8 })
  assert.equal(status, 0, `${error ?? ''}${stdout}${stderr}`)
}

export function rubro(...args) {
  const out = []
  const err = []
  const code = run(args, (line) => out.push(line), (line) => err.push(line))
  return { code, out: out.join('\n'), err: err.join('\n') }
}
