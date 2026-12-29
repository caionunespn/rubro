import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))

export const components = JSON.parse(readFileSync(join(root, 'registry.json'), 'utf8'))

// What each released version of a component looked like, as fingerprints.
const released = JSON.parse(readFileSync(join(root, 'released.json'), 'utf8'))

export function fingerprint(text, app) {
  const [first, ...rest] = text.replaceAll('\r\n', '\n').split('\n')
  const same = first === `namespace ${app}.rubro` ? 'namespace app.rubro' : first
  return createHash('sha256').update([same, ...rest].join('\n')).digest('hex').slice(0, 16)
}

// Whether this file is one that Rubro copied, in any version, and nobody changed.
export const untouched = (name, text, app) => (released[name] ?? []).includes(fingerprint(text, app))

export function find(name) {
  if (Object.hasOwn(components, name)) return components[name]
  throw new Error(`There is no component called "${name}". \`rubro list\` shows them all.`)
}

export function withNeeds(names) {
  const all = new Set()
  const visit = (name) => {
    if (all.has(name)) return
    all.add(name)
    find(name).needs.forEach(visit)
  }
  names.forEach(visit)
  return [...all]
}

export function source(name, app) {
  find(name)
  const text = readFileSync(join(root, 'gallery/src/ui', `${name}.blood`), 'utf8').replaceAll('\r\n', '\n')
  return text.replace(/^namespace app\.rubro$/m, `namespace ${app}.rubro`)
}
