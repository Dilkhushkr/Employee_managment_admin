import { Navigate, Outlet } from 'react-router-dom'
import { isWebRole } from '@/features/auth/roles'
import type { Role } from '@/features/auth/types'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { getToken, getUser } from '@/lib/storage'
import { PATHS } from './paths'

/**
 * Shows the child routes only to logged-in users whose role is in `allow`.
 * This is for the user interface only: the backend enforces real security with 403.
 */
export function ProtectedRoute({ allow }: { allow: Role[] }) {
  const token = getToken()
  const user = getUser()

  if (!token || !user) return <Navigate to={PATHS.login} replace />
  if (!isWebRole(user.role) || !allow.includes(user.role)) {
    return <Navigate to={PATHS.forbidden} replace />
  }

  return (
    <DashboardLayout user={user} role={user.role}>
      <Outlet />
    </DashboardLayout>
  )
}
