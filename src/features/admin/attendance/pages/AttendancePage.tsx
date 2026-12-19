import { useState } from 'react'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState, ErrorState, Skeleton, TableSkeletonRows } from '@/components/ui/States'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { SelectField } from '@/components/ui/FormFields'
import { TextField } from '@/components/ui/TextField'
import { errorMessage } from '@/lib/errors'
import { formatDate, formatHours, formatTime, plural, toDay } from '@/lib/format'
import { useEmployees } from '../../employees/api'
import { useAttendance } from '../api'
import { attendanceLabel, attendanceTone } from '../status'
import type { AttendanceFilters } from '../types'

function defaultFilters(): AttendanceFilters {
  const today = new Date()
  return { from: toDay(new Date(today.getFullYear(), today.getMonth(), 1)), to: toDay(today), userId: '' }
}

export function AttendancePage() {
  const [filters, setFilters] = useState<AttendanceFilters>(defaultFilters)
  const rangeInvalid = !!filters.from && !!filters.to && filters.from > filters.to
  // An invalid range is not sent; the last results stay on screen until it is fixed.
  const { data: records, isPending, isError, error, refetch, isPlaceholderData } = useAttendance(filters, !rangeInvalid)
  const { data: employees } = useEmployees()
  const set = (patch: Partial<AttendanceFilters>) => setFilters((f) => ({ ...f, ...patch }))

  const counts = (records ?? []).reduce<Record<string, number>>((acc, r) => {
    const key = r.status.toLowerCase()
    acc[key] = (acc[key] ?? 0) + 1
    return acc
  }, {})

  return (
    <>
      <PageHeader title="Attendance" description="Check-ins and check-outs of your company's employees. Times are in your local time." />

      <section className="card">
        <div className="filters">
          <TextField label="From" type="date" value={filters.from} max={filters.to} onChange={(e) => set({ from: e.target.value })} />
          <TextField
            label="To"
            type="date"
            value={filters.to}
            min={filters.from}
            onChange={(e) => set({ to: e.target.value })}
            error={rangeInvalid ? '“To” must be on or after “From”' : undefined}
          />
          <SelectField
            label="Employee"
            value={filters.userId}
            onChange={(e) => set({ userId: e.target.value })}
            options={[{ value: '', label: 'All employees' }, ...(employees ?? []).map((e) => ({ value: e._id, label: e.name }))]}
          />
        </div>

        <div className="card-toolbar">
          {isPending ? (
            <Skeleton width={200} height={16} />
          ) : (
            <span className="count">
              <strong>{plural(records?.length ?? 0, 'record')}</strong>
              {Object.entries(counts).map(([status, n]) => (
                <span key={status} className="count-chip">
                  <StatusBadge tone={attendanceTone(status)}>{attendanceLabel(status)}</StatusBadge> {n}
                </span>
              ))}
            </span>
          )}
        </div>

        {isError ? (
          <ErrorState message={errorMessage(error)} onRetry={() => void refetch()} />
        ) : !isPending && records.length === 0 ? (
          <EmptyState title="No attendance records" description="No one checked in during the selected dates. Try a wider date range." />
        ) : (
          <div className="table-wrap" style={{ opacity: isPlaceholderData ? 0.6 : 1 }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Employee</th>
                  <th>Status</th>
                  <th>Check in</th>
                  <th>Check out</th>
                  <th className="num">Hours</th>
                </tr>
              </thead>
              <tbody>
                {isPending ? (
                  <TableSkeletonRows columns={6} />
                ) : (
                  records.map((r) => (
                    <tr key={r._id}>
                      <td>{formatDate(r.date)}</td>
                      <td>
                        <div className="cell-strong">{r.userId?.name ?? 'Unknown employee'}</div>
                        {(r.userId?.designation || r.userId?.department) && (
                          <div className="cell-sub">{[r.userId.designation, r.userId.department].filter(Boolean).join(' · ')}</div>
                        )}
                      </td>
                      <td>
                        <StatusBadge tone={attendanceTone(r.status)}>{attendanceLabel(r.status)}</StatusBadge>
                      </td>
                      <td>{formatTime(r.checkInTime)}</td>
                      <td>{r.checkOutTime ? formatTime(r.checkOutTime) : <span className="cell-muted">Not checked out</span>}</td>
                      <td className="num">{formatHours(r.totalHours)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  )
}
