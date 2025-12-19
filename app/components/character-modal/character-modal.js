import { LitElement, html } from 'lit-element';
import { styles } from './character-modal.css.js';

export class CharacterModal extends LitElement {
  constructor() {
    super();
    this.open = false;
    this.character = null;
  }

  static get is() {
    return 'character-modal';
  }

  static get properties() {
    return {
      open: { type: Boolean },
      character: { type: Object }
    };
  }

  static get styles() {
    return styles;
  }

  close() {
    this.open = false;
    this.dispatchEvent(new CustomEvent('close-modal', {
      bubbles: true,
      composed: true
    }));
  }

  _stop(e) {
    e.stopPropagation();
  }

  render() {
    if (!this.open || !this.character) return null;


    return html`
      <div class="modal-overlay" @click="${this.close}">
        <div class="modal-card" @click="${this._stop}">
          <button class="close-btn" @click="${this.close}">✕</button>

          <img class="modal-img" src="${this.character.image}" />

          <h2 class="modal-name">${this.character.name}</h2>

          <div class="tags">
            <span class="my-tag tag-blue">Estado: ${this.character.status}</span>
            <span class="my-tag tag-purple">Género: ${this.character.gender}</span>
            <span class="my-tag tag-green">Especie: ${this.character.species}</span>
            <span class="my-tag tag-yellow">
              Origen: ${this.character.origin.name}
            </span>
            <span class="my-tag tag-orange">
              Ubicación: ${this.character.location.name}
            </span>
          </div>
        </div>
      </div>
    `
  }
}

customElements.define(CharacterModal.is, CharacterModal);
