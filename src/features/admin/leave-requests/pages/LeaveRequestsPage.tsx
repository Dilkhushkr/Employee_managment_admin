import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, Paperclip, X } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState, ErrorState, TableSkeletonRows } from '@/components/ui/States'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { errorMessage } from '@/lib/errors'
import { formatDate, humanize } from '@/lib/format'
import { useEmployeeNames } from '../../employees/api'
import { useApproveLeave, useLeaveRequests, useRejectLeave } from '../api'
import { RejectLeaveModal } from '../components/RejectLeaveModal'
import { LEAVE_STATUS_TONE } from '../status'
import type { LeaveRequest, LeaveStatus } from '../types'

type Tab = LeaveStatus | 'ALL'
const TABS: Tab[] = ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED', 'ALL']

export function LeaveRequestsPage() {
  // The selected tab lives in the URL (?status=APPROVED); Pending is the default.
  const [searchParams, setSearchParams] = useSearchParams()
  const param = searchParams.get('status') as Tab | null
  const tab: Tab = param && (TABS as string[]).includes(param) ? param : 'PENDING'

  const { data: requests, isPending, isError, error, refetch } = useLeaveRequests(tab)
  // userId is a plain id, so the employees list turns it into a name. leaveTypeId already has its name.
  const { names: employeeNames, isPending: employeesLoading } = useEmployeeNames()

  const approve = useApproveLeave()
  const reject = useRejectLeave()
  const [rejecting, setRejecting] = useState<LeaveRequest | null>(null)

  const employeeName = (id: string) => employeeNames.get(id) ?? (employeesLoading ? '…' : 'Unknown employee')

  function handleApprove(r: LeaveRequest) {
    approve.mutate(r._id, {
      onSuccess: () => toast.success(`Approved leave for ${employeeName(r.userId)}`),
      onError: (err) => toast.error(errorMessage(err)),
    })
  }

  function handleReject(reason: string) {
    if (!rejecting) return
    const r = rejecting
    reject.mutate(
      { id: r._id, reason },
      {
        onSuccess: () => {
          toast.success(`Rejected leave for ${employeeName(r.userId)}`)
          setRejecting(null)
        },
        onError: (err) => toast.error(errorMessage(err)),
      },
    )
  }

  const busyId = approve.isPending ? approve.variables : reject.isPending ? reject.variables?.id : undefined

  return (
    <>
      <PageHeader title="Leave Requests" description="All leave requests in your company, newest first." />

      <div className="tabs" role="tablist" aria-label="Filter by status">
        {TABS.map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={t === tab}
            className={['tab', t === tab ? 'active' : ''].join(' ')}
            onClick={() => setSearchParams(t === 'PENDING' ? {} : { status: t })}
          >
            {t === 'ALL' ? 'All' : humanize(t)}
          </button>
        ))}
      </div>

      <section className="card">
        {isError ? (
          <ErrorState message={errorMessage(error)} onRetry={() => void refetch()} />
        ) : !isPending && requests.length === 0 ? (
          <EmptyState
            title={tab === 'PENDING' ? 'No pending requests' : `No ${tab === 'ALL' ? '' : humanize(tab).toLowerCase() + ' '}requests`}
            description={tab === 'PENDING' ? 'You are all caught up.' : undefined}
          />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Employee</th>
                  <th>Leave type</th>
                  <th>Dates</th>
                  <th className="num">Days</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {isPending ? (
                  <TableSkeletonRows columns={7} />
                ) : (
                  requests.map((r) => (
                    <tr key={r._id}>
                      <td>
                        <div className="cell-strong">{employeeName(r.userId)}</div>
                        {r.submittedAt && <div className="cell-sub">Applied {formatDate(r.submittedAt)}</div>}
                      </td>
                      <td>{r.leaveTypeId?.name ?? 'Unknown leave type'}</td>
                      <td>
                        {formatDate(r.startDate)}
                        {r.endDate !== r.startDate && <> – {formatDate(r.endDate)}</>}
                      </td>
                      <td className="num">{r.totalDays}</td>
                      <td className="cell-wrap">
                        {r.reason || <span className="cell-muted">—</span>}
                        {!!r.attachments?.length && (
                          <div className="cell-sub">
                            <Paperclip size={12} aria-hidden /> {r.attachments.length} attachment{r.attachments.length > 1 ? 's' : ''}
                          </div>
                        )}
                        {r.status === 'REJECTED' && r.rejectionReason && <div className="cell-sub danger-text">Rejected: {r.rejectionReason}</div>}
                      </td>
                      <td>
                        <StatusBadge tone={LEAVE_STATUS_TONE[r.status] ?? 'gray'}>{humanize(r.status)}</StatusBadge>
                      </td>
                      <td className="cell-actions">
                        {/* Only PENDING requests can be approved or rejected. */}
                        {r.status === 'PENDING' && (
                          <>
                            <Button variant="secondary" className="btn-sm" onClick={() => handleApprove(r)} loading={busyId === r._id && approve.isPending} disabled={!!busyId}>
                              <Check size={14} aria-hidden /> Approve
                            </Button>
                            <Button variant="ghost" className="btn-sm danger" onClick={() => setRejecting(r)} disabled={!!busyId}>
                              <X size={14} aria-hidden /> Reject
                            </Button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {rejecting && (
        <RejectLeaveModal employeeName={employeeName(rejecting.userId)} saving={reject.isPending} onClose={() => setRejecting(null)} onReject={handleReject} />
      )}
    </>
  )
}

