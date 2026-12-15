import { isWebRole, ROLE_LABELS } from '@/features/auth/roles'

export function RoleBadge({ role }: { role: string }) {
  const label = isWebRole(role) ? ROLE_LABELS[role] : role
  return <span className={`badge badge-${role}`}>{label}</span>
}
