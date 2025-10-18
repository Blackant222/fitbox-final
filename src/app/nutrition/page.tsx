
"use client"

import * as React from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from "@/components/ui/button";
import CaloriesOverview from "@/components/dashboard/calories-overview";
import Link from "next/link";
import { Plus, Camera, UtensilsCrossed, ScanLine } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

export default function NutritionPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 relative">
      <Tabs defaultValue="tracker" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="tracker">ردیاب کالری</TabsTrigger>
          <TabsTrigger value="planner">برنامه‌ریز</TabsTrigger>
          <TabsTrigger value="scanner">اسکنر</TabsTrigger>
        </TabsList>
        <TabsContent value="tracker">
          <div className="space-y-4">
            <CaloriesOverview />
             <Card className="glass-card">
                <CardHeader>
                  <CardTitle>وعده‌های اخیر</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-center">هنوز وعده‌ای ثبت نکرده‌اید.</p>
                </CardContent>
              </Card>
          </div>
        </TabsContent>
        <TabsContent value="planner">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>آشپز شخصی</CardTitle>
              <CardDescription>دستور پخت‌های جدید بر اساس موادی که دارید دریافت کنید.</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
                 <Link href="/nutrition/meal-planner">
                    <Button>شروع برنامه‌ریزی</Button>
                </Link>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="scanner">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>اسکنر برچسب محصول</CardTitle>
               <CardDescription>برچسب‌های محصولات را برای اطلاعات تغذیه‌ای اسکن کنید.</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
               <Link href="/nutrition/scanner">
                 <Button>شروع اسکن</Button>
               </Link>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

        <Sheet>
            <SheetTrigger asChild>
                <Button
                size="icon"
                className="fixed bottom-24 right-6 z-50 rounded-full h-16 w-16 bg-accent text-accent-foreground shadow-2xl hover:bg-accent/90 transition-transform duration-300 active:scale-95"
                >
                    <Plus className="h-8 w-8" />
                    <span className="sr-only">افزودن</span>
                </Button>
            </SheetTrigger>
          <SheetContent side="bottom" className="rounded-t-2xl">
            <SheetHeader>
              <SheetTitle>چه چیزی اضافه می‌کنید؟</SheetTitle>
              <SheetDescription>
                یک وعده غذایی یا دستور پخت را برای پیگیری پیشرفت خود ثبت کنید.
              </SheetDescription>
            </SheetHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
               <Button variant="outline" className="h-24 flex-col gap-2" asChild>
                <Link href="/nutrition/calorie-tracker/add">
                    <Camera className="h-8 w-8" />
                    <span>افزودن وعده غذایی</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-24 flex-col gap-2" asChild>
                 <Link href="/nutrition/meal-planner">
                    <UtensilsCrossed className="h-8 w-8" />
                    <span>برنامه‌ریزی دستور پخت</span>
                </Link>
              </Button>
                 <Button variant="outline" className="h-24 flex-col gap-2 col-span-2" asChild>
                 <Link href="/nutrition/scanner/new">
                    <ScanLine className="h-8 w-8" />
                    <span>اسکن برچسب محصول</span>
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>

    </div>
  );
}
