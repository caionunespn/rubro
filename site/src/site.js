const root = document.documentElement
const system = matchMedia('(prefers-color-scheme: dark)')
const store = (key, value) => { try { localStorage.setItem(key, value) } catch {} }

// Light or dark, for the page and for the galleries in it.
const button = document.querySelector('[data-theme-button]')
const frames = [...document.querySelectorAll('.phone iframe')]
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : system.matches)
function follow() {
  const mode = isDark() ? 'dark' : 'light'
  button?.setAttribute('aria-pressed', String(isDark()))
  for (const { contentWindow, contentDocument } of frames) {
    if (contentWindow?.bloodNative) contentWindow.bloodNative.theme(mode)
    else if (contentDocument) contentDocument.documentElement.dataset.theme = mode
  }
}
button?.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark'
  store('rubro-theme', root.dataset.theme)
  follow()
})
system.addEventListener('change', follow)
for (const frame of frames) frame.addEventListener('load', follow)
follow()

// Blood Native or blood-web. A link to something about one kit shows that kit.
const KITS = ['native', 'web']
const kit = document.querySelector('.kit select')
function choose(name) {
  root.dataset.kit = name
  if (kit) kit.selectedIndex = KITS.indexOf(name)
}
function find() {
  // Every id of the site is written the same in an address.
  const place = document.getElementById(location.hash.slice(1))
  const hidden = place && KITS.find((name) => name !== root.dataset.kit && place.closest(`.only-${name}`))
  if (!hidden) return
  choose(hidden)
  place.scrollIntoView()
}
kit?.addEventListener('change', () => {
  choose(KITS[kit.selectedIndex])
  store('rubro-kit', root.dataset.kit)
})
choose(root.dataset.kit)
addEventListener('hashchange', find)
find()

const said = document.getElementById('said')
for (const copy of document.querySelectorAll('[data-copy]')) {
  const press = copy.querySelector('button')
  const text = press.textContent
  let timer
  press.addEventListener('click', async () => {
    let done = copy.dataset.done
    try { await navigator.clipboard.writeText(copy.dataset.copy) } catch { done = copy.dataset.failed }
    press.textContent = said.textContent = done
    clearTimeout(timer)
    timer = setTimeout(() => {
      press.textContent = text
      said.textContent = ''
    }, 2000)
  })
}

const picker = document.querySelector('.picker')
if (picker) {
  const loaded = new WeakSet()
  const show = () => {
    const name = picker.elements.component.value
    for (const place of document.querySelectorAll('[data-name]')) place.textContent = name
    document.querySelector('.hero [data-copy]').dataset.copy = `npx rubro add ${name}`
    const read = document.querySelector('[data-read]')
    read.href = read.href.replace(/[^/]+\/$/, `${name}/`)
    for (const frame of frames) {
      const address = `${frame.src.split('#')[0]}#/${name}`
      frame.title = frame.title.replace(/\S+$/, name)
      // `replace` keeps the choice out of the history, so Back leaves the page. The frame of
      // the other kit did not load yet, so it only has to know what to load.
      if (loaded.has(frame)) frame.contentWindow.location.replace(address)
      else if (frame.src !== address) frame.src = address
    }
  }
  for (const frame of frames) frame.addEventListener('load', () => loaded.add(frame))
  picker.addEventListener('change', show)
  picker.addEventListener('submit', (event) => event.preventDefault())
  // A browser may bring back the choice from before a reload.
  addEventListener('pageshow', show)
}

// On a wide screen the menu is always open, and on a small one it starts closed.
const menu = document.querySelector('.side details')
if (menu) {
  const wide = matchMedia('(min-width: 60rem)')
  const set = () => { menu.open = wide.matches }
  wide.addEventListener('change', set)
  set()
}

const seen = new IntersectionObserver((entries) => {
  for (const entry of entries) if (entry.isIntersecting) {
    entry.target.classList.add('signed-now')
    seen.unobserve(entry.target)
  }
}, { threshold: 0.6 })
for (const signature of document.querySelectorAll('.signature')) seen.observe(signature)
