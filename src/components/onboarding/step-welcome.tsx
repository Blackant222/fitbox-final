
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserOnboardingData } from '@/lib/types';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';

type Props = {
  data: UserOnboardingData;
  onUpdate: (data: Partial<UserOnboardingData>) => void;
  onNext: () => void;
};

export default function StepWelcome({ data, onNext }: Props) {
  const genderText = data.gender === 'male' ? 'مرد' : data.gender === 'female' ? 'زن' : 'دیگر';
  return (
    <Card className="glass-card text-center">
      <CardHeader>
        <CardTitle>خوش آمدی، {data.name}!</CardTitle>
        <CardDescription>بیایید با تایید اطلاعات اولیه شما شروع کنیم.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-lg">
          سن شما <span className="font-bold text-primary">{data.age}</span> و جنسیت شما <span className="font-bold text-primary">{genderText}</span> است.
        </p>
        <div className="flex items-center justify-center space-x-2 space-x-reverse">
          <Switch id="confirmation-switch" defaultChecked dir="rtl" />
          <Label htmlFor="confirmation-switch">آیا این اطلاعات صحیح است؟</Label>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={onNext} className="w-full">
          ادامه
        </Button>
      </CardFooter>
    </Card>
  );
}
