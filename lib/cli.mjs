import { spawnSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { current, fileName, openApp } from './app.mjs'
import { kits, parts, source, untouched, withNeeds } from './registry.mjs'
import { KEYS, PRESETS, choose, chosen, command as commandOf, fill, isOld, link, moved, oldColors, renew, solve } from './theme.mjs'

const HELP = `UI components for Blood Native and blood-web that you copy into your app and own.

  rubro add <name...>    copy components, and what they need, into your app,
                         and update the ones you never changed
    --force              replace files you changed
  rubro diff [name...]   show how your files differ from this version of Rubro
  rubro list             show all components

  rubro theme [name]     change the look of them all: ${Object.keys(PRESETS).join(', ')}
    --color <hex>        the main color, such as 0A66C2
    --grays <kind>       neutral, tinted, warm, cool or paper
    --corners <number>   0 is square, 1 is the look of Rubro, 2 is twice as round
    --titles <font>      system, serif, rounded, mono, or the name of a font
    --text <font>        the same, for everything else
    --outline <kind>     none, thin or thick
    --force              replace a theme you changed by hand
                         try them on https://rubro-ui.pages.dev/theming/

  --project <folder>     the app to work on (this folder)
  --version, --help`

export function run(args, print = console.log, fail = console.error) {
  try {
    const { values, positionals } = parseArgs({
      args,
      allowPositionals: true,
      options: {
        force: { type: 'boolean' },
        project: { type: 'string', default: '.' },
        version: { type: 'boolean', short: 'v' },
        help: { type: 'boolean', short: 'h' },
        ...Object.fromEntries(KEYS.map((key) => [key, { type: 'string' }])),
      },
    })
    const [command, ...names] = positionals
    const given = Object.fromEntries(KEYS.filter((key) => values[key] !== undefined).map((key) => [key, values[key]]))
    if (values.version) print(JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version)
    else if (values.help || !command) print(HELP)
    else if (command === 'theme') theme(openApp(values.project), names, given, values.force, print)
    else if (Object.keys(given).length) throw new Error(`--${Object.keys(given)[0]} is for \`rubro theme\`.`)
    else if (command === 'list') list(print)
    else if (command === 'add') add(openApp(values.project), names, values.force, print)
    else if (command === 'diff') diff(openApp(values.project), names, print)
    else throw new Error(`There is no command called "${command}". \`rubro --help\` shows them all.`)
    return 0
  } catch (error) {
    fail(error.message)
    return 1
  }
}

function list(print) {
  const width = Math.max(...Object.values(kits).flatMap(({ components }) => Object.keys(components)).map((name) => name.length))
  for (const [i, { title, components }] of Object.values(kits).entries()) {
    const entries = Object.entries(components)
    print(`${i ? '\n' : ''}For ${title}:`)
    for (const [name, { about, group }] of entries) if (!group) print(`${name.padEnd(width)}  ${about}`)
    const charts = entries.filter(([, { group }]) => group === 'charts')
    if (charts.length) {
      print('\nCharts:')
      for (const [name, { about }] of charts) print(`${name.padEnd(width)}  ${about}`)
    }
  }
}

const THEME = { native: 'theme', web: 'theme.css' }

// What Rubro has for this file. A theme keeps the choices that it was made with.
function shipped(app, part, yours) {
  const text = source(part, app.name, app.kit)
  const made = part === THEME[app.kit] && yours !== null ? chosen(yours) : null
  return made ? fill(text, app.kit, made.choice) : text
}

// Whether nobody changed this file since Rubro wrote it.
const ours = (app, part, yours) => yours === shipped(app, part, yours) || (part === THEME[app.kit] && chosen(yours)?.changed === false) || untouched(part, yours, app.name, app.kit)

// The colors of a theme from before 0.2, if they are all that was changed in it.
function ownColors(app, yours) {
  if (yours === null || !isOld(yours, app.kit)) return null
  const colors = oldColors(yours, app.kit)
  return colors && untouched(THEME[app.kit], renew(yours, app.kit, solve(choose('rubro'))), app.name, app.kit) ? colors : null
}

function theme(app, names, given, force, print) {
  if (names.length > 1) throw new Error(`An app has one theme, and these are ${names.length}: ${names.join(' ')}`)
  const part = THEME[app.kit]
  const path = `${app.shown}/${fileName(part)}`
  const yours = current(app, part)
  const asked = names.length > 0 || Object.keys(given).length > 0
  const mine = yours !== null && !ours(app, part, yours)
  const colors = mine ? ownColors(app, yours) : null
  const choice = choose(names[0], given, yours === null ? undefined : chosen(yours)?.choice)
  if (mine && asked && !force) throw new Error(`Nothing was written, because you changed ${path} by hand.\n${colors ? '`rubro theme` alone keeps your colors and brings the file up to date.' : '`rubro diff theme` shows how.'} \`--force\` replaces your changes.`)
  if (mine && !asked && !colors && !force) {
    print(`kept     ${path}, with your changes`)
    if (isOld(yours, app.kit)) print('It is from before Rubro 0.2, and you changed more than its colors. `rubro diff theme` shows what to add to it.')
  } else {
    const text = source(part, app.name, app.kit)
    const next = mine && !asked && colors ? renew(text, app.kit, colors) : fill(text, app.kit, choice)
    if (next === yours) print(`same     ${path}`)
    else {
      mkdirSync(app.folder, { recursive: true })
      writeFileSync(join(app.folder, fileName(part)), next)
      print(`${yours === null ? 'added   ' : mine && !colors ? 'replaced' : 'updated '} ${path}${mine && !asked && colors ? ', with your colors' : ''}`)
      if (!colors || asked) notes(app, choice, print)
      if (yours === null && app.kit === 'web') print(`Your page has to load the styles: ${part}`)
    }
  }
  const older = Object.keys(kits[app.kit].components).filter((name) => parts(name, app.kit).some((file) => {
    const text = file === part ? null : current(app, file)
    return text !== null && text !== source(file, app.name, app.kit) && untouched(file, text, app.name, app.kit)
  }))
  if (older.length) print(`\nFrom an older version, so not all of the theme reaches them: ${older.join(', ')}\n\`rubro add ${older.join(' ')}\` updates them.`)
  if (asked) return
  const width = Math.max(...Object.keys(PRESETS).map((name) => name.length))
  print(`\nThe themes of Rubro, for \`rubro theme <name>\`:`)
  for (const [name, { about }] of Object.entries(PRESETS)) print(`  ${name.padEnd(width)}  ${about}`)
  if (!mine) print(`This app has \`${commandOf(choice)}\`.`)
  print(`\`rubro --help\` has the options, and you can try them on https://rubro-ui.pages.dev/theming/${mine ? '' : `#${link(choice)}`}`)
}

// What a person cannot see in the command.
function notes(app, choice, print) {
  const colors = solve(choice)
  const modes = moved(choice, colors)
  if (modes.length) print(`${choice.color} is hard to read there, so the main color is ${modes.map((mode) => `${colors[mode].accent} in ${mode} mode`).join(' and ')}.`)
  const fonts = [...new Set([choice.titles, choice.text])]
  if (fonts.includes('rounded')) print('Only Apple devices have rounded letters. The others show the ones of the system.')
  const own = fonts.filter((font) => !['system', 'serif', 'rounded', 'mono'].includes(font))
  if (own.length) print(`Your ${app.kit === 'web' ? 'page' : 'app'} has to load ${own.map((font) => `"${font}"`).join(' and ')}.`)
}

function add(app, names, force, print) {
  if (!names.length) throw new Error('Say what to add, such as `rubro add card`. `rubro list` shows all components.')
  const files = withNeeds(names, app.kit).flatMap((name) => parts(name, app.kit).map((part) => {
    const yours = current(app, part)
    const theirs = shipped(app, part, yours)
    const old = yours !== null && yours !== theirs && ours(app, part, yours)
    return { name, part, theirs, old, changed: yours !== null && yours !== theirs && !old, same: yours === theirs, asked: names.includes(name) }
  }))
  const blocked = files.filter((file) => file.changed && file.asked && !force)
  if (blocked.length) {
    const which = [...new Set(blocked.map((file) => file.name))].join(' ')
    throw new Error(`Nothing was copied, because your version is different: ${which}\n\`rubro diff ${which}\` shows how. \`--force\` replaces your changes.`)
  }
  mkdirSync(app.folder, { recursive: true })
  for (const { part, theirs, old, changed, same, asked } of files) {
    const path = `${app.shown}/${fileName(part)}`
    if (same) print(`same     ${path}`)
    else if (changed && !asked) print(`kept     ${path}, with your changes`)
    else {
      writeFileSync(join(app.folder, fileName(part)), theirs)
      print(`${changed ? 'replaced' : old ? 'updated ' : 'added   '} ${path}`)
    }
  }
  const mine = files.find(({ part, changed, asked }) => part === THEME[app.kit] && changed && !(asked && force)) && current(app, THEME[app.kit])
  if (mine && isOld(mine, app.kit)) print(`\nYour theme is from before Rubro 0.2, and the components use more of it now. ${ownColors(app, mine) ? '`rubro theme` keeps your colors and adds the rest.' : '`rubro diff theme` shows what is new.'}`)
  const loaded = (end) => files.map(({ part }) => part).filter((part) => part.endsWith(end)).join(', ')
  if (loaded('.css')) print(`\nYour page has to load the styles: ${loaded('.css')}`)
  if (loaded('.js')) print(`and the scripts, with type="module": ${loaded('.js')}`)
}

function diff(app, names, print) {
  const chosen = names.length
    ? names.flatMap((name) => parts(name, app.kit).map((part) => ({ name, part })))
    : Object.keys(kits[app.kit].components).flatMap((name) => parts(name, app.kit).map((part) => ({ name, part }))).filter(({ part }) => current(app, part) !== null)
  if (!chosen.length) return print(`No Rubro components in ${app.shown} yet.`)
  for (const { name, part } of chosen) {
    const yours = current(app, part)
    if (yours === null) throw new Error(`${app.shown}/${fileName(part)} does not exist. \`rubro add ${name}\` copies it.`)
    const theirs = shipped(app, part, yours)
    if (yours === theirs) {
      print(`${part}: same`)
      continue
    }
    if (ours(app, part, yours)) print(`${part}: from an older version, and you did not change it. \`rubro add ${name}\` updates it.`)
    if (part === THEME[app.kit] && ownColors(app, yours)) print(`${part}: from before Rubro 0.2. \`rubro theme\` keeps your colors and adds the rest.`)
    const args = ['diff', '--no-index', '--no-ext-diff', '--no-textconv', '--no-color', '--ignore-space-at-eol', '--', resolve(app.folder, fileName(part)), '-']
    // Windows looks for git.exe in the working folder first, so that is ours and not the app's.
    const git = spawnSync('git', args, { input: theirs, encoding: 'utf8', cwd: fileURLToPath(new URL('.', import.meta.url)) })
    // No status means Git never ran. An error with one is Git that ended before it read its input.
    if (git.status === null) throw new Error('`rubro diff` needs Git, and it was not found.')
    if (git.status > 1) throw new Error(`Git could not compare ${part}: ${git.stderr.trim()}`)
    print(`${part}: - is yours, + is Rubro's\n${git.stdout.split('\n').slice(4).join('\n')}`)
  }
}
