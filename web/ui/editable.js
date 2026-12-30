// What an input does not do by itself: Escape goes back to the text that is stored, and
// Enter is the end of the edit.
customElements.define('rubro-editable', class extends HTMLElement {
  connectedCallback() {
    this.addEventListener('keydown', this)
    this.addEventListener('change', this, true)
  }

  handleEvent(event) {
    const input = event.target
    if (event.type === 'change') return void (input.value = input.value.trim())
    // An Enter can also pick a word in Japanese, Chinese or Korean.
    if (event.isComposing || (event.key !== 'Escape' && event.key !== 'Enter')) return
    const changed = () => input.value.trim() !== this.dataset.text || input.ariaInvalid === 'true'
    // With nothing to take back, Escape is for the window around it.
    if (event.key === 'Escape' && !changed()) return
    event.preventDefault()
    if (event.key === 'Escape') input.value = this.dataset.text
    // A value from a script is no change for the browser, and a wrong text has to be told again.
    if (changed()) input.dispatchEvent(new Event('change', { bubbles: true }))
  }
})
