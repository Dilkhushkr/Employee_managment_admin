export interface Employee {
  _id: string
  name: string
  phone?: string
  designation?: string
  department?: string
  createdAt?: string
}

/** POST /api/admin/users and PUT /api/admin/users/:id body. Never includes companyId. */
export interface EmployeeInput {
  name?: string
  phone?: string
  designation?: string
  department?: string
}

/** POST /api/admin/users/:id/reset-code. The new code is returned only here. Never store it. */
export interface ResetCodeResponse {
  message: string
  loginCode: string
}

export interface CreateEmployeeResponse {
  user: { id: string; name: string; phone?: string; designation?: string; department?: string; role: string }
  /** The employee's only login credential. Returned ONCE, here only. Never store it. */
  loginCode: string
}
