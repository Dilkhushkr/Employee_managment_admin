import { Link, useSearchParams } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Pagination } from '@/components/ui/Pagination'
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States'
import { errorMessage } from '@/lib/errors'
import { PATHS } from '@/routes/paths'
import { useAdmins } from '../api'
import { AdminsTable, AdminsTableSkeleton } from '../components/AdminsTable'

export function AdminsListPage() {
  // The page number lives in the URL (?page=2), so refresh and Back keep it.
  const [searchParams, setSearchParams] = useSearchParams()
  const page = Math.max(1, Number(searchParams.get('page')) || 1)
  const goToPage = (p: number) => setSearchParams(p > 1 ? { page: String(p) } : {})

  const { data, isPending, isError, error, refetch, isPlaceholderData, isFetching } = useAdmins(page)
  const total = data?.pagination.total ?? 0

  const createButton = (
    <Link to={PATHS.superadmin.createCompany} className="btn btn-primary">
      <Plus size={16} aria-hidden />
      Create Company
    </Link>
  )

  return (
    <>
      <PageHeader title="Admins" description="Company admins across all companies, newest first." actions={createButton} />

      <section className="card">
        <div className="card-toolbar">
          {isPending ? (
            <Skeleton width={120} height={16} />
          ) : (
            <span className="count">
              Total admins: <strong>{total}</strong>
            </span>
          )}
        </div>

        {isPending ? (
          <AdminsTableSkeleton />
        ) : isError ? (
          <ErrorState message={errorMessage(error)} onRetry={() => void refetch()} />
        ) : total === 0 ? (
          <EmptyState title="No companies yet — create one" description="Each company comes with its first admin." action={createButton} />
        ) : (
          <>
            <div style={{ opacity: isPlaceholderData ? 0.6 : 1 }}>
              <AdminsTable admins={data.admins} />
            </div>
            <Pagination
              page={data.pagination.page}
              totalPages={data.pagination.totalPages}
              total={total}
              limit={data.pagination.limit}
              onPageChange={goToPage}
              disabled={isFetching}
            />
          </>
        )}
      </section>
    </>
  )
}
