const DATE_STRING_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Formats a Date object as a LOCAL "YYYY-MM-DD" string.
 * Never uses toISOString() so timezone offsets never cause off-by-one-day bugs.
 */
export function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Parses a "YYYY-MM-DD" string into a local Date at 00:00:00,
 * or returns null if invalid.
 */
export function parseLocalDate(dateStr) {
  if (typeof dateStr !== 'string' || !DATE_STRING_REGEX.test(dateStr)) {
    return null;
  }

  const [year, month, day] = dateStr.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);

  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }

  return parsed;
}

export function isValidDateString(dateStr) {
  return parseLocalDate(dateStr) !== null;
}

/**
 * Returns a new "YYYY-MM-DD" string offset by the given number of local days.
 */
export function addDaysToDateString(dateStr, offsetDays) {
  const parsed = parseLocalDate(dateStr);
  if (!parsed) return null;
  parsed.setDate(parsed.getDate() + offsetDays);
  return getLocalDateString(parsed);
}

/**
 * Formats today's date for the header, e.g. "November 27, 2026".
 */
export function formatHeaderDate(todayStr) {
  const date = parseLocalDate(todayStr) || new Date();
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

/**
 * Formats a due date string relative to today:
 * "Today", "Tomorrow", "Yesterday", or "Mon 30 Nov" (plus year if different year).
 */
export function formatDueDate(dateStr, todayStr) {
  const dueDate = parseLocalDate(dateStr);
  const todayDate = parseLocalDate(todayStr);
  if (!dueDate || !todayDate) return '';

  if (dateStr === todayStr) return 'Today';
  if (dateStr === addDaysToDateString(todayStr, 1)) return 'Tomorrow';
  if (dateStr === addDaysToDateString(todayStr, -1)) return 'Yesterday';

  const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format(dueDate);
  const day = dueDate.getDate();
  const month = new Intl.DateTimeFormat('en-US', { month: 'short' }).format(dueDate);

  if (dueDate.getFullYear() !== todayDate.getFullYear()) {
    return `${weekday} ${day} ${month} ${dueDate.getFullYear()}`;
  }

  return `${weekday} ${day} ${month}`;
}

/**
 * A task is overdue only when it is incomplete and its due date is strictly before today.
 */
export function isTaskOverdue(dueDateStr, todayStr, completed) {
  if (completed || !dueDateStr || !todayStr) {
    return false;
  }
  return dueDateStr < todayStr;
}

/**
 * Calculates milliseconds until the next local midnight (plus a small 50ms buffer).
 */
export function getMsUntilNextMidnight(now = new Date()) {
  const nextMidnight = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    0,
    0,
    0,
    50
  );
  return Math.max(1000, nextMidnight.getTime() - now.getTime());
}
