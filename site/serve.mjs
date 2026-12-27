// Shows site/dist the way a host would, in the folder that config.mjs names.
import { existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { site } from './config.mjs'

const dist = fileURLToPath(new URL('dist', import.meta.url))
const base = new URL(site.url).pathname
const port = Number(process.argv[2] ?? 4810)
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' }

createServer((request, response) => {
  const send = (status, file) => {
    response.writeHead(status, { 'content-type': types[extname(file)] ?? 'application/octet-stream', 'cache-control': 'no-store' })
    response.end(readFileSync(file))
  }
  const go = (to) => response.writeHead(302, { location: to }).end()
  let path
  try { path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname) } catch { return send(404, join(dist, '404.html')) }
  if (path === '/' && base !== '/') return go(base)
  let file = normalize(join(dist, path.startsWith(base) ? path.slice(base.length) : 'nothing'))
  if (file !== dist && !file.startsWith(dist + sep)) return send(404, join(dist, '404.html'))
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!path.endsWith('/')) return go(`${path}/`)
    file = join(file, 'index.html')
  }
  existsSync(file) ? send(200, file) : send(404, join(dist, '404.html'))
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}${base}`))
