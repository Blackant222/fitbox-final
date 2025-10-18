
export type UserOnboardingData = {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  weight: number;
  height: number;
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
  goals: string[];
  workoutDuration: '15' | '30' | '45';
  dietPreference: 'omnivore' | 'vegetarian' | 'vegan' | 'keto';
  fastingInterest: boolean;
  notificationPreference: string[];
  bmi: number;
  bmr: number;
  calorieGoal: number;
  lastUpdated?: number; // timestamp
};
