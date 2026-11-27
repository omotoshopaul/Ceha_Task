import { useTasks } from '../hooks/useTasks';
import { FILTER_OPTIONS } from '../utils/constants';

export function FilterTabs() {
  const { filter, setFilter, counts } = useTasks();

  return (
    <div
      role="tablist"
      aria-label="Filter tasks"
      className="grid grid-cols-3 gap-1 rounded-full border border-white/10 bg-[#1a1a1a] p-1"
    >
      {FILTER_OPTIONS.map((option) => {
        const isSelected = filter === option.value;
        const count = counts[option.value];

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => setFilter(option.value)}
            className={`flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2 text-xs font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 sm:px-3 sm:text-sm ${
              isSelected
                ? 'bg-[#2c2c2c] text-[#f5f5f5] shadow-sm'
                : 'text-[#8f8f8f] hover:text-[#d4d4d4]'
            }`}
          >
            <span>{option.label}</span>
            <span
              className={`hidden tabular-nums min-[360px]:inline ${
                isSelected ? 'text-[#d4d4d4]' : 'text-[#6e6e6e]'
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
