
"use client";

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ChefHat, Clock, Flame, ListChecks, PlayCircle, PlusSquare, Share2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const mockRecipe = {
  id: '1',
  name: 'سالاد کینوا با مرغ',
  description: 'یک سالاد سالم، خوشمزه و سرشار از پروتئین، مناسب برای یک وعده ناهار سبک یا شام.',
  image: 'https://picsum.photos/seed/recipe1/800/600',
  calories: 450,
  protein: 35,
  carbs: 30,
  fat: 20,
  time: 25,
  ingredients: [
    '۱ فنجان کینوا پخته شده',
    '۱۵۰ گرم سینه مرغ گریل شده',
    '۱/۲ فنجان خیار خرد شده',
    '۱/۲ فنجان گوجه گیلاسی',
    '۱/۴ فنجان پیاز قرمز خرد شده',
    '۲۰ گرم پنیر فتا',
    'سس لیمو و روغن زیتون',
  ],
  steps: [
    'در یک کاسه بزرگ، کینوا، خیار، گوجه و پیاز را مخلوط کنید.',
    'سینه مرغ گریل شده را به صورت مکعبی خرد کرده و به سالاد اضافه کنید.',
    'پنیر فتا را روی سالاد بپاشید.',
    'سس لیمو و روغن زیتون را اضافه کرده و به خوبی مخلوط کنید.',
    'بلافاصله سرو کنید یا در یخچال نگهداری کنید.',
  ]
};

export default function RecipeDetailPage() {
  const router = useRouter();

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
       <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">جزئیات دستور پخت</h1>
         <Button variant="ghost" size="icon">
          <Share2 className="h-5 w-5" />
        </Button>
      </div>
      
      <Card className="glass-card overflow-hidden">
         <div className="relative h-48 w-full">
            <Image
                src={mockRecipe.image}
                alt={mockRecipe.name}
                layout="fill"
                objectFit="cover"
            />
         </div>
        <CardHeader>
          <CardTitle className="text-2xl">{mockRecipe.name}</CardTitle>
          <CardDescription>{mockRecipe.description}</CardDescription>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground pt-2">
            <div className="flex items-center gap-1"><Flame className="h-4 w-4 text-orange-400" /> {mockRecipe.calories} kcal</div>
            <div className="flex items-center gap-1"><Clock className="h-4 w-4 text-blue-400" /> {mockRecipe.time} دقیقه</div>
            <div className="flex items-center gap-1"><ChefHat className="h-4 w-4 text-green-400" /> پروتئین بالا</div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
            <Separator />
            <div>
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><ListChecks /> مواد لازم</h3>
                <ul className="space-y-2 list-disc list-inside marker:text-primary">
                    {mockRecipe.ingredients.map((ing, i) => <li key={i} className="text-muted-foreground">{ing}</li>)}
                </ul>
            </div>
            <Separator />
            <div>
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2"><PlayCircle /> مراحل پخت</h3>
                <div className="space-y-4">
                    {mockRecipe.steps.map((step, i) => (
                        <div key={i} className="flex gap-3 items-start">
                            <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm mt-1">{i + 1}</div>
                            <p className="text-muted-foreground">{step}</p>
                        </div>
                    ))}
                </div>
            </div>
             <Button className="w-full mt-4">
                <PlusSquare className="ml-2 h-5 w-5" />
                افزودن به برنامه غذایی
             </Button>
        </CardContent>
      </Card>
    </div>
  );
}
