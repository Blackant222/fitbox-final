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
  className?: string
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  footer,
  color,
  children,
  className
}: StatCardProps) {
  return (
    <Card className={cn("glass-card flex flex-col", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium flex justify-between items-center text-muted-foreground">
          {title}
          <Icon className={cn("h-5 w-5", color)} />
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="text-2xl font-bold">{value}</div>
        {children}
      </CardContent>
      <CardFooter className="pt-2">
        <p className="text-xs text-muted-foreground">{footer}</p>
      </CardFooter>
    </Card>
  )
}
