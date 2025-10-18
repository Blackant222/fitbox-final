
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, BarChart, Download, Calendar } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const historyData = [
  { date: '20-مهر', volume: 1200 },
  { date: '21-مهر', volume: 1500 },
  { date: '22-مهر', volume: 1100 },
  { date: '23-مهر', volume: 1800 },
  { date: '24-مهر', volume: 2200 },
  { date: '25-مهر', volume: 1900 },
  { date: '26-مهر', volume: 2500 },
];

export default function WorkoutHistoryPage() {
  const router = useRouter();
  const [isClient, setIsClient] = React.useState(false)

  React.useEffect(() => {
    setIsClient(true)
  }, [])

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
       <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">تاریخچه تمرینات</h1>
        <Button variant="ghost" size="icon">
            <Download className="h-5 w-5" />
        </Button>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart />
            تحلیل حجم تمرین
          </CardTitle>
          <CardDescription>نمودار حجم کل تمرینات شما در طول زمان</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex justify-end mb-4">
                 <Select dir="rtl">
                    <SelectTrigger className="w-[180px]">
                        <Calendar className="h-4 w-4 ml-2" />
                        <SelectValue placeholder="آخرین ۳۰ روز" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="7">آخرین ۷ روز</SelectItem>
                        <SelectItem value="30">آخرین ۳۰ روز</SelectItem>
                        <SelectItem value="90">آخرین ۹۰ روز</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          <div className="h-[300px] w-full">
            {isClient && (
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={historyData}
                        margin={{
                            top: 5,
                            right: 10,
                            left: -20,
                            bottom: 5,
                        }}
                        dir='rtl'
                    >
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} unit="kg" />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'hsl(var(--background))',
                            borderColor: 'hsl(var(--border))',
                            direction: 'rtl'
                        }}
                    />
                    <Legend />
                    <Bar dataKey="volume" fill="hsl(var(--primary))" name="حجم (کیلوگرم)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import React from 'react';
