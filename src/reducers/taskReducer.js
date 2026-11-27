import { ACTIONS } from '../utils/constants';

export function taskReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD_TASK: {
      return [action.payload, ...state];
    }

    case ACTIONS.UPDATE_TASK: {
      const { id, title, priority, dueDate } = action.payload;
      return state.map((task) =>
        task.id === id
          ? {
              ...task,
              title,
              priority,
              dueDate,
            }
          : task
      );
    }

    case ACTIONS.TOGGLE_TASK: {
      const { id } = action.payload;
      return state.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task
      );
    }

    case ACTIONS.DELETE_TASK: {
      const { id } = action.payload;
      return state.filter((task) => task.id !== id);
    }

    case ACTIONS.CLEAR_COMPLETED: {
      return state.filter((task) => !task.completed);
    }

    case ACTIONS.RESTORE_TASKS: {
      const { items } = action.payload;
      if (!Array.isArray(items) || items.length === 0) {
        return state;
      }

      const existingIds = new Set(state.map((task) => task.id));
      const next = [...state];

      // Restore in ascending original index order so every item lands back in place
      const orderedItems = [...items].sort((a, b) => a.index - b.index);

      for (const entry of orderedItems) {
        if (!entry || !entry.task || existingIds.has(entry.task.id)) {
          continue;
        }
        const targetIndex = Math.max(0, Math.min(entry.index, next.length));
        next.splice(targetIndex, 0, entry.task);
        existingIds.add(entry.task.id);
      }

      return next;
    }

    default:
      return state;
  }
}
