import { Link, useNavigate, useParams } from 'react-router'
import LoanForm from '@/components/LoanForm'
import PageHeader from '@/components/PageHeader'
import { Button } from '@/components/ui/button'
import { usePageTitle } from '@/hooks/usePageTitle'
import NotFound from '@/pages/NotFound'

export default function EditLoan({ loans, onUpdate }) {
  usePageTitle('Edit loan')
  const { loanId } = useParams()
  const navigate = useNavigate()
  const loan = loans.find((entry) => entry.id === loanId)

  if (!loan) return <NotFound />

  function handleSubmit(values) {
    onUpdate(loan.id, values)
    navigate(`/loans/${loan.id}`)
  }

  return (
    <>
      <PageHeader title="Edit loan" />
      {/* A different key makes React create a fresh form with fresh state. */}
      <LoanForm key={loan.id} initialLoan={loan} submitLabel="Save changes" onSubmit={handleSubmit}>
        <Button asChild variant="ghost">
          <Link to={`/loans/${loan.id}`}>Cancel</Link>
        </Button>
      </LoanForm>
    </>
  )
}
