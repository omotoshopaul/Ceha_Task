import { FILTERS } from '../utils/constants';

export function EmptyState({ totalCount, filter }) {
  let message = 'No tasks yet. Add your first one.';

  if (totalCount > 0) {
    if (filter === FILTERS.ACTIVE) {
      message = "You're all caught up";
    } else if (filter === FILTERS.COMPLETED) {
      message = 'Nothing here yet';
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center rounded-3xl border border-dashed border-white/10 px-6 py-14 text-center">
      <p className="text-sm font-medium text-[#8f8f8f]">{message}</p>
    </div>
  );
}
