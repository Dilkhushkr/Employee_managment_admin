import { useState } from 'react'
import { KeyRound, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState, ErrorState, Skeleton, TableSkeletonRows } from '@/components/ui/States'
import { errorMessage, httpStatus } from '@/lib/errors'
import { formatDate, plural } from '@/lib/format'
import { useCreateEmployee, useDeleteEmployee, useEmployees, useResetLoginCode, useUpdateEmployee } from '../api'
import { EmployeeFormModal } from '../components/EmployeeFormModal'
import { LoginCodeModal } from '../components/LoginCodeModal'
import type { EmployeeFormValues } from '../schema'
import type { Employee, EmployeeInput } from '../types'

type FormState = { mode: 'create' } | { mode: 'edit'; employee: Employee } | null

export function EmployeesPage() {
  const { data: employees, isPending, isError, error, refetch } = useEmployees()
  const createEmployee = useCreateEmployee()
  const updateEmployee = useUpdateEmployee()
  const deleteEmployee = useDeleteEmployee()
  const resetCode = useResetLoginCode()

  const [search, setSearch] = useState('')
  const [form, setForm] = useState<FormState>(null)
  const [toDelete, setToDelete] = useState<Employee | null>(null)
  const [toReset, setToReset] = useState<Employee | null>(null)
  // Shown once after create or reset; lives only in this state (cleared when the modal closes),
  // never in storage or the query cache.
  const [newCode, setNewCode] = useState<{ title: string; name: string; code: string } | null>(null)

  const query = search.trim().toLowerCase()
  const visible = (employees ?? []).filter((e) =>
    [e.name, e.phone, e.designation, e.department].some((v) => v?.toLowerCase().includes(query)),
  )

  function handleSubmit(values: EmployeeFormValues) {
    if (form?.mode === 'edit') {
      const changes = changedFields(form.employee, values)
      if (Object.keys(changes).length === 0) {
        setForm(null)
        return
      }
      updateEmployee.mutate(
        { id: form.employee._id, changes },
        {
          onSuccess: () => {
            toast.success('Employee updated')
            setForm(null)
          },
          onError: (err) => toast.error(errorMessage(err)),
        },
      )
      return
    }

    createEmployee.mutate(withoutEmpty(values), {
      onSuccess: (data) => {
        setForm(null)
        setNewCode({ title: 'Employee created', name: data.user.name, code: data.loginCode })
        createEmployee.reset() // drop the response (with the code) from React Query's memory
      },
      onError: (err) => toast.error(errorMessage(err)),
    })
  }

  function handleDelete() {
    if (!toDelete) return
    deleteEmployee.mutate(toDelete._id, {
      onSuccess: () => {
        toast.success(`${toDelete.name} deleted`)
        setToDelete(null)
      },
      onError: (err) => toast.error(errorMessage(err)),
    })
  }

  function handleResetCode() {
    if (!toReset) return
    const employee = toReset
    resetCode.mutate(employee._id, {
      onSuccess: (data) => {
        setToReset(null)
        setNewCode({ title: `New login code for ${employee.name}`, name: employee.name, code: data.loginCode })
        resetCode.reset() // drop the response (with the code) from React Query's memory
      },
      onError: (err) => {
        toast.error(errorMessage(err))
        setToReset(null)
        // 404: the employee was deleted or is not in this company, so reload the list.
        if (httpStatus(err) === 404) void refetch()
      },
    })
  }

  const addButton = (
    <Button onClick={() => setForm({ mode: 'create' })}>
      <Plus size={16} aria-hidden />
      Add employee
    </Button>
  )

  return (
    <>
      <PageHeader title="Employees" description="People in your company who use the mobile app." actions={addButton} />

      <section className="card">
        <div className="card-toolbar">
          {isPending ? (
            <Skeleton width={120} height={16} />
          ) : (
            <span className="count">
              <strong>{plural(employees?.length ?? 0, 'employee')}</strong>
            </span>
          )}
          <label className="search">
            <Search size={16} aria-hidden />
            <input
              type="search"
              placeholder="Search name, phone, department…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search employees"
            />
          </label>
        </div>

        {isError ? (
          <ErrorState message={errorMessage(error)} onRetry={() => void refetch()} />
        ) : !isPending && employees.length === 0 ? (
          <EmptyState title="No employees yet" description="Add your first employee to give them a login code for the mobile app." action={addButton} />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Phone</th>
                  <th>Designation</th>
                  <th>Department</th>
                  <th>Added</th>
                  <th aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {isPending ? (
                  <TableSkeletonRows columns={6} />
                ) : visible.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="cell-muted cell-center">
                      No employees match “{search}”.
                    </td>
                  </tr>
                ) : (
                  visible.map((e) => (
                    <tr key={e._id}>
                      <td className="cell-strong">{e.name}</td>
                      <td>{e.phone || '—'}</td>
                      <td>{e.designation || '—'}</td>
                      <td>{e.department || '—'}</td>
                      <td className="cell-muted">{formatDate(e.createdAt)}</td>
                      <td className="cell-actions">
                        <button className="icon-btn" onClick={() => setToReset(e)} aria-label={`Reset login code for ${e.name}`} title="Reset code">
                          <KeyRound size={16} />
                        </button>
                        <button className="icon-btn" onClick={() => setForm({ mode: 'edit', employee: e })} aria-label={`Edit ${e.name}`} title="Edit">
                          <Pencil size={16} />
                        </button>
                        <button className="icon-btn danger" onClick={() => setToDelete(e)} aria-label={`Delete ${e.name}`} title="Delete">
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
        <EmployeeFormModal
          key={form.mode === 'edit' ? form.employee._id : 'new'}
          open
          employee={form.mode === 'edit' ? form.employee : null}
          saving={createEmployee.isPending || updateEmployee.isPending}
          onClose={() => setForm(null)}
          onSubmit={handleSubmit}
        />
      )}

      {newCode && (
        <LoginCodeModal title={newCode.title} employeeName={newCode.name} loginCode={newCode.code} onClose={() => setNewCode(null)} />
      )}

      <ConfirmDialog
        open={toReset !== null}
        title={`Reset login code for ${toReset?.name ?? ''}?`}
        message="A new code will be generated. The old code will stop working immediately."
        confirmLabel="Reset code"
        loading={resetCode.isPending}
        onConfirm={handleResetCode}
        onClose={() => setToReset(null)}
      />

      <ConfirmDialog
        open={toDelete !== null}
        title="Delete employee?"
        message={
          <>
            <strong>{toDelete?.name}</strong> will be removed and can no longer log in to the mobile app. This cannot be undone.
          </>
        }
        confirmLabel="Delete"
        danger
        loading={deleteEmployee.isPending}
        onConfirm={handleDelete}
        onClose={() => setToDelete(null)}
      />
    </>
  )
}

/** For create: leave out optional fields the admin left empty. */
function withoutEmpty(values: EmployeeFormValues): EmployeeInput {
  return Object.fromEntries(Object.entries(values).filter(([, v]) => v !== '')) as EmployeeInput
}

/** For update: send only the fields that differ from the saved employee. */
function changedFields(employee: Employee, values: EmployeeFormValues): EmployeeInput {
  const changes: EmployeeInput = {}
  for (const key of ['name', 'phone', 'designation', 'department'] as const) {
    if ((employee[key] ?? '') !== values[key]) changes[key] = values[key]
  }
  return changes
}
