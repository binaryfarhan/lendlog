import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import PageHeader from '@/components/PageHeader'
import StatusBadge from '@/components/StatusBadge'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { usePageTitle } from '@/hooks/usePageTitle'
import { formatDate, getStatus, todayString } from '@/lib/loans'
import NotFound from '@/pages/NotFound'

function Detail({ label, children }) {
  return (
    <div>
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-medium break-words">{children}</dd>
    </div>
  )
}

export default function LoanDetails({ loans, onDelete, onToggleReturned }) {
  const { loanId } = useParams() // from the route "loans/:loanId"
  const loan = loans.find((entry) => entry.id === loanId)
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)
  // Hooks must run before any early return, in the same order every render.
  usePageTitle(loan ? loan.item : 'Not found')

  if (!loan) return <NotFound />

  function handleDelete() {
    onDelete(loan.id)
    navigate('/loans', { replace: true }) // Back shouldn't return to a deleted loan
  }

  return (
    <>
      <PageHeader title={loan.item} description={`Lent to ${loan.borrower}`}>
        <Button asChild variant="outline">
          <Link to="/loans">Back to loans</Link>
        </Button>
      </PageHeader>

      <Card>
        <CardContent className="flex flex-col gap-6">
          <dl className="grid gap-4 sm:grid-cols-2">
            <Detail label="Status">
              <StatusBadge status={getStatus(loan)} />
            </Detail>
            <Detail label="Category">{loan.category}</Detail>
            <Detail label="Lent on">{formatDate(loan.lentOn)}</Detail>
            <Detail label="Return by">{formatDate(loan.dueOn)}</Detail>
            {loan.returnedOn && <Detail label="Returned on">{formatDate(loan.returnedOn)}</Detail>}
            <Detail label="Notes">{loan.notes || 'None'}</Detail>
          </dl>

          <div className="flex flex-wrap gap-2">
            <Button onClick={() => onToggleReturned(loan.id, todayString())}>
              {loan.returnedOn ? 'Undo return' : 'Mark returned'}
            </Button>
            <Button asChild variant="outline">
              <Link to={`/loans/${loan.id}/edit`}>Edit</Link>
            </Button>
            {confirming ? (
              <>
                <Button variant="destructive" onClick={handleDelete}>
                  Yes, delete it
                </Button>
                <Button variant="ghost" onClick={() => setConfirming(false)}>
                  Keep it
                </Button>
              </>
            ) : (
              <Button variant="ghost" onClick={() => setConfirming(true)}>
                Delete
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </>
  )
}
