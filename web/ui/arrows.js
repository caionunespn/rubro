// The arrow keys inside something that is one stop for the Tab key: tabs, a menu, a list
// of options, a `radio` or the days of a month. `data-way` says how its buttons stand, and each one
// that counts has `data-stop`.
const WAYS = {
  row: { ArrowLeft: -1, ArrowRight: 1 },
  column: { ArrowUp: -1, ArrowDown: 1 },
  choice: { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 },
  week: { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 },
}

customElements.define('rubro-arrows', class extends HTMLElement {
  connectedCallback() { this.addEventListener('keydown', this) }

  handleEvent(event) {
    if (event.isComposing || event.ctrlKey || event.altKey || event.metaKey) return
    const stops = [...this.querySelectorAll('[data-stop]')]
    const input = this.querySelector('input')
    const at = stops.indexOf(event.target)
    const to = this.next(event, stops, at, input)
    if (to) {
      event.preventDefault()
      to.focus()
      if ('press' in this.dataset) to.click()
    } else if (event.target === input && event.key === 'Enter') {
      event.preventDefault()
      stops.find((stop) => !stop.disabled)?.click()
    } else if (at >= 0 && input && (event.key === 'Backspace' || (event.key.length === 1 && event.key !== ' '))) {
      // The letter goes into the search above the list.
      input.focus()
    }
  }

  next({ key }, stops, at, input) {
    const all = stops.length
    if (at >= 0 && key === 'Home') return stops.find((stop) => !stop.disabled)
    if (at >= 0 && key === 'End') return stops.findLast((stop) => !stop.disabled)
    let step = WAYS[this.dataset.way][key]
    if (!step || (at < 0 && step < 0)) return
    if (key === 'ArrowUp' && at === 0 && input) return input
    if ((key === 'ArrowLeft' || key === 'ArrowRight') && getComputedStyle(this).direction === 'rtl') step = -step
    // A row and a column go around. A month ends, as the day after its last is not its first.
    const around = this.dataset.way !== 'week'
    for (let i = at + step, tries = 0; tries < all; i += step, tries++) {
      if (!around && (i < 0 || i >= all)) return
      const stop = stops[(i + all) % all]
      if (stop && !stop.disabled) return stop
    }
  }
})
