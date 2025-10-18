
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function TermsPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <div className="flex items-center mb-4">
         <Button variant="ghost" size="icon" asChild>
            <Link href="/settings">
                <ArrowLeft className="h-5 w-5" />
            </Link>
        </Button>
        <h1 className="text-xl font-bold mr-2">شرایط استفاده از خدمات</h1>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>شرایط استفاده از خدمات</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground prose prose-sm dark:prose-invert">
          <p>آخرین به‌روزرسانی: [تاریخ]</p>
          <p>
            با استفاده از اپلیکیشن فیت‌باکس، شما با این شرایط و ضوابط موافقت می‌کنید. لطفاً آن‌ها را با دقت بخوانید.
          </p>
          
          <h3 className="text-foreground font-semibold">۱. استفاده از خدمات</h3>
          <p>
            شما موافقت می‌کنید که از خدمات ما فقط برای اهداف قانونی و مطابق با این شرایط استفاده کنید. شما مسئول تمام فعالیت‌هایی هستید که تحت حساب کاربری شما انجام می‌شود.
          </p>

          <h3 className="text-foreground font-semibold">۲. محتوای کاربر</h3>
          <p>
            شما مالک محتوایی هستید که در اپلیکیشن ایجاد می‌کنید (مانند گزارش تمرینات و عکس‌ها). با این حال، شما به ما یک مجوز جهانی برای استفاده، میزبانی و نمایش این محتوا به منظور ارائه خدمات به شما اعطا می‌کنید.
          </p>
          
          <h3 className="text-foreground font-semibold">۳. سلب مسئولیت پزشکی</h3>
          <p>
            فیت‌باکس یک ابزار تناسب اندام است و جایگزین مشاوره پزشکی حرفه‌ای نیست. همیشه قبل از شروع هر برنامه ورزشی یا رژیم غذایی جدید با پزشک خود مشورت کنید.
          </p>

          <h3 className="text-foreground font-semibold">۴. خاتمه</h3>
          <p>
            ما ممکن است در هر زمان و به هر دلیلی، دسترسی شما به خدمات را بدون اطلاع قبلی به حالت تعلیق درآوریم یا خاتمه دهیم.
          </p>

        </CardContent>
      </Card>
    </div>
  );
}
