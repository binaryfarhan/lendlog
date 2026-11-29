import { Link } from 'react-router'
import { Card, CardContent } from '@/components/ui/card'

export default function StatCard({ label, value, to }) {
  return (
    <Link to={to} className="rounded-xl focus-visible:outline-2">
      <Card className="transition-colors hover:bg-accent">
        <CardContent>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="text-3xl font-bold">{value}</p>
        </CardContent>
      </Card>
    </Link>
  )
}
