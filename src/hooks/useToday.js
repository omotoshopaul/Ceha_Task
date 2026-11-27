import { useEffect, useState } from 'react';
import { getLocalDateString, getMsUntilNextMidnight } from '../utils/dates';

/**
 * Keeps today's local date string ("YYYY-MM-DD") fresh across midnight
 * and whenever the browser tab becomes visible again.
 */
export function useToday() {
  const [today, setToday] = useState(() => getLocalDateString());

  useEffect(() => {
    let timeoutId = null;

    function syncToday() {
      const current = getLocalDateString();
      setToday((prev) => (prev === current ? prev : current));
    }

    function scheduleMidnightRefresh() {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      timeoutId = window.setTimeout(() => {
        syncToday();
        scheduleMidnightRefresh();
      }, getMsUntilNextMidnight());
    }

    function handleVisibilityChange() {
      if (document.visibilityState === 'visible') {
        syncToday();
        scheduleMidnightRefresh();
      }
    }

    scheduleMidnightRefresh();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', syncToday);

    return () => {
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', syncToday);
    };
  }, []);

  return today;
}
