"use client";

import React, { useState } from 'react';
import Header from './header';
import BottomNav from './bottom-nav';
import { Plus, Dumbbell, Pizza } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const [isFabOpen, setIsFabOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <BottomNav />
      <div className="fixed bottom-20 end-4 z-50">
        <AnimatePresence>
          {isFabOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="flex flex-col items-center gap-3 mb-3"
            >
              <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 shadow-lg">
                <Dumbbell className="h-6 w-6" />
                <span className="sr-only">افزودن تمرین</span>
              </Button>
              <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 shadow-lg">
                <Pizza className="h-6 w-6" />
                <span className="sr-only">افزودن وعده غذایی</span>
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
        <Button
          size="icon"
          className="rounded-full h-16 w-16 bg-primary text-primary-foreground shadow-2xl hover:bg-primary/90 transition-transform duration-300 active:scale-95"
          onClick={() => setIsFabOpen(!isFabOpen)}
        >
          <motion.div animate={{ rotate: isFabOpen ? 45 : 0 }}>
            <Plus className="h-8 w-8" />
          </motion.div>
          <span className="sr-only">افزودن</span>
        </Button>
      </div>
    </div>
  );
}
