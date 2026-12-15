export interface AdminCompany {
  _id: string
  name: string
  slug: string
}

export interface CompanyAdmin {
  _id: string
  name: string
  email: string
  createdAt: string
  /** Populated company; may be null if the company was removed. */
  companyId: AdminCompany | null
}

export interface AdminsResponse {
  count: number
  admins: CompanyAdmin[]
}
