import { Link } from 'react-router'
import EmptyState from '@/components/EmptyState'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <EmptyState title="Page not found" message="That page or loan doesn't exist.">
      <Button asChild>
        <Link to="/">Go to dashboard</Link>
      </Button>
    </EmptyState>
  )
}
