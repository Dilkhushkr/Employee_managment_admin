/** Roles that may use this web app. Other roles (employees) use the mobile app. */
export type Role = 'superadmin' | 'admin'

export interface AuthUser {
  id: string
  name: string
  email: string
  /** Always taken from the login response; never chosen or hardcoded on the frontend. */
  role: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface LoginResponse {
  token: string
  user: AuthUser
}
