import { CloseIcon } from './Icons';

export function Toast({ toast, onUndo, onDismiss }) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none"
    >
      {toast && (
        <div
          key={toast.id}
          className="pointer-events-auto relative mb-3 overflow-hidden rounded-2xl border border-white/15 bg-[#202020] pl-4 pr-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
        >
          <div className="flex min-h-[48px] items-center justify-between gap-2 py-1">
            <span className="min-w-0 truncate text-sm font-medium text-[#f5f5f5]">
              {toast.message}
            </span>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={onUndo}
                className="inline-flex min-h-[44px] items-center rounded-full px-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-white/10 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Undo
              </button>

              <button
                type="button"
                onClick={onDismiss}
                aria-label="Dismiss notification"
                className="flex h-11 w-11 items-center justify-center rounded-full text-[#8f8f8f] transition-colors duration-150 hover:bg-white/10 hover:text-[#f5f5f5] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className="toast-progress-bar h-[2px] w-full bg-white/40"
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );
}
