import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

export function openApp(root) {
  const manifest = join(root, 'package.json')
  if (!existsSync(manifest)) throw new Error('No package.json here. Run rubro in the folder of your Blood Native app.')
  const src = JSON.parse(readFileSync(manifest, 'utf8'))['blood-native']?.app ?? 'src'
  const blood = join(root, src, 'package.blood')
  if (!existsSync(blood)) throw new Error(`No ${src}/package.blood here. Run rubro in the folder of your Blood Native app.`)
  const name = /^\s*name:\s*"([\w.]+)"/m.exec(readFileSync(blood, 'utf8'))?.[1]
  if (!name) throw new Error(`${src}/package.blood has no name.`)
  return { name, folder: join(root, src, 'ui'), shown: `${src}/ui` }
}

export function current(app, component) {
  const path = join(app.folder, `${component}.blood`)
  return existsSync(path) ? readFileSync(path, 'utf8').replaceAll('\r\n', '\n') : null
}
