import type { ReactNode } from 'react'
import { TableSkeletonRows } from '@/components/ui/States'
import { formatDate } from '@/lib/format'
import type { CompanyAdmin } from '../types'

export function AdminsTable({ admins }: { admins: CompanyAdmin[] }) {
  return (
    <TableFrame>
      {admins.map((admin) => (
        <tr key={admin._id}>
          <td className="cell-strong">{admin.name}</td>
          <td>{admin.email}</td>
          <td>{admin.companyId?.name ?? '—'}</td>
          <td className="cell-muted">{formatDate(admin.createdAt)}</td>
        </tr>
      ))}
    </TableFrame>
  )
}

export function AdminsTableSkeleton() {
  return (
    <TableFrame busy>
      <TableSkeletonRows columns={4} />
    </TableFrame>
  )
}

function TableFrame({ children, busy }: { children: ReactNode; busy?: boolean }) {
  return (
    <div className="table-wrap">
      <table className="table" aria-busy={busy || undefined}>
        <thead>
          <tr>
            <th>Admin name</th>
            <th>Email</th>
            <th>Company name</th>
            <th>Created</th>
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}
