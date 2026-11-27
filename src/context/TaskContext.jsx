import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react';
import { taskReducer } from '../reducers/taskReducer';
import {
  ACTIONS,
  FILTERS,
  PRIORITIES,
  SORT_OPTIONS,
  SORT_STORAGE_KEY,
  TOAST_DURATION_MS,
} from '../utils/constants';
import { sortTasks } from '../utils/sorting';
import {
  generateTaskId,
  isValidSortOption,
  loadTasks,
  saveTasks,
} from '../utils/storage';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToday } from '../hooks/useToday';

export const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(taskReducer, undefined, loadTasks);
  const [filter, setFilter] = useState(FILTERS.ALL);
  const [sortBy, setSortBy] = useLocalStorage(
    SORT_STORAGE_KEY,
    SORT_OPTIONS.DATE_ADDED,
    isValidSortOption
  );
  const today = useToday();

  // Modal state for adding or editing a task
  const [formState, setFormState] = useState({
    isOpen: false,
    mode: 'add',
    taskId: null,
  });

  // Single undo toast state
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  // Persist tasks to localStorage on every state change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const clearToastTimer = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
  }, []);

  // Clean up toast timer on unmount
  useEffect(() => {
    return () => {
      clearToastTimer();
    };
  }, [clearToastTimer]);

  const showUndoToast = useCallback(
    (message, removedItems) => {
      clearToastTimer();
      const toastId = Date.now();
      setToast({
        id: toastId,
        message,
        removedItems,
      });

      toastTimerRef.current = window.setTimeout(() => {
        setToast((current) => (current && current.id === toastId ? null : current));
        toastTimerRef.current = null;
      }, TOAST_DURATION_MS);
    },
    [clearToastTimer]
  );

  const dismissToast = useCallback(() => {
    clearToastTimer();
    setToast(null);
  }, [clearToastTimer]);

  const openAddForm = useCallback(() => {
    setFormState({ isOpen: true, mode: 'add', taskId: null });
  }, []);

  const openEditForm = useCallback((taskId) => {
    setFormState({ isOpen: true, mode: 'edit', taskId });
  }, []);

  const closeForm = useCallback(() => {
    setFormState({ isOpen: false, mode: 'add', taskId: null });
  }, []);

  const editingTask = useMemo(() => {
    if (!formState.isOpen || formState.mode !== 'edit' || !formState.taskId) {
      return null;
    }
    return tasks.find((task) => task.id === formState.taskId) || null;
  }, [formState, tasks]);

  const addTask = useCallback(({ title, priority = PRIORITIES.NORMAL, dueDate = null }) => {
    const newTask = {
      id: generateTaskId(),
      title: title.trim(),
      priority,
      dueDate: dueDate || null,
      completed: false,
      createdAt: Date.now(),
    };

    dispatch({ type: ACTIONS.ADD_TASK, payload: newTask });

    // Switch filter so the newly added active task is immediately visible
    setFilter((currentFilter) =>
      currentFilter === FILTERS.COMPLETED ? FILTERS.ALL : currentFilter
    );
  }, []);

  const updateTask = useCallback(({ id, title, priority, dueDate }) => {
    dispatch({
      type: ACTIONS.UPDATE_TASK,
      payload: {
        id,
        title: title.trim(),
        priority,
        dueDate: dueDate || null,
      },
    });
  }, []);

  const toggleTask = useCallback((id) => {
    dispatch({ type: ACTIONS.TOGGLE_TASK, payload: { id } });
  }, []);

  const deleteTask = useCallback(
    (id) => {
      const index = tasks.findIndex((task) => task.id === id);
      if (index === -1) return;

      const targetTask = tasks[index];
      dispatch({ type: ACTIONS.DELETE_TASK, payload: { id } });

      // Close the edit form if the user deletes the task currently being edited
      setFormState((current) =>
        current.isOpen && current.taskId === id
          ? { isOpen: false, mode: 'add', taskId: null }
          : current
      );

      showUndoToast('Task deleted', [{ task: targetTask, index }]);
    },
    [tasks, showUndoToast]
  );

  const clearCompleted = useCallback(() => {
    const removedItems = [];
    tasks.forEach((task, index) => {
      if (task.completed) {
        removedItems.push({ task, index });
      }
    });

    if (removedItems.length === 0) return;

    dispatch({ type: ACTIONS.CLEAR_COMPLETED });

    const removedIds = new Set(removedItems.map((entry) => entry.task.id));
    setFormState((current) =>
      current.isOpen && current.taskId && removedIds.has(current.taskId)
        ? { isOpen: false, mode: 'add', taskId: null }
        : current
    );

    const label =
      removedItems.length === 1
        ? '1 task cleared'
        : `${removedItems.length} tasks cleared`;

    showUndoToast(label, removedItems);
  }, [tasks, showUndoToast]);

  const undoDelete = useCallback(() => {
    if (!toast || !toast.removedItems) return;
    clearToastTimer();
    dispatch({
      type: ACTIONS.RESTORE_TASKS,
      payload: { items: toast.removedItems },
    });
    setToast(null);
  }, [toast, clearToastTimer]);

  // Derived counts computed with reduce (never stored in state)
  const counts = useMemo(() => {
    return tasks.reduce(
      (acc, task) => {
        acc.all += 1;
        if (task.completed) {
          acc.completed += 1;
        } else {
          acc.active += 1;
        }
        return acc;
      },
      { all: 0, active: 0, completed: 0 }
    );
  }, [tasks]);

  // Derived filtered and sorted task list (never stored in state)
  const visibleTasks = useMemo(() => {
    const filtered = tasks.filter((task) => {
      if (filter === FILTERS.ACTIVE) return !task.completed;
      if (filter === FILTERS.COMPLETED) return task.completed;
      return true;
    });

    return sortTasks(filtered, sortBy);
  }, [tasks, filter, sortBy]);

  const value = useMemo(
    () => ({
      tasks,
      visibleTasks,
      counts,
      filter,
      setFilter,
      sortBy,
      setSortBy,
      today,
      formState,
      editingTask,
      openAddForm,
      openEditForm,
      closeForm,
      addTask,
      updateTask,
      toggleTask,
      deleteTask,
      clearCompleted,
      toast,
      undoDelete,
      dismissToast,
    }),
    [
      tasks,
      visibleTasks,
      counts,
      filter,
      sortBy,
      setSortBy,
      today,
      formState,
      editingTask,
      openAddForm,
      openEditForm,
      closeForm,
      addTask,
      updateTask,
      toggleTask,
      deleteTask,
      clearCompleted,
      toast,
      undoDelete,
      dismissToast,
    ]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}
