import { z } from 'zod'

export const employeeSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  phone: z
    .string()
    .trim()
    .refine((v) => v === '' || /^[0-9+\-\s()]{6,20}$/.test(v), 'Enter a valid phone number'),
  designation: z.string().trim(),
  department: z.string().trim(),
})

export type EmployeeFormValues = z.infer<typeof employeeSchema>

export const EMPTY_EMPLOYEE: EmployeeFormValues = { name: '', phone: '', designation: '', department: '' }
