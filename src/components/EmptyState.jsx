import { Card, CardContent } from '@/components/ui/card'

export default function EmptyState({ title, message, children }) {
  return (
    <Card className="border-dashed text-center">
      <CardContent className="flex flex-col items-center gap-3 py-4">
        <h2 className="text-lg font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{message}</p>
        {children && <div className="flex flex-wrap justify-center gap-2">{children}</div>}
      </CardContent>
    </Card>
  )
}
