import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  footer: string
  color?: string
  children?: React.ReactNode
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  footer,
  color,
  children,
}: StatCardProps) {
  return (
    <Card className="glass-card flex flex-col">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium flex justify-between items-center">
          {title}
          <Icon className={cn("h-5 w-5 text-muted-foreground", color)} />
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="text-4xl font-bold">{value}</div>
        {children}
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground">{footer}</p>
      </CardFooter>
    </Card>
  )
}
