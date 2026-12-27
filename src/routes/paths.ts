/** Every route path in one place; use these instead of typing URLs in pages. */
export const PATHS = {
  login: '/login',
  forbidden: '/forbidden',
  superadmin: {
    admins: '/superadmin/admins',
    companies: '/superadmin/companies',
    createCompany: '/superadmin/companies/new',
    /** Company Settings: list of companies, each links to its modules page. */
    settings: '/superadmin/settings',
    /** Route pattern; build a real link with companyDetailOf(id). */
    companyDetail: '/superadmin/settings/:companyId',
  },
  admin: {
    dashboard: '/admin',
    employees: '/admin/employees',
    attendance: '/admin/attendance',
    leaveTypes: '/admin/leave/types',
    leaveRequests: '/admin/leave/requests',
  },
} as const

/** /superadmin/settings/<id> — the company's id comes from the admins list (companyId._id). */
export const companyDetailOf = (companyId: string) => `/superadmin/settings/${encodeURIComponent(companyId)}`
