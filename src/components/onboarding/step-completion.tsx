
'use client';
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserOnboardingData } from '@/lib/types';
import { Loader2, Sparkles } from 'lucide-react';
import { recommendDailyCalories } from '@/ai/flows/onboarding-calorie-recommendation';
import { useToast } from '@/hooks/use-toast';

type Props = {
  data: UserOnboardingData;
  onFinish: () => void;
  onBack: () => void;
};

// Harris-Benedict formula
const calculateBMR = (data: UserOnboardingData): number => {
  const { weight, height, age, gender } = data;
  if (gender === 'male') {
    return 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age;
  } else {
    return 447.593 + 9.247 * weight + 3.098 * height - 4.330 * age;
  }
};

export default function StepCompletion({ data, onFinish, onBack }: Props) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [calorieGoal, setCalorieGoal] = useState<number | null>(null);
  const [bmr, setBmr] = useState(0);

  useEffect(() => {
    const getRecommendations = async () => {
      setIsLoading(true);
      const calculatedBmr = Math.round(calculateBMR(data));
      setBmr(calculatedBmr);

      try {
        const result = await recommendDailyCalories({
          bmr: calculatedBmr,
          fitnessLevel: data.fitnessLevel,
          goals: data.goals.join(', '),
        });
        setCalorieGoal(result.calorieGoal);
      } catch (error) {
        console.error("Failed to get calorie recommendation:", error);
        toast({
          variant: "destructive",
          title: "خطا در دریافت توصیه",
          description: "از یک مقدار پیش‌فرض استفاده می‌شود. می‌توانید بعداً آن را تغییر دهید.",
        });
        // Fallback calorie goal
        setCalorieGoal(Math.round(calculatedBmr * 1.375));
      } finally {
        setIsLoading(false);
      }
    };

    getRecommendations();
  }, [data, toast]);

  const handleFinishWithStorage = () => {
      const now = new Date().getTime();
      const finalUserData: UserOnboardingData = {
        ...data,
        calorieGoal: calorieGoal || Math.round(bmr * 1.375),
        bmr: bmr,
        lastUpdated: now,
      };

      localStorage.setItem('onboardingComplete', 'true');
      localStorage.setItem('userData', JSON.stringify(finalUserData));
      localStorage.setItem('lastUpdateCheck', now.toString());
      onFinish();
  }

  return (
    <Card className="glass-card text-center">
      <CardHeader>
        <CardTitle>تقریباً تمام شد!</CardTitle>
        <CardDescription>بر اساس اطلاعات شما، این توصیه‌های اولیه ماست.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-40">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">در حال محاسبه توصیه‌های شخصی...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">نرخ متابولیسم پایه (BMR)</p>
              <p className="text-2xl font-bold">{bmr.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">کالری در روز (در حالت استراحت)</p>
            </div>
            <div className="p-3 bg-primary/10 rounded-lg">
              <p className="text-sm text-primary flex items-center justify-center gap-1">
                <Sparkles className="w-4 h-4" />
                هدف کالری روزانه پیشنهادی
              </p>
              <p className="text-2xl font-bold text-primary">{calorieGoal?.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">بر اساس اهداف و سطح فعالیت شما</p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onBack} disabled={isLoading}>
          بازگشت
        </Button>
        <Button onClick={handleFinishWithStorage} disabled={isLoading}>
            شروع کنیم!
        </Button>
      </CardFooter>
    </Card>
  );
}
