// Writes registry.json, which lets the shadcn command read this repository:
// `npx shadcn@latest add caionunespn/rubro/calendar`. The site has the same list
// in `/r/`, with the code. `npm run released` runs this too.
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { fileName } from '../lib/app.mjs'
import { kits, parts, source } from '../lib/registry.mjs'

const out = new URL('../registry.json', import.meta.url)
// shadcn keeps one list for both kits, so the names for blood-web end in -web.
const id = (kit, name) => (kit === 'web' ? `${name}-web` : name)

// shadcn shows the notes of everything it copies. Almost all need `theme`, so the one about names is there.
function notes(kit, name, needs, files) {
  const own = files.filter((file) => /\.(css|js)$/.test(file))
  return [
    own.length ? `Load ui/${own.join(' and ui/')} in your page.` : '',
    name === 'theme' || (!needs.length && files.includes(`${name}.blood`)) ? 'If the name in your package.blood is not "app", put it in the first line of the new .blood files: `namespace <name>.rubro`.' : '',
  ].filter(Boolean).join(' ')
}

// `address` turns the name of an item into what shadcn follows to find it. `code` puts the files in it.
export const items = (address, code = false) => Object.entries(kits).flatMap(([kit, { title, ui, components }]) => Object.entries(components).map(([name, { about, needs }]) => {
  const own = parts(name, kit)
  const files = own.map(fileName)
  const docs = notes(kit, name, needs, files)
  return {
    name: id(kit, name),
    type: 'registry:item',
    title: `${name} (${title})`,
    description: `${about}, for ${title}`,
    ...(needs.length && { registryDependencies: needs.map((need) => address(id(kit, need))) }),
    files: files.map((file, i) => ({ path: `${ui}/${file}`, type: 'registry:file', target: `~/${kit === 'web' ? 'ui' : 'src/ui'}/${file}`, ...(code && { content: source(own[i], 'app', kit) }) })),
    ...(docs && { docs }),
  }
}))

export const list = (address) => ({ $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'rubro', homepage: 'https://rubro-ui.pages.dev', items: items(address) })

export const text = `${JSON.stringify(list((name) => `caionunespn/rubro/${name}`), null, 2)}\n`

if (process.argv[1] === fileURLToPath(import.meta.url)) writeFileSync(out, text)
