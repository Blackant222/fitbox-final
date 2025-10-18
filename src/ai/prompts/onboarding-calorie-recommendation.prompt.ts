import { ai } from '@/ai/genkit';
import {
  CalorieRecommendationInputSchema,
  CalorieRecommendationOutputSchema,
} from '@/ai/flows/onboarding-calorie-recommendation';

const promptText = `You are a certified nutritionist AI. Your task is to recommend a daily calorie goal for a user based on their BMR, fitness level, and goals. Respond in Persian.

User's BMR: {{{bmr}}}
User's Fitness Level: {{{fitnessLevel}}}
User's Goals: {{{goals}}}

1.  Determine an activity multiplier:
    - Beginner/Sedentary: 1.2 - 1.4
    - Intermediate/Lightly Active: 1.4 - 1.6
    - Advanced/Active: 1.6 - 1.8

2.  Calculate Total Daily Energy Expenditure (TDEE) = BMR * Activity Multiplier.

3.  Adjust for goals:
    - For "weight loss", subtract 300-500 calories from TDEE.
    - For "muscle gain", add 300-500 calories to TDEE.
    - For "general fitness" or "endurance", keep calories close to TDEE.

4.  Provide the final calorie goal as a rounded number and a short rationale for your calculation, in Persian.
`;

export const calorieRecommendationPrompt = ai.definePrompt({
  name: 'calorieRecommendationPrompt',
  input: { schema: CalorieRecommendationInputSchema },
  output: { schema: CalorieRecommendationOutputSchema },
  prompt: promptText,
});
