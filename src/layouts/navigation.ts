import type { LucideIcon } from 'lucide-react'
import { Building2, CalendarCheck, ClipboardList, LayoutDashboard, PlusCircle, Settings, Settings2, Users } from 'lucide-react'
import type { Role } from '@/features/auth/types'
import { PATHS } from '@/routes/paths'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
  /** Also highlight this item on pages below it, e.g. /superadmin/settings/:companyId. */
  matchNested?: boolean
}

/** Sidebar menu per role. A role sees only its own items, never the other role's. */
export const NAV_BY_ROLE: Record<Role, NavItem[]> = {
  superadmin: [
    { label: 'Admins', to: PATHS.superadmin.admins, icon: Users },
    { label: 'Create Company', to: PATHS.superadmin.createCompany, icon: PlusCircle },
    { label: 'Companies', to: PATHS.superadmin.companies, icon: Building2 },
    { label: 'Company Settings', to: PATHS.superadmin.settings, icon: Settings, matchNested: true },
  ],
  admin: [
    { label: 'Dashboard', to: PATHS.admin.dashboard, icon: LayoutDashboard },
    { label: 'Employees', to: PATHS.admin.employees, icon: Users },
    { label: 'Attendance', to: PATHS.admin.attendance, icon: CalendarCheck },
    { label: 'Leave Requests', to: PATHS.admin.leaveRequests, icon: ClipboardList },
    { label: 'Leave Policies', to: PATHS.admin.leaveTypes, icon: Settings2 },
  ],
}
