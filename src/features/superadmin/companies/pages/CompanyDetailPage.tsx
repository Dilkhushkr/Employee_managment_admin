import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States'
import { Switch } from '@/components/ui/Switch'
import { errorMessage, httpStatus } from '@/lib/errors'
import { humanize } from '@/lib/format'
import { PATHS } from '@/routes/paths'
import { useCompanyModules, useUpdateCompanyModules } from '../api'

/**
 * /superadmin/settings/:companyId — opened from Company Settings or the company name in the Admins list.
 * There is no "company details" API yet, so for now this page shows the company's modules only.
 */
export function CompanyDetailPage() {
  const { companyId = '' } = useParams()
  const { data, isPending, isError, error, refetch } = useCompanyModules(companyId)
  const update = useUpdateCompanyModules(companyId)

  // The key being saved right now, e.g. "leave", so only that switch shows the saving state.
  const savingKey = update.isPending ? Object.keys(update.variables ?? {})[0] : undefined

  function toggle(key: string, on: boolean) {
    update.mutate(
      { [key]: on },
      {
        onSuccess: (res) => toast.success(`${humanize(key)} turned ${on ? 'on' : 'off'} for ${res.name}`),
        onError: (err) => toast.error(errorMessage(err)),
      },
    )
  }

  const backLink = (
    <Link to={PATHS.superadmin.settings} className="back-link">
      <ArrowLeft size={14} aria-hidden />
      Back to Company Settings
    </Link>
  )

  if (isError && httpStatus(error) === 404) {
    return (
      <>
        {backLink}
        <section className="card">
          <EmptyState title="Company not found" description="This company does not exist or was deleted." />
        </section>
      </>
    )
  }

  // Loop over the keys (not hardcoded attendance/leave), so new modules like payroll appear automatically.
  const modules = Object.entries(data?.modules ?? {})

  return (
    <>
      {backLink}
      <PageHeader title={data?.name ?? 'Company'} description="Turn modules on or off for this company." />

      <section className="card">
        <div className="card-toolbar">
          <span className="count">
            <strong>Modules</strong>
          </span>
        </div>

        {isError ? (
          <ErrorState message={errorMessage(error)} onRetry={() => void refetch()} />
        ) : isPending ? (
          <ul className="module-list" aria-busy>
            {[0, 1].map((i) => (
              <li key={i} className="module-row">
                <Skeleton width={140} height={16} />
                <Skeleton width={64} height={30} />
              </li>
            ))}
          </ul>
        ) : modules.length === 0 ? (
          <EmptyState title="No modules yet" description="Modules will appear here when they are added." />
        ) : (
          <ul className="module-list">
            {modules.map(([key, on]) => (
              <li key={key} className="module-row">
                <div className="module-label">
                  <div className="module-name">{humanize(key)}</div>
                  <div className="module-status">
                    {on ? 'On for this company' : 'Off for this company'}
                  </div>
                </div>
                <Switch
                  checked={on}
                  label={`${humanize(key)} module`}
                  busy={savingKey === key}
                  disabled={update.isPending}
                  onChange={(next) => toggle(key, next)}
                />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  )
}
