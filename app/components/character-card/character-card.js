import { LitElement, html } from 'lit-element';
import { styles } from './character-card.css.js';

class CharacterCard extends LitElement {
    static get is () {
    return 'character-card';
  }

  static get properties () {
    return {
      character: { type: Object },
      isFavorite: { type: Boolean }
    };
  }

  static get styles () {
    return styles;
  }

  _toggleFavorite () {
    this.dispatchEvent(new CustomEvent('toggle-favorite', {
      detail: this.character,
      bubbles: true,
      composed: true
    }));
  }

  _openModal () {
    this.dispatchEvent(new CustomEvent('open-modal', {
      detail: this.character,
      bubbles: true,
      composed: true
    }));
  }

  render () {
    if (!this.character) return null;

    return html`
      <div class="card">
        <img
          src="${this.character.image}"
          alt="${this.character.name}"
          @click="${this._openModal}"
        />

        <h3>${this.character.name}</h3>

        <button @click="${this._toggleFavorite}">
          ${this.isFavorite ? '⭐ Quitar' : '☆ Agregar'}
        </button>
      </div>
    `
  }
}

customElements.define(CharacterCard.is, CharacterCard);