// Writes the whole site to site/dist. This script collects the texts, the examples,
// the parameters of each component and what the command prints, and site/app, a program
// with blood-web, draws the pages from them. `--no-demo` keeps the last live demos.
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { run } from '../lib/cli.mjs'
import { kits, parts, withNeeds } from '../lib/registry.mjs'
import { GRAYS, LETTERS, OUTLINES, PRESETS, choose, command, fill, link } from '../lib/theme.mjs'
import { items, list } from '../scripts/shadcn.mjs'
import { buildWeb } from '../scripts/web.mjs'
import { calls, escape, highlight, highlightCommand, highlightDiff, members, publicItems } from './blood.mjs'
import { site } from './config.mjs'
import { meanings, notes } from './content/components.mjs'
import { pages as en } from './content/en.mjs'
import { portuguese } from './content/portuguese.mjs'
import { pages as pt } from './content/pt.mjs'
import { ui } from './content/ui.mjs'
import { webMeanings, webNotes } from './content/web.mjs'

const at = (path) => fileURLToPath(new URL(path, import.meta.url))
const read = (path) => readFileSync(at(path), 'utf8').replaceAll('\r\n', '\n')
const warn = (text) => console.warn(`note: ${text}`)
const dist = at('dist')
const base = new URL(site.url).pathname
const { version } = JSON.parse(read('../package.json'))

// A file of a kit without anything to show, such as the script `arrows.js`, has no page.
const demos = {
  native: new Set([...read('../gallery/src/main.blood').matchAll(/Page \{ name: "(\w+)"/g)].map((match) => match[1])),
  web: new Set([...read('../web/main.blood').matchAll(/Page \{ name: "(\w+)"/g)].map((match) => match[1])),
}
const KITS = ['native', 'web']
const has = (kit, name) => Object.hasOwn(kits[kit].components, name) && demos[kit].has(name)
const ready = [...new Set([...demos.native, ...demos.web])].sort()
const colors = ['theme', 'tone']
const count = (names) => names.filter((name) => !colors.includes(name)).length
const shown = (name) => (name[0].toUpperCase() + name.slice(1)).replaceAll('_', ' ')
const aboutOf = (name) => (kits.native.components[name] ?? kits.web.components[name]).about
const groupOf = (name) => (kits.native.components[name] ?? kits.web.components[name]).group ?? ''
const uiReady = ready.filter((name) => !groupOf(name))
const chartReady = ready.filter((name) => groupOf(name) === 'charts')
const ordered = [...uiReady, ...chartReady]
const sourceOf = (kit, file) => read(`../${kits[kit].ui}/${file}`).trimEnd()
const exampleOf = (kit, name) => read(`examples/${kit === 'web' ? 'web/' : ''}${name}.blood`).trimEnd()

// Every state of the native components, from gallery/stories. Rubrica makes the catalog, and
// its repository is beside this one.
function buildStories() {
  const rubrica = join(process.env.RUBRICA ?? at('../../rubrica'), 'bin/rubrica.mjs')
  if (!existsSync(rubrica)) throw new Error('The catalog needs Rubrica, https://rubrica-ui.pages.dev/. Set RUBRICA to its folder.')
  rmSync(join(dist, 'stories'), { recursive: true, force: true })
  execFileSync(process.execPath, [rubrica, 'build', at('../gallery'), '--out', join(dist, 'stories')], { stdio: 'inherit' })
  const file = join(dist, 'stories/index.html')
  const [title, description] = ['Catalog · Rubro', 'Every state of the Blood Native components of Rubro, with values to change.']
  const properties = { title, description, image: `${site.url}social/catalog.png`, url: `${site.url}stories/`, type: 'website', site_name: 'Rubro', 'image:width': 1200, 'image:height': 630, 'image:alt': description }
  const text = readFileSync(file, 'utf8')
  if (!/<title>.*?<\/title>/.test(text)) throw new Error('The catalog has no title. Update Rubrica.')
  writeFileSync(file, text.replace(/<title>.*?<\/title>/, () => `<title>${title}</title>
<meta name="description" content="${description}">
<meta name="twitter:card" content="summary_large_image">
${Object.entries(properties).map(([name, value]) => `<meta property="og:${name}" content="${value}">`).join('\n')}`))
}

// Both demos are the galleries. They follow the mode of the page they are in.
async function buildDemos() {
  for (const folder of ['demo', 'demo-web']) rmSync(join(dist, folder), { recursive: true, force: true })
  execFileSync(process.execPath, [at('../gallery/node_modules/blood-native/bin/blood-native.mjs'), 'export', join(dist, 'demo'), '--project', at('../gallery')], { stdio: 'inherit' })
  await buildWeb(join(dist, 'demo-web'))
  const follow = '<script>try { const theme = parent.document.documentElement.dataset.theme; if (theme) document.documentElement.dataset.theme = theme } catch {}</script>'
  const looks = { demo: 'html, body { background: transparent } .bn-scroll { scrollbar-width: none }', 'demo-web': 'html { scrollbar-width: none }' }
  for (const [folder, look] of Object.entries(looks)) {
    const page = join(dist, folder, 'index.html')
    const html = readFileSync(page, 'utf8')
    if (!html.includes('</head>')) throw new Error(`The page of ${folder} has no </head>, so it cannot follow the mode of the site.`)
    writeFileSync(page, html.replace('</head>', `${follow}\n<style>${look}</style>\n</head>`))
  }
}
if (!process.argv.includes('--no-demo') || !existsSync(join(dist, 'demo/app.wasm')) || !existsSync(join(dist, 'demo-web/app.wasm'))) await buildDemos()
if (!process.argv.includes('--no-demo') || !existsSync(join(dist, 'stories/index.html'))) buildStories()
for (const entry of readdirSync(dist)) if (!entry.startsWith('demo') && entry !== 'stories') rmSync(join(dist, entry), { recursive: true, force: true })

// The default colors, from theme.blood. test/kits.test.mjs checks that theme.css has the same.
const themes = Object.fromEntries(['LIGHT', 'DARK'].map((mode) => {
  const body = new RegExp(`const ${mode}: Theme = Theme \\{([^}]+)\\}`).exec(sourceOf('native', 'theme.blood'))[1]
  return [mode, Object.fromEntries([...body.matchAll(/(\w+): native\.rgb\(0x([0-9A-F]{6})\)/gi)].map(([, name, hex]) => [name, `#${hex.toUpperCase()}`]))]
}))

// What theme.css has. The colors of a chart are a list, and its first one stands for it.
const properties = [...sourceOf('web', 'theme.css').matchAll(/^  --rubro-([\w-]+):/gm)].map(([, name]) => name).filter((name) => !/^chart-[3-9]$/.test(name))

// How an app names blood-web: the same way as the gallery, so at the commit that was tested.
const dep = /deps: \[(Dep \{.+\})\]/.exec(read('../web/package.blood'))[1]
const webDep = {
  rev: /rev: "(\w+)"/.exec(dep)[1],
  manifest: `Package {\n    name: "app"\n    src: "src"\n    entry: "app.bw_call"\n    deps: [\n        ${dep}\n    ]\n    ffi: Ffi { symbols: ["bw_call"] }\n}`,
}

// What the command really prints, from a real app in a temporary folder.
const APPS = {
  native: {
    files: { 'package.json': '{}', 'src/package.blood': 'Package {\n    name: "app"\n}\n' },
    folder: 'src/ui',
    theme: ['theme.blood', themes.LIGHT.accent.replace('#', '0x'), '0x1F4FD8'],
    card: ['card.blood', 'radius: 16.0', 'radius: 24.0'],
  },
  web: {
    files: { 'package.blood': webDep.manifest },
    folder: 'src/ui',
    theme: ['theme.css', themes.LIGHT.accent.toLowerCase(), '#1f4fd8'],
    card: ['card.css', 'calc(16px * var(--rubro-round))', 'calc(24px * var(--rubro-round))'],
  },
}
function transcripts({ files, folder, theme, card }) {
  const root = mkdtempSync(join(tmpdir(), 'rubro-site-'))
  const rubro = (...args) => {
    const lines = []
    run([...args, '--project', root], (line) => lines.push(line), (line) => lines.push(line))
    return lines.join('\n').trimEnd()
  }
  const change = ([file, from, to]) => {
    const path = join(root, folder, file)
    const text = readFileSync(path, 'utf8')
    if (!text.includes(from)) throw new Error(`${file} has no "${from}" to change for the example.`)
    writeFileSync(path, text.replace(from, to))
  }
  try {
    mkdirSync(join(root, 'src'))
    for (const [file, text] of Object.entries(files)) writeFileSync(join(root, file), text)
    const out = { add: rubro('add', 'card', 'chip'), again: rubro('add', 'card') }
    change(theme)
    out.theme = rubro('diff', 'theme')
    change(card)
    out.blocked = rubro('add', 'card')
    out.diff = rubro('diff')
    out.force = rubro('add', 'card', '--force')
    return out
  } finally {
    rmSync(root, { recursive: true, force: true, maxRetries: 3 })
  }
}
const cli = { native: transcripts(APPS.native), web: transcripts(APPS.web) }

const mark = JSON.parse(read('src/brand/mark.json'))
const wordmark = `<svg class="wordmark" viewBox="${mark.word.box.join(' ')}" role="img" aria-label="Rubro"><path d="${mark.word.letters}${mark.word.ring}"/><path class="level" d="${mark.word.level}"/></svg>`
// The symbol at the end of a page. It fills when it comes into view.
const signature = `<svg class="signature" viewBox="0 0 100 100" aria-hidden="true"><path d="${mark.ring}"/><path class="level" d="${mark.level}"/></svg>`
const sun = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path class="half" d="M12 4a8 8 0 0 1 0 16z"/></svg>'

const missing = new Set()
function translate(lang, text) {
  if (lang === 'en') return escape(text)
  if (portuguese[text]) return escape(portuguese[text])
  missing.add(text)
  return `<span lang="en">${escape(text)}</span>`
}
const prose = (html) => html.replace(/`([^`]+)`/g, '<code>$1</code>')
const slug = (text) => text.replace(/<[^>]+>/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&\w+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
// Short code such as --force must not break at its hyphens.
const whole = (html) => html.replace(/<code>([^<]{1,22})<\/code>/g, '<code class="whole">$1</code>')
const withIds = (html) => whole(html).replace(/<h([23])>(.*?)<\/h\1>/g, (_, level, text) => `<h${level} id="${slug(text)}">${text}</h${level}>`)

// The texts of a page are HTML with other things between them, which site/app draws.
// Until `blocksOf` takes them apart, each of those is JSON between two marks.
const MARK = '\u0001'
const KIT = '\u0002'
const put = (kind, value) => `${MARK}${JSON.stringify({ [kind]: { 0: value } })}${MARK}`
const only = (kit, html) => `${KIT}${kit}${KIT}${html}${KIT}${KIT}`

function blocksOf(html) {
  const blocks = []
  html.split(KIT).forEach((part, i, all) => {
    if (i % 2) return
    const kit = i ? all[i - 1] : ''
    if (kit && /<h2/.test(part)) throw new Error('A heading of the contents is about one kit only, so its link would lead nowhere for the other.')
    part.split(MARK).forEach((piece, j) => {
      if (j % 2) blocks.push({ kit, kind: piece === 'Listing' ? piece : JSON.parse(piece) })
      else if (piece.trim()) blocks.push({ kit, kind: { Html: { 0: withIds(piece.trim()) } } })
    })
  })
  return blocks
}

const code = (file, text, { wrap = false, lines = '' } = {}) => ({ file, text, html: file.endsWith('.blood') ? highlight(text) : escape(text), wrap, lines })
const toRun = (text) => ({ ...code('', text), html: highlightCommand(text) })
const palette = (t) => `<div class="scroll" tabindex="0" role="group" aria-label="${t.palette}"><table class="palette"><thead><tr><th scope="col">${t.name}</th><th scope="col">${t.light}</th><th scope="col">${t.dark}</th></tr></thead><tbody>${Object.keys(themes.LIGHT).map((key) => `<tr><th scope="row"><code>${key}</code></th>${['LIGHT', 'DARK'].map((mode) => `<td><i style="background:${themes[mode][key]}"></i><code>${themes[mode][key]}</code></td>`).join('')}</tr>`).join('')}</tbody></table></div>`

function helpers(lang) {
  const t = ui[lang]
  const home = `${base}${lang === 'pt' ? 'pt/' : ''}`
  const a = (url, label) => `<a href="${url}">${label}</a>`
  return {
    t, home, catalog: `${base}stories/`, version, cli, only, a, repoUrl: site.repo,
    palette: palette(t),
    platforms: { en, pt }[lang].platforms,
    count: count(ready),
    counts: Object.fromEntries(KITS.map((kit) => [kit, count(ready.filter((name) => has(kit, name)))])),
    link: (path, label) => a(`${home}${path}`, label),
    rev: webDep.rev, manifest: webDep.manifest,
    repo: (path, label) => a(`${site.repo}${path}`, label),
    native: a(site.bloodNative, 'Blood Native'),
    web: a(site.bloodWeb, 'blood-web'),
    cmd: (text) => put('Command', toRun(text)),
    // A theme as a command, and a link that puts it in the tool at the top of the page.
    theme: (name, given) => {
      const choice = choose(name, given)
      return `${put('Command', toRun(command(choice)))}<p><a href="#${escape(link(choice))}">${ui[lang].tryIt}</a></p>`
    },
    run: (command, out, kind) => put('Output', `<span class="do">npx ${escape(command)}</span>\n${kind === 'diff' ? highlightDiff(out) : escape(out)}`),
    code: (text, file = 'src/main.blood', wrap = false) => put('Code', code(file, text, { wrap })),
    note: (title, html) => put('Note', { title, html }),
    table: (rows, heads) => put('Table', { id: '', heads, rows: rows.map((row) => row.map(whole)) }),
    example: exampleOf,
    part: (kit, name, from) => {
      const text = exampleOf(kit, name)
      const start = text.indexOf(from)
      if (start < 0) throw new Error(`The ${kit} example of ${name} has no "${from}".`)
      return text.slice(start, text.indexOf('\n}', start) + 2)
    },
    tree: (files) => `<ul class="tree"><li>src/<ul><li>main.blood</li><li>ui/<ul>${files.map((file) => `<li><ins>${file}</ins></li>`).join('')}</ul></li></ul></li></ul>`,
  }
}

// What a search engine reads about a page: the project on the home page, the way to it on the others.
function facts(lang, path, title, description) {
  const t = ui[lang]
  const person = { '@type': 'Person', name: 'Caio Nunes' }
  const home = `${site.url}${t.path}`
  const address = `${home}${path && `${path}/`}`
  const way = [['Rubro', home], ...(path.startsWith('components/') ? [[t.components, `${home}components/`]] : []), [title, address]]
  const graph = path ? [
    { '@type': 'TechArticle', headline: title, description, url: address, inLanguage: t.lang, author: person, image: `${site.url}${card(lang, path)}` },
    { '@type': 'BreadcrumbList', itemListElement: way.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ] : [
    { '@type': 'WebSite', name: 'Rubro', url: home, description, inLanguage: t.lang, author: person },
    { '@type': 'SoftwareSourceCode', name: 'Rubro', url: home, description, programmingLanguage: 'Blood', runtimePlatform: ['Blood Native', 'blood-web'], license: 'https://spdx.org/licenses/MIT-0.html', author: person, codeRepository: site.repo, sameAs: site.x },
  ]
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')
}
const card = (lang, path) => (path.startsWith('components/') ? `social/${lang}-${path.slice(11)}.png` : `social-${lang}.png`)

const guides = ['introduction', 'installation', 'usage', 'theming']
const paths = [...guides, 'components', ...ordered.map((name) => `components/${name}`), 'contributing', 'changelog']
function groups(t) {
  const item = (path, label = t[path]) => ({ path, label })
  return [
    { title: t.start, items: guides.map((path) => item(path)) },
    { title: t.components, items: [item('components', t.all), ...uiReady.map((name) => item(`components/${name}`, shown(name)))] },
    { title: t.charts, items: chartReady.map((name) => item(`components/${name}`, shown(name))) },
    { title: t.project, items: [item('contributing'), item('changelog')] },
  ]
}

function pageOf(lang, path, { title, name = title, description, lead = '', html, demo = '' }) {
  const blocks = blocksOf(html)
  const places = blocks.flatMap(({ kind }) => [...(kind.Html?.[0] ?? '').matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)].map(([, id, text]) => ({ id, html: text })))
  return { path, title: `${title} · Rubro`, name, description, lead, card: card(lang, path), facts: facts(lang, path, name, description), demo, places, blocks }
}

// One public name of a component. The tables of the two kits differ in their ids.
function reference(lang, kit, item) {
  const t = ui[lang]
  const { kind, name, rows } = members(item.code)
  const id = `${kit === 'web' ? 'api-web' : 'api'}-${name}`
  const base = name.replace(/_with$/, '')
  const say = (...keys) => {
    for (const key of keys) for (const texts of kit === 'web' ? [webMeanings, meanings] : [meanings]) if (texts[key]) return texts[key][lang === 'pt' ? 1 : 0]
    warn(`site/content has no meaning for ${keys[0]} (${kit}).`)
    return ''
  }
  const typed = kind !== 'enum'
  const heads = [{ fn: t.parameter, enum: t.value, struct: t.field }[kind], ...(typed ? [t.type] : []), t.meaning]
  const cells = rows.map((row) => [`<code>${escape(row.name)}</code>`, ...(typed ? [`<code>${escape(row.type)}</code>`] : []), say(`${name}.${row.name}`, `${base}.${row.name}`, row.name)])
  return `<h3 id="${id}"><code>${name}</code></h3>
${kind === 'const' ? `<p>${say(name)}</p>` : item.text.map((text) => `<p>${prose(translate(lang, text))}</p>`).join('')}
${rows.length ? put('Table', { id, heads, rows: cells }) : ''}`
}

function componentPage(lang, name) {
  const t = ui[lang]
  const h = helpers(lang)
  const each = (write) => KITS.map((kit) => only(kit, write(kit))).join('')
  const note = (kit) => (kit === 'web' ? webNotes : notes)[name]?.[lang]
  for (const kit of KITS) if (!note(kit)) warn(`${name} has no text in site/content (${kit}, ${lang}).`)
  const names = (files) => files.map((file) => `<code>${file}</code>`).join(', ')
  const installed = (kit) => {
    const { needs } = kits[kit].components[name]
    const files = withNeeds([name], kit).flatMap((each) => parts(each, kit))
    const styles = files.filter((file) => file.endsWith('.css'))
    const scripts = files.filter((file) => file.endsWith('.js'))
    return `${needs.length ? `<p>${t.alsoCopies} ${needs.map((need) => (ready.includes(need) ? h.link(`components/${need}/`, `<code>${need}</code>`) : `<code>${need}</code>`)).join(', ')} ${t.alsoCopiesEnd}</p>` : ''}
${kit === 'web' ? `<p>${t.loads} ${names(styles)}.${scripts.length ? ` ${t.loadsScripts} ${names(scripts)}.` : ''} ${h.link(`installation/#${slug(t.loading)}`, t.loadsHow)}</p>` : ''}`
  }
  const usage = (kit) => {
    const text = exampleOf(kit, name)
    const short = calls(text, name) || (name === 'chart' ? 'rubro.Series { name: "2026", values: [12.0, rubro.GAP, 18.0] }' : kit === 'web' ? 'main { background: var(--rubro-page); color: var(--rubro-ink); }' : `let t = rubro.${name}(v.env.dark)`)
    return `<p>${(note(kit)?.use ?? '').replaceAll('{root}', h.home)}</p>
${h.code(short, calls(text, name) || kit === 'native' ? undefined : 'src/app.css', true)}
${kit === 'native' ? `<p>${h.a(`${base}stories/?story=${groupOf(name) ? `${groupOf(name)}/${name}` : name}`, t.states)} ${t.statesNote}</p>` : ''}
<h3 id="example-${kit}">${t.example}</h3><p>${t.exampleNote}</p>${h.code(text)}`
  }
  const api = (kit) => {
    if (name === 'theme' && kit === 'web') return `<h3 id="api-web-theme">${t.properties}</h3>${put('Table', { id: 'api-web-theme', heads: [t.property, t.meaning], rows: properties.map((name) => [`<code>--rubro-${name}</code>`, (webMeanings[`Theme.${name}`] ?? meanings[`Theme.${name.replace('-', '_')}`])[lang === 'pt' ? 1 : 0]]) })}`
    return publicItems(sourceOf(kit, `${name}.blood`)).map((item) => reference(lang, kit, item)).join('\n')
  }
  const sources = (kit) => `<p>${kit === 'web' ? t.sourceWeb : t.sourceNote}</p>${parts(name, kit).map((part) => {
    const file = part.includes('.') ? part : `${part}.blood`
    const text = sourceOf(kit, file)
    return put('Source', code(`src/ui/${file}`, text, { lines: `${text.split('\n').length} ${t.lines}` }))
  }).join('')}`
  const words = translate(lang, aboutOf(name))
  return pageOf(lang, `components/${name}`, {
    title: `${shown(name)} ${t.component}`,
    name: shown(name),
    description: `${words}. ${t.tagline}.`,
    lead: `${words}.`,
    demo: name,
    html: `
<h2>${t.installation}</h2>
${h.cmd(`npx rubro add ${name}`)}
${each(installed)}
<h2>${t.usage}</h2>
${each(usage)}
<h2>${t.api}</h2>
${each(api)}
${name === 'theme' ? `<h3>${t.palette}</h3>${h.palette}` : ''}
<h2>${t.access}</h2>
${each((kit) => `<ul>${(note(kit)?.access ?? []).map((line) => `<li>${line.replaceAll('{root}', h.home)}</li>`).join('')}</ul>`)}
<h2>${t.source}</h2>
${each(sources)}`,
  })
}

// The components that the last version in CHANGELOG.md names as new.
const latest = read('../CHANGELOG.md').split(/^## /m)[1]
const fresh = new Set([...(latest.match(/^- New components?:.*$/gm) ?? []).join().matchAll(/`(\w+)`/g)].map((match) => match[1]))

function changelog(lang) {
  const say = (text) => prose(translate(lang, text))
  return read('../CHANGELOG.md').split(/^## /m).slice(1).map((part) => {
    const [head, ...lines] = part.trim().split('\n')
    const [, number, state] = /^(\S+)(?: \((.+)\))?/.exec(head)
    return `<h2>${number}${state ? ` (${say(state)})` : ''}</h2><ul>${lines.filter((line) => line.startsWith('- ')).map((line) => `<li>${say(line.slice(2))}</li>`).join('')}</ul>`
  }).join('\n')
}

// The start of a file with notes in the margin, at lines found in the real file.
function sheet(kit, file, until, marks, texts) {
  const source = sourceOf(kit, file)
  const left = [...marks]
  const rows = []
  for (const line of source.slice(0, source.indexOf('\n}\n', source.indexOf(until)) + 2).split('\n')) {
    const i = left.findIndex((pattern) => pattern?.test(line))
    if (i >= 0) {
      rows.push({ note: texts[i], lines: [line] })
      left[i] = null
    } else if (rows.length && !rows.at(-1).note) rows.at(-1).lines.push(line)
    else rows.push({ note: '', lines: [line] })
  }
  if (left.some(Boolean)) throw new Error(`${file} changed: the notes on the home page no longer find their lines.`)
  return { kit, file: `src/ui/${file}`, rows: rows.map(({ note, lines }) => ({ note, html: code(file, lines.join('\n')).html })) }
}

// The home page shows a few components, one of each sort. The page of components has them all.
const HOME = ['button', 'calendar', 'chip', 'field', 'line_chart', 'menu', 'sheet', 'slider']

function homeOf(lang, page) {
  return {
    title: page.title, description: page.description, facts: facts(lang, '', page.title, page.description), card: card(lang, ''),
    h1: page.h1, lead: page.lead, pick: page.pick, picks: HOME.map((name) => ({ path: name, label: shown(name) })), start: 'chip',
    read: page.read, first: page.first,
    list_title: page.list.title, list_more: page.list.more, list_all: page.list.all,
    file_title: page.file.title, file_text: whole(page.file.text),
    sheets: [
      sheet('native', 'card.blood', 'pub fn card<', [/^namespace /, /radius: 16\.0/, /theme\(v\.env\.dark\)/], page.file.notes.native),
      sheet('web', 'card.css', '.rubro-card {', [/border-radius: calc\(16px/, /^  color: var/], page.file.notes.web),
    ],
    keep_title: page.keep.title, keep_text: whole(page.keep.text), keep_caption: page.keep.caption,
    keep_outputs: ['native', 'web'].map((kit) => ({ kit, html: `<span class="do">npx rubro diff theme</span>\n${highlightDiff(cli[kit].theme)}` })),
    tried_title: page.tried.title, tried_text: page.tried.text,
    tried: page.tried.rows.map(([place, native, web]) => ({ place, native, web, native_ok: !native.startsWith('N'), web_ok: !web.startsWith('N') })),
  }
}

// What the page of themes draws and gives to its script. The command makes the same files.
const DOTS = ['C4122F', 'C74606', '946000', '1F6A45', '00707A', '0A66C2', '2C47C4', '75308F', 'B3246B', '141414']
const shipped = { native: sourceOf('native', 'theme.blood') + '\n', web: sourceOf('web', 'theme.css') + '\n' }
function themesOf(lang, { tool }) {
  const t = ui[lang]
  const first = choose('rubro')
  const letters = Object.entries(tool.letters)
  const kinds = { color: DOTS.map((dot, i) => [dot, tool.colors[i]]), grays: Object.entries(tool.grays), corners: [], titles: letters, text: letters, outline: Object.entries(tool.outlines) }
  for (const [key, all] of [['grays', GRAYS], ['letters', LETTERS], ['outlines', OUTLINES], ['about', PRESETS]]) if (Object.keys(tool[key]).join() !== Object.keys(all).join()) throw new Error(`The names of ${key} in site/content/${lang}.mjs are not those of lib/theme.mjs.`)
  return {
    presets: tool.presets, other: tool.other, hex: tool.hex, command: toRun(command(first)), link: tool.link, back: tool.back, view: tool.view, caption: tool.caption,
    tiles: Object.entries(tool.about).map(([name, [title, about]]) => ({
      name, title, about,
      look: fill(shipped.web, 'web', choose(name)).match(/--rubro-(?:page|card|fill|ink|accent|edge|edge-width|round|title-font): [^;]+;/g).join(' '),
    })),
    choices: Object.entries(kinds).map(([key, all]) => ({ key, label: tool.names[key], picks: all.map(([value, label]) => ({ value, label, on: value === first[key] })) })),
    modes: ['light', 'dark'].map((value) => ({ value, label: t[value], on: value === 'light' })),
    files: KITS.map((kit) => ({ kit, kind: { Source: { 0: code(`src/ui/${kit === 'web' ? 'theme.css' : 'theme.blood'}`, shipped[kit], { lines: tool.file }) } } })),
    given: JSON.stringify({
      files: shipped,
      words: { names: Object.fromEntries(Object.entries(tool.about).map(([name, [title]]) => [name, title])), square: tool.square, back: tool.back, moved: tool.moved, rounded: tool.rounded },
    }).replaceAll('<', '\\u003c'),
  }
}

const languages = [['en', en], ['pt', pt]].map(([lang, pages]) => {
  const t = ui[lang]
  const other = ui[t.other]
  const h = helpers(lang)
  const guide = (path) => pageOf(lang, path, { ...pages[path](h) })
  return {
    words: {
      lang: t.lang, locale: t.locale, other_lang: other.lang, other_locale: other.locale, other_name: other.itself, other_short: t.other.toUpperCase(), path: t.path, other_path: other.path,
      tagline: t.tagline, skip: t.skip, nav: t.nav, docs: t.docs, menu: t.menu, theme: t.theme, kit: t.kit,
      copy: t.copy, copied: t.copied, failed: t.failed, previous: t.prev, next: t.next, on_page: t.onPage,
      live: t.live, live_native: t.liveNative, live_web: t.liveWeb, no_script: t.noScript,
      fresh: `${t.fresh} ${latest.split(' ')[0]}`, charts: t.charts, footer: t.footer, apart: t.apart,
      repo: t.repo, repo_url: site.repo, x_url: site.x, native_url: site.bloodNative, web_url: site.bloodWeb, groups: groups(t),
    },
    components: ordered.map((name) => ({ name, title: shown(name), about: translate(lang, aboutOf(name)), group: groupOf(name), fresh: fresh.has(name) })),
    pages: [
      ...guides.map(guide),
      pageOf(lang, 'components', { ...pages.components(h), html: `${MARK}Listing${MARK}` }),
      ...ordered.map((name) => componentPage(lang, name)),
      guide('contributing'),
      pageOf(lang, 'changelog', { ...pages.changelog(), html: changelog(lang) }),
    ],
    home: homeOf(lang, pages.home(h)),
    themes: themesOf(lang, pages.theming(h)),
  }
})

// The site is an app like any other: it copies the components it draws with, and loads their styles.
const app = at('app')
rmSync(join(app, 'ui'), { recursive: true, force: true })
const used = ['badge', 'banner', 'button', 'chip', 'select', 'slider']
if (run(['add', ...used, '--project', app], () => {}) !== 0) throw new Error('site/app could not get its components.')
const styles = withNeeds(used, 'web').flatMap((name) => parts(name, 'web')).filter((part) => part.endsWith('.css')).map((part) => join(app, 'ui', part))

// Before the page is drawn, so that the mode and the kit do not change in front of the reader.
const early = `{
  const root = document.documentElement
  const stored = (key, values) => { try { const value = localStorage.getItem(key); return values.includes(value) ? value : undefined } catch {} }
  const kits = ['native', 'web']
  const asked = new URLSearchParams(location.search).get('kit')
  const theme = stored('rubro-theme', ['light', 'dark'])
  if (theme) root.dataset.theme = theme
  root.dataset.kit = kits.includes(asked) ? asked : stored('rubro-kit', kits) ?? 'native'
  root.classList.add('js')
}`
const data = {
  origin: new URL(site.url).origin, base, version, google: site.google, wordmark, signature, sun,
  styles: [...styles, at('src/style.css')], script: at('src/site.js'), early,
  languages,
  missing: {
    title: en.missing.title,
    parts: [['en', en], ['pt', pt]].map(([lang, { missing }]) => ({ lang: ui[lang].lang, path: ui[lang].path, ...missing })),
  },
}
writeFileSync(join(app, 'data.json'), JSON.stringify(data))
execFileSync('blood', ['run', 'docs.main', '--', 'data.json', dist], { cwd: app, stdio: 'inherit' })

cpSync(at('src/fonts'), join(dist, 'fonts'), { recursive: true })
// The page of themes runs the code of the command. Not every host knows what .mjs is.
mkdirSync(join(dist, 'js'))
for (const file of ['../lib/colors.mjs', '../lib/theme.mjs', 'blood.mjs', 'src/themes.js']) writeFileSync(join(dist, 'js', `${file.match(/(\w+)\.m?js$/)[1]}.js`), read(file).replaceAll(".mjs'", ".js'"))
cpSync(at('src/public'), dist, { recursive: true })
for (const name of ready) for (const mode of ['light', 'dark']) cpSync(at(`../.github/assets/${name}-${mode}.png`), join(dist, 'shots', `${name}-${mode}.png`))
// The registry for `npx shadcn add @rubro/calendar`. The list has no code, as shadcn asks.
const inRegistry = (name) => `${site.url}r/${name}.json`
mkdirSync(join(dist, 'r'))
writeFileSync(join(dist, 'r/registry.json'), JSON.stringify(list(inRegistry), null, 2))
for (const item of items(inRegistry, true)) writeFileSync(join(dist, `r/${item.name}.json`), JSON.stringify({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...item }, null, 2))
const all = ['', ...paths.map((path) => `${path}/`)]
const alternates = (path) => [['en', path], ['pt-BR', `pt/${path}`], ['x-default', path]].map(([lang, to]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${site.url}${to}"/>`).join('')
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${all.flatMap((path) => [path, `pt/${path}`].map((to) => `<url><loc>${site.url}${to}</loc>${alternates(path)}</url>`)).join('\n')}\n</urlset>\n`)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`)
// Cloudflare Pages reads this file. The demos are part of other pages, so they are not results of their own.
writeFileSync(join(dist, '_headers'), `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
/demo/*
  X-Robots-Tag: noindex
/demo-web/*
  X-Robots-Tag: noindex
/stories/*
  X-Robots-Tag: noindex
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/fonts/*
  Cache-Control: public, max-age=2592000
`)
// Cloudflare Pages drops .html from addresses with a redirect. Google asks for its file by the full name.
writeFileSync(join(dist, '_redirects'), '/googlef522d59db993be6f.html /googlef522d59db993be6f 200\n')
for (const text of missing) warn(`content/portuguese.mjs has no translation of "${text}"`)
console.log(`Wrote ${dist}: ${all.length * 2 + 1} pages, ${ready.length} components.`)
