/** Every route path in one place; use these instead of typing URLs in pages. */
export const PATHS = {
  login: '/login',
  forbidden: '/forbidden',
  superadmin: {
    admins: '/superadmin/admins',
    companies: '/superadmin/companies',
    createCompany: '/superadmin/companies/new',
  },
  admin: {
    dashboard: '/admin',
    employees: '/admin/employees',
    attendance: '/admin/attendance',
    leaveTypes: '/admin/leave/types',
    leaveRequests: '/admin/leave/requests',
  },
} as const
