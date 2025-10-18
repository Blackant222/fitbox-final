
import React, { useMemo } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserOnboardingData } from '@/lib/types';
import { Slider } from '../ui/slider';
import { Label } from '../ui/label';

type Props = {
  data: UserOnboardingData;
  onUpdate: (data: Partial<UserOnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
};

export default function StepMetrics({ data, onUpdate, onNext, onBack }: Props) {
  const bmi = useMemo(() => {
    if (data.height > 0) {
      const heightInMeters = data.height / 100;
      return data.weight / (heightInMeters * heightInMeters);
    }
    return 0;
  }, [data.weight, data.height]);

  const bmiColor = useMemo(() => {
    if (bmi < 18.5) return 'text-blue-400';
    if (bmi >= 18.5 && bmi < 25) return 'text-green-500';
    if (bmi >= 25 && bmi < 30) return 'text-yellow-400';
    return 'text-red-500';
  }, [bmi]);

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle>مقیاس‌های فیزیکی</CardTitle>
        <CardDescription>این به ما کمک می‌کند تا معیارهای سلامتی شما را محاسبه کنیم.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-3">
          <div className="flex justify-between">
            <Label htmlFor="weight">وزن (کیلوگرم)</Label>
            <span className="font-bold text-primary">{data.weight} kg</span>
          </div>
          <Slider
            id="weight"
            min={30}
            max={200}
            step={1}
            value={[data.weight]}
            onValueChange={(value) => onUpdate({ weight: value[0] })}
            dir="rtl"
          />
        </div>
        <div className="space-y-3">
          <div className="flex justify-between">
            <Label htmlFor="height">قد (سانتی‌متر)</Label>
            <span className="font-bold text-primary">{data.height} cm</span>
          </div>
          <Slider
            id="height"
            min={100}
            max={250}
            step={1}
            value={[data.height]}
            onValueChange={(value) => onUpdate({ height: value[0] })}
            dir="rtl"
          />
        </div>
        <div className="text-center bg-muted/50 p-3 rounded-lg">
          <p>شاخص توده بدنی (BMI) شما:</p>
          <p className={`text-2xl font-bold ${bmiColor}`}>{bmi.toFixed(1)}</p>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          بازگشت
        </Button>
        <Button onClick={onNext}>ادامه</Button>
      </CardFooter>
    </Card>
  );
}
