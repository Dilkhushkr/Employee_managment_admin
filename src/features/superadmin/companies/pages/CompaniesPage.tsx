import { Link } from 'react-router-dom'
import { Building2 } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { PATHS } from '@/routes/paths'

/** Companies list, details and activate/deactivate are not built in the backend yet: do not call any API here. */
export function CompaniesPage() {
  return (
    <>
      <PageHeader title="Companies" />
      <section className="card">
        <div className="state">
          <Building2 size={36} className="state-icon" aria-hidden />
          <h3>Coming soon</h3>
          <p>Companies list, company details and activate/deactivate are coming soon. Meanwhile, each company and its admin is listed on the Admins page.</p>
          <Link to={PATHS.superadmin.admins} className="btn btn-secondary">
            Go to Admins
          </Link>
        </div>
      </section>
    </>
  )
}
