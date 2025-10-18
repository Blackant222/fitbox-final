
"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Dumbbell, Apple, Trophy, Plus, Pizza } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from '@/components/ui/button';


const navItems = [
  { href: '/', label: 'خانه', icon: Home },
  { href: '/workouts', label: 'تمرینات', icon: Dumbbell },
  { href: '/nutrition', label: 'تغذیه', icon: Apple },
  { href: '/challenges', label: 'چالش‌ها', icon: Trophy },
];

export default function BottomNav() {
  const pathname = usePathname();
  const [isSheetOpen, setSheetOpen] = useState(false);

  return (
    <div className="sticky bottom-4 z-40 w-[calc(100%-2rem)] self-center">
      <div className="relative">
        <nav className="relative h-20 w-full rounded-2xl border bg-card/60 dark:bg-card/40 backdrop-blur-xl shadow-2xl">
          <div className="relative flex justify-around items-center h-full max-w-lg mx-auto">
            {navItems.slice(0, 2).map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex flex-col items-center justify-center w-full h-full text-sm font-medium transition-colors',
                    isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <div className="relative flex flex-col items-center" style={{ fontFamily: 'Vazirmatn, sans-serif' }}>
                    <item.icon className="h-6 w-6" />
                    <span className={cn(
                      "text-xs mt-1",
                      isActive ? "text-accent" : "text-muted-foreground"
                    )}>{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-indicator"
                        className="absolute -bottom-2.5 w-5 h-1 bg-primary rounded-full"
                      />
                    )}
                  </div>
                </Link>
              );
            })}

            <div className="w-16" />

            {navItems.slice(2).map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex flex-col items-center justify-center w-full h-full text-sm font-medium transition-colors',
                    isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  <div className="relative flex flex-col items-center" style={{ fontFamily: 'Vazirmatn, sans-serif' }}>
                    <item.icon className="h-6 w-6" />
                    <span className={cn(
                      "text-xs mt-1",
                      isActive ? "text-accent" : "text-muted-foreground"
                    )}>{item.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="active-nav-indicator"
                        className="absolute -bottom-2.5 w-5 h-1 bg-primary rounded-full"
                      />
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </nav>
        <Sheet open={isSheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
                 <Button
                    size="icon"
                    className="absolute left-1/2 -translate-x-1/2 -top-8 flex h-16 w-16 items-center justify-center rounded-full bg-background/50 backdrop-blur-lg shadow-2xl transition-transform duration-300 hover:scale-105 active:scale-95 border border-white/20"
                >
                    <Plus className="h-8 w-8 text-primary" />
                    <span className="sr-only">افزودن</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="rounded-t-2xl glass-card border-none">
              <SheetHeader>
                <SheetTitle>چه چیزی اضافه می‌کنید؟</SheetTitle>
                <SheetDescription>
                  یک تمرین یا یک وعده غذایی را برای پیگیری پیشرفت خود ثبت کنید.
                </SheetDescription>
              </SheetHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <Button variant="outline" className="h-24 flex-col gap-2 glass-card hover:bg-primary/20" asChild>
                  <Link href="/workouts/new" onClick={() => setSheetOpen(false)}>
                      <Dumbbell className="h-8 w-8" />
                      <span>افزودن تمرین</span>
                  </Link>
                </Button>
                <Button variant="outline" className="h-24 flex-col gap-2 glass-card hover:bg-primary/20" asChild>
                   <Link href="/nutrition/calorie-tracker/add" onClick={() => setSheetOpen(false)}>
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
