
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { personalizedFitnessChallenges, PersonalizedFitnessChallengesInput, PersonalizedFitnessChallengesOutput } from '@/ai/flows/personalized-fitness-challenges';

export default function NewChallengePage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [challenge, setChallenge] = useState<PersonalizedFitnessChallengesOutput | null>(null);

  const [form, setForm] = useState<PersonalizedFitnessChallengesInput>({
      fitnessLevel: "beginner",
      preferences: "cardio",
      goals: "weight loss",
      availableTime: "30 minutes"
  });

  const handleGenerateChallenge = async () => {
    setIsLoading(true);
    setChallenge(null);
    try {
      const result = await personalizedFitnessChallenges(form);
      setChallenge(result);
      toast({ title: "چالش شما ساخته شد!" });
    } catch (e) {
      console.error(e);
      toast({ variant: "destructive", title: "خطا در ساخت چالش", description: "لطفا دوباره تلاش کنید." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24">
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">چالش جدید بسازید</h1>
        <div className="w-9" />
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle>چالش شخصی‌سازی شده با هوش مصنوعی</CardTitle>
          <CardDescription>به چند سوال پاسخ دهید تا یک چالش متناسب با خودتان بسازیم.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fitnessLevel">سطح آمادگی جسمانی شما؟</Label>
            <Select dir="rtl" value={form.fitnessLevel} onValueChange={(v) => setForm(f => ({...f, fitnessLevel: v}))}>
              <SelectTrigger id="fitnessLevel"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">مبتدی</SelectItem>
                <SelectItem value="intermediate">متوسط</SelectItem>
                <SelectItem value="advanced">پیشرفته</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="preferences">چه نوع تمرینی را ترجیح می‌دهید؟</Label>
             <Select dir="rtl" value={form.preferences} onValueChange={(v) => setForm(f => ({...f, preferences: v}))}>
              <SelectTrigger id="preferences"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="cardio">هوازی (دویدن، دوچرخه)</SelectItem>
                <SelectItem value="strength training">قدرتی (وزنه زدن)</SelectItem>
                <SelectItem value="yoga">یوگا و انعطاف‌پذیری</SelectItem>
                <SelectItem value="bodyweight">تمرینات با وزن بدن</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="goals">هدف اصلی شما چیست؟</Label>
             <Select dir="rtl" value={form.goals} onValueChange={(v) => setForm(f => ({...f, goals: v}))}>
              <SelectTrigger id="goals"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="weight loss">کاهش وزن</SelectItem>
                <SelectItem value="muscle gain">افزایش عضله</SelectItem>
                <SelectItem value="general fitness">تناسب اندام عمومی</SelectItem>
                 <SelectItem value="stress relief">کاهش استرس</SelectItem>
              </SelectContent>
            </Select>
          </div>
           <div className="space-y-2">
            <Label htmlFor="availableTime">چه مدت در روز زمان دارید؟</Label>
            <Select dir="rtl" value={form.availableTime} onValueChange={(v) => setForm(f => ({...f, availableTime: v}))}>
              <SelectTrigger id="availableTime"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="15 minutes">۱۵ دقیقه</SelectItem>
                <SelectItem value="30 minutes">۳۰ دقیقه</SelectItem>
                <SelectItem value="45 minutes">۴۵ دقیقه</SelectItem>
                 <SelectItem value="60 minutes or more">۶۰ دقیقه یا بیشتر</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button onClick={handleGenerateChallenge} className="w-full" disabled={isLoading}>
            {isLoading ? <Loader2 className="ml-2 h-4 w-4 animate-spin" /> : <Sparkles className="ml-2 h-4 w-4" />}
            ساختن چالش
          </Button>
        </CardContent>
      </Card>
      
      {isLoading && (
          <div className="text-center py-8">
              <Loader2 className="mx-auto h-10 w-10 animate-spin text-primary" />
              <p className="mt-2 text-muted-foreground">در حال ساخت چالش برای شما...</p>
          </div>
      )}

      {challenge && (
        <Card className="mt-6 glass-card border-primary">
          <CardHeader>
            <CardTitle>{challenge.challengeName}</CardTitle>
            <CardDescription>{challenge.challengeDescription}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold">برنامه هفتگی:</h4>
              <p className="text-sm text-muted-foreground">{challenge.weeklySchedule}</p>
            </div>
            <div>
              <h4 className="font-semibold">فعالیت‌های روزانه:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                {challenge.dailyActivities.map((activity, index) => (
                  <li key={index}>{activity}</li>
                ))}
              </ul>
            </div>
            <Button className="w-full">شروع این چالش!</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
