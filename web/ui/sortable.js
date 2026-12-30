// Moves the rows of a `sortable` while a finger, a mouse or the keyboard takes one. The
// app only hears of a row that was dropped somewhere else.

// How close to the edge of the window a dragged row starts to scroll the page, in pixels.
const EDGE = 56

customElements.define('rubro-sortable', class extends HTMLElement {
  connectedCallback() {
    for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'click', 'keydown', 'keyup', 'focusout']) this.addEventListener(type, this)
  }

  disconnectedCallback() { this.move = null }

  handleEvent(event) {
    const grip = event.target.closest?.('.rubro-sortable-grip')
    if (grip?.closest('rubro-sortable') === this) this[event.type](event, grip)
  }

  rows() { return [...this.querySelector('ol').children] }

  say(what, row, place) {
    const text = this.dataset[`say${what}`]
    const words = { name: row.dataset.name, at: place + 1, all: this.rows().length }
    return text.replace(/\{(\w+)\}/g, (all, word) => words[word] ?? all)
  }

  tell(what, row, place) { this.querySelector(':scope > [role="status"]').textContent = this.say(what, row, place) }

  lift(how, row) {
    const rows = this.rows()
    const from = rows.indexOf(row)
    this.move = { how, rows, row, from, to: from, by: 0, boxes: rows.map((each) => each.getBoundingClientRect()), scroll: scrollY }
    this.querySelector('ol').dataset.moving = how
    row.dataset.lifted = ''
    row.querySelector('.rubro-sortable-grip').ariaPressed = 'true'
  }

  // Puts the page back as the app drew it.
  end() {
    const { rows, row, labels } = this.move
    this.move = null
    delete this.querySelector('ol').dataset.moving
    delete row.dataset.lifted
    row.querySelector('.rubro-sortable-grip').removeAttribute('aria-pressed')
    for (const each of rows) each.style.transform = ''
    labels?.forEach((label, i) => rows[i].querySelector('.rubro-sortable-grip').ariaLabel = label)
  }

  drop() {
    const { how, rows, row, from, to } = this.move
    // The app can also have changed the list since the row was lifted.
    const now = this.rows()
    if (now.length !== rows.length || now.some((each, i) => each !== rows[i])) return this.cancel()
    this.end()
    if (from !== to) {
      const input = this.querySelector(':scope > [data-move]')
      input.value = `${from},${to}`
      input.dispatchEvent(new Event('input', { bubbles: true }))
    }
    this.tell('Dropped', row, to)
    // A row that moves in the page loses the focus, and a pointer does not need it back.
    if (how !== 'pointer') row.querySelector('.rubro-sortable-grip').focus()
  }

  cancel() {
    const { row, from } = this.move
    this.end()
    this.tell('Back', row, from)
  }

  // Shows the rows as they will be: the lifted one on its way, and the others out of it.
  show() {
    const { how, rows, boxes, from, to, by } = this.move
    const me = boxes[from]
    const last = boxes.at(-1)
    const gap = rows.length > 1 ? boxes[1].top - boxes[0].bottom : 0
    rows.forEach((row, i) => {
      let shift = 0
      if (i !== from) shift = i > from && i <= to ? -me.height - gap : i < from && i >= to ? me.height + gap : 0
      // It stays in the list, or the page would grow below it and scroll without end.
      else if (how === 'pointer') shift = Math.max(boxes[0].top - me.top, Math.min(last.bottom - me.bottom, by))
      else shift = to > from ? boxes[to].bottom - me.bottom : boxes[to].top - me.top
      row.style.transform = shift ? `translateY(${shift}px)` : ''
    })
  }

  // Follows the pointer: the row lands past each one whose middle its own middle passed.
  drag() {
    const { boxes, from, start, at, scroll } = this.move
    const by = at - start + scrollY - scroll
    const half = (box) => box.top + box.height / 2
    const middle = half(boxes[from]) + by
    let to = boxes.findIndex((box, i) => i < from && middle < half(box))
    if (to < 0) to = Math.max(from, boxes.findLastIndex((box, i) => i > from && middle > half(box)))
    Object.assign(this.move, { by, to })
    this.show()
  }

  // The page scrolls while the row is at the edge of the window and has rows left there.
  // shortcut: only the window scrolls. A list in a box with its own scroll needs the
  // same for that box.
  scroll(move, before) {
    requestAnimationFrame((now) => {
      if (this.move !== move) return
      const { at, start, to, rows } = move
      const over = at > start && to < rows.length - 1 ? Math.max(0, at - innerHeight + EDGE) : at < start && to > 0 ? Math.min(0, at - EDGE) : 0
      if (over) {
        scrollBy(0, over * (now - before) / 64 + Math.sign(over))
        this.drag()
      }
      this.scroll(move, now)
    })
  }

  pointerdown(event, grip) {
    if (event.button !== 0 || !event.isPrimary) return
    this.spent = false
    if (this.move?.how === 'tap') return
    if (this.move) this.cancel()
    this.lift('pointer', grip.closest('li'))
    Object.assign(this.move, { start: event.clientY, at: event.clientY })
    grip.setPointerCapture(event.pointerId)
    this.scroll(this.move, performance.now())
  }

  pointermove(event) {
    if (this.move?.how !== 'pointer') return
    this.move.at = event.clientY
    this.drag()
  }

  pointerup() {
    if (this.move?.how !== 'pointer') return
    // It stood still, so this is a press, and its click comes next.
    if (Math.abs(this.move.by) < 4) return this.end()
    this.rest()
    this.drop()
  }

  pointercancel() {
    if (this.move?.how === 'pointer') this.cancel()
  }

  // The click of a mouse comes right after a drag, and a finger that moved sends none.
  rest() {
    this.spent = true
    setTimeout(() => { this.spent = false })
  }

  // A press picks a row up and the next one puts it down. A screen reader also presses
  // a button with a click, and with nothing before it.
  click(event, grip) {
    if (this.spent) return void (this.spent = false)
    const row = grip.closest('li')
    if (this.move?.how === 'tap') {
      this.move.to = this.rows().indexOf(row)
      return this.drop()
    }
    if (this.move) return
    this.lift('tap', row)
    const grips = this.move.rows.map((each) => each.querySelector('.rubro-sortable-grip'))
    this.move.labels = grips.map((each) => each.ariaLabel)
    grips.forEach((each, i) => { if (each !== grip) each.ariaLabel = this.say('Place', row, i) })
    this.tell('Picked', row, this.move.from)
  }

  keydown(event, grip) {
    const { key } = event
    if (event.ctrlKey || event.altKey || event.metaKey) return
    if (key === 'Escape') {
      if (!this.move) return
      event.preventDefault()
      // The mouse button is still down, and its click comes when it goes up.
      const held = this.move.how === 'pointer'
      this.cancel()
      this.spent = held
      return
    }
    if (key === ' ' || key === 'Enter') {
      // The browser would click the button, also for a key that is held.
      event.preventDefault()
      if (event.repeat || this.move?.how === 'pointer') return
      if (this.move?.how === 'keys') return this.drop()
      if (this.move) return this.click(event, grip)
      this.lift('keys', grip.closest('li'))
      return this.tell('Lifted', this.move.row, this.move.from)
    }
    if (this.move?.how !== 'keys' || (key !== 'ArrowUp' && key !== 'ArrowDown')) return
    event.preventDefault()
    this.move.to = Math.max(0, Math.min(this.move.rows.length - 1, this.move.to + (key === 'ArrowUp' ? -1 : 1)))
    this.show()
    this.move.rows[this.move.to].scrollIntoView({ block: 'nearest' })
    this.tell('Moved', this.move.row, this.move.to)
  }

  // Firefox clicks a button when Space goes up, even if the press was used.
  keyup(event) {
    if (event.key === ' ') event.preventDefault()
  }

  focusout() {
    if (this.move?.how === 'keys') this.cancel()
  }
})
