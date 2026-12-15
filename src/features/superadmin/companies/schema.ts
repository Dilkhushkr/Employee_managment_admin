import { z } from 'zod'

export const createCompanySchema = z.object({
  companyName: z.string().trim().min(1, 'Company name is required'),
  adminName: z.string().trim().min(1, 'Admin name is required'),
  adminEmail: z
    .string()
    .trim()
    .min(1, 'Admin email is required')
    .pipe(z.email('Enter a valid email address')),
  adminPassword: z
    .string()
    .min(1, 'Password is required')
    .min(8, 'Password must be at least 8 characters'),
})

export type CreateCompanyFormValues = z.infer<typeof createCompanySchema>
