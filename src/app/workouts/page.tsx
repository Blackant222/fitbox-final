
"use client";
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dumbbell, Plus, Search, Star, History, Lightbulb, Bot } from 'lucide-react';
import Link from 'next/link';

const recentWorkouts = [
  {
    id: '1',
    title: 'پرس سینه',
    details: '3 ست × 10 تکرار، 80 کیلوگرم',
    date: '1403/07/26',
  },
  {
    id: '2',
    title: 'اسکات',
    details: '4 ست × 8 تکرار، 100 کیلوگرم',
    date: '1403/07/24',
  },
  {
    id: '3',
    title: 'ددلیفت',
    details: '3 ست × 5 تکرار، 120 کیلوگرم',
    date: '1403/07/22',
  },
];

const aiSuggestion = {
  title: 'پیشنهاد هوش مصنوعی: روز پا',
  details: '4 تمرین، 30 دقیقه',
};

export default function WorkoutsPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 relative">
      <div className="flex flex-col gap-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="جستجوی تمرین..."
            className="w-full pl-10 bg-background/80"
            dir="rtl"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 justify-end">
          <Button variant="ghost" size="sm" asChild>
             <Link href="/workouts/history">
                <History className="h-4 w-4 ml-1" />
                تاریخچه
            </Link>
          </Button>
          <Button variant="ghost" size="sm">
            <Star className="h-4 w-4 ml-1" />
            موردعلاقه‌ها
          </Button>
        </div>

        <Link href="/workouts/ai-coach">
            <Card className="glass-card bg-primary/10 border-primary/30 hover:bg-primary/20 transition-colors">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Bot className="text-primary" />
                  مربی هوش مصنوعی
                </CardTitle>
                <CardDescription>برنامه تمرینی ۳۰ روزه شخصی خود را بسازید.</CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">شروع کن</Button>
              </CardContent>
            </Card>
        </Link>


        {/* Recent Logs */}
        <div className="flex justify-between items-center mt-4">
           <h2 className="text-xl font-bold">گزارش‌های اخیر</h2>
            <Link href="/workouts/history" className="text-sm text-primary hover:underline">
                مشاهده همه
            </Link>
        </div>
        <div className="flex flex-col gap-4">
          {recentWorkouts.map((workout) => (
            <Link href={`/workouts/${workout.id}`} key={workout.id}>
              <Card className="glass-card hover:bg-muted/30 transition-colors">
                <CardHeader>
                  <CardTitle className="text-lg">{workout.title}</CardTitle>
                  <CardDescription>{workout.date}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>{workout.details}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

       {/* FAB */}
       <Link href="/workouts/new">
        <Button
          size="icon"
          className="fixed bottom-24 right-6 z-50 rounded-full h-16 w-16 bg-accent text-accent-foreground shadow-2xl hover:bg-accent/90 transition-transform duration-300 active:scale-95"
        >
          <Plus className="h-8 w-8" />
          <span className="sr-only">افزودن تمرین</span>
        </Button>
      </Link>
    </div>
  );
}
