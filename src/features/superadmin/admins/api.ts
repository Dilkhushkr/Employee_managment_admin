import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { AdminsResponse } from './types'

export const ADMINS_PAGE_SIZE = 10

export const adminsKeys = {
  /** Prefix of every admins query: invalidating it refreshes all pages. */
  all: ['superadmin', 'admins'] as const,
  page: (page: number, limit: number) => [...adminsKeys.all, { page, limit }] as const,
}

/** GET /api/superadmin/admins?page=&limit= — superadmin only. Newest first. */
async function fetchAdmins(page: number, limit: number): Promise<AdminsResponse> {
  const { data } = await api.get<AdminsResponse>('/api/superadmin/admins', { params: { page, limit } })
  return {
    admins: data.admins ?? [],
    pagination: data.pagination ?? { page, limit, total: data.admins?.length ?? 0, totalPages: 1 },
  }
}

export function useAdmins(page: number, limit = ADMINS_PAGE_SIZE) {
  return useQuery({
    queryKey: adminsKeys.page(page, limit),
    queryFn: () => fetchAdmins(page, limit),
    // Keep showing the current page while the next one loads (no flash of skeleton).
    placeholderData: keepPreviousData,
  })
}
