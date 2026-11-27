import { formatDueDate } from '../utils/dates';
import { CalendarIcon } from './Icons';

export function DueDate({ dueDate, today, overdue }) {
  if (!dueDate) {
    return null;
  }

  const label = formatDueDate(dueDate, today);
  if (!label) {
    return null;
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
        overdue ? 'text-[#e07a73]' : 'text-[#8f8f8f]'
      }`}
    >
      <CalendarIcon className="h-3.5 w-3.5 shrink-0" />
      <span>{label}</span>
    </span>
  );
}
