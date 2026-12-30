// Tells the page which day it is where the person is, such as "2026-12-9".
customElements.define('rubro-today', class extends HTMLElement {
  connectedCallback() {
    const root = this.closest('[data-bw-island]')
    if (!root || root.dataset.bwHydrated === '1') return queueMicrotask(() => this.tell())
    // A page from the server listens only when its app is there.
    this.wait = new MutationObserver(() => {
      if (root.dataset.bwHydrated !== '1') return
      this.wait.disconnect()
      queueMicrotask(() => this.tell())
    })
    this.wait.observe(root, { attributeFilter: ['data-bw-hydrated'] })
  }

  disconnectedCallback() { this.wait?.disconnect() }

  tell() {
    const input = this.querySelector('input')
    if (!input) return
    const now = new Date()
    input.value = [now.getFullYear(), now.getMonth() + 1, now.getDate()].join('-')
    input.dispatchEvent(new Event('input', { bubbles: true }))
  }
})
