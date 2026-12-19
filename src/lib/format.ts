const dateFormatter = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
const timeFormatter = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' })

/** "2026-12-10T10:00:00.000Z" → "10 Dec 2026" (in local time). */
export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—'
  const date = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? parseDay(iso) : new Date(iso)
  return Number.isNaN(date.getTime()) ? '—' : dateFormatter.format(date)
}

/** UTC timestamp → local clock time, e.g. "9:00 AM". */
export function formatTime(iso: string | null | undefined): string {
  if (!iso) return '—'
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? '—' : timeFormatter.format(date)
}

/** 9.456 → "9.46" (2 decimals at most). */
export function formatHours(hours: number | null | undefined): string {
  if (hours == null || Number.isNaN(hours)) return '—'
  return String(Math.round(hours * 100) / 100)
}

/** A date-only string "YYYY-MM-DD" as a local date (new Date() would read it as UTC). */
export function parseDay(day: string): Date {
  const [y, m, d] = day.split('-').map(Number)
  return new Date(y, m - 1, d)
}

/** A local Date → "YYYY-MM-DD" (never toISOString, which shifts to UTC). */
export function toDay(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? '' : 's'}`
}

/** "PENDING" / "half_day" → "Pending" / "Half day" */
export function humanize(value: string): string {
  const text = value.replace(/[_-]+/g, ' ').toLowerCase()
  return text.charAt(0).toUpperCase() + text.slice(1)
}
