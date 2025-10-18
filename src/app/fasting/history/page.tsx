
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar as CalendarIcon, Download } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { format } from "date-fns-jalali"
import { cn } from '@/lib/utils';


// Mock data for demonstration
const mockHistory = {
  '2024-07-28': { duration: 16, success: true },
  '2024-07-27': { duration: 16, success: true },
  '2024-07-26': { duration: 15.5, success: false },
  '2024-07-25': { duration: 16, success: true },
  '2024-07-20': { duration: 16, success: true },
};

type HistoryData = typeof mockHistory;

export default function FastingHistoryPage() {
  const router = useRouter();
  const [date, setDate] = useState<Date>(new Date());
  const [history, setHistory] = useState<HistoryData>({});

  useEffect(() => {
    // In a real app, you would fetch this data
    setHistory(mockHistory);
  }, []);

  const getDayStatus = (d: Date) => {
    const dateString = format(d, 'yyyy-MM-dd');
    const entry = history[dateString as keyof HistoryData];
    if (entry) {
      return entry.success ? 'completed' : 'missed';
    }
    return 'default';
  };

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
       <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">تاریخچه روزه</h1>
        <Button variant="ghost" size="icon">
            <Download className="h-5 w-5" />
        </Button>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>تقویم روزه‌داری</CardTitle>
          <CardDescription>روزهای موفق و ناموفق خود را مشاهده کنید.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
            <Calendar
                mode="single"
                selected={date}
                onSelect={(d) => d && setDate(d)}
                className="p-0"
                dir="rtl"
                modifiers={{
                    completed: (d) => getDayStatus(d) === 'completed',
                    missed: (d) => getDayStatus(d) === 'missed',
                }}
                 modifiersStyles={{
                    completed: { 
                        backgroundColor: 'hsl(var(--primary) / 0.2)', 
                        color: 'hsl(var(--primary))',
                        fontWeight: 'bold'
                    },
                    missed: { 
                        backgroundColor: 'hsl(var(--destructive) / 0.2)',
                        color: 'hsl(var(--destructive))'
                     },
                }}
            />
            <div className="mt-4 p-4 border-t w-full text-center">
                 <p className="text-lg font-semibold">{format(date, 'd MMMM yyyy')}</p>
                 {(() => {
                     const status = getDayStatus(date);
                     const entry = history[format(date, 'yyyy-MM-dd') as keyof HistoryData];
                     if (status === 'completed') {
                         return <p className="text-green-500">روزه کامل ({entry.duration} ساعت)</p>;
                     }
                     if (status === 'missed') {
                         return <p className="text-red-500">روزه ناموفق ({entry.duration} ساعت)</p>;
                     }
                     return <p className="text-muted-foreground">اطلاعاتی برای این روز ثبت نشده است.</p>
                 })()}
            </div>
            <div className="flex justify-start gap-4 mt-4 w-full">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-primary/20"></div>
                    <span className="text-sm">روزه کامل</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-destructive/20"></div>
                    <span className="text-sm">روزه ناموفق</span>
                </div>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
