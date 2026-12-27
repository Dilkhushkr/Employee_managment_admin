import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import { adminsKeys } from '../admins/api'
import type { CompanyModules, CompanyModulesResponse, CreateCompanyRequest, CreateCompanyResponse } from './types'

export const companyKeys = {
  modules: (companyId: string) => ['superadmin', 'companies', companyId, 'modules'] as const,
}

/** POST /api/superadmin/companies — superadmin only. Creates a company together with its first admin. */
async function createCompany(body: CreateCompanyRequest): Promise<CreateCompanyResponse> {
  const { data } = await api.post<CreateCompanyResponse>('/api/superadmin/companies', body)
  return data
}

export function useCreateCompany() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: createCompany,
    // The new admin must appear in the admins list.
    onSuccess: () => queryClient.invalidateQueries({ queryKey: adminsKeys.all }),
  })
}

/** GET /api/superadmin/companies/:id/modules → { companyId, name, modules }. */
export function useCompanyModules(companyId: string) {
  return useQuery({
    queryKey: companyKeys.modules(companyId),
    queryFn: async () => {
      const { data } = await api.get<CompanyModulesResponse>(`/api/superadmin/companies/${companyId}/modules`)
      return data
    },
  })
}

/**
 * PATCH /api/superadmin/companies/:id/modules with only the changed keys, e.g. { leave: false }.
 * The response has the same shape as GET, so it replaces the cached data (no refetch needed).
 */
export function useUpdateCompanyModules(companyId: string) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (changes: CompanyModules) => {
      const { data } = await api.patch<CompanyModulesResponse>(`/api/superadmin/companies/${companyId}/modules`, changes)
      return data
    },
    onSuccess: (data) => queryClient.setQueryData(companyKeys.modules(companyId), data),
  })
}
