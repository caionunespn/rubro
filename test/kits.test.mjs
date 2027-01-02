// The two kits are one library: the same names, parameters, texts and colors. What has
// to be different is listed here, with the reason.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { kits, parts, withNeeds } from '../lib/registry.mjs'

const read = (kit, file) => readFileSync(new URL(`../${kits[kit].ui}/${file}`, import.meta.url), 'utf8').replaceAll('\r\n', '\n')
const native = Object.keys(kits.native.components).filter((name) => name !== 'theme')

const DIFFERENT = {
  'editable.editable': 'a phone sends each letter, so the app holds what was typed',
  'editable.Edit': 'a phone sends each letter, so the app holds what was typed',
  'sortable.sortable': 'the browser drags it',
  'sortable.Sort': 'the browser drags it',
  'sortable.SortSize': 'the browser drags it',
  'sortable.SortDrop': 'the browser drags it',
  'sortable.Sort.settle': 'the browser drags it',
  'bar_chart.BarLook': 'the browser knows its width',
  'calendar.Day.of': 'the web has no clock while it draws, so `today` asks the browser',
  'calendar.CalendarPage': 'the web has no clock while it draws, so it takes `today`',
  'candle_chart.CandleLook': 'the browser knows its width',
  'chart.ChartState': 'a phone tells how far a finger went, so the app holds where it began',
  'combo_chart.ComboLook': 'the browser knows its width',
  'heat_calendar.HeatCalendarLook': 'the browser knows its width',
  'heatmap.HeatLook': 'the browser knows its width',
  'icon.icon': 'the web takes the color of the text around it',
  'line_chart.LineLook': 'the browser knows its width',
  'radar_chart.RadarLook': 'the browser knows its width',
  'scatter_chart.ScatterLook': 'the browser knows its width',
  'select.select': 'the web has the list of the browser',
  'select.select_with': 'the web has the list of the browser',
  'select.select_sheet': 'the web has the list of the browser',
  'slider.slider': 'the browser drags it',
  'slider.Slide': 'the browser drags it',
  'slider.SliderScale': 'the browser knows its width',
  'tone.tone': 'the web takes a class instead of colors',
  'tone.ToneColors': 'the web takes a class instead of colors',
}

// `accordion(key, title, ..)`. Every component has the `v` of its own kit.
function functions(code) {
  const found = [...code.matchAll(/^pub fn ([\w.]+)(?:<[^(]*>)?\((.*)\)(?: -> [^{]+)? \{/gm)]
  return Object.fromEntries(found.map(([, name, params]) => [name, [...params.matchAll(/(?:^|, )(?:mut |move )?(\w+): /g)]
    .map(([, param]) => param).filter((param) => param !== 'v').join(', ')]))
}
const types = (code) => Object.fromEntries([...code.matchAll(/^pub (?:enum|struct) (\w+) \{([^}]*)\}/gm)].map(([, name, body]) => [name, body.replace(/\s+/g, ' ')]))

test('both kits have the same components', () => {
  // `arrows` is a script that a few of the web share.
  const web = Object.keys(kits.web.components).filter((name) => name !== 'arrows')
  assert.deepEqual(web.sort(), Object.keys(kits.native.components).sort())
})

for (const name of native) {
  test(`${name} is called the same way in both kits`, () => {
    const [here, there] = ['native', 'web'].map((kit) => ({ ...functions(read(kit, `${name}.blood`)), ...types(read(kit, `${name}.blood`)) }))
    for (const [item, shape] of Object.entries(here)) {
      if (`${name}.${item}` in DIFFERENT) assert.notEqual(there[item], shape, `${name}.${item} is the same now: take it out of the list`)
      else assert.equal(there[item], shape, `${name}.${item}`)
    }
  })
}

test('the texts for a screen reader are the same', () => {
  const texts = (kit) => native.flatMap((name) => read(kit, `${name}.blood`).match(/^const \w+: (?:str|\[str; \d+\]) = .+$/gm) ?? [])
  const web = new Set(texts('web'))
  // The slider of the web has no buttons, and Escape goes back in its `editable`.
  assert.deepEqual(texts('native').filter((line) => !web.has(line) && !/^const (?:SLIDER_|EDITABLE_UNDO)/.test(line)), [])
})

test('code that has nothing to do with a screen is the same', () => {
  const block = (kit, file, start) => {
    const code = read(kit, file)
    const at = code.search(new RegExp(`^(?:pub |priv )?${start.replace('.', '\\.')}\\b`, 'm'))
    assert.ok(at >= 0, `${start} is not in ${file} for ${kit}`)
    return code.slice(at, code.indexOf('\n\n', at)).trim()
  }
  const same = {
    'avatar.blood': ['fn initials'],
    'bar_chart.blood': ['struct BarEnds', 'fn bar_ends', 'fn bar_tops', 'fn bar_sums', 'fn bar_count', 'fn bar_ends_stack'],
    'calendar.blood': ['struct Day', 'fn day_text', 'fn month_text', 'fn Day.weekday', 'fn Day.length', 'fn Day.months', 'fn Day.order'],
    'candle_chart.blood': ['struct Candle', 'fn candle_series', 'fn Candle.whole'],
    'chart.blood': ['const GAP', 'struct Series', 'enum ChartBend', 'struct ChartPoint', 'struct ChartScale', 'fn ChartScale.of', 'fn ChartScale.steps', 'fn ChartScale.tick', 'fn ChartScale.share', 'fn chart_range', 'fn chart_number', 'fn chart_span', 'fn chart_count', 'fn chart_goal_first', 'fn chart_end', 'fn chart_picks', 'fn chart_runs', 'fn chart_trace', 'fn chart_slope', 'fn chart_side', 'fn chart_step', 'fn chart_tenth', 'fn chart_turn', 'fn ChartState.shows', 'fn ChartState.toggle', 'fn ChartState.read', 'fn chart_summary', 'fn chart_place', 'fn chart_words', 'fn chart_length', 'fn chart_fit', 'fn chart_title', 'fn chart_titles'],
    'combobox.blood': ['const ACCENTS', 'fn plain_letters', 'fn plain_letter'],
    'gauge.blood': ['struct GaugeBand', 'struct GaugeLook', 'fn gauge_share', 'fn gauge_band'],
    'heat_calendar.blood': ['fn heat_days', 'fn heat_row', 'fn heat_months', 'fn heat_short'],
    'heatmap.blood': ['fn heat_level', 'fn heat_range', 'fn heat_title', 'fn heat_value'],
    'line_chart.blood': ['enum LineFill', 'fn line_tops', 'fn line_last', 'fn line_area', 'fn line_at'],
    'pie_chart.blood': ['struct PieLook', 'fn pie_total', 'fn pie_share', 'fn pie_percent'],
    'radar_chart.blood': ['fn radar_rows', 'fn radar_line', 'fn radar_net'],
    'scatter_chart.blood': ['struct Dot', 'struct Cloud', 'fn scatter_ends', 'fn Dot.whole', 'fn Dot.round', 'fn scatter_most', 'fn scatter_dots', 'fn scatter_summary', 'fn scatter_title', 'fn scatter_order'],
    'sortable.blood': ['struct SortRow', 'fn move_row'],
    'sparkline.blood': ['struct SparkLook', 'fn spark_points', 'fn spark_line', 'fn spark_bars', 'fn spark_bar'],
    'stat.blood': ['struct StatLook', 'fn stat_percent', 'fn stat_tone'],
    'textarea.blood': ['fn text_count'],
  }
  for (const [file, starts] of Object.entries(same)) for (const start of starts) assert.equal(block('web', file, start), block('native', file, start), `${file}: ${start}`)
})

// The colors of the theme are in test/theme.test.mjs.
test('the tones are the same', () => {
  const tones = [...read('native', 'tone.blood').matchAll(/native\.rgb\(0x(\w{6})\)/g)].map(([, color]) => `#${color.toLowerCase()}`)
  assert.ok(tones.length)
  for (const color of tones) assert.ok(read('web', 'tone.css').includes(color), color)
})

// A class without a style, or one from a component that is not in `needs`, shows only in an app.
test('every class of a web component has its style in it or in what it needs', () => {
  for (const name of Object.keys(kits.web.components)) {
    if (!parts(name, 'web').includes(name)) continue
    const styles = withNeeds([name], 'web').flatMap((need) => parts(need, 'web')).filter((part) => part.endsWith('.css')).map((part) => read('web', part)).join('')
    const code = read('web', `${name}.blood`).replace(/^\s*\/\/.*$/gm, '')
    for (const [, classes] of code.matchAll(/"(rubro-[a-z-]+(?: rubro-[a-z-]+)*)[" ]/g)) {
      for (const one of classes.trim().split(' ')) assert.ok(styles.includes(`.${one}`) || code.includes(`v.el("${one}"`), `${name} uses ${one}, which has no style`)
    }
  }
})

test('both galleries have a page for every component', () => {
  const pages = (file) => [...readFileSync(new URL(`../${file}`, import.meta.url), 'utf8').matchAll(/^    Page \{ name: "(\w+)"/gm)].map(([, name]) => name)
  assert.deepEqual(pages('gallery/src/main.blood'), Object.keys(kits.native.components))
  // `arrows` is only a script, for others to use.
  assert.deepEqual(pages('web/main.blood'), Object.keys(kits.web.components).filter((name) => name !== 'arrows'))
})
