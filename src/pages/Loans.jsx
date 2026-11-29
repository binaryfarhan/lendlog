import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import EmptyState from '@/components/EmptyState'
import LoanCard from '@/components/LoanCard'
import PageHeader from '@/components/PageHeader'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { usePageTitle } from '@/hooks/usePageTitle'
import { getStatus, todayString } from '@/lib/loans'

const FILTERS = ['all', 'out', 'overdue', 'returned']

export default function Loans({ loans, onToggleReturned }) {
  usePageTitle('Loans')

  const [search, setSearch] = useState('')
  // The status filter lives in the URL, so it survives refresh and can be shared.
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = searchParams.get('status')
  const status = FILTERS.includes(requested) ? requested : 'all'

  // Derived data: no extra state and no useEffect needed.
  const query = search.trim().toLowerCase()
  const visibleLoans = loans.filter(
    (loan) =>
      (status === 'all' || getStatus(loan) === status) &&
      `${loan.item} ${loan.borrower}`.toLowerCase().includes(query),
  )

  return (
    <>
      <PageHeader title="Loans" description={`${visibleLoans.length} of ${loans.length} shown`}>
        <Button asChild>
          <Link to="/loans/new">Add loan</Link>
        </Button>
      </PageHeader>

      <div className="mb-3 flex flex-col gap-2">
        <Label htmlFor="search">Search by item or borrower</Label>
        <Input
          id="search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((filter) => (
          <Button
            key={filter}
            size="sm"
            variant={status === filter ? 'default' : 'outline'}
            aria-pressed={status === filter}
            onClick={() => setSearchParams(filter === 'all' ? {} : { status: filter })}
            className="capitalize"
          >
            {filter}
          </Button>
        ))}
      </div>

      {visibleLoans.length === 0 ? (
        <EmptyState title="No loans to show" message="Change the search or filter, or add a loan." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {visibleLoans.map((loan) => (
            <LoanCard key={loan.id} loan={loan}>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onToggleReturned(loan.id, todayString())}
              >
                {loan.returnedOn ? 'Undo return' : 'Mark returned'}
              </Button>
            </LoanCard>
          ))}
        </div>
      )}
    </>
  )
}
