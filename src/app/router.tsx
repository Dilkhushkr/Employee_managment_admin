import { Navigate, Route, Routes } from 'react-router-dom'
import { AdminDashboardPage } from '@/features/admin/dashboard/pages/AdminDashboardPage'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { AdminsListPage } from '@/features/superadmin/admins/pages/AdminsListPage'
import { CompaniesPage } from '@/features/superadmin/companies/pages/CompaniesPage'
import { CreateCompanyPage } from '@/features/superadmin/companies/pages/CreateCompanyPage'
import { ForbiddenPage } from '@/pages/ForbiddenPage'
import { PATHS } from '@/routes/paths'
import { ProtectedRoute } from '@/routes/ProtectedRoute'

export function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path={PATHS.login} element={<LoginPage />} />
      <Route path={PATHS.forbidden} element={<ForbiddenPage />} />

      {/* Superadmin only */}
      <Route element={<ProtectedRoute allow={['superadmin']} />}>
        <Route path={PATHS.superadmin.admins} element={<AdminsListPage />} />
        <Route path={PATHS.superadmin.createCompany} element={<CreateCompanyPage />} />
        <Route path={PATHS.superadmin.companies} element={<CompaniesPage />} />
      </Route>

      {/* Admin only */}
      <Route element={<ProtectedRoute allow={['admin']} />}>
        <Route path={PATHS.admin.dashboard} element={<AdminDashboardPage />} />
      </Route>

      <Route path="*" element={<Navigate to={PATHS.login} replace />} />
    </Routes>
  )
}
