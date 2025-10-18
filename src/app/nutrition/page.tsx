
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
    </div>
  );
}
