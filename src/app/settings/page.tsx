
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Bell, Palette, LogOut, Save, Download, FileText, Shield, FileJson, Edit, Check } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useTheme } from 'next-themes';
import { useToast } from '@/hooks/use-toast';
import { Checkbox } from '@/components/ui/checkbox';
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

const goals = [
    { id: 'weight-loss', label: 'کاهش وزن' },
    { id: 'muscle-gain', label: 'افزایش عضله' },
    { id: 'general-fitness', label: 'تناسب اندام عمومی' },
    { id: 'stress-relief', label: 'کاهش استرس' },
]

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [selectedGoals, setSelectedGoals] = useState(['weight-loss']);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSave = () => {
      setIsEditingProfile(false);
      toast({
          title: "تنظیمات ذخیره شد",
          description: "تغییرات شما با موفقیت اعمال شد."
      })
  }
  
  const handleGoalChange = (goalId: string) => {
      setSelectedGoals(prev => 
        prev.includes(goalId) 
            ? prev.filter(id => id !== goalId) 
            : [...prev, goalId]
      );
  }

  const handleExport = (format: 'CSV' | 'JSON') => {
      toast({
          title: `درخواست ${format}`,
          description: `داده‌های شما در حال آماده‌سازی برای خروجی با فرمت ${format} می‌باشد.`
      })
  }

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 space-y-6">
      <h1 className="text-2xl font-bold">تنظیمات</h1>

      <Card className="glass-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2"><User /> پروفایل</CardTitle>
            <CardDescription>اطلاعات شخصی و اهداف خود را مدیریت کنید.</CardDescription>
          </div>
           <Button variant="ghost" size="icon" onClick={() => setIsEditingProfile(!isEditingProfile)}>
            {isEditingProfile ? <Check className="text-green-500" /> : <Edit />}
          </Button>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="https://images.unsplash.com/photo-1540569014015-19a7be504e3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjA3MzA4MTF8MA&ixlib=rb-4.1.0&q=80&w=1080" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <Button variant="outline" disabled={!isEditingProfile}>تغییر عکس</Button>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">نام</Label>
            <Input id="name" defaultValue="علی" dir="rtl" readOnly disabled className="disabled:opacity-100 disabled:cursor-not-allowed" />
          </div>
           <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                <Label htmlFor="weight">وزن (کیلوگرم)</Label>
                <Input id="weight" type="number" defaultValue="75" dir="rtl" disabled={!isEditingProfile} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">قد (سانتی‌متر)</Label>
                <Input id="height" type="number" defaultValue="180" dir="rtl" disabled={!isEditingProfile} />
              </div>
           </div>
           <div className="space-y-3">
              <Label>اهداف اصلی</Label>
              <div className="grid grid-cols-2 gap-2">
                  {goals.map((goal) => (
                       <div key={goal.id} className="flex items-center space-x-2 space-x-reverse">
                        <Checkbox 
                            id={goal.id} 
                            checked={selectedGoals.includes(goal.id)}
                            onCheckedChange={() => handleGoalChange(goal.id)}
                            disabled={!isEditingProfile}
                        />
                        <label
                          htmlFor={goal.id}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {goal.label}
                        </label>
                      </div>
                  ))}
              </div>
           </div>
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Bell /> اعلان‌ها</CardTitle>
          <CardDescription>نحوه دریافت اعلان‌ها را انتخاب کنید.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="push-notifications" className="flex-1">اعلان‌های পুש (چالش‌ها، تیم‌ها)</Label>
            <Switch id="push-notifications" defaultChecked dir="rtl"/>
          </div>
           <div className="flex items-center justify-between">
            <Label htmlFor="voice-notifications" className="flex-1">اعلان‌های صوتی (زمان‌بندی روزه)</Label>
            <Switch id="voice-notifications" dir="rtl"/>
          </div>
        </CardContent>
      </Card>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Palette /> پوسته</CardTitle>
          <CardDescription>ظاهر برنامه را شخصی‌سازی کنید.</CardDescription>
        </CardHeader>
        <CardContent>
          {isMounted && (
            <Select value={theme} onValueChange={setTheme} dir="rtl">
              <SelectTrigger>
                <SelectValue placeholder="انتخاب پوسته" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="light">روشن</SelectItem>
                <SelectItem value="dark">تاریک</SelectItem>
                <SelectItem value="system">سیستم</SelectItem>
              </SelectContent>
            </Select>
          )}
        </CardContent>
      </Card>
      
       <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Download /> خروجی داده‌ها</CardTitle>
          <CardDescription>یک کپی از تمام داده‌های خود را دانلود کنید.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col sm:flex-row gap-2">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="secondary" className="w-full"><FileText className="ml-2"/>خروجی CSV</Button>
              </AlertDialogTrigger>
              <AlertDialogContent dir="rtl">
                <AlertDialogHeader>
                  <AlertDialogTitle>تایید درخواست خروجی</AlertDialogTitle>
                  <AlertDialogDescription>
                    آیا مطمئن هستید که می‌خواهید یک کپی از داده‌های خود با فرمت CSV دریافت کنید؟ این فرآیند ممکن است چند دقیقه طول بکشد.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>لغو</AlertDialogCancel>
                  <AlertDialogAction onClick={() => handleExport('CSV')}>تایید</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="secondary" className="w-full"><FileJson className="ml-2"/>خروجی JSON</Button>
              </AlertDialogTrigger>
              <AlertDialogContent dir="rtl">
                <AlertDialogHeader>
                  <AlertDialogTitle>تایید درخواست خروجی</AlertDialogTitle>
                  <AlertDialogDescription>
                    آیا مطمئن هستید که می‌خواهید یک کپی از داده‌های خود با فرمت JSON دریافت کنید؟ این فرآیند ممکن است چند دقیقه طول بکشد.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>لغو</AlertDialogCancel>
                  <AlertDialogAction onClick={() => handleExport('JSON')}>تایید</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </CardContent>
      </Card>
      
      <Separator />

      <div className="space-y-4">
        <div className="flex justify-center gap-4 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-primary">سیاست حفظ حریم خصوصی</Link>
            <Separator orientation="vertical" className="h-5" />
            <Link href="/terms" className="hover:text-primary">شرایط استفاده از خدمات</Link>
        </div>
        <Button onClick={handleSave} className="w-full">
            <Save className="ml-2 h-4 w-4" />
            ذخیره تغییرات
        </Button>
        <Button variant="destructive" className="w-full">
          <LogOut className="ml-2 h-4 w-4" />
          خروج از حساب کاربری
        </Button>
      </div>
    </div>
  );
}
