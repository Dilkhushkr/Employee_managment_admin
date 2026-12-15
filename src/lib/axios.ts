import axios, { AxiosError } from 'axios'
import { PATHS } from '@/routes/paths'
import { clearAuth, getToken } from './storage'

const LOGIN_URL = '/api/auth/login'

/**
 * The only HTTP client in the app. Pages never use it directly:
 * they call React Query hooks from `features/<role>/<feature>/api.ts`.
 * companyId is never sent: the backend reads it from the token.
 */
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
})

api.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const status = error.response?.status
    const isLoginCall = error.config?.url?.includes(LOGIN_URL) ?? false

    if (status === 401 && !isLoginCall) {
      // Token missing, expired or invalid. A full page load also empties the
      // React Query cache, so nothing from the previous session remains.
      clearAuth()
      if (window.location.pathname !== PATHS.login) {
        window.location.assign(PATHS.login)
      }
    } else if (status === 403) {
      // Logged in, but this role may not call that API: stay logged in.
      if (window.location.pathname !== PATHS.forbidden) {
        window.location.assign(PATHS.forbidden)
      }
    }

    return Promise.reject(error)
  },
)
