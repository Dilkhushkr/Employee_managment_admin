import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'
import { TextField } from '@/components/ui/TextField'
import { EMPTY_EMPLOYEE, employeeSchema, type EmployeeFormValues } from '../schema'
import type { Employee } from '../types'

interface EmployeeFormModalProps {
  open: boolean
  /** null = create a new employee; otherwise edit this one. */
  employee: Employee | null
  saving: boolean
  onClose: () => void
  onSubmit: (values: EmployeeFormValues) => void
}

/** Mounted fresh for each open (see EmployeesPage `key`), so default values always match. */
export function EmployeeFormModal({ open, employee, saving, onClose, onSubmit }: EmployeeFormModalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EmployeeFormValues>({
    resolver: zodResolver(employeeSchema),
    defaultValues: employee
      ? {
          name: employee.name,
          phone: employee.phone ?? '',
          designation: employee.designation ?? '',
          department: employee.department ?? '',
        }
      : EMPTY_EMPLOYEE,
    mode: 'onTouched',
  })

  const isEdit = employee !== null

  return (
    <Modal
      open={open}
      title={isEdit ? 'Edit employee' : 'Add employee'}
      onClose={onClose}
      dismissible={!saving}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form="employee-form" loading={saving}>
            {isEdit ? 'Save changes' : 'Add employee'}
          </Button>
        </>
      }
    >
      <form id="employee-form" className="stack-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <fieldset disabled={saving}>
          <TextField label="Name" placeholder="Amit Kumar" autoFocus error={errors.name?.message} {...register('name')} />
          <TextField label="Phone (optional)" type="tel" placeholder="9876543210" error={errors.phone?.message} {...register('phone')} />
          <div className="form-grid">
            <TextField label="Designation (optional)" placeholder="Developer" {...register('designation')} />
            <TextField label="Department (optional)" placeholder="IT" {...register('department')} />
          </div>
        </fieldset>
      </form>
    </Modal>
  )
}
