export const STORAGE_KEY = 'taskmanager.v1';
export const SORT_STORAGE_KEY = 'taskmanager.sort.v1';

export const MAX_TITLE_LENGTH = 80;
export const TOAST_DURATION_MS = 5000;

export const PRIORITIES = {
  HIGH: 'high',
  NORMAL: 'normal',
  LOW: 'low',
};

export const PRIORITY_OPTIONS = [
  { value: PRIORITIES.LOW, label: 'Low' },
  { value: PRIORITIES.NORMAL, label: 'Normal' },
  { value: PRIORITIES.HIGH, label: 'High' },
];

export const PRIORITY_ORDER = {
  [PRIORITIES.HIGH]: 0,
  [PRIORITIES.NORMAL]: 1,
  [PRIORITIES.LOW]: 2,
};

export const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
};

export const FILTER_OPTIONS = [
  { value: FILTERS.ALL, label: 'All' },
  { value: FILTERS.ACTIVE, label: 'Active' },
  { value: FILTERS.COMPLETED, label: 'Completed' },
];

export const SORT_OPTIONS = {
  DATE_ADDED: 'dateAdded',
  PRIORITY: 'priority',
  DUE_DATE: 'dueDate',
};

export const SORT_MENU_ITEMS = [
  { value: SORT_OPTIONS.DATE_ADDED, label: 'Date added' },
  { value: SORT_OPTIONS.PRIORITY, label: 'Priority' },
  { value: SORT_OPTIONS.DUE_DATE, label: 'Due date' },
];

export const ACTIONS = {
  ADD_TASK: 'ADD_TASK',
  UPDATE_TASK: 'UPDATE_TASK',
  TOGGLE_TASK: 'TOGGLE_TASK',
  DELETE_TASK: 'DELETE_TASK',
  CLEAR_COMPLETED: 'CLEAR_COMPLETED',
  RESTORE_TASKS: 'RESTORE_TASKS',
};
