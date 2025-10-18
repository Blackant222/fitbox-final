
"use client"
import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mic, Upload, X } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

export default function NewWorkoutPage() {
  const { toast } = useToast();
  const [exerciseName, setExerciseName] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [aiCaption, setAiCaption] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    // Basic validation
    if (!exerciseName || !sets || !reps || !weight) {
      toast({
        variant: "destructive",
        title: "خطا",
        description: "لطفاً تمام فیلدهای تمرین را پر کنید.",
      });
      return;
    }

    // Logic to save the workout
    console.log({ exerciseName, sets, reps, weight, photo, aiCaption });

    toast({
      title: "موفقیت",
      description: "تمرین شما با موفقیت ذخیره شد!",
    });
    // Here you would typically redirect or clear the form
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPhoto(result);
        // Simulate AI caption generation
        setAiCaption("عالیه! ادامه بده قهرمان!");
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>ثبت تمرین جدید</CardTitle>
          <CardDescription>جزئیات تمرین خود را وارد کنید.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="exerciseName">نام تمرین</Label>
            <div className="relative">
              <Input
                id="exerciseName"
                placeholder="مثلا: پرس سینه"
                value={exerciseName}
                onChange={(e) => setExerciseName(e.target.value)}
                dir="rtl"
              />
               <Button variant="ghost" size="icon" className="absolute left-1 top-1/2 -translate-y-1/2 h-8 w-8">
                <Mic className="h-5 w-5 text-muted-foreground" />
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sets">ست</Label>
              <Input id="sets" type="number" placeholder="3" value={sets} onChange={(e) => setSets(e.target.value)} dir="rtl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reps">تکرار</Label>
              <Input id="reps" type="number" placeholder="10" value={reps} onChange={(e) => setReps(e.target.value)} dir="rtl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">وزنه (کیلوگرم)</Label>
              <Input id="weight" type="number" placeholder="80" value={weight} onChange={(e) => setWeight(e.target.value)} dir="rtl" />
            </div>
          </div>
          
          <div>
            <Label>عکس تمرین (اختیاری)</Label>
            <div 
              className="mt-2 flex justify-center items-center w-full h-48 border-2 border-dashed rounded-md cursor-pointer hover:border-primary transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              {photo ? (
                 <div className="relative w-full h-full">
                    <Image src={photo} alt="پیش‌نمایش تمرین" layout="fill" objectFit="cover" className="rounded-md" />
                    <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7"
                        onClick={(e) => {
                            e.stopPropagation();
                            setPhoto(null);
                            setAiCaption('');
                        }}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                 </div>
              ) : (
                <div className="text-center text-muted-foreground">
                  <Upload className="mx-auto h-10 w-10 mb-2" />
                  <p>برای آپلود کلیک کنید</p>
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

          {aiCaption && (
            <div className="space-y-2">
              <Label>کپشن پیشنهادی هوش مصنوعی</Label>
              <Textarea value={aiCaption} readOnly dir="rtl" />
            </div>
          )}

          <Button onClick={handleSave} className="w-full bg-accent hover:bg-accent/90">
            ذخیره تمرین
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
