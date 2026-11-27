import {
  MAX_TITLE_LENGTH,
  PRIORITIES,
  SORT_OPTIONS,
  STORAGE_KEY,
} from './constants';
import { isValidDateString } from './dates';

const VALID_PRIORITIES = new Set(Object.values(PRIORITIES));
const VALID_SORT_OPTIONS = new Set(Object.values(SORT_OPTIONS));

export function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function isValidSortOption(value) {
  return typeof value === 'string' && VALID_SORT_OPTIONS.has(value);
}

/**
 * Validates and normalizes a single task loaded from localStorage.
 * Returns null for malformed items so they can be safely discarded.
 */
export function validateTask(item) {
  if (!item || typeof item !== 'object' || Array.isArray(item)) {
    return null;
  }

  const { id, title, priority, dueDate, completed, createdAt } = item;

  if (typeof id !== 'string' || id.trim().length === 0) {
    return null;
  }

  if (typeof title !== 'string') {
    return null;
  }

  const cleanTitle = title.trim();
  if (cleanTitle.length === 0 || cleanTitle.length > MAX_TITLE_LENGTH) {
    return null;
  }

  if (typeof priority !== 'string' || !VALID_PRIORITIES.has(priority)) {
    return null;
  }

  const normalizedDueDate = dueDate === '' || dueDate === undefined ? null : dueDate;
  if (normalizedDueDate !== null && !isValidDateString(normalizedDueDate)) {
    return null;
  }

  if (typeof completed !== 'boolean') {
    return null;
  }

  if (typeof createdAt !== 'number' || !Number.isFinite(createdAt)) {
    return null;
  }

  return {
    id,
    title: cleanTitle,
    priority,
    dueDate: normalizedDueDate,
    completed,
    createdAt,
  };
}

export function loadTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const seenIds = new Set();
    const validTasks = [];

    for (const item of parsed) {
      const valid = validateTask(item);
      if (valid && !seenIds.has(valid.id)) {
        seenIds.add(valid.id);
        validTasks.push(valid);
      }
    }

    return validTasks;
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private-browsing write errors
  }
}

export function readStorageValue(key, fallbackValue, validator) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return fallbackValue;
    }
    const parsed = JSON.parse(raw);
    if (typeof validator === 'function' && !validator(parsed)) {
      return fallbackValue;
    }
    return parsed;
  } catch {
    return fallbackValue;
  }
}

export function writeStorageValue(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-browsing write errors
  }
}
