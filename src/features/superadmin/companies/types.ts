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
