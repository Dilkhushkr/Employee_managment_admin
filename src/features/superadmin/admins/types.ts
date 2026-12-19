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

export interface Pagination {
  page: number
  limit: number
  total: number
  totalPages: number
}

/** GET /api/superadmin/admins?page=&limit= */
export interface AdminsResponse {
  admins: CompanyAdmin[]
  pagination: Pagination
}
