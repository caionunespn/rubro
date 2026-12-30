// The button that clears a search goes away with the text, so the focus goes to the input.
customElements.define('rubro-search', class extends HTMLElement {
  connectedCallback() { this.addEventListener('click', this, true) }

  handleEvent(event) {
    if (event.target.closest('button')) this.querySelector('input').focus()
  }
})
