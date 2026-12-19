import { useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import { adminsKeys } from '../admins/api'
import type { CreateCompanyRequest, CreateCompanyResponse } from './types'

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
