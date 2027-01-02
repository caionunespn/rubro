// Just enough of Blood to color it and to list what a file makes public.
export const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// A command that does not break in the middle of an option such as --force.
export const highlightCommand = (text) => escape(text).replace(/--\w+/g, '<span class="whole">$&</span>')

const TOKEN = /(\/\/\/[^\n]*)|(\/\/[^\n]*)|("(?:\\.|[^"\\])*")|(@\w+)|\b(namespace|pub|priv|fn|let|const|struct|enum|match|if|else|for|in|is|return|defer|mut|move|true|false|test|assert|while|continue|break|catch|impl)\b|\b(0x[0-9A-Fa-f_]+|\d[\d_]*(?:\.\d+)?)\b/g
const CLASS = ['say', 'rem', 'str', 'at', 'key', 'num']

export function highlight(code) {
  let html = ''
  let last = 0
  for (const match of code.matchAll(TOKEN)) {
    const kind = match.slice(1).findIndex((part) => part !== undefined)
    html += escape(code.slice(last, match.index)) + `<span class="${CLASS[kind]}">${escape(match[0])}</span>`
    last = match.index + match[0].length
  }
  return html + escape(code.slice(last))
}

export const highlightDiff = (text) => text.split('\n').map((line) => {
  if (line.startsWith('@@')) return `<span class="rem">${escape(line)}</span>`
  if (/^-(?!\s*is yours)/.test(line)) return `<del>${escape(line)}</del>`
  if (line.startsWith('+')) return `<ins>${escape(line)}</ins>`
  return escape(line)
}).join('\n')

// The calls of one component in an example, without the page around them.
export function calls(code, name) {
  const lines = code.split('\n')
  const found = []
  for (let i = 0; i < lines.length; i++) {
    const [, indent, called] = /^(\s+)rubro\.(\w+)\(/.exec(lines[i]) ?? []
    if (!called?.startsWith(name)) continue
    const from = i
    if (/(=>|\{)$/.test(lines[i])) while (!lines[i].startsWith(`${indent}}`)) i++
    found.push(...lines.slice(from, i + 1).map((line) => line.slice(indent.length)))
  }
  return found.join('\n')
}

// The parameters of a function, the values of an enum or the fields of a struct.
export function members(code) {
  const [, kind, name] = /pub (fn|struct|enum|const) ([\w.]+)/.exec(code)
  if (kind === 'const') return { kind, name, rows: [] }
  if (kind === 'enum') return { kind, name, rows: code.slice(code.indexOf('{') + 1, code.lastIndexOf('}')).split(/[,\n]/).map((value) => value.trim()).filter(Boolean).map((value) => ({ name: value })) }
  if (kind === 'struct') return { kind, name, rows: [...code.matchAll(/^ +pub (\w+): (.+)$/gm)].map(([, field, type]) => ({ name: field, type })) }
  const inside = /^pub fn [\w.]+(?:<[^(]*>)?\(([\s\S]*)\)(?: -> .+)?$/.exec(code)[1]
  return { kind, name, rows: apart(inside).map((part) => {
    const [, mode, param, type] = /^(mut |move )?(\w+): ([\s\S]+)$/.exec(part)
    return { name: param, type: `${mode === 'mut ' ? mode : ''}${type}` }
  }) }
}

// Splits parameters at their commas, but not at those inside a type such as `|u64, u64| -> Msg`.
function apart(text) {
  const parts = ['']
  let depth = 0
  let closure = false
  for (const [i, letter] of [...text].entries()) {
    if (letter === '|') closure = !closure
    else if ('<(['.includes(letter)) depth++
    else if (')]'.includes(letter) || (letter === '>' && text[i - 1] !== '-')) depth--
    if (letter === ',' && !depth && !closure) parts.push('')
    else parts[parts.length - 1] += letter
  }
  return parts.map((part) => part.trim()).filter(Boolean)
}

// Every `pub` of a file: its /// text in paragraphs, and its signature or whole type.
export function publicItems(source) {
  const items = []
  const lines = source.split('\n')
  for (let i = 0; i < lines.length; i++) {
    if (!/^pub (fn|struct|enum|const) /.test(lines[i])) continue
    let from = i
    while (/^(\/\/\/|@)/.test(lines[from - 1] ?? '')) from--
    const text = lines.slice(from, i).filter((line) => line.startsWith('///')).map((line) => line.slice(3).trim() || '\n').join(' ').split('\n').map((part) => part.trim()).filter(Boolean)
    let code = lines[i]
    if (code.startsWith('pub fn')) {
      while (!code.includes('{') && i + 1 < lines.length) code += `\n${lines[++i]}`
      code = code.replace(/\s*\{[\s\S]*$/, '')
    } else if (code.startsWith('pub const')) code = code.replace(/\s*=.*$/, '')
    else if (code.trimEnd().endsWith('{')) while (lines[i] !== '}') code += `\n${lines[++i]}`
    items.push({ text, code })
  }
  return items
}
