import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck, ClipboardList, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Skeleton } from '@/components/ui/States'
import { getUser } from '@/lib/storage'
import { toDay } from '@/lib/format'
import { PATHS } from '@/routes/paths'
import { useAttendance } from '../../attendance/api'
import { useEmployees } from '../../employees/api'
import { useLeaveRequests } from '../../leave-requests/api'

/** Overview built only from the documented admin APIs. */
export function AdminDashboardPage() {
  const [today] = useState(() => toDay(new Date()))
  const employees = useEmployees()
  const pending = useLeaveRequests('PENDING')
  const attendance = useAttendance({ from: today, to: today })

  const checkedIn = attendance.data?.length ?? 0
  const present = attendance.data?.filter((r) => r.status.toLowerCase() === 'present').length ?? 0

  return (
    <>
      <PageHeader title="Dashboard" description={`Welcome, ${getUser()?.name ?? 'Admin'}. Here is today at a glance.`} />

      <div className="stat-grid">
        <StatCard
          icon={Users}
          label="Employees"
          value={employees.data?.length}
          loading={employees.isPending}
          failed={employees.isError}
          to={PATHS.admin.employees}
          linkLabel="Manage employees"
        />
        <StatCard
          icon={CalendarCheck}
          label="Checked in today"
          value={checkedIn}
          sub={attendance.data ? `${present} present` : undefined}
          loading={attendance.isPending}
          failed={attendance.isError}
          to={PATHS.admin.attendance}
          linkLabel="View attendance"
        />
        <StatCard
          icon={ClipboardList}
          label="Pending leave requests"
          value={pending.data?.length}
          loading={pending.isPending}
          failed={pending.isError}
          to={PATHS.admin.leaveRequests}
          linkLabel="Review requests"
          highlight={(pending.data?.length ?? 0) > 0}
        />
      </div>
    </>
  )
}

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: number | undefined
  sub?: string
  loading: boolean
  failed: boolean
  to: string
  linkLabel: string
  highlight?: boolean
}

function StatCard({ icon: Icon, label, value, sub, loading, failed, to, linkLabel, highlight }: StatCardProps) {
  return (
    <section className={['card', 'stat', highlight ? 'stat-highlight' : ''].join(' ')}>
      <div className="stat-top">
        <span className="stat-icon">
          <Icon size={20} aria-hidden />
        </span>
        <span className="stat-label">{label}</span>
      </div>
      <div className="stat-value">{loading ? <Skeleton width={56} height={32} /> : failed ? '—' : value}</div>
      {sub && !loading && <div className="stat-sub">{sub}</div>}
      <Link to={to} className="stat-link">
        {linkLabel} <ArrowRight size={14} aria-hidden />
      </Link>
    </section>
  )
}
