// Notes the components as they are now in released.json, so that a later
// `rubro add` knows a file from this version and replaces it without asking.
// Run it before each release: `npm run released`.
import { readFileSync, writeFileSync } from 'node:fs'
import { fingerprint, components, source } from '../lib/registry.mjs'

const file = new URL('../released.json', import.meta.url)
const released = JSON.parse(readFileSync(file, 'utf8'))
const lines = Object.keys(components).map((name) => {
  const all = new Set([...(released[name] ?? []), fingerprint(source(name, 'app'), 'app')])
  return `  ${JSON.stringify(name)}: ${JSON.stringify([...all])}`
})
writeFileSync(file, `{\n${lines.join(',\n')}\n}\n`)
