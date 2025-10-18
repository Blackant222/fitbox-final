
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Dumbbell, Salad, Trophy, Timer, Settings, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const navItems = [
  { href: '/', label: 'خانه', icon: Home },
  { href: '/workouts', label: 'تمرینات', icon: Dumbbell },
  { href: '/challenges', label: 'چالش‌ها', icon: Trophy },
  { href: '/nutrition', label: 'تغذیه', icon: Salad },
  { href: '/fasting', label: 'روزه', icon: Timer },
  { href: '/teams', label: 'تیم‌ها', icon: Users },
  { href: '/settings', label: 'تنظیمات', icon: Settings },
];

export default function BottomNav() {
  const pathname = usePathname();

  // Create a new file for /teams page if it does not exist
  // and add "به زودی" message.

  return (
    <nav className="sticky bottom-0 z-40 h-20 w-full border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex justify-around items-center h-full max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              href={item.href}
              key={item.href}
              className={cn(
                'flex flex-col items-center justify-center w-full h-full text-sm font-medium transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <div className="relative flex flex-col items-center" style={{ fontFamily: 'Vazirmatn, sans-serif' }}>
                <item.icon className="h-6 w-6" />
                <span className="text-xs mt-1">{item.label}</span>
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
  );
}
