
"use client";

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import Header from './header';
import BottomNav from './bottom-nav';
import { Plus, Dumbbell, Pizza } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"


export default function MainLayout({ children }: { children: React.ReactNode }) {
  const [isFabOpen, setIsFabOpen] = useState(false);
  const pathname = usePathname();

  // Hide FAB on certain pages
  const fabHiddenRoutes = [
      '/workouts/new',
      '/nutrition/calorie-tracker/add',
      '/nutrition/scanner/new',
      '/challenges/new'
    ];
  const isFabHidden = fabHiddenRoutes.some(route => pathname === route);


  return (
    <div className="flex justify-center bg-muted/40">
      <div className={cn("relative flex h-screen w-full max-w-md flex-col overflow-hidden bg-background shadow-2xl no-scrollbar")}>
        <Header />
        <main className="flex-1 overflow-y-auto no-scrollbar">{children}</main>

        <Sheet open={isFabOpen} onOpenChange={setIsFabOpen}>
            <div className="relative">
                <BottomNav />
                {!isFabHidden && (
                  <SheetTrigger asChild>
                      <Button
                      size="icon"
                      className="absolute bottom-6 right-6 z-50 rounded-full h-16 w-16 bg-accent text-accent-foreground shadow-2xl hover:bg-accent/90 transition-transform duration-300 active:scale-95"
                      >
                          <Plus className="h-8 w-8" />
                      <span className="sr-only">افزودن</span>
                      </Button>
                  </SheetTrigger>
                )}
            </div>
          <SheetContent side="bottom" className="rounded-t-2xl">
            <SheetHeader>
              <SheetTitle>چه چیزی اضافه می‌کنید؟</SheetTitle>
              <SheetDescription>
                یک تمرین یا یک وعده غذایی را برای پیگیری پیشرفت خود ثبت کنید.
              </SheetDescription>
            </SheetHeader>
            <div className="grid grid-cols-2 gap-4 py-4">
              <Button variant="outline" className="h-24 flex-col gap-2" asChild>
                <Link href="/workouts/new" onClick={() => setIsFabOpen(false)}>
                    <Dumbbell className="h-8 w-8" />
                    <span>افزودن تمرین</span>
                </Link>
              </Button>
              <Button variant="outline" className="h-24 flex-col gap-2" asChild>
                 <Link href="/nutrition/calorie-tracker/add" onClick={() => setIsFabOpen(false)}>
                    <Pizza className="h-8 w-8" />
                    <span>افزودن وعده غذایی</span>
                </Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
}
