
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { User, Bell, Palette, LogOut, Save } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useTheme } from 'next-themes';
import { useToast } from '@/hooks/use-toast';

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  
  const handleSave = () => {
      toast({
          title: "تنظیمات ذخیره شد",
          description: "تغییرات شما با موفقیت اعمال شد."
      })
  }

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 space-y-6">
      <h1 className="text-2xl font-bold">تنظیمات</h1>

      {/* Profile Settings */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><User /> پروفایل</CardTitle>
          <CardDescription>اطلاعات شخصی خود را مدیریت کنید.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src="https://images.unsplash.com/photo-1540569014015-19a7be504e3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxwZXJzb24lMjBwb3J0cmFpdHxlbnwwfHx8fDE3NjA3MzA4MTF8MA&ixlib=rb-4.1.0&q=80&w=1080" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <Button variant="outline">تغییر عکس</Button>
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">نام</Label>
            <Input id="name" defaultValue="علی" dir="rtl" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">ایمیل</Label>
            <Input id="email" type="email" defaultValue="ali@example.com" disabled />
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Bell /> اعلان‌ها</CardTitle>
          <CardDescription>نحوه دریافت اعلان‌ها را انتخاب کنید.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="push-notifications">اعلان‌های പുഷ്</Label>
            <Switch id="push-notifications" defaultChecked dir="rtl"/>
          </div>
           <div className="flex items-center justify-between">
            <Label htmlFor="email-notifications">اعلان‌های ایمیلی</Label>
            <Switch id="email-notifications" dir="rtl"/>
          </div>
        </CardContent>
      </Card>

      {/* Theme Settings */}
      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Palette /> پوسته</CardTitle>
          <CardDescription>ظاهر برنامه را شخصی‌سازی کنید.</CardDescription>
        </CardHeader>
        <CardContent>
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
        </CardContent>
      </Card>
      
      <Separator />

      <div className="space-y-4">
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
