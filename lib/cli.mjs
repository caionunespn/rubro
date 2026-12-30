import { spawnSync } from 'node:child_process'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { current, fileName, openApp } from './app.mjs'
import { kits, parts, source, untouched, withNeeds } from './registry.mjs'

const HELP = `UI components for Blood Native and blood-web that you copy into your app and own.

  rubro add <name...>    copy components, and what they need, into your app,
                         and update the ones you never changed
    --force              replace files you changed
  rubro diff [name...]   show how your files differ from this version of Rubro
  rubro list             show all components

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
      },
    })
    const [command, ...names] = positionals
    if (values.version) print(JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version)
    else if (values.help || !command) print(HELP)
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
  for (const { title, components } of Object.values(kits)) {
    print(`For ${title}:`)
    for (const [name, { about }] of Object.entries(components)) print(`${name.padEnd(width)}  ${about}`)
  }
}

function add(app, names, force, print) {
  if (!names.length) throw new Error('Say what to add, such as `rubro add card`. `rubro list` shows all components.')
  const files = withNeeds(names, app.kit).flatMap((name) => parts(name, app.kit).map((part) => {
    const theirs = source(part, app.name, app.kit)
    const yours = current(app, part)
    const old = yours !== null && yours !== theirs && untouched(part, yours, app.name, app.kit)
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
    const theirs = source(part, app.name, app.kit)
    const yours = current(app, part)
    if (yours === null) throw new Error(`${app.shown}/${fileName(part)} does not exist. \`rubro add ${name}\` copies it.`)
    if (yours === theirs) {
      print(`${part}: same`)
      continue
    }
    if (untouched(part, yours, app.name, app.kit)) print(`${part}: from an older version, and you did not change it. \`rubro add ${name}\` updates it.`)
    const args = ['diff', '--no-index', '--no-ext-diff', '--no-textconv', '--no-color', '--ignore-space-at-eol', '--', resolve(app.folder, fileName(part)), '-']
    // Windows looks for git.exe in the working folder first, so that is ours and not the app's.
    const git = spawnSync('git', args, { input: theirs, encoding: 'utf8', cwd: fileURLToPath(new URL('.', import.meta.url)) })
    // No status means Git never ran. An error with one is Git that ended before it read its input.
    if (git.status === null) throw new Error('`rubro diff` needs Git, and it was not found.')
    if (git.status > 1) throw new Error(`Git could not compare ${part}: ${git.stderr.trim()}`)
    print(`${part}: - is yours, + is Rubro's\n${git.stdout.split('\n').slice(4).join('\n')}`)
  }
}
