
"use client"
import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mic, Upload, X, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { aiCaptionPhotoUpload } from '@/ai/flows/ai-caption-photo-upload';

export default function NewWorkoutPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [exerciseName, setExerciseName] = useState('');
  const [sets, setSets] = useState('');
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [aiCaption, setAiCaption] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isCaptioning, setIsCaptioning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    if (!exerciseName || !sets || !reps || !weight) {
      toast({
        variant: "destructive",
        title: "خطا",
        description: "لطفاً تمام فیلدهای تمرین را پر کنید.",
      });
      return;
    }
    setIsSaving(true);
    // Simulate saving
    setTimeout(() => {
        toast({
        title: "موفقیت",
        description: "تمرین شما با موفقیت ذخیره شد!",
        });
        setIsSaving(false);
        router.push('/workouts');
    }, 1500);
  };

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const result = reader.result as string;
        setPhoto(result);
        setIsCaptioning(true);
        setAiCaption("");
        try {
            const captionResult = await aiCaptionPhotoUpload({ photoDataUri: result });
            setAiCaption(captionResult.caption);
        } catch (e) {
            console.error(e);
            toast({ variant: 'destructive', title: 'خطا در ساخت کپشن' });
        } finally {
            setIsCaptioning(false);
        }
      };
      reader.readAsDataURL(file);
    }
  };
  
  const clearPhoto = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setPhoto(null);
    setAiCaption('');
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">ثبت تمرین جدید</h1>
        <div className="w-9" />
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>جزئیات تمرین</CardTitle>
          <CardDescription>تمرین خود را با دقت ثبت کنید.</CardDescription>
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
              className="mt-2 flex justify-center items-center w-full h-48 border-2 border-dashed rounded-md cursor-pointer hover:border-primary transition-colors relative group"
              onClick={() => fileInputRef.current?.click()}
            >
              {photo ? (
                 <div className="relative w-full h-full">
                    <Image src={photo} alt="پیش‌نمایش تمرین" layout="fill" objectFit="cover" className="rounded-md" />
                    <Button
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2 h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={clearPhoto}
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

          {(isCaptioning || aiCaption) && (
            <div className="space-y-2">
              <Label className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-yellow-400"/> کپشن پیشنهادی هوش مصنوعی</Label>
              {isCaptioning ? (
                 <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin"/>
                    <span>در حال ساخت کپشن...</span>
                 </div>
              ) : (
                <Textarea value={aiCaption} onChange={e => setAiCaption(e.target.value)} dir="rtl" />
              )}
            </div>
          )}

          <Button onClick={handleSave} className="w-full" disabled={isSaving}>
            {isSaving && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
            ذخیره تمرین
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
