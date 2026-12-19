import { z } from 'zod'

const count = (label: string) =>
  z.number({ error: `${label} must be a number` }).min(0, `${label} cannot be negative`)

export const leavePolicySchema = z
  .object({
    name: z.string().trim().min(1, 'Name is required'),
    description: z.string().trim(),
    isPaid: z.boolean(),
    yearlyQuota: count('Yearly quota'),
    accrualType: z.enum(['ANNUAL', 'MONTHLY']),
    accrualAmount: count('Accrual amount'),
    allowHalfDay: z.boolean(),
    requireApproval: z.boolean(),
    requiresDocument: z.boolean(),
    carryForward: z.boolean(),
    maxCarryForward: count('Max carry forward'),
    minimumNoticeDays: count('Minimum notice').int('Use whole days'),
    maximumConsecutiveDays: count('Maximum consecutive days').int('Use whole days'),
    isActive: z.boolean(),
  })

export type LeavePolicyFormValues = z.infer<typeof leavePolicySchema>
