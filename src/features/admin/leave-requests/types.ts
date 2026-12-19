export type LeaveStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED'

export const LEAVE_STATUSES: LeaveStatus[] = ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED']

export interface LeaveRequest {
  _id: string
  /** Plain id: map to a name with the employees list. */
  userId: string
  /** Populated in the list response. (Approve/reject responses return a plain id, so we refetch the list instead.) */
  leaveTypeId: { _id: string; name: string; isPaid?: boolean } | null
  /** Date-only "YYYY-MM-DD". */
  startDate: string
  endDate: string
  totalDays: number
  reason?: string
  status: LeaveStatus
  attachments?: unknown[]
  submittedAt?: string
  rejectionReason?: string
}
