import { useTasks } from '../hooks/useTasks';

export function SummaryRow() {
  const { counts, clearCompleted } = useTasks();

  let remainingLabel = '0 tasks left';
  if (counts.all > 0 && counts.active === 0) {
    remainingLabel = 'All done';
  } else if (counts.active === 1) {
    remainingLabel = '1 task left';
  } else if (counts.active > 1) {
    remainingLabel = `${counts.active} tasks left`;
  }

  const hasCompleted = counts.completed > 0;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-1">
      <p className="text-sm font-medium tabular-nums text-[#8f8f8f]">
        {remainingLabel}
      </p>

      <button
        type="button"
        onClick={clearCompleted}
        disabled={!hasCompleted}
        className="inline-flex min-h-[44px] items-center rounded-full px-3 text-sm font-medium tabular-nums text-[#d4d4d4] transition-colors duration-150 hover:bg-white/5 hover:text-white active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#d4d4d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
      >
        {hasCompleted ? `Clear completed (${counts.completed})` : 'Clear completed'}
      </button>
    </div>
  );
}
