
'use server';

/**
 * @fileOverview Recommends a daily calorie goal based on BMR, fitness level, and goals.
 *
 * - recommendDailyCalories - A function that handles the calorie recommendation process.
 * - CalorieRecommendationInput - The input type for the recommendDailyCalories function.
 * - CalorieRecommendationOutput - The return type for the recommendDailyCalories function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CalorieRecommendationInputSchema = z.object({
  bmr: z.number().describe('The user\'s Basal Metabolic Rate.'),
  fitnessLevel: z.string().describe("The user's self-reported fitness level (e.g., beginner, intermediate, advanced)."),
  goals: z.string().describe("A comma-separated list of the user's fitness goals (e.g., weight loss, muscle gain)."),
});
export type CalorieRecommendationInput = z.infer<typeof CalorieRecommendationInputSchema>;

const CalorieRecommendationOutputSchema = z.object({
  calorieGoal: z.number().describe('The recommended daily calorie intake.'),
  rationale: z.string().describe('A brief explanation for the recommendation.'),
});
export type CalorieRecommendationOutput = z.infer<typeof CalorieRecommendationOutputSchema>;

export async function recommendDailyCalories(input: CalorieRecommendationInput): Promise<CalorieRecommendationOutput> {
  return calorieRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'calorieRecommendationPrompt',
  input: { schema: CalorieRecommendationInputSchema },
  output: { schema: CalorieRecommendationOutputSchema },
  prompt: `You are a certified nutritionist AI. Your task is to recommend a daily calorie goal for a user based on their BMR, fitness level, and goals.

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

4.  Provide the final calorie goal as a rounded number and a short rationale for your calculation.
`,
});

const calorieRecommendationFlow = ai.defineFlow(
  {
    name: 'calorieRecommendationFlow',
    inputSchema: CalorieRecommendationInputSchema,
    outputSchema: CalorieRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
