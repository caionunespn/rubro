// Compiles the gallery for blood-web to web/dist, and shows it: `npm run gallery:web`.
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { kits, parts } from '../lib/registry.mjs'

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url))

// The scripts that run an app of blood-web in a browser are not in its Blood package,
// so they come from the same commit.
async function runner(folder) {
  const [, repo, rev] = /url: "https:\/\/github\.com\/(.+)\.git", rev: "(\w+)"/.exec(readFileSync(at('web/package.blood'), 'utf8'))
  await Promise.all(['blood-boot.min.js', 'blood-net.min.js', 'blood-motion.min.js'].map(async (name) => {
    const file = join(folder, `${rev.slice(0, 7)}-${name}`)
    if (!existsSync(file)) {
      const response = await fetch(`https://raw.githubusercontent.com/${repo}/${rev}/js/${name}`)
      if (!response.ok) throw new Error(`${name} did not load: ${response.status}`)
      writeFileSync(file, await response.text())
    }
    cpSync(file, join(folder, name))
  }))
}

// What the gallery is given: the name of a page, as `web.Wire` writes a `str`.
const STR = 'f0600d5d19836e82'
const given = (page) => {
  const text = new TextEncoder().encode(page)
  return STR + [text.length, 0, 0, 0, ...text].map((byte) => byte.toString(16).padStart(2, '0')).join('')
}

export async function buildWeb(folder) {
  mkdirSync(folder, { recursive: true })
  await runner(folder)
  const build = ['build', 'app.bw_call', '-o', resolve(folder, 'app.wasm'), '--emit', 'cdylib', '--target', 'wasm32-unknown-unknown', '--opt', 'z', '--lto', 'full']
  const { status, error } = spawnSync('blood', build, { cwd: at('web'), stdio: 'inherit' })
  if (status !== 0) throw error ?? new Error('Blood could not compile web/main.blood.')
  rmSync(join(folder, 'ui'), { recursive: true, force: true })
  mkdirSync(join(folder, 'ui'))
  const files = Object.keys(kits.web.components).flatMap((name) => parts(name, 'web')).filter((part) => part.includes('.'))
  for (const file of files) cpSync(at(`web/ui/${file}`), join(folder, 'ui', file))
  for (const picture of ['ana.png', 'davi.png']) cpSync(at(`gallery/assets/${picture}`), join(folder, picture))
  cpSync(at('web/gallery.css'), join(folder, 'gallery.css'))
  writeFileSync(join(folder, 'index.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, viewport-fit=cover">
<title>Rubro for blood-web</title>
${files.map((file) => file.endsWith('.css') ? `<link rel="stylesheet" href="ui/${file}">` : `<script type="module" src="ui/${file}"></script>`).join('\n')}
<link rel="stylesheet" href="gallery.css">
</head>
<body>
<div id="app" data-bw-island="gallery" data-bw-src="app.wasm"></div>
<script type="module">
const STR = '${STR}'
const given = ${given}
addEventListener('hashchange', () => location.reload())
document.getElementById('app').dataset.bwProps = given(location.hash.slice(2))
await import('./blood-boot.min.js')
</script>
</body>
</html>
`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dist = at('web/dist')
  await buildWeb(dist)
  const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.wasm': 'application/wasm', '.png': 'image/png' }
  const files = new Set(readdirSync(dist, { recursive: true }).map((file) => file.replaceAll('\\', '/')))
  createServer((request, response) => {
    const file = new URL(request.url, 'http://localhost').pathname.slice(1) || 'index.html'
    if (!files.has(file) || !types[extname(file)]) return response.writeHead(404).end()
    response.writeHead(200, { 'content-type': types[extname(file)], 'cache-control': 'no-store' }).end(readFileSync(join(dist, file)))
  }).listen(4812, '127.0.0.1', () => console.log('http://localhost:4812'))
}
