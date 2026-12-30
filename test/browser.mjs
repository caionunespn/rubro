// What only a browser can show: the scripts of the web components, the focus and the
// styles. Needs Blood, and Chrome: `npm run test:browser`.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { after, before, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { buildWeb } from '../scripts/web.mjs'
import { openChrome } from './chrome.mjs'

const folder = fileURLToPath(new URL('../web/dist', import.meta.url))
const pages = [...readFileSync(new URL('../web/main.blood', import.meta.url), 'utf8').matchAll(/^    Page \{ name: "(\w+)"/gm)].map(([, name]) => name)
const WINDOWS = { sheet: 'Choose a genre', modal: 'See the cover', dialog: 'Remove from collection', menu: 'More about Tim Maia', combobox: 'Choose a city' }
const isOpen = `!!document.querySelector(':modal')`
let phone
let desktop

before(async () => {
  await buildWeb(folder)
  ;[phone, desktop] = await Promise.all([openChrome(folder, 390), openChrome(folder, 1100)])
})
after(() => Promise.all([phone?.close(), desktop?.close()]))

for (const [name, opener] of Object.entries(WINDOWS)) {
  test(`${name}: Escape closes it, and the focus goes back to the button`, async () => {
    for (const page of [phone, desktop]) {
      await page.show(name)
      await page.click(opener)
      assert.equal(await page.read(isOpen), true)
      assert.equal(await page.read(`document.activeElement.closest(':modal') !== null`), true)
      const button = await page.read(`document.querySelector('dialog').parentElement.opener.textContent`)
      await page.key('Escape')
      assert.equal(await page.read(isOpen), false)
      assert.equal(await page.read(`document.activeElement.textContent`), button)
    }
  })

  test(`${name}: a press beside it ${name === 'dialog' ? 'does nothing, as it needs an answer' : 'closes it'}`, async () => {
    await phone.show(name)
    await phone.click(opener)
    await phone.press(195, 4)
    assert.equal(await phone.read(isOpen), name === 'dialog')
  })
}

test('the keyboard of a phone does not cover a list with a search', async () => {
  await phone.show('combobox')
  await phone.click(WINDOWS.combobox)
  await phone.read(`Object.defineProperty(visualViewport, 'height', { configurable: true, value: 300 }) && visualViewport.dispatchEvent(new Event('resize'))`)
  const [top, bottom] = JSON.parse(await phone.read(`(() => { const { top, bottom } = document.querySelector(':modal').getBoundingClientRect(); return JSON.stringify([top, bottom]) })()`))
  assert.equal(Math.round(bottom), 300)
  assert.ok(top >= 0, `the window starts at ${top}`)
  await phone.read(`delete visualViewport.height`)
})

test('a window that the browser closes and the app keeps comes back', async () => {
  await phone.show('modal')
  await phone.click(WINDOWS.modal)
  await phone.read(`document.querySelector(':modal > [data-close]').remove(), document.querySelector(':modal').close()`)
  assert.equal(await phone.read(`new Promise((done) => setTimeout(() => done(${isOpen}), 300))`), true)
})

test('the page behind a window does not scroll', async () => {
  await phone.show('sheet')
  await phone.click(WINDOWS.sheet)
  assert.equal(await phone.read(`getComputedStyle(document.documentElement).overflowY`), 'hidden')
  await phone.key('Escape')
  assert.equal(await phone.read(`getComputedStyle(document.documentElement).overflowY`), 'visible')
})

test('a menu hangs from its button in a wide window, and stays inside', async () => {
  await desktop.show('menu')
  await desktop.click(WINDOWS.menu)
  const [menu, button] = await desktop.read(`[document.querySelector('dialog'), document.querySelector('dialog').parentElement.opener].map((element) => element.getBoundingClientRect().toJSON())`)
  assert.ok(Math.abs(menu.top - button.bottom - 4) < 1 && Math.abs(menu.right - button.right) < 1 && menu.right < 1100)
})

test('the arrow keys of a menu skip what is disabled, and go around', async () => {
  await desktop.show('menu')
  await desktop.click(WINDOWS.menu)
  assert.equal(await desktop.focus(), 'Play')
  await desktop.key('ArrowDown')
  assert.equal(await desktop.focus(), 'Remove from collection')
  await desktop.key('ArrowDown')
  assert.equal(await desktop.focus(), 'Play')
})

test('when the menu removes its own line, the focus stays in the list', async () => {
  await desktop.show('menu')
  await desktop.click(WINDOWS.menu)
  await desktop.key('ArrowUp', 'Enter')
  assert.equal(await desktop.read(isOpen), false)
  assert.match(await desktop.focus(), /^Cartola.+Fruto Proibido/)
})

test('a combobox finds, chooses with Enter, and goes from the list back to the search', async () => {
  await desktop.show('combobox')
  await desktop.click(WINDOWS.combobox)
  await desktop.type('sao')
  await desktop.key('ArrowDown', 'ArrowDown')
  assert.equal(await desktop.focus(), 'São Paulo')
  await desktop.key('ArrowUp', 'ArrowUp')
  assert.equal(await desktop.focus(), 'Search')
  await desktop.click('Clear')
  assert.equal(await desktop.focus(), 'Search')
  await desktop.type('viTÓ')
  await desktop.key('Enter')
  assert.equal(await desktop.read(isOpen), false)
  assert.equal(await desktop.focus(), 'Vitória')
})

test('the arrow keys open tabs, in the direction of the language', async () => {
  await desktop.show('tabs')
  await desktop.click('Songs')
  await desktop.key('ArrowRight')
  assert.equal(await desktop.read(`document.querySelector('[aria-selected="true"]').textContent`), 'About')
  await desktop.read(`void (document.documentElement.dir = 'rtl')`)
  await desktop.key('ArrowRight')
  assert.equal(await desktop.focus(), 'Songs')
})

test('the arrow keys of a calendar go by days and weeks, and stop at its end', async () => {
  await desktop.show('calendar')
  await desktop.click('Next month')
  await desktop.read(`document.querySelector('.rubro-calendar-day[tabindex="0"]').focus()`)
  const day = `Number(document.activeElement.textContent)`
  const first = await desktop.read(day)
  await desktop.key('ArrowDown')
  assert.equal(await desktop.read(day), first + 7)
  await desktop.key('ArrowUp', 'ArrowRight')
  assert.ok(await desktop.read(day) > first)
  await desktop.key('End', 'ArrowDown')
  assert.ok(await desktop.read(day) >= 27)
})

const songs = `[...document.querySelectorAll('.rubro-sortable-content')].map((row) => row.textContent)`

test('the keyboard moves a row of a sortable list, says so, and Escape puts it back', async () => {
  await desktop.show('sortable')
  const before = await desktop.read(songs)
  await desktop.read(`document.querySelector('.rubro-sortable-grip').focus()`)
  await desktop.key('Space', 'ArrowDown', 'ArrowDown')
  assert.match(await desktop.read(`document.querySelector('rubro-sortable [role="status"]').textContent`), /3 of 5/)
  await desktop.key('Escape')
  assert.deepEqual(await desktop.read(songs), before)
  await desktop.key('Space', 'ArrowDown', 'ArrowDown', 'Space')
  assert.deepEqual(await desktop.read(songs), [before[1], before[2], before[0], before[3], before[4]])
  assert.equal(await desktop.focus(), `Move ${before[0]}`)
})

test('a mouse drags a row, and two presses do the same without a drag', async () => {
  await phone.show('sortable')
  const before = await phone.read(songs)
  const [first, , , last] = await phone.read(`[...document.querySelectorAll('.rubro-sortable-grip')].map((grip) => { const { x, y, width, height } = grip.getBoundingClientRect(); return [x + width / 2, y + height / 2] })`)
  await phone.drag(first, [last[0], last[1] + 10])
  const dragged = [before[1], before[2], before[3], before[0], before[4]]
  assert.deepEqual(await phone.read(songs), dragged)
  await phone.press(...last)
  await phone.press(...first)
  assert.deepEqual(await phone.read(songs), before)
})

test('a text is edited where it stands: Enter keeps it, Escape does not, and an empty one says why', async () => {
  await desktop.show('editable')
  const input = `document.querySelector('.rubro-editable-input')`
  const write = async (text, key) => {
    await desktop.read(`${input}.focus(), ${input}.select()`)
    if (text) await desktop.type(text)
    else await desktop.read(`document.execCommand('delete')`)
    await desktop.key(key)
  }
  await write('  Alvorada ', 'Enter')
  assert.equal(await desktop.read(`${input}.value`), 'Alvorada')
  await write('Something else', 'Escape')
  assert.equal(await desktop.read(`${input}.value`), 'Alvorada')
  await write('', 'Enter')
  assert.match(await desktop.read(`document.getElementById(${input}.getAttribute('aria-describedby')).textContent`), /Write a title\.$/)
  await desktop.read(`${input}.focus()`)
  await desktop.key('Escape')
  assert.equal(await desktop.read(`${input}.value + ${input}.ariaInvalid`), 'Alvoradanull')
  // With nothing to take back, the key is left for a window around it.
  const taken = `(() => { const key = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }); ${input}.dispatchEvent(key); return key.defaultPrevented })()`
  assert.equal(await desktop.read(taken), false)
})

test('a toast goes away by itself, and a new one gets its own time', async () => {
  await phone.show('toast')
  await phone.click('Save for later')
  const toast = `document.querySelector('.rubro-toasts').textContent`
  assert.equal(await phone.read(toast), 'Saved for later')
  await phone.wait(`${toast} === ''`, 6000)
})

test('a form is sent with Enter, and says what is wrong', async () => {
  await phone.show('field')
  await phone.read(`document.querySelector('input').focus()`)
  await phone.type('ana')
  await phone.key('Enter')
  assert.equal(await phone.read(`document.querySelector('input').ariaInvalid`), 'true')
  await phone.type('@example.com')
  await phone.key('Enter')
  assert.match(await phone.read(`document.querySelector('main').textContent`), /You are signed up/)
})

test('a letter in a code is not kept', async () => {
  await phone.show('code')
  await phone.read(`document.querySelector('input').focus()`)
  await phone.type('12a3')
  assert.equal(await phone.read(`document.querySelector('input').value`), '123')
})

// An app loads the styles in any order. A rule that wins only by coming later breaks there.
test('every page looks the same with the styles in the opposite order', async () => {
  const look = `JSON.stringify([...document.querySelectorAll('#app *')].map((element) => {
    const { x, y, width, height } = element.getBoundingClientRect()
    const { color, backgroundColor, borderColor, padding, borderRadius, font } = getComputedStyle(element)
    return [element.className, x, y, width, height, color, backgroundColor, borderColor, padding, borderRadius, font].join(' ')
  }), null, 1)`
  const turn = `Promise.all([...document.querySelectorAll('link[href^="ui/"]')].map((link) => new Promise((done) => {
    const copy = link.cloneNode()
    // Not before: without styles the page moves, and what gets under the mouse stays colored.
    copy.onload = () => done(link.remove())
    document.head.prepend(copy)
  })))`
  await Promise.all([phone, desktop].map(async (page) => {
    for (const name of pages) {
      await page.show(name)
      if (WINDOWS[name]) await page.click(WINDOWS[name])
      await page.read(`document.activeElement.blur()`)
      const [there, turned] = [await page.read(look), await page.read(`${turn}.then(() => ${look})`)]
      assert.equal(turned, there, name)
    }
  }))
})

test('nothing on any page failed', () => assert.deepEqual([...phone.errors, ...desktop.errors], []))
