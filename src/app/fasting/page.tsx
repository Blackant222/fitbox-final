
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Cog, Play, Pause, History, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"


const schedules = {
  '16:8': { fast: 16, eat: 8 },
  '18:6': { fast: 18, eat: 6 },
  '20:4': { fast: 20, eat: 4 },
};

type Schedule = keyof typeof schedules;

export default function FastingPage() {
  const [isClient, setIsClient] = useState(false);
  const [schedule, setSchedule] = useState<Schedule>('16:8');
  const [fastingState, setFastingState] = useState<'idle' | 'fasting' | 'eating'>('idle');
  const [startTime, setStartTime] = useState<number | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setIsClient(true);
    // Load state from localStorage if available
    const savedState = localStorage.getItem('fastingTimerState');
    if (savedState) {
      const { schedule, fastingState, startTime } = JSON.parse(savedState);
      setSchedule(schedule);
      setFastingState(fastingState);
      setStartTime(startTime);
    }
  }, []);

  useEffect(() => {
    if(isClient) {
        localStorage.setItem('fastingTimerState', JSON.stringify({ schedule, fastingState, startTime }));
    }
  }, [schedule, fastingState, startTime, isClient]);

  const scheduleInfo = schedules[schedule];
  const totalDuration = (fastingState === 'fasting' ? scheduleInfo.fast : scheduleInfo.eat) * 3600 * 1000;
  
  const [timeElapsed, setTimeElapsed] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (fastingState !== 'idle' && startTime) {
      interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        setTimeElapsed(elapsed);
        if (elapsed >= totalDuration) {
          // Transition to the next state
          setFastingState(prevState => prevState === 'fasting' ? 'eating' : 'fasting');
          setStartTime(Date.now());
          setTimeElapsed(0);
          toast({
            title: `دوره ${fastingState === 'fasting' ? 'روزه' : 'غذاخوری'} به پایان رسید!`,
            description: `اکنون وارد دوره ${fastingState === 'fasting' ? 'غذاخوری' : 'روزه'} می‌شوید.`,
          });
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [fastingState, startTime, totalDuration, toast, scheduleInfo]);

  const progress = Math.min((timeElapsed / totalDuration) * 100, 100);
  const remainingTime = Math.max(totalDuration - timeElapsed, 0);

  const formatTime = (ms: number) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const handleStartStop = () => {
    if (fastingState === 'idle') {
      setFastingState('fasting');
      setStartTime(Date.now());
      setTimeElapsed(0);
      toast({ title: 'دوره روزه آغاز شد!' });
    } else {
        setFastingState('idle');
        setStartTime(null);
        setTimeElapsed(0);
        toast({ title: 'ردیاب روزه متوقف شد.' });
    }
  };


  return (
    <div className="container mx-auto p-4 md:p-6 pb-32 flex flex-col items-center justify-center h-full">
      <div className="flex justify-between w-full max-w-sm mb-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/fasting/history">
            <History className="w-6 h-6" />
          </Link>
        </Button>
        <Button variant="ghost" size="icon" asChild>
            <Link href="/fasting/setup">
                <Cog className="w-6 h-6" />
            </Link>
        </Button>
      </div>

      <Card className="glass-card w-full max-w-sm text-center">
        <CardHeader>
          <CardTitle>روزه متناوب</CardTitle>
          <CardDescription>برنامه {schedule}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <div className="relative w-64 h-64 flex items-center justify-center">
            {isClient && (
                 <motion.svg className="absolute w-full h-full" viewBox="0 0 250 250">
                <motion.circle
                  cx="125"
                  cy="125"
                  r="110"
                  strokeWidth="15"
                  className="stroke-muted"
                  fill="none"
                />
                <motion.circle
                  cx="125"
                  cy="125"
                  r="110"
                  strokeWidth="15"
                  className="stroke-primary"
                  fill="none"
                  strokeLinecap="round"
                  transform="rotate(-90 125 125)"
                  style={{ pathLength: progress / 100 }}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: progress / 100 }}
                  transition={{ duration: 1, ease: 'linear' }}
                />
              </motion.svg>
            )}
            <div className="z-10 text-center">
                <AnimatePresence mode="wait">
                    <motion.p 
                        key={fastingState}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="text-lg font-semibold text-primary capitalize"
                    >
                        {fastingState === 'fasting' ? 'در حال روزه' : fastingState === 'eating' ? 'پنجره غذاخوری' : 'آماده'}
                    </motion.p>
                </AnimatePresence>
                 <p className="text-4xl font-bold tracking-tighter tabular-nums">
                    {fastingState !== 'idle' ? formatTime(remainingTime) : '--:--:--'}
                </p>
                <p className="text-muted-foreground">زمان باقیمانده</p>
            </div>
          </div>

            <div className="flex flex-col gap-2 w-full">
                <Button onClick={handleStartStop} size="lg" className="w-full">
                    {fastingState === 'idle' ? <Play className="ml-2" /> : <Pause className="ml-2" />}
                    {fastingState === 'idle' ? 'شروع روزه' : 'توقف و بازنشانی'}
                </Button>
                {fastingState === 'fasting' && (
                    <Button variant="outline" size="sm" className="w-full" onClick={() => {
                        setFastingState('eating');
                        setStartTime(Date.now());
                        setTimeElapsed(0);
                        toast({ title: 'پنجره غذاخوری آغاز شد.'});
                    }}>
                        پایان روزه و شروع غذا خوردن
                    </Button>
                )}
            </div>

        </CardContent>
      </Card>

      <AnimatePresence>
        {fastingState === 'idle' && (
            <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: 20 }}
                 className="fixed bottom-24 right-6 z-50"
            >
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                         <Button
                            size="icon"
                            className="h-16 w-16 rounded-full bg-accent text-accent-foreground shadow-2xl hover:bg-accent/90"
                         >
                            <Plus className="h-8 w-8" />
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent dir="rtl">
                        <AlertDialogHeader>
                        <AlertDialogTitle>شروع یک دوره جدید؟</AlertDialogTitle>
                        <AlertDialogDescription>
                            با شروع یک دوره جدید، ردیاب روزه شما بر اساس برنامه انتخاب شده ({schedule}) فعال می‌شود.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>لغو</AlertDialogCancel>
                        <AlertDialogAction onClick={handleStartStop}>شروع روزه</AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
           </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
