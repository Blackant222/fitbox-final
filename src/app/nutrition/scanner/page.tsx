
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Camera, History, Plus, AlertTriangle, Star } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';

const recentScans = [
  { id: 1, name: 'نوشابه انرژی‌زا', date: '1403/05/01', image: 'https://picsum.photos/seed/scan1/100/100', warnings: ['قند بالا'], favorited: true },
  { id: 2, name: 'چیپس نمکی', date: '1403/04/28', image: 'https://picsum.photos/seed/scan2/100/100', warnings: ['سدیم بالا', 'چربی اشباع'], favorited: false },
];

export default function ScannerPage() {
    const router = useRouter();

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">اسکنر محصول</h1>
        <Button variant="ghost" size="icon" onClick={() => router.push('/nutrition/scanner/history')}>
            <History className="h-5 w-5" />
        </Button>
      </div>

       <Card className="glass-card text-center">
            <CardHeader>
              <CardTitle>اسکن برچسب جدید</CardTitle>
              <CardDescription>برچسب‌های محصولات را برای اطلاعات تغذیه‌ای و هشدارهای سلامتی اسکن کنید.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="w-full aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                    <Camera className="h-16 w-16 text-muted-foreground" />
                </div>
               <Link href="/nutrition/scanner/new">
                 <Button className="w-full">
                    <Plus className="ml-2"/>
                    شروع اسکن جدید
                 </Button>
               </Link>
            </CardContent>
        </Card>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>اسکن‌های اخیر</CardTitle>
        </CardHeader>
        <CardContent>
          {recentScans.length > 0 ? (
            <div className="space-y-4">
              {recentScans.map(scan => (
                 <div key={scan.id} className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 cursor-pointer">
                    <Image src={scan.image} alt={scan.name} width={50} height={50} className="rounded-md object-cover" />
                    <div className="flex-1">
                      <p className="font-semibold">{scan.name}</p>
                      <p className="text-sm text-muted-foreground">{scan.date}</p>
                       {scan.warnings.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {scan.warnings.map(w => <Badge key={w} variant="destructive" className="text-xs">{w}</Badge>)}
                        </div>
                      )}
                    </div>
                     <Star className={`h-5 w-5 transition-colors ${scan.favorited ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} />
                  </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground text-center">اسکنی ثبت نشده است.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
