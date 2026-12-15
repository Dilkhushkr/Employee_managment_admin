import axios from 'axios'

/** The backend's `{ message }`, or a readable fallback (e.g. when the server is down). */
export function errorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    if (!error.response) return 'Cannot reach the server. Check your connection and try again.'
    return error.response.data?.message ?? fallback
  }
  return fallback
}

export function httpStatus(error: unknown): number | undefined {
  return axios.isAxiosError(error) ? error.response?.status : undefined
}
