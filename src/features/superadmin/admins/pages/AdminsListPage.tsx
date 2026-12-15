import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { EmptyState, ErrorState, Skeleton } from '@/components/ui/States'
import { errorMessage } from '@/lib/errors'
import { PATHS } from '@/routes/paths'
import { useAdmins } from '../api'
import { AdminsTable, AdminsTableSkeleton } from '../components/AdminsTable'

export function AdminsListPage() {
  const { data, isPending, isError, error, refetch, isRefetching } = useAdmins()

  const createButton = (
    <Link to={PATHS.superadmin.createCompany} className="btn btn-primary">
      <Plus size={16} aria-hidden />
      Create Company
    </Link>
  )

  return (
    <>
      <PageHeader title="Admins" description="Company admins across all companies." actions={createButton} />

      <section className="card">
        <div className="card-toolbar">
          {isPending ? (
            <Skeleton width={120} height={16} />
          ) : (
            <span className="count">
              Total admins: <strong>{data?.count ?? 0}</strong>
            </span>
          )}
        </div>

        {isPending ? (
          <AdminsTableSkeleton />
        ) : isError ? (
          <ErrorState message={errorMessage(error)} onRetry={() => void refetch()} />
        ) : data.admins.length === 0 ? (
          <EmptyState title="No companies yet — create one" description="Each company comes with its first admin." action={createButton} />
        ) : (
          <div style={{ opacity: isRefetching ? 0.6 : 1 }}>
            <AdminsTable admins={data.admins} />
          </div>
        )}
      </section>
    </>
  )
}
