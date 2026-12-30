import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { fileName } from './app.mjs'

const root = fileURLToPath(new URL('..', import.meta.url))
const json = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'))

// `released` is what each released version of a file looked like, as fingerprints.
export const kits = {
  native: { title: 'Blood Native', ui: 'gallery/src/ui', components: json('gallery/registry.json'), released: json('released.json') },
  web: { title: 'blood-web', ui: 'web/ui', components: json('web/registry.json'), released: json('web/released.json') },
}

export const components = kits.native.components

export function fingerprint(text, app) {
  const [first, ...rest] = text.replaceAll('\r\n', '\n').split('\n')
  const same = first === `namespace ${app}.rubro` ? 'namespace app.rubro' : first
  return createHash('sha256').update([same, ...rest].join('\n')).digest('hex').slice(0, 16)
}

// Whether this file is one that Rubro copied, in any version, and nobody changed.
export const untouched = (part, text, app, kit = 'native') => (kits[kit].released[part] ?? []).includes(fingerprint(text, app))

export function find(name, kit = 'native') {
  const { components, title } = kits[kit]
  if (Object.hasOwn(components, name)) return components[name]
  const elsewhere = Object.values(kits).find((other) => Object.hasOwn(other.components, name))
  if (elsewhere) throw new Error(`"${name}" is only there for ${elsewhere.title}, and this app uses ${title}. \`rubro list\` shows them all.`)
  throw new Error(`There is no component called "${name}". \`rubro list\` shows them all.`)
}

export function withNeeds(names, kit = 'native') {
  const all = new Set()
  const visit = (name) => {
    if (all.has(name)) return
    all.add(name)
    find(name, kit).needs.forEach(visit)
  }
  names.forEach(visit)
  return [...all]
}

// The files of a component: `tabs` is tabs.blood, and `tabs.css` is its styles. A few have a script.
export function parts(name, kit = 'native') {
  find(name, kit)
  return [name, `${name}.css`, `${name}.js`].filter((part) => existsSync(join(root, kits[kit].ui, fileName(part))))
}

export function source(part, app, kit = 'native') {
  const text = readFileSync(join(root, kits[kit].ui, fileName(part)), 'utf8').replaceAll('\r\n', '\n')
  return text.replace(/^namespace app\.rubro$/m, `namespace ${app}.rubro`)
}
