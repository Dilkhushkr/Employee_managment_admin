import { Suspense, useState, type ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { Loader2, LogOut, Menu, ShieldCheck, X } from 'lucide-react'
import { RoleBadge } from '@/components/ui/RoleBadge'
import { useLogout } from '@/features/auth/useLogout'
import type { AuthUser, Role } from '@/features/auth/types'
import { NAV_BY_ROLE } from './navigation'

interface DashboardLayoutProps {
  user: AuthUser
  role: Role
  children: ReactNode
}

export function DashboardLayout({ user, role, children }: DashboardLayoutProps) {
  const logout = useLogout()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="shell">
      <aside className={['sidebar', menuOpen ? 'open' : ''].join(' ')} aria-label="Main menu">
        <div className="sidebar-brand">
          <ShieldCheck size={22} aria-hidden />
          <span>Admin Console</span>
          <button className="icon-btn sidebar-close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        <nav className="sidebar-nav">
          {NAV_BY_ROLE[role].map(({ label, to, icon: Icon, matchNested }) => (
            <NavLink key={to} to={to} end={!matchNested} onClick={() => setMenuOpen(false)} className={({ isActive }) => ['nav-link', isActive ? 'active' : ''].join(' ')}>
              <Icon size={18} aria-hidden />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
      {menuOpen && <div className="backdrop" onClick={() => setMenuOpen(false)} aria-hidden />}

      <div className="main">
        <header className="topbar">
          <button className="icon-btn menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <div className="topbar-user">
            <div className="avatar" aria-hidden>
              {user.name.charAt(0).toUpperCase()}
            </div>
            <span className="user-name">{user.name}</span>
            <RoleBadge role={user.role} />
          </div>
          <button className="btn btn-ghost" onClick={logout}>
            <LogOut size={16} aria-hidden />
            <span className="hide-sm">Logout</span>
          </button>
        </header>
        <main className="content">
          {/* Shown for a moment while a page's code downloads on first visit. */}
          <Suspense
            fallback={
              <div className="page-loading" role="status">
                <Loader2 className="spin" size={24} aria-hidden />
                <span>Loading…</span>
              </div>
            }
          >
            {children}
          </Suspense>
        </main>
      </div>
    </div>
  )
}
