import { LitElement, html } from 'lit-element';
import { styles } from './favorite-page.css.js';
import '../../components/character-card/character-card.js';

export class FavoritePage extends LitElement {
    constructor() {
    super();
    this.favorites = [];
  } 
  
  static get is() {
    return 'favorite-page';
  }

  static properties() {
    favorites: { type: Array }
  };

 static get styles () {
    return styles
  }

  connectedCallback() {
    super.connectedCallback();
    this.loadFavorites();
  }

  loadFavorites() {
    const stored = localStorage.getItem('favorites');
    this.favorites = stored ? JSON.parse(stored) : [];
  }

  toggleFavorite(e) {
    const character = e.detail;

    this.favorites = this.favorites.filter(
      (fav) => fav.id !== character.id
    );

    localStorage.setItem('favorites', JSON.stringify(this.favorites));
  }

  render() {
    return html`
      <section class="container">
        <h2>Favoritos</h2>

        ${this.favorites.length === 0
          ? html`<p>No tienes personajes favoritos</p>`
          : html`
              <div class="grid">
                ${this.favorites.map(
                  (char) => html`
                    <character-card
                      .character=${char}
                      .isFavorite=${true}
                      @toggle-favorite=${this.toggleFavorite}
                    ></character-card>
                  `
                )}
              </div>
            `}
      </section>
    `
  }
}

customElements.define(FavoritePage.is, FavoritePage);