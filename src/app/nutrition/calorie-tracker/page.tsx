
"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from "@/components/ui/button";
import CaloriesOverview from "@/components/dashboard/calories-overview";
import Link from "next/link";
import { Plus, Search, Pizza, History } from "lucide-react";
import Image from 'next/image';
import { Input } from "@/components/ui/input";

const recentMeals = [
  { id: 1, name: 'سالاد مرغ', calories: 450, photo: 'https://picsum.photos/seed/meal1/200/200' },
  { id: 2, name: 'اسموتی پروتئین', calories: 300, photo: 'https://picsum.photos/seed/meal2/200/200' },
];

export default function CalorieTrackerPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 space-y-6">
       <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">ردیاب کالری</h1>
        <Button variant="ghost" size="icon" asChild>
          <Link href="/nutrition/calorie-tracker/history">
            <History className="w-5 h-5" />
          </Link>
        </Button>
      </div>
      
      <CaloriesOverview />

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>جستجو در تاریخچه</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="جستجوی وعده غذایی..."
              className="w-full pl-10"
              dir="rtl"
            />
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>وعده‌های اخیر</CardTitle>
          <Link href="/nutrition/calorie-tracker/history" className="text-sm text-primary">
            مشاهده همه
          </Link>
        </CardHeader>
        <CardContent>
          {recentMeals.length > 0 ? (
            <div className="space-y-4">
              {recentMeals.map((meal) => (
                <Link href="#" key={meal.id}>
                    <div className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50">
                        <Image src={meal.photo} alt={meal.name} width={50} height={50} className="rounded-md" />
                        <div>
                            <p className="font-semibold">{meal.name}</p>
                            <p className="text-sm text-muted-foreground">{meal.calories} kcal</p>
                        </div>
                    </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center">هنوز وعده‌ای ثبت نکرده‌اید.</p>
          )}
        </CardContent>
      </Card>

      <Link href="/nutrition/calorie-tracker/add">
        <Button
          className="fixed bottom-24 right-6 z-50 rounded-full h-16 w-16 bg-accent text-accent-foreground shadow-2xl hover:bg-accent/90"
        >
          <Plus className="h-8 w-8" />
          <span className="sr-only">افزودن وعده غذایی</span>
        </Button>
      </Link>
    </div>
  );
}
