const root = document.documentElement
const system = matchMedia('(prefers-color-scheme: dark)')
const button = document.querySelector('[data-theme-button]')
const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : system.matches)

function tellDemos() {
  button.setAttribute('aria-pressed', String(isDark()))
  for (const frame of document.querySelectorAll('.phone iframe')) frame.contentWindow.bloodNative?.theme(isDark() ? 'dark' : 'light')
}
button.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark'
  try { localStorage.setItem('rubro-theme', root.dataset.theme) } catch {}
  tellDemos()
})
system.addEventListener('change', tellDemos)
for (const frame of document.querySelectorAll('.phone iframe')) frame.addEventListener('load', tellDemos)
tellDemos()

const said = document.getElementById('said')
for (const copy of document.querySelectorAll('[data-copy]')) {
  const label = copy.querySelector('span')
  const text = label.textContent
  let timer
  copy.addEventListener('click', async () => {
    let done = copy.dataset.done
    try { await navigator.clipboard.writeText(copy.dataset.copy) } catch { done = copy.dataset.failed }
    copy.classList.toggle('done', done === copy.dataset.done)
    label.textContent = said.textContent = done
    clearTimeout(timer)
    timer = setTimeout(() => {
      copy.classList.remove('done')
      label.textContent = text
      said.textContent = ''
    }, 2000)
  })
}

const picker = document.querySelector('.picker')
if (picker) {
  const show = () => {
    const name = picker.elements.component.value
    for (const place of document.querySelectorAll('[data-name]')) place.textContent = name
    document.querySelector('.hero [data-copy]').dataset.copy = `npx rubro add ${name}`
    const read = document.querySelector('[data-read]')
    read.href = read.href.replace(/[^/]+\/$/, `${name}/`)
    const frame = document.querySelector('.hero iframe')
    frame.title = frame.title.replace(/\S+$/, name)
    // `replace` keeps the choice out of the history, so Back leaves the page.
    frame.contentWindow.location.replace(`${frame.src.split('#')[0]}#/${name}`)
  }
  picker.addEventListener('change', show)
  picker.addEventListener('submit', (event) => event.preventDefault())
  // A browser may bring back the choice from before a reload.
  document.querySelector('.hero iframe').addEventListener('load', show, { once: true })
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
