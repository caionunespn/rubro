// Writes the whole site to site/dist from the components, registry.json, the
// rubro command itself and site/content. `--no-demo` keeps the last live demo.
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { run } from '../lib/cli.mjs'
import { components } from '../lib/registry.mjs'
import { site } from './config.mjs'
import { meanings, notes } from './content/components.mjs'
import { pages as en } from './content/en.mjs'
import { portuguese } from './content/portuguese.mjs'
import { pages as pt } from './content/pt.mjs'
import { ui } from './content/ui.mjs'
import { calls, escape, highlight, highlightDiff, members, publicItems } from './blood.mjs'

const at = (path) => fileURLToPath(new URL(path, import.meta.url))
const read = (path) => readFileSync(at(path), 'utf8').replaceAll('\r\n', '\n')
const dist = at('dist')
const { version } = JSON.parse(read('../package.json'))
const names = Object.keys(components)
const real = names.filter((name) => !['theme', 'tone'].includes(name))
const shown = (name) => name[0].toUpperCase() + name.slice(1)
const sourceOf = (name) => read(`../gallery/src/ui/${name}.blood`)
const warn = (text) => console.warn(`note: ${text}`)

const ready = names.filter((name) => existsSync(at(`../gallery/src/ui/${name}.blood`)))
for (const name of names) if (!ready.includes(name)) warn(`${name} is in registry.json but has no source yet, so it has no page.`)
const demos = [...read('../gallery/src/main.blood').matchAll(/Page \{ name: "(\w+)"/g)].map((match) => match[1])

// The live demos: the gallery, compiled for the browser.
if (!process.argv.includes('--no-demo') || !existsSync(join(dist, 'demo/app.wasm'))) {
  rmSync(join(dist, 'demo'), { recursive: true, force: true })
  execFileSync(process.execPath, [at('../gallery/node_modules/blood-native/bin/blood-native.mjs'), 'export', join(dist, 'demo'), '--project', at('../gallery')], { stdio: 'inherit' })
  const page = join(dist, 'demo/index.html')
  const follow = `<script>try { const theme = parent.document.documentElement.dataset.theme; if (theme) document.documentElement.dataset.theme = theme } catch {}</script>\n<style>html, body { background: transparent } .bn-scroll { scrollbar-width: none }</style>\n</head>`
  const html = readFileSync(page, 'utf8')
  if (!html.includes('</head>')) throw new Error('The page of the demo has no </head>, so it cannot follow the theme of the site.')
  writeFileSync(page, html.replace('</head>', follow))
}
for (const entry of readdirSync(dist)) if (entry !== 'demo') rmSync(join(dist, entry), { recursive: true, force: true })

// The colors of the site are the colors of theme.blood.
const themes = Object.fromEntries(['LIGHT', 'DARK'].map((mode) => {
  const body = new RegExp(`const ${mode}: Theme = Theme \\{([^}]+)\\}`).exec(sourceOf('theme'))[1]
  return [mode, Object.fromEntries([...body.matchAll(/(\w+): native\.rgb\(0x([0-9A-F]{6})\)/gi)].map(([, name, hex]) => [name, `#${hex.toUpperCase()}`]))]
}))
const variables = (mode) => Object.entries(themes[mode]).map(([name, hex]) => `--${name.replace('_', '-')}: ${hex};`).join(' ')
const css = read('src/style.css').replace('/* light */', variables('LIGHT')).replaceAll('/* dark */', variables('DARK'))

// What the command really prints, from a real app in a temporary folder.
function transcripts() {
  const root = mkdtempSync(join(tmpdir(), 'rubro-site-'))
  const rubro = (...args) => {
    const lines = []
    run([...args, '--project', root], (line) => lines.push(line), (line) => lines.push(line))
    return lines.join('\n').trimEnd()
  }
  const change = (name, from, to) => {
    const path = join(root, `src/ui/${name}.blood`)
    const text = readFileSync(path, 'utf8')
    if (!text.includes(from)) throw new Error(`${name}.blood has no "${from}" to change for the example.`)
    writeFileSync(path, text.replace(from, to))
  }
  try {
    mkdirSync(join(root, 'src'))
    writeFileSync(join(root, 'package.json'), '{}')
    writeFileSync(join(root, 'src/package.blood'), 'Package {\n    name: "app"\n}\n')
    const out = { list: rubro('list'), add: rubro('add', 'card', 'chip'), again: rubro('add', 'card') }
    change('theme', themes.LIGHT.accent.replace('#', '0x'), '0x1F4FD8')
    out.theme = rubro('diff', 'theme')
    change('card', 'radius: 16.0', 'radius: 24.0')
    out.blocked = rubro('add', 'card')
    out.diff = rubro('diff')
    out.force = rubro('add', 'card', '--force')
    return out
  } finally {
    rmSync(root, { recursive: true, force: true, maxRetries: 3 })
  }
}
const cli = transcripts()

const mark = JSON.parse(read('src/brand/mark.json'))
const wordmark = `<svg class="wordmark" viewBox="${mark.word.box.join(' ')}" role="img" aria-label="Rubro"><path d="${mark.word.letters}${mark.word.ring}"/><path class="level" d="${mark.word.level}"/></svg>`
// The symbol at the end of a page. It fills when it comes into view.
const signature = `<svg class="signature" viewBox="0 0 100 100" aria-hidden="true"><path d="${mark.ring}"/><path class="level" d="${mark.level}"/></svg>`

const icon = (d) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
const icons = {
  copy: icon('M9 9h10v11H9zM15 9V4H5v11h4'),
  done: icon('M5 12.5l4.5 4.5L19 7'),
  theme: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path class="half" d="M12 4a8 8 0 0 1 0 16z"/></svg>',
  open: icon('M8 16L17 7M9 7h8v8'),
}

const counts = {
  en: ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen'],
  pt: ['Nenhum', 'Um', 'Dois', 'Três', 'Quatro', 'Cinco', 'Seis', 'Sete', 'Oito', 'Nove', 'Dez', 'Onze', 'Doze', 'Treze', 'Catorze', 'Quinze'],
}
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

function helpers(lang, root) {
  const t = ui[lang]
  const copyButton = (text) => `<button class="copy" type="button" data-copy="${escape(text)}" data-done="${t.copied}" data-failed="${t.failed}">${icons.copy}${icons.done}<span>${t.copy}</span></button>`
  const example = (name) => read(`examples/${name}.blood`).trimEnd()
  return {
    lang, root, t, version, cli, copyButton, table, palette: palette(t), platforms: { en, pt }[lang].platforms,
    repoUrl: site.repo,
    count: counts[lang][real.length] ?? String(real.length),
    a: (url, label) => `<a href="${url}">${label}</a>`,
    link: (path, label) => `<a href="${root}${lang === 'pt' ? 'pt/' : ''}${path}">${label}</a>`,
    repo: (path, label) => `<a href="${site.repo}${path}">${label}</a>`,
    native: `<a href="${site.bloodNative}">Blood Native</a>`,
    cmd: (text) => `<div class="code cmd"><pre tabindex="0"><code>${escape(text)}</code></pre>${copyButton(text)}</div>`,
    run: (command, out, kind) => `<div class="code run"><pre tabindex="0"><code><span class="do">npx ${escape(command)}</span>\n${kind === 'diff' ? highlightDiff(out) : escape(out)}</code></pre></div>`,
    blood: (code, file = 'src/main.blood', wrap = '') => `<div class="code${wrap}"><div class="bar"><span>${file}</span>${copyButton(code)}</div><pre tabindex="0"><code>${highlight(code)}</code></pre></div>`,
    example,
    part: (name, from) => {
      const code = example(name)
      const start = code.indexOf(from)
      if (start < 0) throw new Error(`examples/${name}.blood has no "${from}".`)
      return code.slice(start, code.indexOf('\n}', start) + 2)
    },
    tree: `<ul class="tree"><li>src/<ul><li>main.blood</li><li>package.blood</li><li>ui/<ul><li><ins>chip.blood</ins></li><li><ins>theme.blood</ins></li></ul></li></ul></li></ul>`,
  }
}

const phone = (h, name, eager = false) => demos.includes(name) ? `
<figure class="phone">
  <iframe src="${h.root}demo/index.html#/${name}" title="${h.t.live} ${name}" ${eager ? '' : 'loading="lazy"'}></iframe>
  <noscript>${h.t.noScript}</noscript>
</figure>` : ''

const guides = ['introduction', 'installation', 'usage', 'theming']
const order = [...guides, 'components', ...ready.map((name) => `components/${name}`), 'contributing', 'changelog']

function sidebar(h, path) {
  const { t } = h
  const item = (to, label, cls = '') => `<li><a href="${h.home}${to}/"${to === path ? ' aria-current="page"' : ''}${cls}>${label}</a></li>`
  return `<nav class="side" aria-label="${t.docs}">
<details><summary>${t.menu}</summary><div>
<h2>${t.start}</h2><ul>${guides.map((to) => item(to, t[to])).join('')}</ul>
<h2>${t.components}</h2><ul>${item('components', t.all)}${ready.map((name) => item(`components/${name}`, shown(name))).join('')}</ul>
<h2>${t.project}</h2><ul>${item('contributing', t.contributing)}${item('changelog', t.changelog)}</ul>
</div></details></nav>`
}

// What a search engine reads about a page: the project on the home page, the way to it on the others.
function facts(lang, path, title, description, address) {
  const t = ui[lang]
  const person = { '@type': 'Person', name: 'Caio Nunes' }
  const home = `${site.url}${lang === 'pt' ? 'pt/' : ''}`
  if (!path) return [
    { '@type': 'WebSite', name: 'Rubro', url: home, description, inLanguage: t.lang, author: person },
    { '@type': 'SoftwareSourceCode', name: 'Rubro', url: home, description, programmingLanguage: 'Blood', runtimePlatform: 'Blood Native', license: 'https://spdx.org/licenses/MIT-0.html', author: person, codeRepository: site.repo },
  ]
  const way = [['Rubro', home], ...(path.startsWith('components/') ? [[t.components, `${home}components/`]] : []), [title, address]]
  return [
    { '@type': 'TechArticle', headline: title, description, url: address, inLanguage: t.lang, author: person, image: `${site.url}${card(lang, path)}` },
    { '@type': 'BreadcrumbList', itemListElement: way.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) },
  ]
}

const card = (lang, path) => (path.startsWith('components/') ? `social/${lang}-${path.slice(11)}.png` : `social-${lang}.png`)

function frame(lang, path, { title, name = title, description, body, cls }) {
  const depth = path ? path.split('/').length : 0
  const t = ui[lang]
  const root = '../'.repeat(depth + (lang === 'pt' ? 1 : 0)) || './'
  const home = lang === 'pt' ? `${root}pt/` : root
  const h = { ...helpers(lang, root), home }
  const inner = body(h)
  const address = (to) => `${site.url}${to === 'pt' ? 'pt/' : ''}${path ? `${path}/` : ''}`
  const inComponents = path.startsWith('components')
  const top = (to, label, here) => `<li><a href="${home}${to}/"${here ? ' aria-current="true"' : ''}>${label}</a></li>`
  const html = `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${escape(description)}">
<link rel="canonical" href="${address(lang)}">
<link rel="alternate" hreflang="en" href="${address('en')}">
<link rel="alternate" hreflang="pt-BR" href="${address('pt')}">
<link rel="alternate" hreflang="x-default" href="${address('en')}">
${path ? '' : `<meta name="google-site-verification" content="${site.google}">\n`}<meta property="og:type" content="website">
<meta property="og:site_name" content="Rubro">
<meta property="og:locale" content="${t.locale}">
<meta property="og:locale:alternate" content="${ui[t.other].locale}">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${address(lang)}">
<meta property="og:image" content="${site.url}${card(lang, path)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escape(path ? `${name}. ${description}` : `Rubro. ${t.tagline}`)}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': facts(lang, path, name, description, address(lang)) }).replaceAll('<', '\\u003c')}</script>
<meta name="color-scheme" content="light dark">
<link rel="icon" href="${root}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${root}favicon.png" sizes="48x48" type="image/png">
<link rel="apple-touch-icon" href="${root}touch-icon.png">
<link rel="preload" href="${root}fonts/atkinson.woff2" as="font" type="font/woff2" crossorigin>
<script>try { const theme = localStorage.getItem('rubro-theme'); if (theme) document.documentElement.dataset.theme = theme } catch {} document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="${root}style.css">
<script src="${root}site.js" defer></script>
</head>
<body class="${cls}">
<a class="skip" href="#content">${t.skip}</a>
<header class="top">
<a class="brand" href="${home}">${wordmark}</a>
<nav aria-label="${t.nav}"><ul>
${top('installation', t.installation, path === 'installation')}
${top('usage', t.usage, path === 'usage')}
${top('components', t.components, inComponents)}
</ul></nav>
<div class="tools">
<a class="tool" href="${root}${lang === 'en' ? 'pt/' : ''}${path ? `${path}/` : ''}" lang="${t.otherLang}" hreflang="${t.otherLang}">${t.otherName}</a>
<button class="tool" type="button" data-theme-button aria-pressed="false" aria-label="${t.theme}">${icons.theme}</button>
</div>
</header>
${inner}
<footer class="foot">
<div>${wordmark}<p>${t.footer}</p><p>${t.apart}</p></div>
<ul>
${[...guides, 'components', 'contributing', 'changelog'].map((to) => `<li><a href="${home}${to}/">${t[to]}</a></li>`).join('\n')}
<li><a href="${site.bloodNative}">Blood Native</a></li>
<li><a href="${site.repo}">${t.repo}</a></li>
</ul>
</footer>
<p class="hidden" role="status" id="said"></p>
</body>
</html>
`
  const folder = join(dist, lang === 'pt' ? 'pt' : '', path)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, 'index.html'), html)
}


function doc(lang, path, page, content, extra) {
  frame(lang, path, {
    title: `${page.title}${extra ? ` ${ui[lang].component}` : ''} · Rubro`,
    name: page.title,
    description: page.description,
    cls: extra ? 'doc component' : 'doc',
    body: (h) => {
      const html = withIds(content(h))
      const heads = [...html.matchAll(/<h2 id="([^"]+)">(.*?)<\/h2>/g)]
      const label = (to) => (to.startsWith('components/') ? shown(to.slice(11)) : to === 'components' ? h.t.all : h.t[to])
      const i = order.indexOf(path)
      const step = (to, text, cls) => (to ? `<a class="${cls}" href="${h.home}${to}/"><span>${text}</span>${label(to)}</a>` : '')
      return `<div class="shell">
${sidebar(h, path)}
<main id="content" tabindex="-1">
<div class="intro">
<h1>${page.title}</h1>
${page.lead(h) ? `<p class="lead">${page.lead(h)}</p>` : ''}
</div>
${extra ? `<aside class="stage" aria-label="${h.t.live} ${page.title}">${extra(h)}</aside>` : ''}
<article>
${html}
</article>
<div class="end">${signature}<span>Rubro ${version}</span></div>
<nav class="steps" aria-label="${h.t.prev}, ${h.t.next}">${step(order[i - 1], h.t.prev, 'prev')}${step(order[i + 1], h.t.next, 'next')}</nav>
</main>
${!extra && heads.length > 2 ? `<nav class="toc" aria-label="${h.t.onPage}"><h2>${h.t.onPage}</h2><ul>${heads.map(([, id, text]) => `<li><a href="#${id}">${text}</a></li>`).join('')}</ul></nav>` : ''}
</div>`
    },
  })
}

function componentPage(lang, name) {
  const t = ui[lang]
  const source = sourceOf(name).trimEnd()
  const { about, needs } = components[name]
  const note = notes[name]?.[lang]
  if (!note) warn(`${name} has no text in content/components.mjs (${lang}).`)
  if (!demos.includes(name)) warn(`${name} has no page in gallery/src/main.blood, so it has no live demo.`)
  const hasExample = existsSync(at(`examples/${name}.blood`))
  const words = translate(lang, about)
  const content = (h) => {
    return `
<h2>${t.installation}</h2>
${h.cmd(`npx rubro add ${name}`)}
${needs.length ? `<p>${t.alsoCopies} ${needs.map((need) => h.link(`components/${need}/`, `<code>${need}</code>`)).join(', ')} ${t.alsoCopiesEnd}</p>` : ''}
<h2>${t.usage}</h2>
${note ? `<p>${note.use.replaceAll('{root}', h.home)}</p>` : ''}
${hasExample ? h.blood(calls(h.example(name), name) || `let t = rubro.${name}(v.env.dark)`, undefined, ' wrap') : ''}
${note?.extra ?? ''}
${hasExample ? `<h3>${t.example}</h3><p>${t.exampleNote}</p>${h.blood(h.example(name), 'src/main.blood')}` : ''}
<h2>${t.api}</h2>
${publicItems(source).map((item) => reference(lang, item)).join('\n')}
${name === 'theme' ? `<h3>${t.palette}</h3>${h.palette}` : ''}
${note ? `<h2>${t.access}</h2><ul>${note.access.map((line) => `<li>${line}</li>`).join('')}</ul>` : ''}
<h2>${t.source}</h2>
<p>${t.sourceNote}</p>
<details class="source"><summary><code>src/ui/${name}.blood</code><span>${source.split('\n').length} ${t.lines}</span></summary>${h.blood(source, `src/ui/${name}.blood`)}</details>`
  }
  const plain = words.replace(/<[^>]+>/g, '')
  doc(lang, `components/${name}`, { title: shown(name), description: `${plain}. ${t.tagline}.`, lead: () => `${words}.` }, content, demos.includes(name) ? (h) => `${phone(h, name)}<p>${t.liveNote}</p>` : undefined)
}

const table = (rows, heads) => `<table class="plain"><thead><tr>${heads.map((head) => `<th scope="col">${head}</th>`).join('')}</tr></thead><tbody>${rows.map(([first, ...rest]) => `<tr><th scope="row">${first}</th>${rest.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`

// One public name of a component. On a small screen the CSS turns the rows into
// blocks, which would hide the table from a screen reader without the roles.
function reference(lang, item) {
  const t = ui[lang]
  const { kind, name, rows } = members(item.code)
  const meaning = (row) => {
    const texts = meanings[`${name}.${row}`] ?? meanings[row]
    if (!texts) warn(`content/components.mjs has no meaning for ${name}.${row}.`)
    return texts?.[lang === 'pt' ? 1 : 0] ?? ''
  }
  const typed = kind !== 'enum'
  const heads = [{ fn: t.parameter, enum: t.value, struct: t.field }[kind], ...(typed ? [t.type] : []), t.meaning]
  return `<h3 id="api-${name}"><code>${name}</code></h3>
${kind === 'const' ? `<p>${meanings[name]?.[lang === 'pt' ? 1 : 0] ?? ''}</p>` : item.text.map((text) => `<p>${prose(translate(lang, text))}</p>`).join('')}
${rows.length ? `<table class="api" role="table" aria-labelledby="api-${name}"><thead role="rowgroup"><tr role="row">${heads.map((head) => `<th role="columnheader" scope="col">${head}</th>`).join('')}</tr></thead><tbody role="rowgroup">${rows.map((row) => `<tr role="row"><th role="rowheader" scope="row"><code>${escape(row.name)}</code></th>${typed ? `<td role="cell"><code>${escape(row.type)}</code></td>` : ''}<td role="cell">${meaning(row.name)}</td></tr>`).join('')}</tbody></table>` : ''}`
}

const palette = (t) => `<div class="scroll" tabindex="0" role="group" aria-label="${t.palette}"><table class="palette"><thead><tr><th scope="col">${t.name}</th><th scope="col">${t.light}</th><th scope="col">${t.dark}</th></tr></thead><tbody>${Object.keys(themes.LIGHT).map((key) => `<tr><th scope="row"><code>${key}</code></th>${['LIGHT', 'DARK'].map((mode) => `<td><i style="background:${themes[mode][key]}"></i><code>${themes[mode][key]}</code></td>`).join('')}</tr>`).join('')}</tbody></table></div>`

// The components that the last version in CHANGELOG.md names as new.
const latest = read('../CHANGELOG.md').split(/^## /m)[1]
const fresh = [...(/^- New components?:.*$/m.exec(latest)?.[0] ?? '').matchAll(/`(\w+)`/g)].map((match) => match[1])

// Both pictures are there because the button in the menu changes the mode too. The browser loads only the one it shows.
const listing = (h) => `<ul class="listing">${ready.map((name) => `<li><a href="${h.home}components/${name}/"><span class="shot">${['light', 'dark'].map((mode) => `<img class="${mode}" src="${h.root}shots/${name}-${mode}.png" alt="" width="810" height="540" loading="lazy">`).join('')}</span><strong>${shown(name)}</strong>${fresh.includes(name) ? ` <em>${h.t.fresh} ${latest.split(' ')[0]}</em>` : ''}<span>${translate(h.lang, components[name].about)}</span></a></li>`).join('')}</ul>`

// The start of card.blood with notes in the margin, at lines found in the real file.
function sheet(h, { notes: texts }) {
  const source = sourceOf('card')
  const code = source.slice(0, source.indexOf('\n}\n', source.indexOf('pub fn card<')) + 2)
  const marks = [/^namespace /, /radius: 16\.0/, /theme\(v\.env\.dark\)/]
  const rows = []
  for (const line of code.split('\n')) {
    const i = marks.findIndex((pattern) => pattern?.test(line))
    if (i >= 0) {
      rows.push({ note: texts[i], lines: [line] })
      marks[i] = null
    } else if (rows.length && !rows.at(-1).note) rows.at(-1).lines.push(line)
    else rows.push({ lines: [line] })
  }
  if (marks.some(Boolean)) throw new Error('card.blood changed: the notes on the home page no longer find their lines.')
  return `<figure class="sheet"><figcaption>src/ui/card.blood</figcaption>${rows.map((row) => `<div class="row${row.note ? ' noted' : ''}">${row.note ? `<p>${row.note}</p>` : ''}<pre><code>${highlight(row.lines.join('\n'))}</code></pre></div>`).join('')}</figure>`
}

function homePage(lang, pages) {
  const first = pages.home(helpers(lang, ''))
  frame(lang, '', {
    title: first.title,
    description: first.description,
    cls: 'home',
    body: (h) => {
      const page = pages.home(h)
      const choices = ready.filter((name) => demos.includes(name) && name !== 'theme')
      const start = choices.includes('chip') ? 'chip' : choices[0]
      return `<main id="content" tabindex="-1">
<section class="hero">
<div class="words">
<h1>${page.h1}</h1>
<p class="lead">${page.lead}</p>
<form class="picker"><fieldset><legend>${page.pick}</legend><div>${choices.map((name) => `<label><input type="radio" name="component" value="${name}"${name === start ? ' checked' : ''}><span>${shown(name)}</span></label>`).join('')}</div></fieldset></form>
<div class="code cmd"><pre tabindex="0"><code>npx rubro add <b data-name>${start}</b></code></pre>${h.copyButton(`npx rubro add ${start}`)}</div>
<p class="ways"><a data-read href="${h.home}components/${start}/">${page.read} <code data-name>${start}</code></a><a href="${h.home}installation/">${page.first}</a></p>
</div>
${phone(h, start, true)}
</section>
<section class="all"><h2>${page.list.title}</h2>${listing(h)}</section>
<section class="file"><div class="words"><h2>${page.file.title}</h2>${whole(page.file.text)}</div>${sheet(h, page.file)}</section>
<section class="keep"><div class="words"><h2>${page.keep.title}</h2>${whole(page.keep.text)}</div><figure>${h.run('rubro diff theme', cli.theme, 'diff')}<figcaption>${page.keep.caption}</figcaption></figure></section>
<section class="tried"><div class="words"><h2>${page.tried.title}</h2>${page.tried.text}</div><table><tbody>${page.tried.rows.map(([where, state]) => `<tr><th scope="row">${where}</th><td class="${state.startsWith('N') ? 'no' : 'yes'}">${state}</td></tr>`).join('')}</tbody></table></section>
</main>`
    },
  })
}

for (const [lang, pages] of [['en', en], ['pt', pt]]) {
  homePage(lang, pages)
  for (const path of [...guides, 'contributing']) {
    const { title, description, lead } = pages[path](helpers(lang, ''))
    doc(lang, path, { title, description, lead: () => lead }, (h) => pages[path](h).html)
  }
  const { title, description, lead } = pages.components(helpers(lang, ''))
  doc(lang, 'components', { title, description, lead: () => lead }, listing)
  for (const name of ready) componentPage(lang, name)
  const log = pages.changelog()
  doc(lang, 'changelog', { ...log, lead: () => '' }, () => read('../CHANGELOG.md').split(/^## /m).slice(1).map((part) => {
    const [head, ...lines] = part.trim().split('\n')
    const [, number, state] = /^(\S+)(?: \((.+)\))?/.exec(head)
    const say = (text) => prose(translate(lang, text))
    return `<h2>${number}${state ? ` (${say(state)})` : ''}</h2><ul>${lines.filter((line) => line.startsWith('- ')).map((line) => `<li>${say(line.slice(2))}</li>`).join('')}</ul>`
  }).join('\n'))
}

// A host serves this one page for any address, so its links start at the root of the host.
const base = new URL(site.url).pathname
writeFileSync(join(dist, '404.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${en.missing.title} · Rubro</title>
<meta name="description" content="${en.missing.lead}">
<meta name="robots" content="noindex">
<link rel="icon" href="${base}favicon.svg" type="image/svg+xml">
<script>try { const theme = localStorage.getItem('rubro-theme'); if (theme) document.documentElement.dataset.theme = theme } catch {}</script>
<link rel="stylesheet" href="${base}style.css">
</head>
<body class="missing">
<main id="content">
<a class="brand" href="${base}">${wordmark}</a>
<h1>${en.missing.title}</h1>
<p>${en.missing.lead}</p>
<p class="ways"><a href="${base}">${en.missing.home}</a><a href="${base}components/">${en.missing.components}</a></p>
<div lang="pt-BR"><h2>${pt.missing.title}</h2>
<p>${pt.missing.lead}</p>
<p class="ways"><a href="${base}pt/">${pt.missing.home}</a><a href="${base}pt/components/">${pt.missing.components}</a></p></div>
</main>
</body>
</html>
`)

writeFileSync(join(dist, 'style.css'), css)
cpSync(at('src/site.js'), join(dist, 'site.js'))
cpSync(at('src/fonts'), join(dist, 'fonts'), { recursive: true })
cpSync(at('src/public'), dist, { recursive: true })
for (const name of ready) for (const mode of ['light', 'dark']) cpSync(at(`../.github/assets/${name}-${mode}.png`), join(dist, 'shots', `${name}-${mode}.png`))
const paths = ['', ...order.map((path) => `${path}/`)]
const languages = (path) => [['en', path], ['pt-BR', `pt/${path}`], ['x-default', path]].map(([lang, to]) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${site.url}${to}"/>`).join('')
writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${paths.flatMap((path) => [path, `pt/${path}`].map((to) => `<url><loc>${site.url}${to}</loc>${languages(path)}</url>`)).join('\n')}\n</urlset>\n`)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}sitemap.xml\n`)
// Cloudflare Pages reads this file. The demo is part of other pages, so it is not a result of its own.
writeFileSync(join(dist, '_headers'), `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
/demo/*
  X-Robots-Tag: noindex
/fonts/*
  Cache-Control: public, max-age=2592000
`)
// Cloudflare Pages drops .html from addresses with a redirect. Google asks for its file by the full name.
writeFileSync(join(dist, '_redirects'), '/googlef522d59db993be6f.html /googlef522d59db993be6f 200\n')
for (const text of missing) warn(`content/portuguese.mjs has no translation of "${text}"`)
console.log(`Wrote ${dirname(join(dist, 'x'))}: ${paths.length * 2 + 1} pages, ${ready.length} components.`)
