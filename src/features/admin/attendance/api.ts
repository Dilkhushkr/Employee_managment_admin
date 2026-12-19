import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import type { AttendanceFilters, AttendanceRecord } from './types'

export const attendanceKeys = {
  all: ['admin', 'attendance'] as const,
  list: (filters: AttendanceFilters) => [...attendanceKeys.all, filters] as const,
}

/** GET /api/admin/attendance?from=&to=&userId= → { attendance } — unwrapped. Newest first. */
async function fetchAttendance(filters: AttendanceFilters): Promise<AttendanceRecord[]> {
  // Leave out empty filters so they are not sent as "?userId=".
  const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v))
  const { data } = await api.get<{ attendance: AttendanceRecord[] }>('/api/admin/attendance', { params })
  return data.attendance ?? []
}

export function useAttendance(filters: AttendanceFilters, enabled = true) {
  return useQuery({
    enabled,
    queryKey: attendanceKeys.list(filters),
    queryFn: () => fetchAttendance(filters),
    placeholderData: keepPreviousData,
  })
}
