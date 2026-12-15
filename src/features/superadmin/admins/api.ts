import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { AdminsResponse } from './types'

export const adminsKeys = {
  all: ['superadmin', 'admins'] as const,
}

/** GET /api/companies/admins — superadmin only. */
async function fetchAdmins(): Promise<AdminsResponse> {
  const { data } = await api.get<AdminsResponse>('/api/companies/admins')
  return { count: data.count ?? data.admins?.length ?? 0, admins: data.admins ?? [] }
}

export function useAdmins() {
  return useQuery({ queryKey: adminsKeys.all, queryFn: fetchAdmins })
}
