import { useState } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState, ErrorState, TableSkeletonRows } from '@/components/ui/States'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { errorMessage } from '@/lib/errors'
import { useCreateLeaveType, useDeleteLeaveType, useLeaveTypes, useUpdateLeaveType } from '../api'
import { LeavePolicyFormModal } from '../components/LeavePolicyFormModal'
import type { LeavePolicyFormValues } from '../schema'
import type { LeavePolicy, LeavePolicyFields } from '../types'

type FormState = { mode: 'create' } | { mode: 'edit'; policy: LeavePolicy } | null

export function LeaveTypesPage() {
  const { data: policies, isPending, isError, error, refetch } = useLeaveTypes()
  const createPolicy = useCreateLeaveType()
  const updatePolicy = useUpdateLeaveType()
  const deletePolicy = useDeleteLeaveType()

  const [form, setForm] = useState<FormState>(null)
  const [toDelete, setToDelete] = useState<LeavePolicy | null>(null)

  function handleSubmit(values: LeavePolicyFormValues) {
    const onError = (err: unknown) => toast.error(errorMessage(err))
    const done = (message: string) => () => {
      toast.success(message)
      setForm(null)
    }

    if (form?.mode === 'edit') {
      const changes = changedFields(form.policy, values)
      if (Object.keys(changes).length === 0) {
        setForm(null)
        return
      }
      updatePolicy.mutate({ id: form.policy._id, changes }, { onSuccess: done('Leave policy updated'), onError })
      return
    }

    createPolicy.mutate(values, { onSuccess: done('Leave policy created'), onError })
  }

  function handleDelete() {
    if (!toDelete) return
    deletePolicy.mutate(toDelete._id, {
      onSuccess: () => {
        toast.success(`${toDelete.name} deleted`)
        setToDelete(null)
      },
      onError: (err) => toast.error(errorMessage(err)),
    })
  }

  const addButton = (
    <Button onClick={() => setForm({ mode: 'create' })}>
      <Plus size={16} aria-hidden />
      New policy
    </Button>
  )

  return (
    <>
      <PageHeader title="Leave Policies" description="The types of leave employees can apply for, and their rules." actions={addButton} />

      <section className="card">
        {isError ? (
          <ErrorState message={errorMessage(error)} onRetry={() => void refetch()} />
        ) : !isPending && policies.length === 0 ? (
          <EmptyState title="No leave policies yet" description="Create one, e.g. Casual Leave with 12 days a year." action={addButton} />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Type</th>
                  <th className="num">Yearly quota</th>
                  <th>Accrual</th>
                  <th>Rules</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {isPending ? (
                  <TableSkeletonRows columns={6} rows={4} />
                ) : (
                  policies.map((p) => (
                    <tr key={p._id}>
                      <td>
                        <div className="cell-strong">{p.name}</div>
                        {p.description && <div className="cell-sub">{p.description}</div>}
                      </td>
                      <td>
                        <StatusBadge tone={p.isPaid ? 'green' : 'gray'}>{p.isPaid ? 'Paid' : 'Unpaid'}</StatusBadge>
                      </td>
                      <td className="num">{p.yearlyQuota} days</td>
                      <td>
                        {p.accrualType === 'MONTHLY' ? `Monthly, ${p.accrualAmount} days` : 'Annual'}
                      </td>
                      <td className="cell-sub">{rulesSummary(p)}</td>
                      <td className="cell-actions">
                        <button className="icon-btn" onClick={() => setForm({ mode: 'edit', policy: p })} aria-label={`Edit ${p.name}`}>
                          <Pencil size={16} />
                        </button>
                        <button className="icon-btn danger" onClick={() => setToDelete(p)} aria-label={`Delete ${p.name}`}>
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {form && (
        <LeavePolicyFormModal
          key={form.mode === 'edit' ? form.policy._id : 'new'}
          policy={form.mode === 'edit' ? form.policy : null}
          saving={createPolicy.isPending || updatePolicy.isPending}
          onClose={() => setForm(null)}
          onSubmit={handleSubmit}
        />
      )}

      <ConfirmDialog
        open={toDelete !== null}
        title="Delete leave policy?"
        message={
          <>
            <strong>{toDelete?.name}</strong> will be removed. Employees will no longer be able to apply for it.
          </>
        }
        confirmLabel="Delete"
        danger
        loading={deletePolicy.isPending}
        onConfirm={handleDelete}
        onClose={() => setToDelete(null)}
      />
    </>
  )
}

function rulesSummary(p: LeavePolicy): string {
  const rules = [
    p.requireApproval ? 'Needs approval' : 'Auto-approved',
    p.allowHalfDay && 'Half day allowed',
    p.requiresDocument && 'Document required',
    p.carryForward && `Carry forward up to ${p.maxCarryForward} days`,
    p.minimumNoticeDays > 0 && `${p.minimumNoticeDays} days notice`,
    p.maximumConsecutiveDays > 0 && `Max ${p.maximumConsecutiveDays} days in a row`,
  ]
  return rules.filter(Boolean).join(' · ')
}

/** Send only the fields that differ from the saved policy. */
function changedFields(policy: LeavePolicy, values: LeavePolicyFormValues): Partial<LeavePolicyFields> {
  const changes: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(values)) {
    const saved = policy[key as keyof LeavePolicyFields] ?? (key === 'description' ? '' : undefined)
    if (saved !== value) changes[key] = value
  }
  return changes as Partial<LeavePolicyFields>
}
