import { LayoutDashboard } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { getUser } from '@/lib/storage'

/** Placeholder. Admin pages (employees, attendance, leave) will live under features/admin/. */
export function AdminDashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description={`Welcome, ${getUser()?.name ?? 'Admin'}.`} />
      <section className="card">
        <div className="state">
          <LayoutDashboard size={36} className="state-icon" aria-hidden />
          <h3>Admin dashboard coming soon</h3>
        </div>
      </section>
    </>
  )
}
