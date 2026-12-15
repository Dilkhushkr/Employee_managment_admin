import { QueryClient } from '@tanstack/react-query'
import { httpStatus } from './errors'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
      // Retry network/server hiccups, but never 4xx (401/403/404 won't fix themselves).
      retry: (failureCount, error) => {
        const status = httpStatus(error)
        if (status && status >= 400 && status < 500) return false
        return failureCount < 2
      },
    },
    mutations: {
      retry: false,
    },
  },
})
