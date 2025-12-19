import { LitElement, html } from "lit-element";
import { styles } from "./home-page.css.js";
import "../../components/character-card/character-card.js";
import "../../components/character-modal/character-modal.js";
import "../../components/pagination-controls/pagination-controls.js";

class HomePage extends LitElement {
   constructor() {
    super();
    this.characters = [];
    this.favorites = [];
    this.page = 1;
    this.totalPages = 1;
    this.pageSize = 20;
    this.search = "";
    this.view = "home";
    this.selectedCharacter = null;
    this.isModalOpen = false;
  }
  
  static get is() {
    return "home-page";
  }

  static get properties() {
    return {
      characters: { type: Array },
      favorites: { type: Array },
      page: { type: Number },
      totalPages: { type: Number },
      pageSize: { type: Number },
      search: { type: String },
      view: { type: String },
      selectedCharacter: { type: Object },
      isModalOpen: { type: Boolean },
    };
  }

  static get styles() {
    return styles;
  }

 

  connectedCallback() {
    super.connectedCallback();
    this._loadCharacters();
    this._loadFavorites();
  }

  async _loadCharacters() {
    const params = new URLSearchParams({
      page: this.page,
      ...(this.search && { name: this.search }),
    });

    const res = await fetch(
      `https://rickandmortyapi.com/api/character?${params}`
    );
    const data = await res.json();

    this.characters = data.results || [];
    this.totalPages = data.info?.pages || 1;
  }

  _loadFavorites() {
    const stored = localStorage.getItem("favorites");
    this.favorites = stored ? JSON.parse(stored) : [];
  }

  _onSearch(e) {
    this.search = e.target.value;
    this.page = 1;
    this._loadCharacters();
  }

  _toggleFavorite(e) {
    const character = e.detail;
    const exists = this.favorites.some((f) => f.id === character.id);

    this.favorites = exists
      ? this.favorites.filter((f) => f.id !== character.id)
      : [...this.favorites, character];

    localStorage.setItem("favorites", JSON.stringify(this.favorites));
  }

  _getVisibleItems() {
    if (this.view === "home") {
      return this.characters;
    }

    const start = (this.page - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.favorites.slice(start, end);
  }

  _getTotalPages() {
    if (this.view === "home") {
      return this.totalPages;
    }

    return Math.ceil(this.favorites.length / this.pageSize) || 1;
  }

  _changeView(view) {
    this.view = view;
    this.page = 1;

    if (view === "home") {
      this._loadCharacters();
    }
  }

  _isFavorite(id) {
    return this.favorites.some((f) => f.id === id);
  }

  _openModal(e) {
    this.selectedCharacter = e.detail;
    this.isModalOpen = true;
  }

  _closeModal() {
    this.isModalOpen = false;
    this.selectedCharacter = null;
  }

  render() {
    return html`
      <header class="header">
        <input
          class="search"
          placeholder="Buscar personaje..."
          @input=${this._onSearch}
        />

        <button @click=${() => this._changeView("favorites")}>
          ⭐ Favoritos (${this.favorites.length})
        </button>

        <button @click=${() => this._changeView("home")}>🏠 Home</button>
      </header>

      <div class="grid">
        ${this._getVisibleItems().map(
          (char) => html`
            <character-card
              .character=${char}
              .isFavorite=${this._isFavorite(char.id)}
              @toggle-favorite=${this._toggleFavorite}
              @open-modal=${this._openModal}
            ></character-card>
          `
        )}
      </div>

      <pagination-controls
        .page=${this.page}
        .totalPages=${this._getTotalPages()}
        @page-change=${(e) => {
          this.page = e.detail;

          if (this.view === "home") {
            this._loadCharacters();
          }
        }}
      ></pagination-controls>

      <character-modal
        .open=${this.isModalOpen}
        .character=${this.selectedCharacter}
        @close-modal=${this._closeModal}
      ></character-modal>
    `
  }
}

customElements.define(HomePage.is, HomePage);
