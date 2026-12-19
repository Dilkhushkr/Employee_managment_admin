import type { Tone } from '@/components/ui/StatusBadge'
import { humanize } from '@/lib/format'

const TONES: Record<string, Tone> = {
  present: 'green',
  half_day: 'amber',
  'half-day': 'amber',
  halfday: 'amber',
  absent: 'red',
  leave: 'blue',
  on_leave: 'blue',
}

export function attendanceTone(status: string): Tone {
  return TONES[status.toLowerCase()] ?? 'gray'
}

export const attendanceLabel = humanize
