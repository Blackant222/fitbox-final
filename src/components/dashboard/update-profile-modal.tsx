
'use client';

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { UserOnboardingData } from '@/lib/types';
import { Checkbox } from '../ui/checkbox';
import { Loader2 } from 'lucide-react';

type Props = {
  isOpen: boolean;
  onClose: (action: 'updated' | 'snoozed' | 'skipped') => void;
  userData: UserOnboardingData;
};

const goals = [
  { id: 'weight-loss', label: 'کاهش وزن' },
  { id: 'muscle-gain', label: 'افزایش عضله' },
  { id: 'endurance', label: 'افزایش استقامت' },
  { id: 'general-fitness', label: 'تناسب اندام عمومی' },
];

export default function UpdateProfileModal({ isOpen, onClose, userData }: Props) {
  const [currentData, setCurrentData] = React.useState<Partial<UserOnboardingData>>(userData);
  const [isLoading, setIsLoading] = React.useState(false);
  
  React.useEffect(() => {
    setCurrentData(userData);
  }, [userData]);

  const handleUpdate = () => {
    setIsLoading(true);
    // In a real app, you'd call an API to save this data
    // and recalculate BMR/calorie goal.
    localStorage.setItem('userData', JSON.stringify({ ...userData, ...currentData }));
    console.log("Updated user data:", { ...userData, ...currentData });

    setTimeout(() => {
      setIsLoading(false);
      onClose('updated');
    }, 1000);
  };
  
  const handleGoalChange = (goalId: string) => {
    const newGoals = currentData.goals?.includes(goalId)
      ? currentData.goals.filter((g) => g !== goalId)
      : [...(currentData.goals || []), goalId];
    setCurrentData(prev => ({ ...prev, goals: newGoals }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose('skipped')}>
      <DialogContent className="glass-card" dir="rtl">
        <DialogHeader>
          <DialogTitle>به‌روزرسانی اطلاعات شما</DialogTitle>
          <DialogDescription>
            برای اینکه برنامه‌ات دقیق بمونه، اطلاعاتت رو به‌روز نگه دار.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <div className="space-y-3">
            <div className="flex justify-between">
              <Label htmlFor="weight">وزن (کیلوگرم)</Label>
              <span className="font-bold text-primary">{currentData.weight} kg</span>
            </div>
            <Slider
              id="weight"
              min={30}
              max={200}
              step={1}
              value={[currentData.weight || 70]}
              onValueChange={(value) => setCurrentData(prev => ({ ...prev, weight: value[0] }))}
              dir="rtl"
            />
          </div>
          <div className="space-y-2">
            <Label>اهداف اصلی شما چیست؟</Label>
             <div className="grid grid-cols-2 gap-2">
                {goals.map((goal) => (
                <div key={goal.id} className="flex items-center space-x-2 space-x-reverse rounded-md border p-3 hover:bg-muted/50">
                    <Checkbox
                    id={`goal-${goal.id}-modal`}
                    checked={currentData.goals?.includes(goal.id)}
                    onCheckedChange={() => handleGoalChange(goal.id)}
                    />
                    <Label htmlFor={`goal-${goal.id}-modal`} className="flex-1 cursor-pointer">{goal.label}</Label>
                </div>
                ))}
            </div>
          </div>
        </div>
        <DialogFooter className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <Button variant="outline" onClick={() => onClose('snoozed')}>
            بعداً یادآوری کن
          </Button>
          <Button onClick={handleUpdate} className="sm:col-span-2" disabled={isLoading}>
            {isLoading && <Loader2 className="animate-spin ml-2" />}
            ذخیره و به‌روزرسانی
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
