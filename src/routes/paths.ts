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
  },
} as const
