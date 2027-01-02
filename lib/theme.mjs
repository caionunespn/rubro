// The themes of Rubro: what can be chosen, and the file that it makes. The command and the
// page of themes on the site run this same code, so nothing in it needs Node.
import { apart, color, contrast, mix, parts } from './colors.mjs'

// `dark` is what the color turns into in dark mode, chosen by eye. `charts` are the seven
// colors that follow it in a chart, in light and in dark mode.
export const PRESETS = {
  rubro: {
    about: 'Red. The look of Rubro',
    color: 'C4122F', grays: 'neutral', corners: 1, titles: 'system', text: 'system', outline: 'thin',
    dark: 'D21F3C',
    charts: ['2A59AE BA8223 109DA3 8259C7 924400 689B49 9A4879', '2972D3 D9951D 40B9BA 8A5AB7 C16218 73BA5E CB5596'],
  },
  breu: {
    about: 'Black and square, with thick outlines and mono letters',
    color: '141414', grays: 'paper', corners: 0, titles: 'mono', text: 'mono', outline: 'thick',
    dark: 'F2F2F2',
    charts: ['1D5BAD 805300 279F8D 8262D1 BE804A 266E3D DC64A4', '4171C8 CB8900 02BDB3 9A72E2 A1642D 75BB47 BB7196'],
  },
  caju: {
    about: 'Orange and very round, without outlines',
    color: 'C74606', grays: 'tinted', corners: 1.8, titles: 'rounded', text: 'system', outline: 'none',
    dark: 'FF8F47',
    charts: ['3A5C98 AA8A3A 1A9E96 AD75E3 468019 B03C7E E7645B', '1275D1 926E1B 33ADA4 B68DF0 75BB47 EB76BC B2534D'],
  },
  mata: {
    about: 'Green, with serif titles',
    color: '1F6A45', grays: 'tinted', corners: 0.6, titles: 'serif', text: 'system', outline: 'thin',
    dark: '6CC495',
    charts: ['1B66C5 BA8223 129E9F 703EA9 9C5D21 992972 D6645C', '4992F5 D28F0E 018E7D 8261B1 AF661B EE75B5 C24146'],
  },
  anil: {
    about: 'Blue, with small corners',
    color: '2C47C4', grays: 'tinted', corners: 0.4, titles: 'system', text: 'system', outline: 'thin',
    dark: '4F6AE6',
    charts: ['A56D00 129E9F 9A7BED 8D4727 549A3F 9E2766 DE6C63', 'D28F0E 2BA18F B195DC A76A33 75BB47 AD4C88 FB7475'],
  },
  acai: {
    about: 'Purple and soft, without outlines',
    color: '75308F', grays: 'tinted', corners: 1.3, titles: 'system', text: 'system', outline: 'none',
    dark: 'CB95EA',
    charts: ['458EF1 BA8223 018E7D 884D10 689B49 CF6AA6 A62440', '3870D4 D28F0E 33A795 AC5C23 5DAF44 B4448A FB756C'],
  },
}

// For the colors that none of the presets has chart colors for.
const CHARTS = {
  light: ['3C52B6 80257B 971C11 005B79 734701 AD3665 196400', '95173E 6D3093 819800 813C0B 389469 196400 124CA9', '819800 2495D5 3246A9 8B80CA BF7B0F 772A88 0B9583', 'A67605 196400 009863 374A9C 802D69 4494C8 7B4200', '465EC4 035F5C A179BE 009675 8C3287 2495D5 8E2D00'],
  dark: ['7059C3 00736E B93F31 0271C2 906606 A0459A 227702', 'C19900 3EB881 227702 E1789B 996103 EF774B 09B2C7', 'D476CD 8B4EB3 42A3FD 5168BC 087736 A5A604 9E8AFA', '8B4EB3 547D17 9E8AFA A1516C 0271C2 BD8708 02736E', 'B85E23 0A8171 69B27A 2176A8 04B0D5 7059C3 DA8282'],
}

const tint = (hue, light, dark) => ({
  light: { page: color(0.974, light, hue), card: 'FFFFFF', fill: color(0.933, light * 1.3, hue), line: color(0.9, light * 1.5, hue), ink: color(0.205, light, hue), soft: color(0.487, light * 1.6, hue), danger: 'B3261E' },
  dark: { page: color(0.163, dark * 0.7, hue), card: color(0.217, dark, hue), fill: color(0.282, dark * 1.3, hue), line: color(0.312, dark * 1.5, hue), ink: color(0.967, dark * 0.3, hue), soft: color(0.735, dark, hue), danger: 'FF8A80' },
})
export const GRAYS = {
  neutral: () => ({
    light: { page: 'F6F6F7', card: 'FFFFFF', fill: 'E9E9EC', line: 'DEDEE3', ink: '17171A', soft: '5F5F68', danger: 'B3261E' },
    dark: { page: '0E0E10', card: '1A1A1D', fill: '29292E', line: '303036', ink: 'F4F4F6', soft: 'A6A6AF', danger: 'FF8A80' },
  }),
  // With a little of the main color. A gray one has none to give.
  tinted: (main) => { const [, chroma, hue] = parts(main); return chroma < 0.03 ? tint(0, 0, 0) : tint(hue, 0.011, 0.017) },
  warm: () => tint(70, 0.01, 0.01),
  cool: () => tint(250, 0.01, 0.016),
  paper: () => ({
    light: { page: 'FFFFFF', card: 'FFFFFF', fill: 'EBEBEB', line: 'D6D6D6', ink: '0F0F0F', soft: '595959', danger: 'B3261E' },
    dark: { page: '000000', card: '000000', fill: '262626', line: '3A3A3A', ink: 'F5F5F5', soft: 'A8A8A8', danger: 'FF8A80' },
  }),
}
// On the web. In Blood Native each of these is a font of the phone.
export const LETTERS = {
  system: 'system-ui, sans-serif',
  serif: 'ui-serif, "New York", "Noto Serif", Georgia, serif',
  rounded: 'ui-rounded, "Arial Rounded MT Bold", system-ui, sans-serif',
  mono: 'ui-monospace, "Roboto Mono", "Cascadia Mono", Consolas, monospace',
}
export const OUTLINES = { none: 0, thin: 1, thick: 2 }

// Each option: how it is read, and what to say when that fails.
const oneOf = (all) => [(text) => Object.keys(all).find((name) => name === text.toLowerCase()), Object.keys(all).join(', ').replace(/, (\w+)$/, ' or $1')]
const letters = [(text) => oneOf(LETTERS)[0](text) ?? (/^[\p{L}\p{N}][\p{L}\p{N} ._-]{0,60}$/u.test(text) ? text.trim() : undefined), `${oneOf(LETTERS)[1].replace(' or ', ', ')}, or the name of a font`]
const OPTIONS = {
  color: [(text) => /^#?([0-9a-f]{6})$/i.exec(text)?.[1].toUpperCase(), 'six digits, such as 0A66C2'],
  grays: oneOf(GRAYS),
  corners: [(text) => (/^\d*\.?\d+$/.test(text) && text <= 2 ? Math.round(text * 100) / 100 : undefined), 'a number from 0 to 2'],
  titles: letters,
  text: letters,
  outline: oneOf(OUTLINES),
}
export const KEYS = Object.keys(OPTIONS)

// A theme is the name of a preset and a value for each option.
const start = (preset) => ({ preset, ...Object.fromEntries(KEYS.map((key) => [key, PRESETS[preset][key]])) })

// `from` is the theme to start from when there is no name.
export function choose(name, given = {}, from = start('rubro')) {
  if (name !== undefined && !Object.hasOwn(PRESETS, name)) throw new Error(`There is no theme called "${name}". They are ${Object.keys(PRESETS).join(', ').replace(/, (\w+)$/, ' and $1')}.`)
  const choice = name === undefined ? { ...from } : start(name)
  for (const [key, text] of Object.entries(given)) {
    if (!Object.hasOwn(OPTIONS, key)) throw new Error(`A theme has no --${key}.`)
    const [read, allowed] = OPTIONS[key]
    const value = read(String(text))
    if (value === undefined) throw new Error(`--${key} cannot be "${text}". It is ${allowed}.`)
    choice[key] = value
  }
  return choice
}

export const changes = (choice) => KEYS.filter((key) => choice[key] !== PRESETS[choice.preset][key])
export const command = (choice) => ['npx rubro theme', choice.preset, ...changes(choice).map((key) => `--${key} ${/ /.test(choice[key]) ? `"${choice[key]}"` : choice[key]}`)].join(' ')

// The same choices at the end of the address of the page of themes: `#caju&corners=1`.
export const link = (choice) => `${new URLSearchParams([[choice.preset, ''], ...changes(choice).map((key) => [key, choice[key]])])}`.replace('=', '')
export function linked(text) {
  const [[name] = [], ...given] = new URLSearchParams(text)
  try { return name ? choose(name, Object.fromEntries(given)) : null } catch { return null }
}

// The color that was asked for, moved only as far as reading needs: 3 on the page and on a
// card, and 4.5 for the text on it.
function readable(wanted, { page, card }, mode) {
  let [lightness, chroma, hue] = parts(wanted)
  let accent = wanted
  while (Math.min(contrast(accent, page), contrast(accent, card)) < 3) accent = color(lightness += mode === 'dark' ? 0.01 : -0.01, chroma, hue)
  const ink = color(0.2, Math.min(chroma, 0.04), hue)
  while (contrast(accent, 'FFFFFF') < 4.5 && contrast(accent, ink) < 4.5) accent = color(lightness -= 0.01, chroma, hue)
  return [accent, contrast(accent, 'FFFFFF') >= 4.5 ? 'FFFFFF' : ink]
}

// The colors after the accent. Neighbors look different, and so do the first four from each
// other, also to people who do not see red or green well. The rest never repeat the accent.
function chartColors(accent, mode) {
  const at = mode === 'dark' ? 1 : 0
  const own = Object.values(PRESETS).find((preset) => [preset.color, preset.dark][at] === accent)
  const all = [...(own ? [own] : Object.values(PRESETS)).map((preset) => preset.charts[at]), ...CHARTS[mode]].map((list) => list.split(' '))
  const fits = (list) => list.every((c, i) => { const [everyone, some] = apart(accent, c); return i < 3 ? everyone >= 15 && some >= 8 : everyone >= 10 })
  return all.find(fits) ?? all[0]
}

// The colors of a theme, for each mode.
const MODES = ['light', 'dark']
const asked = ({ color }, mode) => (mode === 'dark' && Object.values(PRESETS).find((preset) => preset.color === color)?.dark) || color
export function solve(choice) {
  const grays = GRAYS[choice.grays](choice.color)
  return Object.fromEntries(MODES.map((mode) => {
    const [accent, on_accent] = readable(asked(choice, mode), grays[mode], mode)
    return [mode, finish({ accent, on_accent, ...grays[mode] }, choice.outline, mode)]
  }))
}
// The modes where the color that was asked for is hard to read, so the theme has another.
export const moved = (choice, colors) => MODES.filter((mode) => colors[mode].accent !== asked(choice, mode))
function finish(colors, outline, mode) {
  const thick = outline === 'thick'
  return { ...colors, rim: thick ? colors.ink : mix(colors.soft, colors.card, 0.25), edge: thick ? colors.ink : colors.line, chart: chartColors(colors.accent, mode) }
}

// What goes in the file besides colors. On the web the system is the font of the page, but
// titles sit inside the text, so there they have to name it.
const nativeFont = (font) => Object.hasOwn(LETTERS, font) ? `.${font[0].toUpperCase()}${font.slice(1)}` : `v.font("${font}")`
const webFont = (font, alone) => font === 'system' && alone ? 'inherit' : LETTERS[font] ?? `"${font}", ${LETTERS.system}`

// The file of a theme: the one that Rubro ships, with other values.
function write(shipped, kit, colors, { corners, titles, text, outline }) {
  if (kit === 'web') {
    const value = (name, to) => { shipped = shipped.replace(new RegExp(`(^  --rubro-${name}: ).+;`, 'm'), (_, start) => `${start}${to};`) }
    const both = (name, light, dark) => value(name, `light-dark(#${light.toLowerCase()}, #${dark.toLowerCase()})`)
    for (const [key, light] of Object.entries(colors.light)) if (key !== 'chart') both(key.replace('_', '-'), light, colors.dark[key])
    colors.light.chart.forEach((light, i) => both(`chart-${i + 2}`, light, colors.dark.chart[i]))
    value('edge-width', `${OUTLINES[outline]}px`)
    value('round', corners)
    value('title-font', webFont(titles, text === 'system'))
    value('text-font', webFont(text, true))
    return shipped
  }
  for (const mode of MODES) {
    shipped = shipped.replace(new RegExp(`(?<=^pub const ${mode.toUpperCase()}: Theme = Theme \\{)[^}]+`, 'm'), (body) => {
      const next = [...colors[mode].chart]
      return body
        .replace(/(\w+): native\.rgb\(0x\w{6}\)/g, (_, key) => `${key}: native.rgb(0x${colors[mode][key]})`)
        .replace(/chart: \[[^\]]+\]/, (list) => list.replace(/0x\w{6}/g, () => `0x${next.shift()}`))
        .replace(/edge_width: [\d.]+/, `edge_width: ${OUTLINES[outline]}.0`)
        .replace(/round: [\d.]+/, `round: ${Number.isInteger(corners) ? `${corners}.0` : corners}`)
    })
  }
  return shipped.replace(/(?<=^pub fn (title|text)_font<.+ )\{[^}]+\}/gm, (_, which) => `{ ${nativeFont(which === 'title' ? titles : text)} }`)
}

// Not for security: it only tells whether the file is still the one that the command made.
// The name of the app is not part of it.
function mark(body) {
  let sum = 0xcbf29ce484222325n
  for (const byte of new TextEncoder().encode(body.replace(/^namespace .+$/m, '').trim())) sum = BigInt.asUintN(64, (sum ^ BigInt(byte)) * 0x100000001b3n)
  return sum.toString(16).padStart(16, '0')
}
const NOTE = /^(?:\/\/|\/\*) Made by `npx rubro theme([^`]*)`.*\n.* (\w{16})(?: \*\/)?\n+/m

export function fill(shipped, kit, choice) {
  const body = write(shipped, kit, solve(choice), choice)
  if (choice.preset === 'rubro' && !changes(choice).length) return body
  const note = [`Made by \`${command(choice)}\`. Run it again with other choices, or`, `change the file by hand. Rubro sees that you did by this code: ${mark(body)}`]
  return kit === 'web' ? `/* ${note.join('\n   ')} */\n${body}` : body.replace(/^namespace .+\n\n/, (start) => `${start}// ${note.join('\n// ')}\n\n`)
}

// The choices that a file was made with, and whether it was changed by hand since. A file
// that the command did not make has none.
export function chosen(text) {
  const note = NOTE.exec(text)
  if (!note) return null
  const [name, ...rest] = [...note[1].matchAll(/"([^"]*)"|(\S+)/g)].map(([, quoted, word]) => quoted ?? word)
  try {
    const given = Object.fromEntries(rest.flatMap((word, i) => (i % 2 ? [] : [[word.replace(/^--/, ''), rest[i + 1] ?? '']])))
    return { choice: choose(name, given), changed: mark(text.replace(NOTE, '')) !== note[2] }
  } catch {
    return null
  }
}

// A theme from before 0.2 has nine colors for each mode and nothing else.
const OLD = ['accent', 'on_accent', 'page', 'card', 'fill', 'line', 'ink', 'soft', 'danger']
export const isOld = (text, kit) => !(kit === 'web' ? text.includes('--rubro-round:') : /^ +round:/m.test(text))
export function oldColors(text, kit) {
  const colors = { light: {}, dark: {} }
  for (const key of OLD) {
    const pair = kit === 'web'
      ? new RegExp(`--rubro-${key.replace('_', '-')}: light-dark\\(#(\\w{6}), #(\\w{6})\\);`).exec(text)?.slice(1)
      : ['LIGHT', 'DARK'].map((mode) => new RegExp(`const ${mode}: Theme = Theme \\{[^}]*\\b${key}: native\\.rgb\\(0x(\\w{6})\\)`).exec(text)?.[1])
    if (!pair?.[0] || !pair[1]) return null
    colors.light[key] = pair[0].toUpperCase()
    colors.dark[key] = pair[1].toUpperCase()
  }
  return colors
}
// The same colors in the file of this version.
export const renew = (shipped, kit, colors) => write(shipped, kit, { light: finish(colors.light, 'thin', 'light'), dark: finish(colors.dark, 'thin', 'dark') }, choose('rubro'))
