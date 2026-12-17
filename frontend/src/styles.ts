import { css } from "lit";

/** Styles shared by the panel, dialog and card. Uses HA theme variables. */
export const sharedStyles = css`
  :host {
    --upkeep-overdue: var(--error-color, #db4437);
    --upkeep-due: var(--warning-color, #ffa600);
    --upkeep-upcoming: var(--info-color, #039be5);
    --upkeep-ok: var(--success-color, #43a047);
    --upkeep-muted: var(--secondary-text-color, #727272);
  }
  button {
    font: inherit;
    cursor: pointer;
  }
  .btn {
    border: 1px solid var(--divider-color, #e0e0e0);
    background: none;
    color: var(--primary-text-color);
    border-radius: 18px;
    padding: 6px 14px;
    min-height: 36px;
  }
  .btn:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }
  .btn.primary {
    background: var(--primary-color, #03a9f4);
    border-color: var(--primary-color, #03a9f4);
    color: var(--text-primary-color, #fff);
  }
  .btn.danger {
    color: var(--error-color, #db4437);
  }
  .icon-btn {
    border: none;
    background: none;
    color: var(--secondary-text-color);
    width: 40px;
    height: 40px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
  }
  .icon-btn:hover {
    background: var(--secondary-background-color, #f5f5f5);
  }
  .chip {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    border-radius: 12px;
    padding: 2px 8px;
    font-size: 12px;
    line-height: 18px;
    background: var(--secondary-background-color, #f0f0f0);
    color: var(--primary-text-color);
    white-space: nowrap;
  }
  .due-text {
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
  }
  .due-text.s-overdue {
    color: var(--upkeep-overdue);
  }
  .due-text.s-due {
    color: var(--upkeep-due);
  }
  .due-text.s-upcoming {
    color: var(--upkeep-upcoming);
  }
  .due-text.s-ok,
  .due-text.s-snoozed,
  .due-text.s-done {
    color: var(--upkeep-muted);
  }
  .muted {
    color: var(--secondary-text-color);
  }
`;
