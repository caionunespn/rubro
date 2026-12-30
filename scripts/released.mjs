// Notes the components as they are now in released.json, so that a later
// `rubro add` knows a file from this version and replaces it without asking.
// Run it before each release: `npm run released`.
import { writeFileSync } from 'node:fs'
import { fingerprint, kits, parts, source } from '../lib/registry.mjs'

const files = { native: 'released.json', web: 'web/released.json' }
for (const [kit, { components, released }] of Object.entries(kits)) {
  const lines = Object.keys(components).flatMap((name) => parts(name, kit)).map((part) => {
    const all = new Set([...(released[part] ?? []), fingerprint(source(part, 'app', kit), 'app')])
    return `  ${JSON.stringify(part)}: ${JSON.stringify([...all])}`
  })
  writeFileSync(new URL(`../${files[kit]}`, import.meta.url), `{\n${lines.join(',\n')}\n}\n`)
}
