/**
 * Pure streak calculation utilities.
 * All functions accept a `ProgressLog[]` and an `asOf` Date for testability.
 */
import { isSameDay, startOfDay, subDays, getDay, startOfWeek, isSameWeek } from 'date-fns';
import { ProgressLog, System } from '../types/system.types';
import { parseDate } from './dateHelpers';

/** Returns unique calendar days from an array of logs (most recent first). */
function uniqueLogDays(logs: ProgressLog[]): Date[] {
  const seen = new Set<string>();
  const days: Date[] = [];
  for (const log of logs) {
    const d = startOfDay(parseDate(log.loggedAt));
    const key = d.toISOString();
    if (!seen.has(key)) {
      seen.add(key);
      days.push(d);
    }
  }
  return days.sort((a, b) => b.getTime() - a.getTime()); // newest first
}

/** Returns unique ISO weeks from logs (each week represented by its Monday). */
function uniqueLogWeeks(logs: ProgressLog[]): Date[] {
  const seen = new Set<string>();
  const weeks: Date[] = [];
  for (const log of logs) {
    const w = startOfWeek(parseDate(log.loggedAt), { weekStartsOn: 1 });
    const key = w.toISOString();
    if (!seen.has(key)) {
      seen.add(key);
      weeks.push(w);
    }
  }
  return weeks.sort((a, b) => b.getTime() - a.getTime());
}

/** Daily streak: consecutive calendar days with at least one log. */
export function calcDailyStreak(logs: ProgressLog[], asOf: Date = new Date()): number {
  if (logs.length === 0) return 0;

  const days = uniqueLogDays(logs);
  const today = startOfDay(asOf);

  // Streak starts only if today or yesterday has a log
  let cursor = today;
  if (!isSameDay(days[0], today) && !isSameDay(days[0], subDays(today, 1))) {
    return 0;
  }

  let streak = 0;
  let dayIdx = 0;

  while (dayIdx < days.length) {
    if (isSameDay(days[dayIdx], cursor)) {
      streak++;
      dayIdx++;
      cursor = subDays(cursor, 1);
    } else if (days[dayIdx].getTime() < cursor.getTime()) {
      // Gap in days — streak is broken
      break;
    } else {
      dayIdx++; // multiple logs on same day, skip duplicates
    }
  }

  return streak;
}

/** Weekly streak: consecutive ISO weeks with at least one log. */
export function calcWeeklyStreak(logs: ProgressLog[], asOf: Date = new Date()): number {
  if (logs.length === 0) return 0;

  const weeks = uniqueLogWeeks(logs);
  const thisWeek = startOfWeek(asOf, { weekStartsOn: 1 });

  // Must have a log this week or last week to have an active streak
  const latestWeekMs = weeks[0].getTime();
  const thisWeekMs = thisWeek.getTime();
  const lastWeekMs = startOfWeek(subDays(asOf, 7), { weekStartsOn: 1 }).getTime();

  if (latestWeekMs !== thisWeekMs && latestWeekMs !== lastWeekMs) {
    return 0;
  }

  let streak = 0;
  let cursor = isSameWeek(weeks[0], asOf, { weekStartsOn: 1 }) ? thisWeek : weeks[0];

  for (const week of weeks) {
    if (isSameWeek(week, cursor, { weekStartsOn: 1 })) {
      streak++;
      cursor = startOfWeek(subDays(cursor, 7), { weekStartsOn: 1 });
    } else {
      break;
    }
  }

  return streak;
}

/** Custom streak: only counts days that match the scheduled days-of-week. */
export function calcCustomStreak(
  logs: ProgressLog[],
  scheduledDays: number[], // 0=Sun … 6=Sat
  asOf: Date = new Date()
): number {
  if (logs.length === 0 || scheduledDays.length === 0) return 0;

  const loggedDays = uniqueLogDays(logs);
  const today = startOfDay(asOf);

  // Walk backwards from today, counting only scheduled days
  let streak = 0;
  let cursor = today;
  const logSet = new Set(loggedDays.map((d) => d.toISOString()));

  // Allow up to 90-day look-back to find the streak
  for (let i = 0; i < 90; i++) {
    const dayOfWeek = getDay(cursor);
    if (scheduledDays.includes(dayOfWeek)) {
      if (!logSet.has(cursor.toISOString())) {
        // Scheduled day with no log — streak broken (unless it's today, allow partial day)
        if (!isSameDay(cursor, today)) break;
      } else {
        streak++;
      }
    }
    cursor = subDays(cursor, 1);
  }

  return streak;
}

/** Dispatches to the correct streak function based on system frequency. */
export function calcStreak(
  system: System,
  logs: ProgressLog[],
  asOf: Date = new Date()
): number {
  switch (system.frequency) {
    case 'daily':
      return calcDailyStreak(logs, asOf);
    case 'weekly':
      return calcWeeklyStreak(logs, asOf);
    case 'custom':
      return calcCustomStreak(logs, system.customDays ?? [], asOf);
  }
}

/** Completion rate: proportion of scheduled days in the last N days that have a log. */
export function calcCompletionRate(
  system: System,
  logs: ProgressLog[],
  days: number,
  asOf: Date = new Date()
): number {
  if (logs.length === 0) return 0;

  const logSet = new Set(
    uniqueLogDays(logs).map((d) => d.toISOString())
  );

  let scheduled = 0;
  let completed = 0;

  for (let i = 0; i < days; i++) {
    const day = subDays(asOf, i);
    const dayOfWeek = getDay(day);
    const dayStart = startOfDay(day).toISOString();

    let isScheduled = false;
    if (system.frequency === 'daily') {
      isScheduled = true;
    } else if (system.frequency === 'weekly') {
      // Count each week once — only Monday
      isScheduled = dayOfWeek === 1;
    } else if (system.frequency === 'custom') {
      isScheduled = (system.customDays ?? []).includes(dayOfWeek);
    }

    if (isScheduled) {
      scheduled++;
      if (logSet.has(dayStart)) completed++;
    }
  }

  return scheduled === 0 ? 0 : completed / scheduled;
}

/** Whether today has been logged for a given system. */
export function isTodayComplete(logs: ProgressLog[], asOf: Date = new Date()): boolean {
  const today = startOfDay(asOf);
  return logs.some((log) => isSameDay(parseDate(log.loggedAt), today));
}
