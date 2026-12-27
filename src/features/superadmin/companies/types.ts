/** Body for POST /api/superadmin/companies. Never includes companyId. */
export interface CreateCompanyRequest {
  companyName: string
  adminName: string
  adminEmail: string
  adminPassword: string
}

export interface CreateCompanyResponse {
  company: { id: string; name: string; slug: string }
  admin: { id: string; name: string; email: string; role: string }
}

/**
 * Which modules are ON/OFF for one company, e.g. { attendance: true, leave: true }.
 * More keys will come later (payroll…), so the UI loops over the keys instead of naming them.
 */
export type CompanyModules = Record<string, boolean>

/** GET and PATCH /api/superadmin/companies/:id/modules both return this. */
export interface CompanyModulesResponse {
  companyId: string
  name: string
  modules: CompanyModules
}
