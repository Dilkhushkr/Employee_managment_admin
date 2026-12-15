import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/ui/PageHeader'
import { PasswordField } from '@/components/ui/PasswordField'
import { TextField } from '@/components/ui/TextField'
import { errorMessage } from '@/lib/errors'
import { PATHS } from '@/routes/paths'
import { useCreateCompany } from '../api'
import { createCompanySchema, type CreateCompanyFormValues } from '../schema'

export function CreateCompanyPage() {
  const navigate = useNavigate()
  const createCompany = useCreateCompany()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateCompanyFormValues>({
    resolver: zodResolver(createCompanySchema),
    defaultValues: { companyName: '', adminName: '', adminEmail: '', adminPassword: '' },
    mode: 'onTouched',
  })

  function onSubmit(values: CreateCompanyFormValues) {
    createCompany.mutate(values, {
      onSuccess: () => {
        toast.success('Company created')
        navigate(PATHS.superadmin.admins)
      },
      onError: (error) => {
        toast.error(errorMessage(error))
      },
    })
  }

  return (
    <>
      <PageHeader title="Create Company" description="Create a company together with its first admin account." />

      <form className="card form-card" onSubmit={handleSubmit(onSubmit)} noValidate>
        <fieldset className="form-section" disabled={createCompany.isPending}>
          <legend>Company details</legend>
          <TextField label="Company name" placeholder="ABC Pvt Ltd" error={errors.companyName?.message} {...register('companyName')} />
        </fieldset>

        <fieldset className="form-section" disabled={createCompany.isPending}>
          <legend>Company admin</legend>
          <p className="form-section-hint">This person will log in as the company's admin.</p>
          <div className="form-grid">
            <TextField label="Admin name" placeholder="Ravi Sharma" autoComplete="off" error={errors.adminName?.message} {...register('adminName')} />
            <TextField
              label="Admin email"
              type="email"
              placeholder="ravi@abc.com"
              autoComplete="off"
              error={errors.adminEmail?.message}
              {...register('adminEmail')}
            />
            <PasswordField
              label="Admin password"
              placeholder="At least 8 characters"
              autoComplete="new-password"
              error={errors.adminPassword?.message}
              {...register('adminPassword')}
            />
          </div>
        </fieldset>

        <div className="form-actions">
          <Link to={PATHS.superadmin.admins} className="btn btn-secondary">
            Cancel
          </Link>
          <Button type="submit" loading={createCompany.isPending}>
            {createCompany.isPending ? 'Creating…' : 'Create Company'}
          </Button>
        </div>
      </form>
    </>
  )
}
