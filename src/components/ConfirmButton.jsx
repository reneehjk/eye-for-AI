import styles from './ConfirmButton.module.css';

/**
 * Pill confirm button: muted when nothing selected, teal when active.
 */
export default function ConfirmButton({ active, label = 'Confirm', onClick, disabled }) {
  return (
    <button
      type="button"
      className={`${styles.button} ${active ? styles.buttonActive : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}
