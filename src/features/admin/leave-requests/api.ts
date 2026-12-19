import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { LeaveRequest, LeaveStatus } from './types'

export const leaveRequestsKeys = {
  all: ['admin', 'leave-requests'] as const,
  list: (status: LeaveStatus | 'ALL') => [...leaveRequestsKeys.all, status] as const,
}

/** GET /api/admin/leave/requests?status= → plain array, newest first. All requests in the admin's company. */
async function fetchLeaveRequests(status: LeaveStatus | 'ALL'): Promise<LeaveRequest[]> {
  const params = status === 'ALL' ? {} : { status }
  const { data } = await api.get<LeaveRequest[]>('/api/admin/leave/requests', { params })
  return Array.isArray(data) ? data : []
}

export function useLeaveRequests(status: LeaveStatus | 'ALL') {
  return useQuery({ queryKey: leaveRequestsKeys.list(status), queryFn: () => fetchLeaveRequests(status) })
}

/** PATCH /api/admin/leave/requests/:id/approve (no body). Only PENDING requests can be actioned. */
export function useApproveLeave() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      // The response has leaveTypeId as a plain id, so it is not used: the list is refetched instead.
      await api.patch(`/api/admin/leave/requests/${id}/approve`)
    },
    // Refresh every status tab; also on error, e.g. "Request is already APPROVED".
    onSettled: () => queryClient.invalidateQueries({ queryKey: leaveRequestsKeys.all }),
  })
}

/** PATCH /api/admin/leave/requests/:id/reject with { reason }. */
export function useRejectLeave() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, reason }: { id: string; reason: string }) => {
      await api.patch(`/api/admin/leave/requests/${id}/reject`, { reason })
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: leaveRequestsKeys.all }),
  })
}
