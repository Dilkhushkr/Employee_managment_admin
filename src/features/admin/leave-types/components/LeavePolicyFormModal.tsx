import { useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/Button'
import { CheckboxField, SelectField, TextareaField } from '@/components/ui/FormFields'
import { Modal } from '@/components/ui/Modal'
import { TextField } from '@/components/ui/TextField'
import { leavePolicySchema, type LeavePolicyFormValues } from '../schema'
import { POLICY_DEFAULTS, type LeavePolicy } from '../types'

interface LeavePolicyFormModalProps {
  /** null = create; otherwise edit this policy. */
  policy: LeavePolicy | null
  saving: boolean
  onClose: () => void
  onSubmit: (values: LeavePolicyFormValues) => void
}

export function LeavePolicyFormModal({ policy, saving, onClose, onSubmit }: LeavePolicyFormModalProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LeavePolicyFormValues>({
    resolver: zodResolver(leavePolicySchema),
    // Start from the documented defaults; when editing, the saved values win.
    defaultValues: { ...POLICY_DEFAULTS, ...policy, description: policy?.description ?? '' },
    mode: 'onTouched',
  })

  const num = { valueAsNumber: true } as const
  const carryForward = useWatch({ control, name: 'carryForward' })
  const isEdit = policy !== null

  return (
    <Modal
      open
      size="lg"
      title={isEdit ? `Edit “${policy.name}”` : 'New leave policy'}
      onClose={onClose}
      dismissible={!saving}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" form="policy-form" loading={saving}>
            {isEdit ? 'Save changes' : 'Create policy'}
          </Button>
        </>
      }
    >
      <form id="policy-form" className="stack-form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <fieldset disabled={saving}>
          <h3 className="form-subhead">Basics</h3>
          <TextField label="Name" placeholder="Casual Leave" autoFocus error={errors.name?.message} {...register('name')} />
          <TextareaField label="Description (optional)" placeholder="What this leave is for" {...register('description')} />
          <div className="check-grid">
            <CheckboxField label="Paid leave" description="Salary is not cut for these days" {...register('isPaid')} />
            <CheckboxField label="Active" description="Employees can apply for it" {...register('isActive')} />
          </div>

          <h3 className="form-subhead">Quota</h3>
          <div className="form-grid">
            <TextField label="Yearly quota (days)" type="number" min={0} step="0.5" error={errors.yearlyQuota?.message} {...register('yearlyQuota', num)} />
            <SelectField
              label="Accrual"
              options={[
                { value: 'ANNUAL', label: 'Annual — all at once' },
                { value: 'MONTHLY', label: 'Monthly — earned each month' },
              ]}
              {...register('accrualType')}
            />
            <TextField
              label="Accrual amount (days)"
              type="number"
              min={0}
              step="0.5"
              hint="Days added each accrual period"
              error={errors.accrualAmount?.message}
              {...register('accrualAmount', num)}
            />
          </div>

          <h3 className="form-subhead">Rules</h3>
          <div className="check-grid">
            <CheckboxField label="Allow half day" {...register('allowHalfDay')} />
            <CheckboxField label="Requires approval" {...register('requireApproval')} />
            <CheckboxField label="Requires document" description="e.g. a medical certificate" {...register('requiresDocument')} />
            <CheckboxField label="Carry forward" description="Unused days move to next year" {...register('carryForward')} />
          </div>
          <div className="form-grid">
            {carryForward && (
              <TextField
                label="Max carry forward (days)"
                type="number"
                min={0}
                step="0.5"
                error={errors.maxCarryForward?.message}
                {...register('maxCarryForward', num)}
              />
            )}
            <TextField
              label="Minimum notice (days)"
              type="number"
              min={0}
              step="1"
              error={errors.minimumNoticeDays?.message}
              {...register('minimumNoticeDays', num)}
            />
            <TextField
              label="Max consecutive days"
              type="number"
              min={0}
              step="1"
              hint="0 = no limit"
              error={errors.maximumConsecutiveDays?.message}
              {...register('maximumConsecutiveDays', num)}
            />
          </div>
        </fieldset>
      </form>
    </Modal>
  )
}
