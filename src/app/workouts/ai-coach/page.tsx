
"use client";

import React, { useState, useRef, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Bot, Upload, Loader2, Sparkles, Download, Calendar, CheckCircle, HeartPulse, BrainCircuit } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { generateWorkoutPlan } from '@/ai/flows/ai-workout-plan-generator';
import { type WorkoutPlanInput, type WorkoutPlanOutput, type Exercise } from '@/ai/prompts/ai-workout-plan-generator.prompt';
import { UserOnboardingData } from '@/lib/types';

const getFocusIcon = (focus: string) => {
    if (focus.toLowerCase().includes('قدرتی') || focus.toLowerCase().includes('muscle')) return <BrainCircuit className="h-4 w-4 text-purple-400" />;
    if (focus.toLowerCase().includes('هوازی') || focus.toLowerCase().includes('cardio')) return <HeartPulse className="h-4 w-4 text-red-400" />;
    return <Calendar className="h-4 w-4" />;
}

export default function AiCoachPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [sessionsPerWeek, setSessionsPerWeek] = useState("4");
  const [durationPerSession, setDurationPerSession] = useState("60");
  const [bodyAnalysisFile, setBodyAnalysisFile] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlanOutput | null>(null);
  const [generationProgress, setGenerationProgress] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const userData: UserOnboardingData | null = useMemo(() => {
    if (typeof window !== 'undefined') {
        const storedData = localStorage.getItem('userData');
        return storedData ? JSON.parse(storedData) : null;
    }
    return null;
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type.startsWith('image/') || file.type === 'application/pdf') {
        setBodyAnalysisFile(file);
      } else {
        toast({
          variant: 'destructive',
          title: 'فرمت فایل نامعتبر',
          description: 'لطفا یک فایل عکس یا PDF آپلود کنید.',
        });
      }
    }
  };
  
  const handleProgressUpdate = (progress: number) => {
      setGenerationProgress(progress);
  }

  const handleGeneratePlan = async () => {
    if (!userData) {
      toast({ variant: 'destructive', title: 'اطلاعات کاربر یافت نشد' });
      return;
    }

    setIsGenerating(true);
    setWorkoutPlan(null);
    setGenerationProgress(0);

    let bodyAnalysisDataUri: string | undefined;
    if (bodyAnalysisFile) {
        bodyAnalysisDataUri = await new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result as string);
            reader.readAsDataURL(bodyAnalysisFile);
        });
    }

    const input: WorkoutPlanInput = {
      userProfile: {
        name: userData.name,
        age: userData.age,
        gender: userData.gender,
        height: userData.height,
        weight: userData.weight,
        bmi: userData.bmi,
        goal: userData.goals[0] as any || 'general-fitness', // Simplified for this example
        experience: userData.fitnessLevel,
      },
      userChoices: {
        sessionsPerWeek: parseInt(sessionsPerWeek, 10),
        durationPerSession: parseInt(durationPerSession, 10),
      },
      bodyAnalysis: bodyAnalysisDataUri
    };
    
    try {
      const result = await generateWorkoutPlan(input, handleProgressUpdate);
      setWorkoutPlan(result);
      localStorage.setItem('workoutPlan', JSON.stringify(result));
      toast({ title: 'برنامه تمرینی شما آماده است!' });
    } catch (e) {
      console.error(e);
      toast({ variant: 'destructive', title: 'خطا در ساخت برنامه', description: 'لطفا دوباره تلاش کنید.' });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-6 pb-24 space-y-6">
      <div className="flex items-center justify-between mb-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold flex items-center gap-2"><Bot /> مربی هوش مصنوعی</h1>
        <div className="w-9" />
      </div>

      {!workoutPlan ? (
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>ساخت برنامه تمرینی شخصی</CardTitle>
            <CardDescription>اطلاعات زیر را تکمیل کنید تا یک برنامه ۳۰ روزه برای شما بسازیم.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sessions">تعداد جلسات در هفته</Label>
                <Select dir="rtl" value={sessionsPerWeek} onValueChange={setSessionsPerWeek}>
                  <SelectTrigger id="sessions"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {[...Array(6)].map((_, i) => <SelectItem key={i+2} value={String(i + 2)}>{i + 2} روز</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">مدت زمان هر جلسه (دقیقه)</Label>
                <Select dir="rtl" value={durationPerSession} onValueChange={setDurationPerSession}>
                  <SelectTrigger id="duration"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="30">۳۰ دقیقه</SelectItem>
                    <SelectItem value="45">۴۵ دقیقه</SelectItem>
                    <SelectItem value="60">۶۰ دقیقه</SelectItem>
                    <SelectItem value="75">۷۵ دقیقه</SelectItem>
                    <SelectItem value="90">۹۰ دقیقه</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>فایل آنالیز بدن (اختیاری)</Label>
              <div 
                className="mt-2 flex flex-col justify-center items-center w-full h-32 border-2 border-dashed rounded-md cursor-pointer hover:border-primary transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                {bodyAnalysisFile ? (
                   <div className="text-center text-green-500">
                    <CheckCircle className="mx-auto h-8 w-8 mb-1" />
                    <p className="font-semibold">{bodyAnalysisFile.name}</p>
                    <p className="text-xs">برای تغییر کلیک کنید</p>
                   </div>
                ) : (
                    <div className="text-center text-muted-foreground">
                        <Upload className="mx-auto h-8 w-8 mb-1" />
                        <p>آپلود فایل InBody (PDF/JPG)</p>
                    </div>
                )}
              </div>
               <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*,application/pdf"
                />
            </div>
            
            <Alert>
                <Sparkles className="h-4 w-4" />
                <AlertTitle>چطور کار می‌کند؟</AlertTitle>
                <AlertDescription>
                هوش مصنوعی اطلاعات شما، اهداف، و فایل آنالیز بدن (در صورت وجود) را ترکیب کرده و یک برنامه ۳۰ روزه کاملاً شخصی برایتان ایجاد می‌کند.
                </AlertDescription>
            </Alert>

            <Button onClick={handleGeneratePlan} className="w-full" disabled={isGenerating}>
              {isGenerating ? <Loader2 className="ml-2 h-4 w-4 animate-spin" /> : <Bot className="ml-2 h-4 w-4" />}
              {isGenerating ? `در حال ساخت... ${generationProgress}%` : 'ساختن برنامه تمرینی'}
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="glass-card">
            <CardHeader>
                <CardTitle className="flex justify-between items-center">
                    <span>برنامه ۳۰ روزه شما</span>
                    <Button variant="ghost" size="icon"><Download className="h-5 w-5" /></Button>
                </CardTitle>
                <CardDescription>برنامه شما بر اساس اهداف و مشخصاتتان ساخته شده است.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {workoutPlan.plan.map(day => (
                    <Card key={day.day} className="bg-muted/50">
                        <CardHeader className="p-4">
                            <CardTitle className="text-lg flex justify-between items-center">
                                <span className="flex items-center gap-2">
                                  {getFocusIcon(day.focus)}
                                  روز {day.day}: {day.focus}
                                </span>
                                {day.isRestDay ? <span className="text-sm font-normal text-primary">استراحت</span> : ""}
                            </CardTitle>
                        </CardHeader>
                        {!day.isRestDay && (
                            <CardContent className="p-4 pt-0 space-y-3">
                                {day.exercises.map((ex: Exercise, i: number) => (
                                    <div key={i} className="text-sm p-3 bg-background/50 rounded-lg border">
                                        <p className="font-semibold text-foreground text-base">{ex.name}</p>
                                        <p className="text-muted-foreground"><span className="font-medium text-foreground">{ex.sets}</span> ست × <span className="font-medium text-foreground">{ex.reps}</span> تکرار</p>
                                        <p className="text-xs text-muted-foreground mt-1">عضله هدف: <span className="font-semibold">{ex.muscle}</span></p>
                                        <p className="text-xs text-muted-foreground italic mt-2">نکته: {ex.hint}</p>
                                    </div>
                                ))}
                            </CardContent>
                        )}
                    </Card>
                ))}
                <Button onClick={() => setWorkoutPlan(null)} variant="outline" className="w-full">
                    ساختن یک برنامه جدید
                </Button>
            </CardContent>
        </Card>
      )}
    </div>
  );
}
