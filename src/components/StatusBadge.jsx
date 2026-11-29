import { Badge } from '@/components/ui/badge'

const STATUS = {
  out: { label: 'Out', variant: 'secondary' },
  overdue: { label: 'Overdue', variant: 'destructive' },
  returned: { label: 'Returned', variant: 'outline' },
}

export default function StatusBadge({ status }) {
  const { label, variant } = STATUS[status]
  return <Badge variant={variant}>{label}</Badge>
}
