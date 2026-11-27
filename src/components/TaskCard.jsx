import { isTaskOverdue } from '../utils/dates';
import { DueDate } from './DueDate';
import { CheckIcon, PencilIcon, TrashIcon } from './Icons';
import { OverdueBadge } from './OverdueBadge';
import { PriorityLabel } from './PriorityLabel';

export function TaskCard({ task, today, onToggle, onEdit, onDelete }) {
  const overdue = isTaskOverdue(task.dueDate, today, task.completed);

  return (
    <li
      className={`rounded-3xl border border-white/10 bg-[#1a1a1a] px-3 py-3 transition-all duration-150 hover:border-white/15 hover:bg-[#1f1f1f] sm:px-4 sm:py-3.5 ${
        task.completed ? 'opacity-65' : 'opacity-100'
      }`}
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        {/* Complete toggle button with 44px touch target */}
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          aria-pressed={task.completed}
          aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
          className="-ml-1.5 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-all duration-150 ${
              task.completed
                ? 'border-white bg-white text-[#0a0a0a]'
                : 'border-white/35 bg-transparent text-transparent hover:border-white/65'
            }`}
          >
            {task.completed && <CheckIcon className="h-3.5 w-3.5" />}
          </span>
        </button>

        {/* Task title and metadata */}
        <div className="min-w-0 flex-1 pt-1">
          <p
            className={`break-words text-[15px] font-medium leading-snug ${
              task.completed ? 'text-[#8f8f8f] line-through' : 'text-[#f5f5f5]'
            }`}
          >
            {task.title}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            <DueDate dueDate={task.dueDate} today={today} overdue={overdue} />
            <PriorityLabel priority={task.priority} />
            {overdue && <OverdueBadge />}
          </div>
        </div>

        {/* Edit and delete actions with 44px touch targets */}
        <div className="-mr-1.5 -mt-1 flex shrink-0 items-center">
          <button
            type="button"
            onClick={() => onEdit(task.id)}
            aria-label={`Edit ${task.title}`}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#8f8f8f] transition-colors duration-150 hover:bg-white/5 hover:text-[#f5f5f5] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <PencilIcon className="h-[17px] w-[17px]" />
          </button>

          <button
            type="button"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete ${task.title}`}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#8f8f8f] transition-colors duration-150 hover:bg-white/5 hover:text-[#f5f5f5] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <TrashIcon className="h-[17px] w-[17px]" />
          </button>
        </div>
      </div>
    </li>
  );
}
