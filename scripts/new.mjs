import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url))
const name = process.argv[2] ?? ''
const file = at(`gallery/src/ui/${name}.blood`)
if (!/^[a-z][a-z0-9_]*$/.test(name)) {
  console.error('Give the component a name in lower case, such as `npm run new countdown`.')
  process.exit(1)
}
if (existsSync(file)) {
  console.error(`gallery/src/ui/${name}.blood is already there.`)
  process.exit(1)
}

writeFileSync(file, `namespace app.rubro

/// Say in one line what it is for.
pub fn ${name}<Msg>(mut v: native.View<Msg>, key: str, text: str) {
    let t = theme(v.env.dark)
    v.text(key, text, native.Style { font: text_font(mut v), color: t.ink })
}
`)
writeFileSync(at(`gallery/src/ui/${name}_tests.blood`), `namespace app.rubro

@derive(Eq)
priv enum Sent { Nothing }

priv fn draw_${name}(s: u64, mut v: native.View<Sent>) {
    let _ = s
    v.col("page", native.Style {}) { v => ${name}(mut v, "it", "Hello") }
}

priv fn on_${name}(mut s: u64, move msg: Sent, mut cmds: native.Cmds<Sent>) {
    let _ = cmds
    match move msg { .Nothing => { s = 0 } }
}

test "${name} shows its text" {
    let t = native.Test.open<u64, Sent>(0, draw_${name}, on_${name})
    assert t.text("page/it") == "Hello"
}
`)
const registry = JSON.parse(readFileSync(at('gallery/registry.json'), 'utf8'))
registry[name] = { about: 'Say in one line what it is for', needs: ['theme'] }
const lines = Object.keys(registry).sort().map((key) => {
  const { about, needs, group } = registry[key]
  const more = group ? `, "group": ${JSON.stringify(group)}` : ''
  return `  ${JSON.stringify(key)}: { "about": ${JSON.stringify(about)}, "needs": [${needs.map((need) => JSON.stringify(need)).join(', ')}]${more} }`
})
writeFileSync(at('gallery/registry.json'), `{\n${lines.join(',\n')}\n}\n`)
console.log(`Made gallery/src/ui/${name}.blood and its tests, and a line in gallery/registry.json.
Next: write it, show it in gallery/src/main.blood, then run \`npm test\` and \`npm run test:components\`.`)
