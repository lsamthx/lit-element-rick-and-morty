import { LitElement, html } from 'lit-element';
import { styles } from './pagination-controls.css.js';

class PaginationControls extends LitElement {
  constructor() {
    super();
    this.page = 1;
    this.totalPages = 1;
  }
  
  static get is() {
    return 'pagination-controls';
  }

  static get properties() {
    return {
      page: { type: Number },
      totalPages: { type: Number }
    };
  }

  static get styles() {
    return styles;
  }


  _changeBy(delta) {
    const next = this.page + delta;
    if (next < 1 || next > this.totalPages) return;
    this._emit(next);
  }

  _goTo(page) {
    if (page < 1 || page > this.totalPages) return;
    this._emit(page);
  }

  _emit(page) {
    this.dispatchEvent(
      new CustomEvent('page-change', {
        detail: page,
        bubbles: true,
        composed: true
      })
    );
  }

  render() {
    if (this.totalPages <= 1) return null;

    const start = Math.max(1, this.page - 2);
    const end = Math.min(this.totalPages, this.page + 2);

    return html`
      <div class="pagination">
        <button
          ?disabled=${this.page === 1}
          @click=${() => this._changeBy(-1)}
        >
          ←
        </button>

        ${Array.from({ length: end - start + 1 }, (_, i) => start + i).map(
          (p) => html`
            <button
              class=${p === this.page ? 'active' : ''}
              @click=${() => this._goTo(p)}
            >
              ${p}
            </button>
          `
        )}

        <button
          ?disabled=${this.page === this.totalPages}
          @click=${() => this._changeBy(1)}
        >
          →
        </button>
      </div>
    `
  }
}

customElements.define(PaginationControls.is, PaginationControls);

