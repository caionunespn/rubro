// The page of themes. It runs the code of the command, so the file here is the one that the
// command writes.
import { escape, highlight, highlightCommand } from './blood.js'
import { GRAYS, LETTERS, OUTLINES, PRESETS, changes, choose, command, fill, link, linked, moved, solve } from './theme.js'

const { files, words } = JSON.parse(document.getElementById('themes').textContent)
const one = (selector) => document.querySelector(`.themes ${selector}`)
const all = (selector) => [...document.querySelectorAll(`.themes ${selector}`)]
const press = (buttons, which) => { for (const button of buttons) button.setAttribute('aria-pressed', String(which(button))) }

const tiles = all('.tile')
const dots = all('.dot')
const modes = all('[data-picks="mode"] button')
// The chips have the order of the options.
const picks = Object.entries({ grays: GRAYS, titles: LETTERS, text: LETTERS, outline: OUTLINES })
  .map(([key, options]) => [key, all(`[data-picks="${key}"] button`), Object.keys(options)])
const [line, color, hex] = ['[type="range"]', '[type="color"]', '[type="text"]'].map(one)
const back = one('[data-back]')
const notes = one('#notes')
const frame = one('iframe')
const other = document.querySelector('.top [hreflang]')

let choice = linked(location.hash.slice(1)) ?? choose('rubro')

// The preview has the mode of the page, until somebody asks for the other one.
const MODES = ['light', 'dark']
const button = document.querySelector('[data-theme-button]')
const modeOfPage = () => MODES[Number(button.getAttribute('aria-pressed') === 'true')]
let before = modeOfPage()
let mode = before

function dress() {
  const page = frame.contentDocument
  // Any earlier, and the styles of the gallery would come after this one.
  if (page?.readyState !== 'complete' || page.URL === 'about:blank') return
  let style = page.getElementById('theme')
  if (!style) {
    style = page.createElement('style')
    style.id = 'theme'
    page.head.append(style)
  }
  style.textContent = fill(files.web, 'web', choice)
  page.documentElement.dataset.theme = mode
  frame.classList.add('dressed')
}

function draw() {
  const colors = solve(choice)
  one('.tiles').dataset.mode = mode
  press(tiles, (tile) => tile.dataset.preset === choice.preset)
  press(dots, (dot) => dot.dataset.color === choice.color)
  press(modes, (chip) => modes.indexOf(chip) === MODES.indexOf(mode))
  for (const [key, chips, values] of picks) press(chips, (chip) => values[chips.indexOf(chip)] === choice[key])
  const [, grays, kinds] = picks[0]
  grays.forEach((chip, i) => {
    const { page, soft } = GRAYS[kinds[i]](choice.color)[mode]
    chip.style.setProperty('--page', `#${page}`)
    chip.style.setProperty('--soft', `#${soft}`)
  })
  color.value = `#${choice.color.toLowerCase()}`
  if (document.activeElement !== hex) hex.value = `#${choice.color}`

  const corners = String(choice.corners || words.square)
  line.value = choice.corners * 10
  line.style.setProperty('--rubro-slider', choice.corners / 2)
  line.setAttribute('aria-valuetext', corners)
  one('.rubro-slider-value').textContent = corners

  const text = command(choice)
  one('.run-it code').innerHTML = highlightCommand(text)
  one('.run-it .copy').dataset.copy = text
  const hard = moved(choice, colors)
  const said = [
    hard.length && words.moved[hard[1] ? 'both' : hard[0]].replace(/\{(\w+)\}/g, (_, which) => `#${colors[which].accent}`),
    [choice.titles, choice.text].includes('rounded') && words.rounded,
  ].filter(Boolean).join(' ')
  // The same text again would be read again.
  if (notes.textContent !== said) notes.textContent = said

  back.hidden = !changes(choice).length
  back.firstElementChild.textContent = words.back.replace('{name}', words.names[choice.preset])
  one('.also .copy').dataset.copy = `${location.origin}${location.pathname}#${link(choice)}`
  other.hash = link(choice)
  for (const [kit, look] of [['native', highlight], ['web', escape]]) {
    const text = fill(files[kit], kit, choice)
    one(`.only-${kit} .source pre code`).innerHTML = look(text)
    one(`.only-${kit} .source .copy`).dataset.copy = text
  }
  dress()
}

let timer
function change(next) {
  choice = next
  draw()
  // A browser refuses an address that changes with every step of a slider.
  clearTimeout(timer)
  timer = setTimeout(() => history.replaceState(null, '', `#${link(choice)}`), 300)
}
// What the command would not take changes nothing.
const set = (given) => { try { change(choose(undefined, given, choice)) } catch {} }

for (const tile of tiles) tile.addEventListener('click', () => change(choose(tile.dataset.preset)))
for (const dot of dots) dot.addEventListener('click', () => set({ color: dot.dataset.color }))
for (const [key, chips, values] of picks) chips.forEach((chip, i) => {
  if (LETTERS[values[i]]) chip.style.fontFamily = LETTERS[values[i]]
  chip.addEventListener('click', () => set({ [key]: values[i] }))
})
line.addEventListener('input', () => set({ corners: line.value / 10 }))
for (const input of [color, hex]) input.addEventListener('input', () => set({ color: input.value }))
hex.addEventListener('blur', draw)
back.addEventListener('click', () => {
  change(choose(choice.preset))
  // The button is gone now, and the focus would go with it.
  tiles.find((tile) => tile.dataset.preset === choice.preset).focus({ preventScroll: true })
})
modes.forEach((chip, i) => chip.addEventListener('click', () => {
  mode = MODES[i]
  draw()
}))
new MutationObserver(() => {
  if (modeOfPage() === before) return
  before = mode = modeOfPage()
  draw()
}).observe(button, { attributeFilter: ['aria-pressed'] })
// A link further down the page, or one that was pasted.
addEventListener('hashchange', () => {
  const next = linked(location.hash.slice(1))
  if (!next) return
  choice = next
  draw()
  scrollTo({ top: 0 })
})
frame.addEventListener('load', dress)
draw()
