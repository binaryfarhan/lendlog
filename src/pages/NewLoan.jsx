import { Link, useNavigate } from 'react-router'
import LoanForm from '@/components/LoanForm'
import PageHeader from '@/components/PageHeader'
import { Button } from '@/components/ui/button'
import { usePageTitle } from '@/hooks/usePageTitle'

export default function NewLoan({ onAdd }) {
  usePageTitle('Add loan')
  const navigate = useNavigate()

  function handleSubmit(values) {
    const id = onAdd(values)
    navigate(`/loans/${id}`)
  }

  return (
    <>
      <PageHeader title="Add loan" description="Record what you lent and when it should come back." />
      <LoanForm submitLabel="Save loan" onSubmit={handleSubmit}>
        <Button asChild variant="ghost">
          <Link to="/loans">Cancel</Link>
        </Button>
      </LoanForm>
    </>
  )
}
