import { useTasks } from '../hooks/useTasks';
import { formatHeaderDate } from '../utils/dates';
import { SortMenu } from './SortMenu';

export function Header() {
  const { today, sortBy, setSortBy } = useTasks();
  const formattedToday = formatHeaderDate(today);

  return (
    <header className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-[2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#f5f5f5] sm:text-[2.25rem]">
          My Tasks
        </h1>
        <p className="mt-1.5 text-sm font-medium text-[#8f8f8f]">
          {formattedToday}
        </p>
      </div>

      <SortMenu sortBy={sortBy} onChange={setSortBy} />
    </header>
  );
}
