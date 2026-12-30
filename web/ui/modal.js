// What a browser leaves to a script for a window over the page. `modal` draws it.

// Safari does not focus a button that is pressed, so the last one is kept here.
let pressed
addEventListener('click', (event) => { pressed = event.target.closest?.('button, a, [tabindex]') }, true)

const ancestors = (element) => element?.parentElement ? [element.parentElement, ...ancestors(element.parentElement)] : []

const beside = (dialog, { clientX, clientY }) => {
  const box = dialog.getBoundingClientRect()
  return clientX < box.left || clientX > box.right || clientY < box.top || clientY > box.bottom
}

customElements.define('rubro-modal', class extends HTMLElement {
  // The keyboard of a phone covers the page and does not make it smaller, so a window
  // at the bottom has to know what is left. A zoomed page is smaller for another reason.
  fit = () => {
    if (!this.dialog) return
    const { height, offsetTop, scale } = visualViewport
    const hidden = scale > 1.01 ? 0 : Math.max(0, innerHeight - height - offsetTop)
    this.dialog.style.setProperty('--rubro-hidden', `${hidden}px`)
    this.dialog.style.setProperty('--rubro-seen', hidden ? `${height}px` : '100dvh')
  }

  connectedCallback() {
    for (const name of ['resize', 'scroll']) visualViewport.addEventListener(name, this.fit)
    const active = document.activeElement
    this.opener ??= active && active !== document.body ? active : pressed
    this.around ??= ancestors(this.opener)
    // Its content is put into it in the same step, but after it.
    queueMicrotask(() => this.open())
  }

  disconnectedCallback() {
    // A move in the page also takes it out, and puts it back at once.
    queueMicrotask(() => {
      if (this.isConnected) return
      for (const name of ['resize', 'scroll']) visualViewport.removeEventListener(name, this.fit)
      this.leave()
    })
  }

  open() {
    const dialog = this.querySelector('dialog')
    if (!this.isConnected || !dialog || dialog.matches(':modal')) return
    if (!this.dialog) this.listen(dialog)
    this.dialog = dialog
    dialog.toggleAttribute('data-scrollbar', innerWidth > document.documentElement.clientWidth)
    dialog.removeAttribute('open')
    dialog.showModal()
    const near = 'near' in dialog.dataset
    if (near && this.opener) this.place(dialog, this.opener.getBoundingClientRect())
    // On a phone, the focus in an input would bring the keyboard over what just opened.
    const first = near && matchMedia('(pointer: fine)').matches && dialog.querySelector('input, [role="menuitem"]:enabled')
    ;(first || dialog).focus()
  }

  // Back to the button that opened it, or to what is left around it if that one is gone.
  leave() {
    if (this.opener?.isConnected) return this.opener.focus()
    const place = this.around.find((element) => element.isConnected)
    if (!place || place === document.body) return
    place.tabIndex = -1
    place.addEventListener('blur', () => place.removeAttribute('tabindex'), { once: true })
    place.focus()
  }

  listen(dialog) {
    const close = () => dialog.querySelector(':scope > [data-close]')?.click()
    // A file input inside sends a `cancel` of its own.
    dialog.addEventListener('cancel', (event) => {
      if (event.target !== dialog) return
      event.preventDefault()
      close()
    })
    // A second Escape closes it in any case, and then the app has to know. If the app
    // keeps it open, it comes back.
    dialog.addEventListener('close', (event) => {
      if (event.target !== dialog || !this.isConnected) return
      close()
      setTimeout(() => this.open(), 100)
    })
    if (dialog.getAttribute('role') === 'alertdialog') return
    // Both ends of the press count: selecting a text can end beside the window.
    let started = false
    dialog.addEventListener('pointerdown', (event) => { started = beside(dialog, event) })
    dialog.addEventListener('click', (event) => {
      if (started && beside(dialog, event)) close()
      started = false
    })
  }

  // Under the button that opened it, on the side with more room, and inside the window.
  place(dialog, button) {
    const set = (name, pixels) => dialog.style.setProperty(name, `${Math.max(8, pixels)}px`)
    dialog.dataset.placed = ''
    set('--rubro-wide', button.width)
    const start = button.left + button.right < innerWidth ? button.left : button.right - dialog.offsetWidth
    set('--rubro-x', Math.min(start, innerWidth - dialog.offsetWidth - 8))
    set('--rubro-y', Math.min(button.bottom + 4, innerHeight - dialog.offsetHeight - 8))
  }
})
