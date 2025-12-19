import { css } from 'lit-element';

export const styles = css`
 .pagination {
    display: flex;
    align-items: end;
    gap: 8px;
    justify-content: center;
    margin-top: 8px;
    margin-bottom: 16px;
  }

  button {
    padding: 6px 12px;
    border-radius: 8px;
    border: none;
    cursor: pointer;
    background: #0f172a;
    color: white;
  }

  button.active {
    background: #8b5cf6;
  }

  button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`