
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserOnboardingData } from '@/lib/types';
import { Label } from '../ui/label';
import { Checkbox } from '../ui/checkbox';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Activity, Dumbbell, Zap } from 'lucide-react';

type Props = {
  data: UserOnboardingData;
  onUpdate: (data: Partial<UserOnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
};

const fitnessLevels = [
  { id: 'beginner', label: 'مبتدی', icon: Zap },
  { id: 'intermediate', label: 'متوسط', icon: Activity },
  { id: 'advanced', label: 'پیشرفته', icon: Dumbbell },
];

const goals = [
  { id: 'weight-loss', label: 'کاهش وزن' },
  { id: 'muscle-gain', label: 'افزایش عضله' },
  { id: 'endurance', label: 'افزایش استقامت' },
  { id: 'general-fitness', label: 'تناسب اندام عمومی' },
];

export default function StepGoals({ data, onUpdate, onNext, onBack }: Props) {
  const handleGoalChange = (goalId: string) => {
    const newGoals = data.goals.includes(goalId)
      ? data.goals.filter((g) => g !== goalId)
      : [...data.goals, goalId];
    onUpdate({ goals: newGoals });
  };

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle>تناسب اندام و اهداف</CardTitle>
        <CardDescription>برنامه شما را بر اساس این موارد شخصی‌سازی می‌کنیم.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label>سطح آمادگی جسمانی شما؟</Label>
          <RadioGroup
            value={data.fitnessLevel}
            onValueChange={(value) => onUpdate({ fitnessLevel: value as any })}
            className="grid grid-cols-3 gap-2"
            dir="rtl"
          >
            {fitnessLevels.map((level) => (
              <div key={level.id}>
                <RadioGroupItem value={level.id} id={`level-${level.id}`} className="sr-only" />
                <Label
                  htmlFor={`level-${level.id}`}
                  data-state={data.fitnessLevel === level.id ? 'checked' : 'unchecked'}
                  className="flex flex-col items-center justify-center gap-2 cursor-pointer rounded-lg border p-4 transition-colors hover:bg-muted/50 data-[state=checked]:bg-primary/10 data-[state=checked]:border-primary"
                >
                  <level.icon className="w-8 h-8" />
                  <span>{level.label}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <div className="space-y-2">
          <Label>اهداف اصلی شما چیست؟ (می‌توانید چند مورد انتخاب کنید)</Label>
          <div className="grid grid-cols-2 gap-2">
            {goals.map((goal) => (
              <div key={goal.id} className="flex items-center space-x-2 space-x-reverse rounded-md border p-3 hover:bg-muted/50">
                <Checkbox
                  id={`goal-${goal.id}`}
                  checked={data.goals.includes(goal.id)}
                  onCheckedChange={() => handleGoalChange(goal.id)}
                />
                <Label htmlFor={`goal-${goal.id}`} className="flex-1 cursor-pointer">{goal.label}</Label>
              </div>
            ))}
          </div>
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
