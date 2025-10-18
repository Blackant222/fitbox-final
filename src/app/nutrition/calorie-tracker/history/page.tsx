
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Search, Filter, Trash, Calendar } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import Image from 'next/image';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart } from 'recharts';

const mockMealHistory = [
  { id: 1, name: 'سالاد مرغ', calories: 450, protein: 30, carbs: 10, fat: 25, date: '1403/05/01', photo: 'https://picsum.photos/seed/meal1/100/100' },
  { id: 2, name: 'اسموتی پروتئین', calories: 300, protein: 25, carbs: 30, fat: 10, date: '1403/05/01', photo: 'https://picsum.photos/seed/meal2/100/100' },
  { id: 3, name: 'ماهی سالمون و سبزیجات', calories: 600, protein: 40, carbs: 20, fat: 40, date: '1403/04/31', photo: 'https://picsum.photos/seed/meal3/100/100' },
];

const trendData = [
  { date: 'شنبه', calories: 2200 },
  { date: 'یکشنبه', calories: 2100 },
  { date: 'دوشنبه', calories: 2350 },
  { date: 'سه‌شنبه', calories: 2000 },
  { date: 'چهارشنبه', calories: 2400 },
  { date: 'پنج‌شنبه', calories: 2600 },
  { date: 'جمعه', calories: 2500 },
];

export default function MealHistoryPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [isClient, setIsClient] = React.useState(false)

  React.useEffect(() => {
    setIsClient(true)
  }, [])

  const filteredHistory = mockMealHistory.filter(meal =>
    meal.name.includes(search)
  );

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 space-y-6">
       <div className="flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">تاریخچه وعده‌ها</h1>
        <div className="w-9"></div>
      </div>

      <Card className="glass-card">
        <CardHeader>
            <CardTitle>روند هفتگی</CardTitle>
            <CardDescription>مصرف کالری شما در هفته گذشته</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="h-[200px]">
             {isClient && (
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={trendData} dir="rtl">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'hsl(var(--background))',
                            borderColor: 'hsl(var(--border))',
                            direction: 'rtl'
                        }}
                    />
                    <Bar dataKey="calories" fill="hsl(var(--primary))" name="کالری" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
              )}
            </div>
        </CardContent>
      </Card>


      <Card className="glass-card">
        <CardHeader>
          <CardTitle>لیست وعده‌ها</CardTitle>
           <div className="flex gap-2 pt-2">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="جستجو در وعده‌ها..."
                        className="pl-9"
                        dir="rtl"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                 <Select dir="rtl">
                    <SelectTrigger className="w-[130px]">
                        <Filter className="h-4 w-4 ml-1" />
                        <SelectValue placeholder="فیلتر" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="date">تاریخ</SelectItem>
                        <SelectItem value="protein">پروتئین بالا</SelectItem>
                        <SelectItem value="carbs">کربوهیدرات بالا</SelectItem>
                         <SelectItem value="fat">چربی بالا</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredHistory.map(meal => (
              <div key={meal.id} className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors group">
                 <Image
                    src={meal.photo}
                    alt={meal.name}
                    width={64}
                    height={64}
                    className="rounded-md object-cover"
                />
                <div className="flex-1">
                  <p className="font-semibold">{meal.name}</p>
                  <p className="text-sm text-muted-foreground">{meal.calories} kcal &middot; {meal.date}</p>
                  <div className="flex gap-2 text-xs mt-1">
                      <span className="text-blue-400">P:{meal.protein}</span>
                      <span className="text-orange-400">C:{meal.carbs}</span>
                      <span className="text-pink-400">F:{meal.fat}</span>
                  </div>
                </div>
                 <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100">
                    <Trash className="h-4 w-4 text-destructive" />
                 </Button>
              </div>
            ))}
             {filteredHistory.length === 0 && (
                <p className="text-center text-muted-foreground py-8">هیچ وعده‌ای یافت نشد.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
