"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Flame, Pizza, Zap } from "lucide-react"
import { Pie, PieChart, Cell } from "recharts"

const chartData = [
  { name: "مصرفی", value: 1800, fill: "var(--color-consumed)" },
  { name: "باقی‌مانده", value: 700, fill: "var(--color-remaining)" },
]

const chartConfig = {
  consumed: {
    label: "مصرفی",
    color: "hsl(var(--primary))",
  },
  remaining: {
    label: "باقی‌مانده",
    color: "hsl(var(--muted))",
  },
}

export default function CaloriesOverview() {
  return (
    <Card className="glass-card flex flex-col h-full">
      <CardHeader className="items-center pb-0">
        <CardTitle>خلاصه کالری امروز</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex items-center justify-center pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={5}
            >
               <Cell key="cell-0" fill="var(--color-consumed)" />
               <Cell key="cell-1" fill="var(--color-remaining)" />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <div className="p-4 flex justify-around">
          <div className="text-center">
              <p className="text-sm text-muted-foreground">هدف</p>
              <p className="font-bold text-lg flex items-center gap-1 justify-center"><Flame className="w-4 h-4 text-orange-400" /> 2,500</p>
          </div>
          <div className="text-center">
              <p className="text-sm text-muted-foreground">مصرفی</p>
              <p className="font-bold text-lg flex items-center gap-1 justify-center"><Pizza className="w-4 h-4 text-green-400" /> 1,800</p>
          </div>
          <div className="text-center">
              <p className="text-sm text-muted-foreground">سوزانده</p>
              <p className="font-bold text-lg flex items-center gap-1 justify-center"><Zap className="w-4 h-4 text-blue-400" /> 350</p>
          </div>
      </div>
    </Card>
  )
}
