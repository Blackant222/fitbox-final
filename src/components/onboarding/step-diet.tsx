
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserOnboardingData } from '@/lib/types';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Leaf, Drumstick } from 'lucide-react';

type Props = {
  data: UserOnboardingData;
  onUpdate: (data: Partial<UserOnboardingData>) => void;
  onNext: () => void;
  onBack: () => void;
};

export default function StepDiet({ data, onUpdate, onNext, onBack }: Props) {
  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle>ترجیحات رژیم غذایی و سلامتی</CardTitle>
        <CardDescription>برای توصیه‌های غذایی بهتر.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="diet-preference">ترجیح رژیم غذایی</Label>
          <Select
            dir="rtl"
            value={data.dietPreference}
            onValueChange={(value) => onUpdate({ dietPreference: value as any })}
          >
            <SelectTrigger id="diet-preference">
              <SelectValue placeholder="یک گزینه را انتخاب کنید" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="omnivore">همه‌چیزخوار</SelectItem>
              <SelectItem value="vegetarian">گیاه‌خوار</SelectItem>
              <SelectItem value="vegan">وگان</SelectItem>
              <SelectItem value="keto">کتوژنیک</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-between rounded-lg border p-4">
          <div className="space-y-0.5">
            <Label htmlFor="fasting-interest" className="text-base">
              روزه‌داری متناوب
            </Label>
            <p className="text-sm text-muted-foreground">آیا به این نوع رژیم علاقه‌مند هستید؟</p>
          </div>
          <Switch
            id="fasting-interest"
            checked={data.fastingInterest}
            onCheckedChange={(checked) => onUpdate({ fastingInterest: checked })}
            dir="rtl"
          />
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
