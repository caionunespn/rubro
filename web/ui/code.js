// Only digits stay in the input of a `code`: the boxes show nothing else, and a letter
// nobody sees would take a press of the delete key.
customElements.define('rubro-code', class extends HTMLElement {
  connectedCallback() { this.addEventListener('input', this, true) }

  handleEvent({ target, isComposing }) {
    if (isComposing) return
    const digits = target.value.replace(/[^0-9]/g, '').slice(0, this.dataset.length)
    if (target.value !== digits) target.value = digits
  }
})
