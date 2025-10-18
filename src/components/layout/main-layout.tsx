
"use client";

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Header from './header';
import BottomNav from './bottom-nav';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (!isClient) {
      return;
    }
    // This is a mock check. In a real app, you'd check a token or session.
    const onboardingComplete = localStorage.getItem('onboardingComplete') === 'true';

    if (pathname.startsWith('/onboarding')) {
        // If they are on the onboarding path, let them be
        setIsCheckingAuth(false);
        return;
    }

    if (!onboardingComplete) {
      router.replace('/onboarding');
    } else {
      setIsCheckingAuth(false);
    }
  }, [pathname, router, isClient]);

  if (isClient && isCheckingAuth) {
    return (
      <div className="flex justify-center bg-muted/40">
        <div className="relative flex h-screen w-full max-w-md flex-col items-center justify-center bg-background shadow-2xl">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="mt-4 text-muted-foreground">در حال بارگذاری برنامه...</p>
        </div>
      </div>
    );
  }
  
  if (pathname.startsWith('/onboarding')) {
    return (
         <div className="flex justify-center bg-muted/40">
            <div className={cn("relative flex h-screen w-full max-w-md flex-col overflow-y-auto overflow-x-hidden bg-background shadow-2xl no-scrollbar")}>
                {children}
            </div>
        </div>
    )
  }

  // Prevents flash of main layout before redirect
  if (!isClient || isCheckingAuth) {
    return null;
  }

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
