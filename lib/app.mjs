import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

export const fileName = (part) => part.includes('.') ? part : `${part}.blood`

export function openApp(root) {
  const blood = join(root, 'package.blood')
  if (existsSync(blood)) {
    const manifest = readFileSync(blood, 'utf8')
    if (/\bDep\s*\{\s*name:\s*"web"/.test(manifest)) return app('web', root, /^\s*src:\s*"([^"]+)"/m.exec(manifest)?.[1] ?? '.', manifest, 'package.blood')
  }
  const npm = join(root, 'package.json')
  if (!existsSync(npm)) throw new Error('No package.json here, and no package.blood with blood-web in its deps as "web". Run rubro in the folder of your Blood Native or blood-web app.')
  const src = JSON.parse(readFileSync(npm, 'utf8'))['blood-native']?.app ?? 'src'
  const native = join(root, src, 'package.blood')
  if (!existsSync(native)) throw new Error(`No ${src}/package.blood here. Run rubro in the folder of your Blood Native app.`)
  return app('native', root, src, readFileSync(native, 'utf8'), `${src}/package.blood`)
}

function app(kit, root, src, manifest, shown) {
  const name = /^\s*name:\s*"([\w.]+)"/m.exec(manifest)?.[1]
  if (!name) throw new Error(`${shown} has no name.`)
  return { kit, name, folder: join(root, src, 'ui'), shown: src === '.' ? 'ui' : `${src}/ui` }
}

export function current(app, part) {
  const path = join(app.folder, fileName(part))
  return existsSync(path) ? readFileSync(path, 'utf8').replaceAll('\r\n', '\n') : null
}
