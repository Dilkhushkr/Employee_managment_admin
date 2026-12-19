import type { Tone } from '@/components/ui/StatusBadge'
import type { LeaveStatus } from './types'

export const LEAVE_STATUS_TONE: Record<LeaveStatus, Tone> = {
  PENDING: 'amber',
  APPROVED: 'green',
  REJECTED: 'red',
  CANCELLED: 'gray',
}
