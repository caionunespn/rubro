// The themes that `rubro theme` and the page of the site make.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { apart, color, contrast } from '../lib/colors.mjs'
import { source } from '../lib/registry.mjs'
import { GRAYS, PRESETS, changes, choose, chosen, command, fill, isOld, link, linked, oldColors, renew, solve } from '../lib/theme.mjs'

const shipped = { native: source('theme', 'app', 'native'), web: source('theme.css', 'app', 'web') }
const kits = Object.keys(shipped)

// What a theme has to hold, as a list of what is wrong with it.
function wrong(theme, name) {
  const found = []
  const need = (what, a, b, least) => { if (contrast(a, b) < least) found.push(`${name}: ${what} ${a} on ${b} is ${contrast(a, b).toFixed(2)}`) }
  for (const [mode, c] of Object.entries(theme)) {
    need(`${mode} text on the accent`, c.on_accent, c.accent, 4.5)
    for (const back of ['page', 'card', 'fill']) for (const text of ['ink', 'soft', 'danger']) need(`${mode} ${text}`, c[text], c[back], 4.5)
    for (const back of ['page', 'card']) for (const mark of [c.accent, c.rim, ...c.chart]) need(`${mode} mark`, mark, c[back], 3)
    const line = [c.accent, ...c.chart]
    line.forEach((a, i) => line.slice(i + 1).forEach((b, j) => {
      const [everyone, some] = apart(a, b)
      const near = j === 0 || i + j + 1 < 4
      if (near ? everyone < 15 || some < 8 : everyone < 10) found.push(`${name}: ${mode} charts ${a} and ${b} look alike, ${everyone.toFixed(1)} ${some.toFixed(1)}`)
    }))
  }
  return found
}

test('every preset can be read, and its charts can be told apart', () => {
  for (const name of Object.keys(PRESETS)) assert.deepEqual(wrong(solve(choose(name)), name), [])
})

test('so can every other color, with every gray', () => {
  const found = []
  for (const grays of Object.keys(GRAYS)) for (let hue = 0; hue < 360; hue += 9) for (const lightness of [0.1, 0.3, 0.45, 0.6, 0.75, 0.95]) for (const chroma of [0, 0.05, 0.12, 0.3]) {
    const main = color(lightness, chroma, hue)
    found.push(...wrong(solve(choose('rubro', { color: main, grays })), `${main} ${grays}`))
  }
  assert.deepEqual(found.slice(0, 5), [], `${found.length} in all`)
})

test('the color that was asked for stays when it can be read', () => {
  for (const main of ['0A66C2', '1F6A45', 'B3246B']) assert.equal(solve(choose('rubro', { color: main })).light.accent, main)
  const yellow = solve(choose('rubro', { color: 'FFD400' }))
  assert.equal(yellow.dark.accent, 'FFD400')
  assert.notEqual(yellow.light.accent, 'FFD400')
})

test('the theme of Rubro is the file that is copied', () => {
  for (const kit of kits) assert.equal(fill(shipped[kit], kit, choose('rubro')), shipped[kit])
})

test('a file says what it was made with, and if it was changed since', () => {
  const choices = [...Object.keys(PRESETS).slice(1).map((name) => choose(name)), choose('rubro', { corners: '0' }), choose('mata', { color: '#0a66c2', grays: 'Cool', corners: '1.25', titles: 'Playfair Display', text: 'mono', outline: 'thick' })]
  for (const kit of kits) for (const choice of choices) {
    const text = fill(shipped[kit], kit, choice)
    assert.deepEqual(chosen(text), { choice, changed: false })
    assert.deepEqual(chosen(text.replaceAll('\n', '\r\n').replaceAll('\r\n', '\n').replace('namespace app.', 'namespace shop.')), { choice, changed: false })
    assert.equal(chosen(text.replace(/1a|A1|00/i, '33')).changed, true)
    assert.equal(isOld(text, kit), false)
  }
  assert.equal(chosen(shipped.native), null)
})

test('the address of the page of themes has the choices in it', () => {
  const own = choose('mata', { color: '0A66C2', corners: '1.25', titles: 'Playfair Display' })
  assert.equal(link(choose('caju')), 'caju')
  assert.equal(link(own), 'mata&color=0A66C2&corners=1.25&titles=Playfair+Display')
  assert.deepEqual(linked(link(own)), own)
  // The other links of a page, and what somebody else wrote, are not themes.
  for (const text of ['', 'dark-mode', 'caju&corners=9', 'caju&size=1', '&', 'caju&titles=%3Cb%3E']) assert.equal(linked(text), null, text)
})

test('each option reaches the file', () => {
  const choice = choose('breu', { color: '0A66C2', titles: 'Playfair Display', corners: '1.5' })
  const native = fill(shipped.native, 'native', choice)
  const web = fill(shipped.web, 'web', choice)
  for (const part of ['accent: native.rgb(0x0A66C2)', 'edge_width: 2.0', 'round: 1.5', 'title_font<Msg>(mut v: native.View<Msg>) -> native.Font { v.font("Playfair Display") }', 'text_font<Msg>(mut v: native.View<Msg>) -> native.Font { .Mono }']) assert.ok(native.includes(part), part)
  for (const part of ['--rubro-accent: light-dark(#0a66c2, ', '--rubro-edge-width: 2px;', '--rubro-round: 1.5;', '--rubro-title-font: "Playfair Display", system-ui, sans-serif;', '--rubro-text-font: ui-monospace, ']) assert.ok(web.includes(part), part)
  assert.match(fill(shipped.web, 'web', choose('rubro', { text: 'serif' })), /--rubro-title-font: system-ui, sans-serif;/)
  // Nothing but the values changed: the same lines, and a note at the top.
  for (const kit of kits) assert.equal(fill(shipped[kit], kit, choice).split('\n').length, shipped[kit].split('\n').length + (kit === 'web' ? 2 : 3))
})

test('the command is as short as it can be', () => {
  assert.equal(command(choose('mata')), 'npx rubro theme mata')
  assert.equal(command(choose('mata', { corners: '0.6', color: '1F6A45' })), 'npx rubro theme mata')
  assert.equal(command(choose('mata', { titles: 'Playfair Display', corners: '.5' })), 'npx rubro theme mata --corners 0.5 --titles "Playfair Display"')
  assert.deepEqual(changes(choose('acai', { outline: 'thin' })), ['outline'])
})

test('a wrong choice gets an answer', () => {
  const cases = [
    [() => choose('crimson'), /no theme called "crimson".*rubro, breu, caju, mata, anil and acai/],
    [() => choose('toString'), /no theme called/],
    [() => choose('mata', { color: 'green' }), /--color cannot be "green".*six digits/],
    [() => choose('mata', { corners: '3' }), /--corners cannot be "3".*0 to 2/],
    [() => choose('mata', { corners: '-1' }), /--corners/],
    [() => choose('mata', { grays: 'blue' }), /--grays cannot be "blue".*neutral, tinted, warm, cool or paper/],
    [() => choose('mata', { outline: 'fat' }), /none, thin or thick/],
    [() => choose('mata', { titles: 'a"; }' }), /--titles cannot be.*name of a font/],
    [() => choose('mata', { text: '`' }), /--text/],
  ]
  for (const [go, message] of cases) assert.throws(go, message)
})

test('a theme from before 0.2 keeps its colors in the new file', () => {
  const old = {
    native: 'pub const LIGHT: Theme = Theme {\n    accent: native.rgb(0x0055FF)\n    on_accent: native.rgb(0xFFFFFF)\n    page: native.rgb(0xF6F6F7)\n    card: native.rgb(0xFFFFFF)\n    fill: native.rgb(0xE9E9EC)\n    line: native.rgb(0xDEDEE3)\n    ink: native.rgb(0x17171A)\n    soft: native.rgb(0x5F5F68)\n    danger: native.rgb(0xB3261E)\n}\n\npub const DARK: Theme = Theme {\n    accent: native.rgb(0x66AAFF)\n    on_accent: native.rgb(0x000000)\n    page: native.rgb(0x0E0E10)\n    card: native.rgb(0x1A1A1D)\n    fill: native.rgb(0x29292E)\n    line: native.rgb(0x303036)\n    ink: native.rgb(0xF4F4F6)\n    soft: native.rgb(0xA6A6AF)\n    danger: native.rgb(0xFF8A80)\n}\n',
    web: ':root {\n  --rubro-accent: light-dark(#0055ff, #66aaff);\n  --rubro-on-accent: light-dark(#ffffff, #000000);\n  --rubro-page: light-dark(#f6f6f7, #0e0e10);\n  --rubro-card: light-dark(#ffffff, #1a1a1d);\n  --rubro-fill: light-dark(#e9e9ec, #29292e);\n  --rubro-line: light-dark(#dedee3, #303036);\n  --rubro-ink: light-dark(#17171a, #f4f4f6);\n  --rubro-soft: light-dark(#5f5f68, #a6a6af);\n  --rubro-danger: light-dark(#b3261e, #ff8a80);\n}\n',
  }
  for (const kit of kits) {
    assert.equal(isOld(old[kit], kit), true)
    const colors = oldColors(old[kit], kit)
    assert.equal(colors.light.accent, '0055FF')
    assert.equal(colors.dark.on_accent, '000000')
    const next = renew(shipped[kit], kit, colors)
    assert.deepEqual(oldColors(next, kit), colors)
    assert.equal(isOld(next, kit), false)
    assert.equal(chosen(next), null)
    assert.equal(oldColors('mine', kit), null)
  }
})
