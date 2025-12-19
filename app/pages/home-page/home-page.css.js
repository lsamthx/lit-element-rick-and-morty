import { css } from 'lit-element';

export const styles = css`
  .header {
    display: flex;
    gap: 12px;
    padding: 16px;
    margin-top: 12px;
  }

  .search {
    flex: 1;
    padding: 10px;
    border-radius: 10px;
    border: none;
    width: 30%;
    background: #1e293b;
    color: white;
  }

  button {
    background: #14a5b8ff;
    border: none;
    padding: 8px 12px;
    border-radius: 10px;
    cursor: pointer;
  }

  .grid {
    padding: 24px;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 20px;
  }
`