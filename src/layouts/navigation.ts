import type { LucideIcon } from 'lucide-react'
import { Building2, LayoutDashboard, PlusCircle, Users } from 'lucide-react'
import type { Role } from '@/features/auth/types'
import { PATHS } from '@/routes/paths'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
}

/**
 * Sidebar menu per role. A role sees only its own items, never the other role's.
 * Add admin items (Employees, Attendance, Leave…) here as their pages are built.
 */
export const NAV_BY_ROLE: Record<Role, NavItem[]> = {
  superadmin: [
    { label: 'Admins', to: PATHS.superadmin.admins, icon: Users },
    { label: 'Create Company', to: PATHS.superadmin.createCompany, icon: PlusCircle },
    { label: 'Companies', to: PATHS.superadmin.companies, icon: Building2 },
  ],
  admin: [{ label: 'Dashboard', to: PATHS.admin.dashboard, icon: LayoutDashboard }],
}
