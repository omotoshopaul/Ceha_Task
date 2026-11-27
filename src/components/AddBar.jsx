import { PlusIcon } from './Icons';

export function AddBar({ onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex min-h-[54px] w-full items-center gap-3 rounded-full border border-white/10 bg-[#1a1a1a] px-5 text-left text-[15px] font-medium text-[#8f8f8f] transition-all duration-150 hover:border-white/20 hover:bg-[#222222] hover:text-[#d4d4d4] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
    >
      <PlusIcon className="h-5 w-5 shrink-0 text-[#f5f5f5]" />
      <span>Add a new task…</span>
    </button>
  );
}
