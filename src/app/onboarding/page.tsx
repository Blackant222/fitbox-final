
'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import StepWelcome from '@/components/onboarding/step-welcome';
import StepMetrics from '@/components/onboarding/step-metrics';
import StepGoals from '@/components/onboarding/step-goals';
import StepDiet from '@/components/onboarding/step-diet';
import StepCompletion from '@/components/onboarding/step-completion';
import { UserOnboardingData } from '@/lib/types';
import { useRouter } from 'next/navigation';

const totalSteps = 5;

const OnboardingPage = () => {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  // Mocked data, assuming it's fetched from a super-app SSO
  const [userData, setUserData] = useState<UserOnboardingData>({
    name: 'علی',
    age: 30,
    gender: 'male',
    weight: 75,
    height: 180,
    fitnessLevel: 'intermediate',
    goals: ['weight-loss', 'muscle-gain'],
    workoutDuration: '30',
    dietPreference: 'omnivore',
    fastingInterest: false,
    notificationPreference: ['push'],
    bmi: 0,
    bmr: 0,
    calorieGoal: 0,
  });

  useEffect(() => {
    // Simulate fetching initial user data
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  const nextStep = () => setStep((prev) => Math.min(prev + 1, totalSteps));
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));
  const handleFinish = () => {
    // Here you would typically save all the data to your backend
    console.log('Onboarding complete:', userData);
    router.push('/');
  };

  const updateUserData = (
    data: Partial<UserOnboardingData>
  ) => {
    setUserData((prev) => ({ ...prev, ...data }));
  };

  const progress = (step / totalSteps) * 100;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p>دریافت اطلاعات کاربر...</p>
      </div>
    );
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <StepWelcome
            data={userData}
            onUpdate={updateUserData}
            onNext={nextStep}
          />
        );
      case 2:
        return (
          <StepMetrics
            data={userData}
            onUpdate={updateUserData}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 3:
        return (
          <StepGoals
            data={userData}
            onUpdate={updateUserData}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 4:
        return (
          <StepDiet
            data={userData}
            onUpdate={updateUserData}
            onNext={nextStep}
            onBack={prevStep}
          />
        );
      case 5:
        return <StepCompletion data={userData} onFinish={handleFinish} onBack={prevStep} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background p-4 md:p-6">
      <Progress value={progress} className="h-2 w-full bg-accent/20" />
      <div className="flex-1 flex flex-col justify-center items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="w-full max-w-md"
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OnboardingPage;
