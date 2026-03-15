import {
  format,
  isToday,
  isYesterday,
  startOfDay,
  startOfWeek,
  isSameDay,
  isSameWeek,
  parseISO,
  differenceInCalendarDays,
  eachDayOfInterval,
  subDays,
  getDay,
} from 'date-fns';

export function parseDate(isoString: string): Date {
  return parseISO(isoString);
}

export function todayISO(): string {
  return format(new Date(), 'yyyy-MM-dd');
}

export function nowISO(): string {
  return new Date().toISOString();
}

export function formatDisplayDate(isoString: string): string {
  const d = parseISO(isoString);
  if (isToday(d)) return 'Today';
  if (isYesterday(d)) return 'Yesterday';
  return format(d, 'MMM d');
}

export function formatDisplayDateTime(isoString: string): string {
  const d = parseISO(isoString);
  if (isToday(d)) return `Today at ${format(d, 'h:mm a')}`;
  if (isYesterday(d)) return `Yesterday at ${format(d, 'h:mm a')}`;
  return format(d, 'MMM d, h:mm a');
}

export function formatShortDate(isoString: string): string {
  return format(parseISO(isoString), 'MMM d');
}

export function isSameDayAs(isoA: string, isoB: string): boolean {
  return isSameDay(parseISO(isoA), parseISO(isoB));
}

export function isSameWeekAs(isoA: string, isoB: string): boolean {
  return isSameWeek(parseISO(isoA), parseISO(isoB), { weekStartsOn: 1 });
}

export function daysAgo(n: number): Date {
  return subDays(new Date(), n);
}

export function last7DayDates(): Date[] {
  return eachDayOfInterval({ start: daysAgo(6), end: new Date() });
}

export function last30DayDates(): Date[] {
  return eachDayOfInterval({ start: daysAgo(29), end: new Date() });
}

export function daysBetween(isoA: string, isoB: string): number {
  return differenceInCalendarDays(parseISO(isoB), parseISO(isoA));
}

export function getDayOfWeek(isoString: string): number {
  return getDay(parseISO(isoString));
}

export function startOfDayISO(date: Date): string {
  return startOfDay(date).toISOString();
}

export function startOfWeekISO(date: Date): string {
  return startOfWeek(date, { weekStartsOn: 1 }).toISOString();
}

export { format, parseISO, isSameDay, isToday };
