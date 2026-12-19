import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { CreateEmployeeResponse, Employee, EmployeeInput, ResetCodeResponse } from './types'

export const employeesKeys = {
  all: ['admin', 'employees'] as const,
}

/** GET /api/admin/users → { users } — unwrapped to a plain array. */
async function fetchEmployees(): Promise<Employee[]> {
  const { data } = await api.get<{ users: Employee[] }>('/api/admin/users')
  return data.users ?? []
}

export function useEmployees() {
  return useQuery({ queryKey: employeesKeys.all, queryFn: fetchEmployees })
}

/** POST /api/admin/users → { user, loginCode }. */
export function useCreateEmployee() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (body: EmployeeInput) => {
      const { data } = await api.post<CreateEmployeeResponse>('/api/admin/users', body)
      return data
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: employeesKeys.all }),
  })
}

/** PUT /api/admin/users/:id — send only the fields that changed. */
export function useUpdateEmployee() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, changes }: { id: string; changes: EmployeeInput }) => {
      const { data } = await api.put<{ user: Employee }>(`/api/admin/users/${id}`, changes)
      return data.user
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: employeesKeys.all }),
  })
}

/** DELETE /api/admin/users/:id */
export function useDeleteEmployee() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/api/admin/users/${id}`)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: employeesKeys.all }),
  })
}

/**
 * POST /api/admin/users/:id/reset-code (no body) → { message, loginCode }.
 * The old code stops working at once. No list refresh needed: no visible field changes.
 */
export function useResetLoginCode() {
  return useMutation({
    mutationFn: async (id: string) => {
      const { data } = await api.post<ResetCodeResponse>(`/api/admin/users/${id}/reset-code`)
      return data
    },
  })
}

/** id → name lookup, used to show names where the API returns only ids (leave requests). */
export function useEmployeeNames() {
  const query = useEmployees()
  const names = new Map((query.data ?? []).map((e) => [e._id, e.name]))
  return { ...query, names }
}
