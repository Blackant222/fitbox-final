"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Flame } from "lucide-react"
import { Pie, PieChart, Cell } from "recharts"

const chartData = [
  { name: "مصرفی", value: 1800, fill: "var(--color-accent)" },
  { name: "باقی‌مانده", value: 700, fill: "var(--color-muted)" },
]

export default function CaloriesOverview() {
  const [isClient, setIsClient] = React.useState(false)

  React.useEffect(() => {
    setIsClient(true)
  }, [])

  const consumedCalories = chartData.find(item => item.name === "مصرفی")?.value || 0;

  return (
    <Card className="glass-card flex flex-col h-full">
      <CardHeader className="items-center pb-0">
        <CardTitle>خلاصه کالری امروز</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex items-center justify-center p-0 relative">
        <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-3xl font-bold">{consumedCalories}</p>
            <p className="text-sm text-muted-foreground">مصرفی</p>
        </div>
        {isClient && (
          <PieChart width={200} height={200}>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                startAngle={90}
                endAngle={450}
                innerRadius={70}
                outerRadius={85}
                paddingAngle={0}
                stroke="none"
              >
                 <Cell key="cell-0" fill="var(--color-accent)" className="transition-colors" />
                 <Cell key="cell-1" fill="hsl(var(--muted))" className="transition-colors" />
              </Pie>
            </PieChart>
        )}
      </CardContent>
      <div className="p-4 pt-0 flex justify-around items-center">
          <div className="text-center">
              <p className="text-sm text-muted-foreground flex items-center gap-1 justify-center"><Flame className="w-4 h-4 text-orange-400" /> هدف</p>
              <p className="font-bold text-lg">۲,۵۰۰</p>
          </div>
      </div>
    </Card>
  )
}
