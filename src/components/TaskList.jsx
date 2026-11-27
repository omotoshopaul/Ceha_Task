import { useTasks } from '../hooks/useTasks';
import { EmptyState } from './EmptyState';
import { TaskCard } from './TaskCard';

export function TaskList() {
  const {
    visibleTasks,
    counts,
    filter,
    today,
    toggleTask,
    openEditForm,
    deleteTask,
  } = useTasks();

  if (visibleTasks.length === 0) {
    return <EmptyState totalCount={counts.all} filter={filter} />;
  }

  return (
    <ul className="flex flex-col gap-3" aria-label="Tasks">
      {visibleTasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          today={today}
          onToggle={toggleTask}
          onEdit={openEditForm}
          onDelete={deleteTask}
        />
      ))}
    </ul>
  );
}
