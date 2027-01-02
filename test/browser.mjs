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

test('the arrow keys choose in a radio and a rating, which are one stop for the Tab key', async () => {
  const chosen = `document.querySelector('main [role="radio"][aria-checked="true"]')`
  await desktop.show('radio')
  assert.equal(await desktop.read(`document.querySelectorAll('main [role="radio"][tabindex="0"]').length`), 1)
  await desktop.read(`document.querySelector('main [role="radio"][tabindex="0"]').focus()`)
  await desktop.key('Space')
  const first = await desktop.read(`${chosen}.closest('label').textContent`)
  await desktop.key('ArrowDown')
  assert.notEqual(await desktop.read(`${chosen}.closest('label').textContent`), first)
  assert.equal(await desktop.read(`document.activeElement === ${chosen}`), true)
  await desktop.key('ArrowUp')
  assert.equal(await desktop.read(`${chosen}.closest('label').textContent`), first)

  await desktop.show('rating')
  await desktop.read(`document.querySelector('main [role="radio"][tabindex="0"]').focus()`)
  await desktop.key('ArrowRight', 'ArrowRight')
  assert.equal(await desktop.focus(), '3 of 5 stars')
  assert.equal(await desktop.read(`${chosen} === document.activeElement`), true)
})

test('Space turns a checkbox and a switch, and so does a press on their text', async () => {
  for (const [name, role] of [['checkbox', 'checkbox'], ['item', 'switch']]) {
    await phone.show(name)
    const box = `document.querySelector('main [role="${role}"]:enabled')`
    const before = await phone.read(`${box}.ariaChecked`)
    await phone.read(`${box}.focus()`)
    await phone.key('Space')
    assert.notEqual(await phone.read(`${box}.ariaChecked`), before, name)
    await phone.read(`${box}.closest('label').querySelector('span').click()`)
    assert.equal(await phone.read(`${box}.ariaChecked`), before, name)
  }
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

const tip = `document.querySelector('.rubro-chart-tip-name')?.textContent ?? 'nothing'`

test('a mouse reads the points of a chart on its way, and closes them when it leaves', async () => {
  await desktop.show('line_chart')
  const { x, y, width } = await desktop.read(`document.querySelector('.rubro-chart-plot').getBoundingClientRect().toJSON()`)
  await desktop.drag([x + width, y + 90], [x, y + 90])
  assert.equal(await desktop.read(tip), 'Jan')
  await desktop.press(x, y - 60)
  assert.equal(await desktop.read(tip), 'nothing')
})

test('a finger reads a chart too: a second press closes it, and a scroll of the page takes it back', async () => {
  await phone.show('line_chart')
  const finger = async (type, share) => {
    await phone.read(`(() => {
      const plot = document.querySelector('.rubro-chart-plot')
      const { x, y, width } = plot.getBoundingClientRect()
      plot.dispatchEvent(new PointerEvent('pointer${type}', { bubbles: true, isPrimary: true, pointerType: 'touch', clientX: x + width * ${share}, clientY: y + 90 }))
      return new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done())))
    })()`)
    return phone.read(tip)
  }
  assert.equal(await finger('down', 0), 'Jan')
  assert.equal(await finger('up', 0), 'Jan')
  assert.equal(await finger('down', 0.9), 'Nov')
  assert.equal(await finger('move', 1), 'Dec')
  assert.equal(await finger('cancel', 1), 'Jan')
  await finger('down', 0)
  assert.equal(await finger('up', 0), 'nothing')
})

test('a chart writes its lines again when one of them is hidden, and keeps them when a point is read', async () => {
  await desktop.show('line_chart')
  const lines = `[...document.querySelectorAll('.rubro-chart-svg')].at(-1).innerHTML`
  const before = await desktop.read(lines)
  await desktop.read(`[...document.querySelectorAll('.rubro-chart-read')].at(-1).focus()`)
  await desktop.key('ArrowLeft')
  assert.equal(await desktop.read(tip), 'Sat')
  assert.equal(await desktop.read(lines), before)
  await desktop.click('Samba')
  const without = await desktop.read(lines)
  assert.ok(without !== before && !without.includes('rubro-chart-color-1'))
  await desktop.click('Samba')
  assert.equal(await desktop.read(lines), before)
})

test('pie, radar, candle and scatter charts read with the keyboard and the mouse', async () => {
  await desktop.show('pie_chart')
  await desktop.read(`document.querySelector('.rubro-chart-read').focus()`)
  await desktop.key('ArrowRight')
  assert.equal(await desktop.read(`document.querySelector('.rubro-pie-row-read .rubro-pie-name')?.textContent`), 'Soul')
  assert.equal(await desktop.read(`document.querySelector('.rubro-chart-middle > strong')?.textContent`), '862')

  await desktop.show('radar_chart')
  await desktop.read(`document.querySelector('.rubro-chart-read').focus()`)
  await desktop.key('ArrowRight')
  assert.equal(await desktop.read(tip), 'Build')

  await desktop.show('candle_chart')
  const { x, y, width } = await desktop.read(`document.querySelector('.rubro-chart-plot').getBoundingClientRect().toJSON()`)
  await desktop.drag([x + 4, y + 90], [x + width - 4, y + 90])
  assert.equal(await desktop.read(tip), 'Dec 23')

  await desktop.show('scatter_chart')
  await desktop.read(`document.querySelector('.rubro-chart-read').focus()`)
  await desktop.key('ArrowRight')
  assert.notEqual(await desktop.read(tip), 'nothing')
})

test('the arrow keys go in both directions in a heatmap and a heat calendar', async () => {
  await desktop.show('heatmap')
  await desktop.read(`document.querySelector('.rubro-chart-read').focus()`)
  const first = await desktop.read(tip)
  assert.notEqual(first, 'nothing')
  await desktop.key('ArrowUp')
  const up = await desktop.read(tip)
  assert.notEqual(up, first)
  await desktop.key('ArrowLeft')
  const left = await desktop.read(tip)
  assert.notEqual(left, up)

  await desktop.show('heat_calendar')
  await desktop.read(`document.querySelector('.rubro-chart-read').focus()`)
  const lastDay = await desktop.read(tip)
  assert.notEqual(lastDay, 'nothing')
  await desktop.key('ArrowLeft')
  assert.notEqual(await desktop.read(tip), lastDay)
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
  // The clock of the page goes ten times faster.
  await phone.read(`void (window.setTimeout = ((real) => (then, time, ...more) => real(then, time / 10, ...more))(setTimeout))`)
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

// Each of these has to say what it is, or a screen reader only says "button".
const NAMED = ['button', 'link', 'checkbox', 'switch', 'radio', 'textbox', 'searchbox', 'combobox', 'slider', 'spinbutton', 'tab', 'menuitem', 'dialog', 'radiogroup']

test('a screen reader hears a name for everything that can be used, on every page', async () => {
  const heard = {}
  await Promise.all([phone, desktop].map(async (page, half) => {
    for (const name of pages.filter((_, i) => i % 2 === half)) {
      await page.show(name)
      if (WINDOWS[name]) await page.click(WINDOWS[name])
      heard[name] = await page.heard()
      for (const { role, name: said } of heard[name]) assert.ok(said || !NAMED.includes(role), `a ${role} without a name in ${name}`)
    }
  }))
  const states = (page, role) => heard[page].filter((one) => one.role === role).map(({ checked }) => checked)
  assert.deepEqual([...new Set(states('checkbox', 'checkbox'))].sort(), ['false', 'true'])
  assert.ok(states('item', 'switch').includes('true'))
  assert.deepEqual(states('rating', 'radio'), Array(5).fill('false'))
})

test('nothing on any page failed', () => assert.deepEqual([...phone.errors, ...desktop.errors], []))
