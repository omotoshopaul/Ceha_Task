import { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export function Modal({ isOpen, onClose, title, titleId, children }) {
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    previousFocusRef.current = document.activeElement;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !dialogRef.current) {
        return;
      }

      const focusables = Array.from(
        dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
      ).filter((el) => {
        if (el.type === 'radio' && !el.checked) {
          return false;
        }
        return true;
      });

      if (focusables.length === 0) {
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey) {
        if (
          document.activeElement === first ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (
        document.activeElement === last ||
        !dialogRef.current.contains(document.activeElement)
      ) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', handleKeyDown);

      const previous = previousFocusRef.current;
      if (previous && typeof previous.focus === 'function' && document.contains(previous)) {
        previous.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div
      onMouseDown={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-[2px] sm:items-center sm:p-4"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="modal-enter max-h-[90dvh] w-full overflow-y-auto rounded-t-[32px] border-t border-white/10 bg-[#161616] px-5 pt-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-[0_-12px_48px_rgba(0,0,0,0.75)] sm:max-w-md sm:rounded-[32px] sm:border sm:border-white/10 sm:p-6 sm:shadow-[0_24px_80px_rgba(0,0,0,0.8)]"
      >
        {/* Subtle bottom-sheet handle on mobile */}
        <div
          className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20 sm:hidden"
          aria-hidden="true"
        />

        <div className="mb-5 flex items-center justify-between gap-3">
          <h2
            id={titleId}
            className="text-xl font-extrabold tracking-[-0.02em] text-[#f5f5f5]"
          >
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="-mr-1.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#8f8f8f] transition-colors duration-150 hover:bg-white/10 hover:text-[#f5f5f5] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}
