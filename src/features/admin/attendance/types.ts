export interface AttendanceRecord {
  _id: string
  /** Date-only "YYYY-MM-DD". */
  date: string
  status: string
  /** UTC timestamps; show in local time. */
  checkInTime?: string
  /** Missing until the employee checks out. */
  checkOutTime?: string
  totalHours?: number
  userId: { _id: string; name: string; designation?: string; department?: string } | null
}

/** Query params for GET /api/admin/attendance. All optional. */
export interface AttendanceFilters {
  from?: string
  to?: string
  userId?: string
}
