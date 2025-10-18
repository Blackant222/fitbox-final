
"use client";

import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Camera, Loader2, Sparkles, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { estimateCaloriesFromPhoto, CalorieEstimationFromPhotoOutput } from '@/ai/flows/calorie-estimation-from-photo';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function AddMealPage() {
  const { toast } = useToast();
  const [photo, setPhoto] = useState<string | null>(null);
  const [isEstimating, setIsEstimating] = useState(false);
  const [estimationResult, setEstimationResult] = useState<CalorieEstimationFromPhotoOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const result = reader.result as string;
        setPhoto(result);
        setError(null);
        setEstimationResult(null);
        setIsEstimating(true);
        try {
          const estimation = await estimateCaloriesFromPhoto({ photoDataUri: result });
          setEstimationResult(estimation);
        } catch (e) {
          console.error(e);
          setError('خطا در تخمین کالری. لطفاً دوباره امتحان کنید.');
          toast({
            variant: "destructive",
            title: "خطا",
            description: "هنگام تجزیه و تحلیل عکس شما مشکلی پیش آمد.",
          });
        } finally {
          setIsEstimating(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };
  
  const clearPhoto = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      setPhoto(null);
      setEstimationResult(null);
      setError(null);
      if (fileInputRef.current) {
          fileInputRef.current.value = '';
      }
  }

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>افزودن وعده غذایی</CardTitle>
          <CardDescription>برای تخمین کالری، عکسی از غذای خود آپلود کنید یا به صورت دستی وارد کنید.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          
          <div>
            <Label>تخمین با هوش مصنوعی</Label>
            <div 
              className="mt-2 flex justify-center items-center w-full h-64 border-2 border-dashed rounded-md cursor-pointer hover:border-primary transition-colors relative overflow-hidden"
              onClick={() => fileInputRef.current?.click()}
            >
              {photo ? (
                 <div className="relative w-full h-full">
                    <Image src={photo} alt="پیش‌نمایش غذا" layout="fill" objectFit="cover" className="rounded-md" />
                    <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7"
                        onClick={clearPhoto}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                 </div>
              ) : (
                <div className="text-center text-muted-foreground">
                  <Camera className="mx-auto h-12 w-12 mb-2" />
                  <p>برای آپلود عکس کلیک کنید</p>
                  <p className="text-xs">یا عکس را اینجا بکشید و رها کنید</p>
                </div>
              )}
               {isEstimating && (
                <div className="absolute inset-0 bg-background/80 flex flex-col items-center justify-center">
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    <p className="mt-2 font-semibold">در حال تحلیل...</p>
                </div>
                )}
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handlePhotoUpload}
              className="hidden"
              accept="image/*"
            />
          </div>

          {error && <Alert variant="destructive"><AlertTitle>خطا</AlertTitle><AlertDescription>{error}</AlertDescription></Alert>}

          {estimationResult && (
            <Card className="bg-primary/10">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl"><Sparkles className="text-yellow-400"/> نتایج هوش مصنوعی</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-2 bg-background/50 rounded-md">
                        <p className="text-2xl font-bold">{Math.round(estimationResult.calories)}</p>
                        <p className="text-sm text-muted-foreground">کیلوکالری</p>
                    </div>
                    <div className="p-2 bg-background/50 rounded-md">
                         <p className="text-lg font-semibold">مواد غذایی</p>
                         <p className="text-xs text-muted-foreground">{estimationResult.foodItems.join(', ')}</p>
                    </div>
                 </div>
                 <div className="space-y-3">
                    <div>
                        <div className="flex justify-between text-sm mb-1"><span>پروتئین</span><span>{Math.round(estimationResult.protein)}g</span></div>
                        <Slider dir="rtl" defaultValue={[estimationResult.protein]} max={100} step={1} />
                    </div>
                    <div>
                        <div className="flex justify-between text-sm mb-1"><span>کربوهیدرات</span><span>{Math.round(estimationResult.carbohydrates)}g</span></div>
                        <Slider dir="rtl" defaultValue={[estimationResult.carbohydrates]} max={200} step={1} />
                    </div>
                     <div>
                        <div className="flex justify-between text-sm mb-1"><span>چربی</span><span>{Math.round(estimationResult.fat)}g</span></div>
                        <Slider dir="rtl" defaultValue={[estimationResult.fat]} max={100} step={1} />
                    </div>
                 </div>
                 <Button className="w-full">ذخیره وعده غذایی</Button>
              </CardContent>
            </Card>
          )}

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">یا</span>
            </div>
          </div>


          <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="foodName">نام غذا</Label>
                <Input id="foodName" placeholder="مثلا: سالاد سزار" dir="rtl" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="calories">کالری</Label>
                <Input id="calories" type="number" placeholder="450" dir="rtl" />
              </div>
               <Button variant="secondary" className="w-full">افزودن دستی</Button>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
