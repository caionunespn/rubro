// Finds the point of a chart under the mouse or a finger, and skips names that do not
// fit. The keyboard needs it only in a grid.
const share = (at, from, size) => Math.min(Math.max((at - from) / size, 0), 1)
const FIND = {
  // The first and the last point are at the sides.
  line: (x, y, box, all) => Math.round(share(x, box.left, box.width) * (all - 1)),
  // Each point has a room of its own.
  bars: (x, y, box, all) => Math.min(Math.floor(share(x, box.left, box.width) * all), all - 1),
  // The parts of a circle, which end at these shares of it.
  turn(x, y, box, all, plot) {
    const ring = plot.querySelector('[data-ends]')
    const { left, top, width, height } = ring.getBoundingClientRect()
    const turn = Math.atan2(x - left - width / 2, top + height / 2 - y) / 2 / Math.PI
    const at = ring.dataset.ends.split(' ').findIndex((end) => (turn + 1) % 1 < end)
    return at < 0 ? 0 : at
  },
  // The thing that is nearest.
  near(x, y, box, all, plot) {
    const far = ({ left, top, width, height }) => Math.hypot(x - left - width / 2, y - top - height / 2)
    const things = Array.from(plot.querySelectorAll('[data-i]'), (thing) => [far(thing.getBoundingClientRect()), thing.dataset.i])
    return things.reduce((best, one) => (one[0] < best[0] ? one : best), [Infinity, ''])[1]
  },
}

customElements.define('rubro-chart', class extends HTMLElement {
  connectedCallback() {
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'pointerleave', 'keydown']) this.addEventListener(type, this)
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
    // A finger stays with the thing that it touched first, so this looks at where it is.
    const thing = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-i]')
    if (this.contains(thing)) return thing.dataset.i
    const plot = this.querySelector('.rubro-chart-plot')
    return String(FIND[this.dataset.how](event.clientX, event.clientY, plot.getBoundingClientRect(), +this.dataset.all, plot))
  }

  handleEvent(event) {
    if (this.dataset.all === '0' || event.isPrimary === false) return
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

  // In a grid, the keys go as far as a line of it in one of the two directions.
  keydown(event) {
    const { across, down } = this.dataset
    const step = down && { ArrowLeft: -across, ArrowRight: +across, ArrowUp: -down, ArrowDown: +down }[event.key]
    if (!step) return
    event.preventDefault()
    const at = +event.target.value + step
    if (at >= 0 && at < this.dataset.all) this.read(String(at))
  }

  fit() {
    const names = this.querySelector('.rubro-chart-names')
    if (!names) return
    const [first, second] = names.children
    const widest = Math.max(...Array.from(names.children, (name) => name.offsetWidth))
    const apart = second ? second.offsetLeft - first.offsetLeft : names.offsetWidth
    this.style.setProperty('--rubro-chart-every', Math.max(1, Math.ceil((widest + 8) / apart)))
  }
})
