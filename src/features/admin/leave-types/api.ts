import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { LeavePolicy, LeavePolicyFields } from './types'

export const leaveTypesKeys = {
  all: ['admin', 'leave-types'] as const,
}

/** GET /api/admin/leave/types → plain array (active policies only). */
async function fetchLeaveTypes(): Promise<LeavePolicy[]> {
  const { data } = await api.get<LeavePolicy[]>('/api/admin/leave/types')
  return Array.isArray(data) ? data : []
}

export function useLeaveTypes() {
  return useQuery({ queryKey: leaveTypesKeys.all, queryFn: fetchLeaveTypes })
}

/** POST /api/admin/leave/types → { policy } */
export function useCreateLeaveType() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (body: LeavePolicyFields) => {
      const { data } = await api.post<{ policy: LeavePolicy }>('/api/admin/leave/types', body)
      return data.policy
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: leaveTypesKeys.all }),
  })
}

/** PUT /api/admin/leave/types/:id → plain policy object (not wrapped). Send only changed fields. */
export function useUpdateLeaveType() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, changes }: { id: string; changes: Partial<LeavePolicyFields> }) => {
      const { data } = await api.put<LeavePolicy>(`/api/admin/leave/types/${id}`, changes)
      return data
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: leaveTypesKeys.all }),
  })
}

/** DELETE /api/admin/leave/types/:id */
export function useDeleteLeaveType() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/api/admin/leave/types/${id}`)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: leaveTypesKeys.all }),
  })
}
