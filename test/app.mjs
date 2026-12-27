import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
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

export function rubro(...args) {
  const out = []
  const err = []
  const code = run(args, (line) => out.push(line), (line) => err.push(line))
  return { code, out: out.join('\n'), err: err.join('\n') }
}
