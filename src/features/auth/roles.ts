import { PATHS } from '@/routes/paths'
import type { Role } from './types'

const WEB_ROLES: readonly Role[] = ['superadmin', 'admin']

export function isWebRole(role: string | undefined): role is Role {
  return WEB_ROLES.includes(role as Role)
}

/** Home page for a role, or null if the role may not use the web app. */
export function homeFor(role: string | undefined): string | null {
  if (role === 'superadmin') return PATHS.superadmin.admins
  if (role === 'admin') return PATHS.admin.dashboard
  return null
}

export const ROLE_LABELS: Record<Role, string> = {
  superadmin: 'Super Admin',
  admin: 'Admin',
}
