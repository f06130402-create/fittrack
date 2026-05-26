import { format, parseISO, startOfWeek, endOfWeek, eachDayOfInterval, subDays } from 'date-fns'

/** Returns today as YYYY-MM-DD */
export function today(): string {
  return format(new Date(), 'yyyy-MM-dd')
}

/** Format a YYYY-MM-DD string for display */
export function formatDate(date: string, fmt = 'MMM d, yyyy'): string {
  return format(parseISO(date), fmt)
}

/** Format date as "Today", "Yesterday", or "Mon Jan 1" */
export function formatRelativeDate(date: string): string {
  const t = today()
  const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd')
  if (date === t) return 'Today'
  if (date === yesterday) return 'Yesterday'
  return format(parseISO(date), 'EEE MMM d')
}

/** Returns the last N days as YYYY-MM-DD strings (newest first) */
export function lastNDays(n: number): string[] {
  return Array.from({ length: n }, (_, i) =>
    format(subDays(new Date(), i), 'yyyy-MM-dd')
  )
}

/** Returns all days in the current week (Mon–Sun) */
export function currentWeekDays(): string[] {
  const start = startOfWeek(new Date(), { weekStartsOn: 1 })
  const end   = endOfWeek(new Date(),   { weekStartsOn: 1 })
  return eachDayOfInterval({ start, end }).map(d => format(d, 'yyyy-MM-dd'))
}

/** Returns YYYY-MM-DD N days ago */
export function daysAgo(n: number): string {
  return format(subDays(new Date(), n), 'yyyy-MM-dd')
}

/** Short day label e.g. "Mon" */
export function shortDay(date: string): string {
  return format(parseISO(date), 'EEE')
}
