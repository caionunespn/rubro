// What the themes need to know about colors. A color is six digits, such as C4122F.

// Light as it adds up, from 0 to 1, for red, green and blue.
const channels = (c) => [0, 2, 4].map((i) => {
  const x = parseInt(c.slice(i, i + 2), 16) / 255
  return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4
})
const hex = (rgb) => rgb.map((x) => {
  const y = Math.min(1, Math.max(0, x))
  return Math.round(255 * (y <= 0.0031308 ? 12.92 * y : 1.055 * y ** (1 / 2.4) - 0.055)).toString(16).padStart(2, '0')
}).join('').toUpperCase()

// How far apart two colors are for reading, as WCAG counts it: from 1 to 21.
export function contrast(a, b) {
  const [x, y] = [a, b].map((c) => { const [red, green, blue] = channels(c); return 0.2126 * red + 0.7152 * green + 0.0722 * blue + 0.05 })
  return Math.max(x, y) / Math.min(x, y)
}

// OKLab, where the same distance looks like the same difference.
function lab([r, g, b]) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s]
}
// Its lightness, its chroma and its hue.
export function parts(c) {
  const [lightness, a, b] = lab(channels(c))
  return [lightness, Math.hypot(a, b), (Math.atan2(b, a) * 180 / Math.PI + 360) % 360]
}
// The strongest color of this lightness and hue, up to `chroma`, that a screen can show.
export function color(lightness, chroma, hue) {
  for (let c = chroma; ; c = Math.max(0, c - 0.004)) {
    const a = c * Math.cos(hue * Math.PI / 180)
    const b = c * Math.sin(hue * Math.PI / 180)
    const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
    const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
    const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
    const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s]
    if (c === 0 || rgb.every((x) => x > -0.002 && x < 1.002)) return hex(rgb)
  }
}
// The same as `native.Color.mix`.
export const mix = (a, b, share) => [0, 2, 4].map((i) => {
  const [x, y] = [a, b].map((c) => parseInt(c.slice(i, i + 2), 16))
  return Math.floor(x + (y - x) * share + 0.5).toString(16).padStart(2, '0')
}).join('').toUpperCase()

// What the eyes of people who do not see red or green well make of a color, from
// Machado, Oliveira and Fernandes, 2009.
const EYES = [
  [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
]
const seen = new Map()
function looks(c) {
  if (!seen.has(c)) {
    const rgb = channels(c)
    seen.set(c, [lab(rgb), ...EYES.map((eye) => lab(eye.map((row) => Math.min(1, Math.max(0, row.reduce((sum, x, i) => sum + x * rgb[i], 0))))))])
  }
  return seen.get(c)
}
// How different two colors look: to everyone, and to the eyes above.
export function apart(a, b) {
  const [all, ...others] = looks(a).map((x, i) => 100 * Math.hypot(...x.map((value, j) => value - looks(b)[i][j])))
  return [all, Math.min(...others)]
}
