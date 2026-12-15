import { useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { clearAuth } from '@/lib/storage'
import { PATHS } from '@/routes/paths'

/** Clears token, user and all cached API data, so the next person sees nothing of this session. */
export function useLogout() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  return () => {
    clearAuth()
    queryClient.clear()
    navigate(PATHS.login, { replace: true })
  }
}
