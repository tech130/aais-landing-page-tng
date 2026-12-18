import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import styles from './Modal.module.css';

/**
 * Accessible modal dialog using the native <dialog> element:
 * focus is trapped by the browser, Escape closes it, focus returns to
 * the element that opened it, and the page behind is inert.
 */
export default function Modal({ open, onClose, label, children, size = 'wide' }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (open && !dialog.open) {
      dialog.showModal();
      document.body.classList.add('is-locked');
    }
    if (!open && dialog.open) dialog.close();
    return () => document.body.classList.remove('is-locked');
  }, [open]);

  return createPortal(
    <dialog
      ref={dialogRef}
      className={`${styles.dialog} ${size === 'portrait' ? styles.portrait : ''}`}
      aria-label={label}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className={styles.inner}>
        <button type="button" className={styles.close} onClick={onClose} autoFocus>
          <X aria-hidden="true" />
          <span className="visually-hidden">Close</span>
        </button>
        {open && children}
      </div>
    </dialog>,
    document.body,
  );
}
