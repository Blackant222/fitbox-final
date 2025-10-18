
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <div className="flex items-center mb-4">
        <Button variant="ghost" size="icon" asChild>
            <Link href="/settings">
                <ArrowLeft className="h-5 w-5" />
            </Link>
        </Button>
        <h1 className="text-xl font-bold mr-2">سیاست حفظ حریم خصوصی</h1>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>سیاست حفظ حریم خصوصی</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground prose prose-sm dark:prose-invert">
          <p>آخرین به‌روزرسانی: [تاریخ]</p>
          <p>
            به فیت‌باکس خوش آمدید. ما به حریم خصوصی شما اهمیت می‌دهیم و متعهد به حفاظت از اطلاعات شخصی شما هستیم. این سیاست حفظ حریم خصوصی توضیح می‌دهد که ما چگونه اطلاعات شما را جمع‌آوری، استفاده و به اشتراک می‌گذاریم.
          </p>
          
          <h3 className="text-foreground font-semibold">۱. اطلاعاتی که جمع‌آوری می‌کنیم</h3>
          <p>
            ما اطلاعاتی را که مستقیماً به ما ارائه می‌دهید (مانند اطلاعات پروفایل) و اطلاعاتی که به طور خودکار جمع‌آوری می‌شود (مانند داده‌های استفاده) را جمع‌آوری می‌کنیم.
          </p>

          <h3 className="text-foreground font-semibold">۲. استفاده از اطلاعات</h3>
          <p>
            ما از اطلاعات شما برای ارائه و بهبود خدمات، شخصی‌سازی تجربه شما، و ارتباط با شما استفاده می‌کنیم.
          </p>
          
          <h3 className="text-foreground font-semibold">۳. اشتراک‌گذاری اطلاعات</h3>
          <p>
            ما اطلاعات شما را با اشخاص ثالث به اشتراک نمی‌گذاریم، مگر در موارد قانونی یا برای ارائه خدمات اصلی برنامه (مانند پردازش‌های هوش مصنوعی).
          </p>

          <h3 className="text-foreground font-semibold">۴. امنیت داده‌ها</h3>
          <p>
            ما از اقدامات امنیتی مناسب برای محافظت از اطلاعات شما در برابر دسترسی، تغییر یا افشای غیرمجاز استفاده می‌کنیم.
          </p>

        </CardContent>
      </Card>
    </div>
  );
}
