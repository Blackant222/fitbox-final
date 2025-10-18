
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Search, Filter, Trash, Star, AlertTriangle } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

const mockScanHistory = [
  { id: 1, name: 'نوشابه انرژی‌زا', date: '1403/05/01', image: 'https://picsum.photos/seed/scan1/100/100', warnings: ['قند بالا'], favorited: true },
  { id: 2, name: 'چیپس نمکی', date: '1403/04/28', image: 'https://picsum.photos/seed/scan2/100/100', warnings: ['سدیم بالا', 'چربی اشباع'], favorited: false },
  { id: 3, name: 'ماست یونانی', date: '1403/04/25', image: 'https://picsum.photos/seed/scan3/100/100', warnings: [], favorited: false },
];

export default function ScanHistoryPage() {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [scans, setScans] = useState(mockScanHistory);

  const filteredScans = scans.filter(scan => {
    const searchMatch = scan.name.includes(search);
    const favoriteMatch = !showFavoritesOnly || scan.favorited;
    return searchMatch && favoriteMatch;
  });

  const toggleFavorite = (id: number) => {
      setScans(scans.map(s => s.id === id ? {...s, favorited: !s.favorited} : s))
  }

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">تاریخچه اسکن‌ها</h1>
        <div className="w-9" />
      </div>

      <Card className="glass-card">
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="جستجو..."
                className="w-full pl-9"
                dir="rtl"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex items-center space-x-2 justify-end">
                <Label htmlFor="favorites-only">فقط موردعلاقه‌ها</Label>
                <Switch id="favorites-only" dir="rtl" checked={showFavoritesOnly} onCheckedChange={setShowFavoritesOnly} />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredScans.length > 0 ? filteredScans.map(scan => (
              <div key={scan.id} className="flex items-center gap-4 p-2 rounded-lg hover:bg-muted/50 transition-colors group">
                <Image src={scan.image} alt={scan.name} width={60} height={60} className="rounded-md object-cover" />
                <div className="flex-1">
                  <p className="font-semibold">{scan.name}</p>
                  <p className="text-sm text-muted-foreground">{scan.date}</p>
                  {scan.warnings.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {scan.warnings.map(w => <Badge key={w} variant="destructive" className="text-xs"><AlertTriangle className="h-3 w-3 ml-1" /> {w}</Badge>)}
                    </div>
                  )}
                </div>
                <div className="flex items-center">
                    <Button variant="ghost" size="icon" onClick={() => toggleFavorite(scan.id)}>
                        <Star className={`h-5 w-5 transition-colors ${scan.favorited ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`} />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive opacity-0 group-hover:opacity-100">
                        <Trash className="h-4 w-4" />
                    </Button>
                </div>
              </div>
            )) : (
                <p className="text-center py-8 text-muted-foreground">هیچ اسکنی یافت نشد.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
