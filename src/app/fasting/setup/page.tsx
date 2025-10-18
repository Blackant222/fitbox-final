
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

const schedules = [
  { id: '16:8', label: '۱۶:۸', description: '۱۶ ساعت روزه، ۸ ساعت پنجره غذاخوری. محبوب برای مبتدیان.' },
  { id: '18:6', label: '۱۸:۶', description: '۱۸ ساعت روزه، ۶ ساعت پنجره غذاخوری. یک مرحله پیشرفته‌تر.' },
  { id: '20:4', label: '۲۰:۴', description: '۲۰ ساعت روزه، ۴ ساعت پنجره غذاخوری. معروف به رژیم جنگجو.' },
  { id: '23:1', label: '۲۳:۱', description: 'یک وعده در روز (OMAD). برای کاربران با تجربه.' },
];

export default function FastingSetupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [selectedSchedule, setSelectedSchedule] = useState('16:8');
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    // Load saved settings from localStorage
    const savedSettings = localStorage.getItem('fastingSettings');
    if (savedSettings) {
      const { schedule, notifications } = JSON.parse(savedSettings);
      setSelectedSchedule(schedule || '16:8');
      setNotifications(notifications !== false);
    }
  }, []);

  const handleSave = () => {
    // Save to localStorage
    localStorage.setItem('fastingSettings', JSON.stringify({ schedule: selectedSchedule, notifications }));
    localStorage.setItem('fastingTimerState', JSON.stringify({
        schedule: selectedSchedule,
        fastingState: 'idle',
        startTime: null
    }));

    toast({
      title: 'تنظیمات ذخیره شد',
      description: `برنامه روزه شما به ${selectedSchedule} تغییر یافت.`,
    });
    router.push('/fasting');
  };

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
       <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">تنظیمات روزه</h1>
        <div className="w-9"></div> {/* Placeholder for alignment */}
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>انتخاب برنامه روزه</CardTitle>
          <CardDescription>برنامه‌ای را انتخاب کنید که با سبک زندگی شما متناسب باشد.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <RadioGroup dir="rtl" value={selectedSchedule} onValueChange={setSelectedSchedule} className="space-y-4">
            {schedules.map(schedule => (
              <Label key={schedule.id} htmlFor={schedule.id} className="flex items-start gap-4 cursor-pointer rounded-lg border p-4 transition-colors hover:bg-muted/50 has-[:checked]:bg-primary/10 has-[:checked]:border-primary">
                <RadioGroupItem value={schedule.id} id={schedule.id} className="mt-1"/>
                <div className="flex-1">
                  <p className="font-semibold">{schedule.label}</p>
                  <p className="text-sm text-muted-foreground">{schedule.description}</p>
                </div>
              </Label>
            ))}
          </RadioGroup>

          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="notifications" className="text-base">
                اعلان‌ها
              </Label>
              <p className="text-sm text-muted-foreground">
                برای شروع و پایان پنجره‌های روزه اعلان دریافت کنید.
              </p>
            </div>
            <Switch
              id="notifications"
              checked={notifications}
              onCheckedChange={setNotifications}
              dir="rtl"
            />
          </div>

          <Button onClick={handleSave} className="w-full">ذخیره تغییرات</Button>
        </CardContent>
      </Card>
    </div>
  );
}
