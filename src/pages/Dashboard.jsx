import { Link } from 'react-router'
import EmptyState from '@/components/EmptyState'
import LoanCard from '@/components/LoanCard'
import PageHeader from '@/components/PageHeader'
import StatCard from '@/components/StatCard'
import { Button } from '@/components/ui/button'
import { usePageTitle } from '@/hooks/usePageTitle'
import { getStats, getStatus } from '@/lib/loans'

export default function Dashboard({ loans, onLoadSamples }) {
  usePageTitle('Dashboard')

  const stats = getStats(loans)
  const overdue = loans.filter((loan) => getStatus(loan) === 'overdue')

  return (
    <>
      <PageHeader title="Dashboard" description="Keep track of what your friends borrowed.">
        <Button asChild>
          <Link to="/loans/new">Add loan</Link>
        </Button>
      </PageHeader>

      {loans.length === 0 ? (
        <EmptyState title="Nothing lent yet" message="Add your first loan, or try some sample data.">
          <Button variant="outline" onClick={onLoadSamples}>
            Load sample data
          </Button>
        </EmptyState>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Still out" value={stats.out} to="/loans?status=out" />
            <StatCard label="Overdue" value={stats.overdue} to="/loans?status=overdue" />
            <StatCard label="Returned" value={stats.returned} to="/loans?status=returned" />
          </div>

          <h2 className="mt-8 mb-3 text-lg font-semibold">Needs a reminder</h2>
          {overdue.length === 0 ? (
            <p className="text-sm text-muted-foreground">Nothing is overdue.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {overdue.map((loan) => (
                <LoanCard key={loan.id} loan={loan} />
              ))}
            </div>
          )}
        </>
      )}
    </>
  )
}
