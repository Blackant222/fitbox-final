
"use client";

import React from 'react';
import { usePathname } from 'next/navigation';
import Header from './header';
import BottomNav from './bottom-nav';
import { cn } from '@/lib/utils';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Hide FAB on certain pages - This logic might now be managed within BottomNav or can be removed if FAB is always part of nav
  const fabHiddenRoutes = [
      '/workouts/new',
      '/nutrition/calorie-tracker/add',
      '/nutrition/scanner/new',
      '/challenges/new'
    ];
  const isFabHidden = fabHiddenRoutes.some(route => pathname === route);


  return (
    <div className="flex justify-center bg-muted/40">
      <div className={cn("relative flex h-screen w-full max-w-md flex-col overflow-y-auto overflow-x-hidden bg-background shadow-2xl no-scrollbar")}>
        <Header />
        <main className="flex-1 overflow-y-auto no-scrollbar">{children}</main>
        <BottomNav />
      </div>
    </div>
  );
}
