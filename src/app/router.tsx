import { lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { ForbiddenPage } from '@/pages/ForbiddenPage'
import { PATHS } from '@/routes/paths'
import { ProtectedRoute } from '@/routes/ProtectedRoute'

// Pages behind login are loaded on first visit, so the login screen downloads only what it needs.
// (A superadmin never downloads admin pages, and the other way round.)
const AdminsListPage = lazy(() => import('@/features/superadmin/admins/pages/AdminsListPage').then((m) => ({ default: m.AdminsListPage })))
const CreateCompanyPage = lazy(() => import('@/features/superadmin/companies/pages/CreateCompanyPage').then((m) => ({ default: m.CreateCompanyPage })))
const CompaniesPage = lazy(() => import('@/features/superadmin/companies/pages/CompaniesPage').then((m) => ({ default: m.CompaniesPage })))
const CompanySettingsPage = lazy(() => import('@/features/superadmin/companies/pages/CompanySettingsPage').then((m) => ({ default: m.CompanySettingsPage })))
const CompanyDetailPage = lazy(() => import('@/features/superadmin/companies/pages/CompanyDetailPage').then((m) => ({ default: m.CompanyDetailPage })))
const AdminDashboardPage = lazy(() => import('@/features/admin/dashboard/pages/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })))
const EmployeesPage = lazy(() => import('@/features/admin/employees/pages/EmployeesPage').then((m) => ({ default: m.EmployeesPage })))
const AttendancePage = lazy(() => import('@/features/admin/attendance/pages/AttendancePage').then((m) => ({ default: m.AttendancePage })))
const LeaveRequestsPage = lazy(() => import('@/features/admin/leave-requests/pages/LeaveRequestsPage').then((m) => ({ default: m.LeaveRequestsPage })))
const LeaveTypesPage = lazy(() => import('@/features/admin/leave-types/pages/LeaveTypesPage').then((m) => ({ default: m.LeaveTypesPage })))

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
        <Route path={PATHS.superadmin.settings} element={<CompanySettingsPage />} />
        <Route path={PATHS.superadmin.companyDetail} element={<CompanyDetailPage />} />
      </Route>

      {/* Admin only */}
      <Route element={<ProtectedRoute allow={['admin']} />}>
        <Route path={PATHS.admin.dashboard} element={<AdminDashboardPage />} />
        <Route path={PATHS.admin.employees} element={<EmployeesPage />} />
        <Route path={PATHS.admin.attendance} element={<AttendancePage />} />
        <Route path={PATHS.admin.leaveRequests} element={<LeaveRequestsPage />} />
        <Route path={PATHS.admin.leaveTypes} element={<LeaveTypesPage />} />
      </Route>

      <Route path="*" element={<Navigate to={PATHS.login} replace />} />
    </Routes>
  )
}
