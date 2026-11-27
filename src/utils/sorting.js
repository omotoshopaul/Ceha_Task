import { PRIORITY_ORDER, SORT_OPTIONS } from './constants';

/**
 * Returns a new sorted copy of tasks according to the selected sort option.
 */
export function sortTasks(tasks, sortBy) {
  const copy = [...tasks];

  if (sortBy === SORT_OPTIONS.PRIORITY) {
    return copy.sort((a, b) => {
      const priorityDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      if (priorityDiff !== 0) {
        return priorityDiff;
      }
      return b.createdAt - a.createdAt;
    });
  }

  if (sortBy === SORT_OPTIONS.DUE_DATE) {
    return copy.sort((a, b) => {
      if (a.dueDate && b.dueDate) {
        const dateDiff = a.dueDate.localeCompare(b.dueDate);
        if (dateDiff !== 0) {
          return dateDiff;
        }
      } else if (a.dueDate && !b.dueDate) {
        return -1;
      } else if (!a.dueDate && b.dueDate) {
        return 1;
      }

      const priorityDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
      if (priorityDiff !== 0) {
        return priorityDiff;
      }

      return b.createdAt - a.createdAt;
    });
  }

  // Default: dateAdded (newest first)
  return copy.sort((a, b) => b.createdAt - a.createdAt);
}
