// Finds the point of a chart under the mouse or a finger, and skips names that do not
// fit. The keyboard needs no script.
customElements.define('rubro-chart', class extends HTMLElement {
  connectedCallback() {
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'pointerleave']) this.addEventListener(type, this)
    this.size = new ResizeObserver(() => this.fit())
    this.size.observe(this)
  }

  disconnectedCallback() { this.size.disconnect() }

  // Blood writes the point that is read in `data-at`, also when the app changes it.
  read(at) {
    if (at === this.dataset.at || at === this.sent) return
    this.sent = at
    const input = this.querySelector('[data-point]')
    input.value = at
    input.dispatchEvent(new Event('input', { bubbles: true }))
    queueMicrotask(() => { this.sent = undefined })
  }

  under(event) {
    const box = this.querySelector('.rubro-chart-plot').getBoundingClientRect()
    const last = this.dataset.all - 1
    return String(Math.max(0, Math.min(last, Math.round((event.clientX - box.left) / box.width * last))))
  }

  handleEvent(event) {
    if (this.dataset.all === '0' || !event.isPrimary) return
    this[event.type](event, event.pointerType === 'mouse')
  }

  pointerdown(event, mouse) {
    if (mouse || !event.target.closest('.rubro-chart-plot')) return
    this.finger = { before: this.dataset.at, at: this.under(event), x: event.clientX }
    this.read(this.finger.at)
  }

  pointermove(event, mouse) {
    if (mouse ? event.target.closest('.rubro-chart-plot') : this.finger) this.read(this.under(event))
    else if (mouse) this.read('')
  }

  // A tap on the point that was read closes it.
  pointerup(event) {
    if (this.finger && this.finger.before === this.finger.at && Math.abs(event.clientX - this.finger.x) < 8) this.read('')
    this.finger = undefined
  }

  // The page took the finger to scroll, so nothing was read.
  pointercancel() {
    if (this.finger) this.read(this.finger.before)
    this.finger = undefined
  }

  pointerleave(event, mouse) { if (mouse) this.read('') }

  fit() {
    const names = this.querySelector('.rubro-chart-names')
    if (!names) return
    const widest = Math.max(...Array.from(names.children, (name) => name.offsetWidth))
    const apart = names.offsetWidth / Math.max(this.dataset.all - 1, 1)
    this.style.setProperty('--rubro-chart-every', Math.max(1, Math.ceil((widest + 8) / apart)))
  }
})
