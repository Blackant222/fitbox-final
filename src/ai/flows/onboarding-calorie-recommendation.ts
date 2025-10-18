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
import { calorieRecommendationPrompt } from '@/ai/prompts/onboarding-calorie-recommendation.prompt';

export const CalorieRecommendationInputSchema = z.object({
  bmr: z.number().describe("The user's Basal Metabolic Rate."),
  fitnessLevel: z
    .string()
    .describe("The user's self-reported fitness level (e.g., beginner, intermediate, advanced)."),
  goals: z.string().describe("A comma-separated list of the user's fitness goals (e.g., weight loss, muscle gain)."),
});
export type CalorieRecommendationInput = z.infer<typeof CalorieRecommendationInputSchema>;

export const CalorieRecommendationOutputSchema = z.object({
  calorieGoal: z.number().describe('The recommended daily calorie intake.'),
  rationale: z.string().describe('A brief explanation for the recommendation.'),
});
export type CalorieRecommendationOutput = z.infer<typeof CalorieRecommendationOutputSchema>;

const calorieRecommendationFlow = ai.defineFlow(
  {
    name: 'calorieRecommendationFlow',
    inputSchema: CalorieRecommendationInputSchema,
    outputSchema: CalorieRecommendationOutputSchema,
  },
  async (input) => {
    const { output } = await calorieRecommendationPrompt(input);
    return output!;
  }
);

export async function recommendDailyCalories(
  input: CalorieRecommendationInput
): Promise<CalorieRecommendationOutput> {
  return calorieRecommendationFlow(input);
}
