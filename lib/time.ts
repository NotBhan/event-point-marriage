/**
 * Shared time boundaries for the public site and the organiser panel.
 *
 * Keeping clock reads in one module (instead of calling `Date.now()` inside
 * components) gives us a single, testable source for:
 * - the current calendar day in IST (event-date pickers must not drift a day),
 * - the rolling "recent bookings" window.
 */

const IST_TIME_ZONE = 'Asia/Kolkata';
const DAY_MS = 24 * 60 * 60 * 1000;

/** Current date as `YYYY-MM-DD` in IST. */
export function getTodayIsoDateIst(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: IST_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

/** Epoch ms marking the start of the last `days`-day window. */
export function getRollingWindowStartMs(days = 7): number {
  return Date.now() - days * DAY_MS;
}
