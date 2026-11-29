import { Link } from 'react-router'
import StatusBadge from '@/components/StatusBadge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatDate, getStatus } from '@/lib/loans'

// The caller decides which buttons go in the card by passing them as children.
export default function LoanCard({ loan, children }) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="min-w-0 break-words">
            <Link to={`/loans/${loan.id}`} className="hover:underline">
              {loan.item}
            </Link>
          </CardTitle>
          <StatusBadge status={getStatus(loan)} />
        </div>
        <CardDescription className="break-words">
          {loan.category} · lent to {loan.borrower}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm">
          {loan.returnedOn
            ? `Returned ${formatDate(loan.returnedOn)}`
            : `Due ${formatDate(loan.dueOn)}`}
        </p>
        {children}
      </CardContent>
    </Card>
  )
}
