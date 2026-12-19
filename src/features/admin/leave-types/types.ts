export type AccrualType = 'ANNUAL' | 'MONTHLY'

export interface LeavePolicyFields {
  name: string
  description?: string
  isPaid: boolean
  yearlyQuota: number
  accrualType: AccrualType
  accrualAmount: number
  allowHalfDay: boolean
  requireApproval: boolean
  requiresDocument: boolean
  carryForward: boolean
  maxCarryForward: number
  minimumNoticeDays: number
  /** 0 = no limit */
  maximumConsecutiveDays: number
  isActive: boolean
}

export interface LeavePolicy extends LeavePolicyFields {
  _id: string
  createdAt?: string
}

/** Field defaults as documented by the backend. */
export const POLICY_DEFAULTS: LeavePolicyFields = {
  name: '',
  description: '',
  isPaid: true,
  yearlyQuota: 0,
  accrualType: 'ANNUAL',
  accrualAmount: 0,
  allowHalfDay: false,
  requireApproval: true,
  requiresDocument: false,
  carryForward: false,
  maxCarryForward: 0,
  minimumNoticeDays: 0,
  maximumConsecutiveDays: 0,
  isActive: true,
}
