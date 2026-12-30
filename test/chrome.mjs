// Drives a Chrome that is already on the computer, through its own protocol.
import { spawn } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join } from 'node:path'
import { setTimeout as pause } from 'node:timers/promises'

const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.wasm': 'application/wasm', '.png': 'image/png' }
const PLACES = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', 'C:/Program Files/Google/Chrome/Application/chrome.exe']
const KEYS = { Enter: 13, Escape: 27, Tab: 9, Home: 36, End: 35, ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40, Space: 32 }

function serve(folder) {
  const server = createServer((request, response) => {
    const file = join(folder, new URL(request.url, 'http://localhost').pathname.replace(/\/$/, '/index.html'))
    if (!existsSync(file)) return response.writeHead(404).end()
    // Kept by the browser, which opens the page again for each test: the files are the same.
    response.writeHead(200, { 'content-type': TYPES[extname(file)], 'cache-control': 'max-age=3600' }).end(readFileSync(file))
  })
  return new Promise((done) => server.listen(0, '127.0.0.1', () => done(server)))
}

// A page of the gallery in `folder`, in a window that is `width` wide.
export async function openChrome(folder, width) {
  const path = PLACES.find((place) => place && existsSync(place))
  if (!path) throw new Error('Chrome was not found. Set CHROME_PATH to where it is.')
  const server = await serve(folder)
  const profile = mkdtempSync(join(tmpdir(), 'rubro-chrome-'))
  // A computer without a mouse, such as the one of GitHub, would count as a phone: 4 is a fine pointer.
  const mouse = '--blink-settings=primaryPointerType=4,availablePointerTypes=4'
  const chrome = spawn(path, ['--headless=new', mouse, '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'])
  const address = await new Promise((done, fail) => {
    let text = ''
    chrome.on('error', fail).on('exit', () => fail(new Error(`Chrome ended: ${text}`)))
    chrome.stderr.on('data', (data) => {
      text += data
      const found = /ws:\/\/\S+/.exec(text)
      if (found) done(found[0])
    })
  })
  const targets = await (await fetch(`http://${new URL(address).host}/json`)).json()
  const socket = new WebSocket(targets.find(({ type }) => type === 'page').webSocketDebuggerUrl)
  await new Promise((done) => socket.addEventListener('open', done))

  const waiting = new Map()
  const errors = []
  socket.addEventListener('message', ({ data }) => {
    const { id, result, error, method, params } = JSON.parse(data)
    if (id) {
      const done = waiting.get(id)
      if (typeof done === 'function') done(error ? Promise.reject(new Error(error.message)) : result)
    }
    else if (method === 'Runtime.exceptionThrown') errors.push(params.exceptionDetails.exception?.description ?? params.exceptionDetails.text)
  })
  const send = (method, params = {}) => new Promise((done) => {
    waiting.set(waiting.size + 1, done)
    socket.send(JSON.stringify({ id: waiting.size, method, params }))
  })
  const read = async (expression) => {
    const { result, exceptionDetails } = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text)
    return result.value
  }
  // Two frames: one draws what an event changed, and the next one is after that.
  const drawn = () => read('new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())))')
  await send('Runtime.enable')
  await send('Emulation.setFocusEmulationEnabled', { enabled: true })
  await send('Emulation.setDeviceMetricsOverride', { width, height: 800, deviceScaleFactor: 1, mobile: false })
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] })

  const press = async (x, y) => {
    for (const type of ['mousePressed', 'mouseReleased']) await send('Input.dispatchMouseEvent', { type, x, y, button: 'left', clickCount: 1 })
    await drawn()
  }
  return {
    errors,
    read,
    press,
    async show(name) {
      await send('Page.navigate', { url: 'about:blank' })
      await send('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/#/${name}` })
      for (let i = 0; i < 500 && !await read(`!!document.querySelector('main')?.children.length`); i++) await pause(10)
      await drawn()
    },
    // Presses the first thing on top with a name that starts like this.
    async click(name) {
      const place = await read(`(() => {
        const top = document.querySelector(':modal') ?? document
        const named = [...top.querySelectorAll('button, input, select, label')].filter((element) => element.checkVisibility())
        const found = named.find((element) => (element.ariaLabel ?? element.textContent).trim().startsWith(${JSON.stringify(name)}))
        found?.scrollIntoView({ block: 'nearest' })
        const box = found?.getBoundingClientRect()
        return box && [box.x + box.width / 2, box.y + box.height / 2]
      })()`)
      if (!place) throw new Error(`Nothing on the page is called "${name}".`)
      await press(...place)
    },
    async drag(from, to) {
      const move = (type, [x, y]) => send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: 1, clickCount: 1 })
      await move('mousePressed', from)
      for (let i = 1; i <= 8; i++) {
        await move('mouseMoved', from.map((start, axis) => start + (to[axis] - start) * i / 8))
        await pause(16)
      }
      await move('mouseReleased', to)
      await pause(300)
    },
    async wait(expression, time) {
      for (const end = Date.now() + time; !await read(expression); await pause(20)) if (Date.now() > end) throw new Error(`It did not happen: ${expression}`)
    },
    async type(text) {
      await send('Input.insertText', { text })
      await drawn()
    },
    async key(...keys) {
      for (const key of keys) {
        const windowsVirtualKeyCode = KEYS[key]
        const text = { Enter: '\r', Space: ' ' }[key]
        await send('Input.dispatchKeyEvent', { type: text ? 'keyDown' : 'rawKeyDown', key: text === ' ' ? ' ' : key, code: key, windowsVirtualKeyCode, text })
        await send('Input.dispatchKeyEvent', { type: 'keyUp', key: text === ' ' ? ' ' : key, code: key, windowsVirtualKeyCode })
        await drawn()
      }
    },
    // What a screen reader meets on the page: the role, the name and the state of each thing.
    async heard() {
      const { nodes } = await send('Accessibility.getFullAXTree')
      return nodes.filter(({ ignored }) => !ignored).map(({ role, name, properties = [] }) => ({
        role: role.value,
        name: (name?.value ?? '').trim(),
        ...Object.fromEntries(properties.map(({ name, value }) => [name, value.value])),
      }))
    },
    focus: () => read(`document.activeElement === document.body ? 'nothing' : document.activeElement.ariaLabel ?? document.activeElement.textContent.trim()`),
    async close() {
      server.close()
      const ended = new Promise((done) => chrome.on('exit', done))
      send('Browser.close')
      await ended
      rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 })
    },
  }
}
