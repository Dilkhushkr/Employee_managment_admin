import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState, ErrorState, TableSkeletonRows } from '@/components/ui/States'
import { errorMessage } from '@/lib/errors'
import { formatDate } from '@/lib/format'
import { companyDetailOf, PATHS } from '@/routes/paths'
import { useAdmins } from '../../admins/api'
import type { AdminCompany, CompanyAdmin } from '../../admins/types'

interface CompanyRow {
  company: AdminCompany
  admins: CompanyAdmin[]
}

/**
 * /superadmin/settings — pick a company to manage its modules.
 * There is no "list companies" API yet, so the companies come from GET /api/superadmin/admins
 * (each admin has companyId: { _id, name, slug }). One row per company on the current page.
 */
export function CompanySettingsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Math.max(1, Number(searchParams.get('page')) || 1)
  const goToPage = (p: number) => setSearchParams(p > 1 ? { page: String(p) } : {})

  const { data, isPending, isError, error, refetch, isPlaceholderData, isFetching } = useAdmins(page)
  const rows = groupByCompany(data?.admins ?? [])

  return (
    <>
      <PageHeader title="Company Settings" description="Choose a company to turn its modules (attendance, leave…) on or off." />

      <section className="card">
        {isError ? (
          <ErrorState message={errorMessage(error)} onRetry={() => void refetch()} />
        ) : !isPending && rows.length === 0 ? (
          <EmptyState
            title="No companies yet"
            description="Create a company first."
            action={
              <Link to={PATHS.superadmin.createCompany} className="btn btn-primary">
                Create Company
              </Link>
            }
          />
        ) : (
          <>
            <div className="table-wrap" style={{ opacity: isPlaceholderData ? 0.6 : 1 }}>
              <table className="table" aria-busy={isPending || undefined}>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Admin</th>
                    <th>Created</th>
                    <th aria-label="Actions" />
                  </tr>
                </thead>
                <tbody>
                  {isPending ? (
                    <TableSkeletonRows columns={4} />
                  ) : (
                    rows.map(({ company, admins }) => (
                      <tr key={company._id}>
                        <td>
                          <div className="cell-strong">{company.name}</div>
                          <div className="cell-sub">{company.slug}</div>
                        </td>
                        <td>
                          {admins[0].name}
                          <div className="cell-sub">
                            {admins[0].email}
                            {admins.length > 1 && ` +${admins.length - 1} more`}
                          </div>
                        </td>
                        <td className="cell-muted">{formatDate(admins[admins.length - 1].createdAt)}</td>
                        <td className="cell-actions">
                          <Link to={companyDetailOf(company._id)} className="text-link manage-link">
                            Manage modules
                            <ChevronRight size={16} aria-hidden />
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {data && data.pagination.totalPages > 1 && (
              <Pagination
                page={data.pagination.page}
                totalPages={data.pagination.totalPages}
                total={data.pagination.total}
                limit={data.pagination.limit}
                onPageChange={goToPage}
                disabled={isFetching}
              />
            )}
          </>
        )}
      </section>
    </>
  )
}

/** One row per company (a company could have more than one admin). Admins without a company are skipped. */
function groupByCompany(admins: CompanyAdmin[]): CompanyRow[] {
  const byId = new Map<string, CompanyRow>()
  for (const admin of admins) {
    if (!admin.companyId) continue
    const row = byId.get(admin.companyId._id)
    if (row) row.admins.push(admin)
    else byId.set(admin.companyId._id, { company: admin.companyId, admins: [admin] })
  }
  return [...byId.values()]
}
