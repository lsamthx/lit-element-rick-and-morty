import { css } from 'lit-element';

export const styles = css`
  .container {
    padding: 24px;
  }

  h2 {
    margin-bottom: 16px;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 20px;
  }

  p {
    color: #94a3b8;
  }
`