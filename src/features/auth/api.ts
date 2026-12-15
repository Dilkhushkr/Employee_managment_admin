import { useMutation } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { LoginRequest, LoginResponse } from './types'

/** POST /api/auth/login — used by both superadmin and admin. */
export async function login(body: LoginRequest): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>('/api/auth/login', body)
  return data
}

export function useLogin() {
  return useMutation({ mutationFn: login })
}
