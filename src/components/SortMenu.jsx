import { useEffect, useRef, useState } from 'react';
import { SORT_MENU_ITEMS } from '../utils/constants';
import { CheckIcon, SortIcon } from './Icons';

export function SortMenu({ sortBy, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handlePointerDown(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  function handleSelect(value) {
    onChange(value);
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Sort tasks"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#1a1a1a] text-[#d4d4d4] transition-colors duration-150 hover:border-white/20 hover:bg-[#222222] hover:text-white active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        <SortIcon className="h-[19px] w-[19px]" />
      </button>

      {isOpen && (
        <div
          role="menu"
          aria-label="Sort by"
          className="absolute right-0 z-30 mt-2 w-48 max-w-[calc(100vw-2rem)] origin-top-right rounded-2xl border border-white/10 bg-[#1c1c1c] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
        >
          <p className="px-3 pb-1.5 pt-2 text-xs font-semibold text-[#8f8f8f]">
            Sort by
          </p>
          <div className="flex flex-col gap-0.5">
            {SORT_MENU_ITEMS.map((item) => {
              const isSelected = sortBy === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  onClick={() => handleSelect(item.value)}
                  className={`flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 text-left text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                    isSelected
                      ? 'bg-[#2a2a2a] font-semibold text-[#f5f5f5]'
                      : 'font-normal text-[#b5b5b5] hover:bg-white/5 hover:text-[#f5f5f5]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isSelected && <CheckIcon className="h-4 w-4 shrink-0 text-white" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
