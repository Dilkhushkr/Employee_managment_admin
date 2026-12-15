import { useState, type FormEvent } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { Navigate, useNavigate } from 'react-router-dom'
import { ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { PasswordField } from '@/components/ui/PasswordField'
import { TextField } from '@/components/ui/TextField'
import { errorMessage } from '@/lib/errors'
import { getToken, getUser, saveAuth } from '@/lib/storage'
import { useLogin } from '../api'
import { homeFor } from '../roles'

export function LoginPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const loginMutation = useLogin()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [roleError, setRoleError] = useState<string | null>(null)

  // Already logged in: go to this role's home page.
  const home = getToken() ? homeFor(getUser()?.role) : null
  if (home) return <Navigate to={home} replace />

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setRoleError(null)
    loginMutation.mutate(
      { email: email.trim(), password },
      {
        onSuccess: ({ token, user }) => {
          // The role comes only from the login response.
          const target = homeFor(user.role)
          if (!target) {
            setRoleError('Please use the mobile app to log in.')
            return
          }
          queryClient.clear()
          saveAuth(token, user)
          navigate(target, { replace: true })
        },
      },
    )
  }

  const error = roleError ?? (loginMutation.isError ? errorMessage(loginMutation.error) : null)

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <div className="auth-brand">
          <ShieldCheck size={28} aria-hidden />
        </div>
        <h1>Sign in</h1>
        <p className="auth-subtitle">Admin Console for super admins and company admins.</p>

        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoFocus
        />
        <PasswordField
          label="Password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button type="submit" loading={loginMutation.isPending} disabled={!email.trim() || !password}>
          {loginMutation.isPending ? 'Signing in…' : 'Sign in'}
        </Button>

        {error && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
      </form>
    </div>
  )
}
