import { Link } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'
import { homeFor } from '@/features/auth/roles'
import { getToken, getUser } from '@/lib/storage'
import { PATHS } from '@/routes/paths'

export function ForbiddenPage() {
  const home = (getToken() && homeFor(getUser()?.role)) || PATHS.login

  return (
    <div className="auth-page">
      <div className="auth-card center">
        <div className="auth-brand danger">
          <ShieldAlert size={28} aria-hidden />
        </div>
        <h1>Access denied</h1>
        <p className="auth-subtitle">You don't have access to this page.</p>
        <Link to={home} replace className="btn btn-primary">
          Back to home
        </Link>
      </div>
    </div>
  )
}
