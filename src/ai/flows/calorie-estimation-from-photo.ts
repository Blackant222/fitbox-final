'use server';

/**
 * @fileOverview Estimates calories and macronutrients from a food photo using AI.
 *
 * - estimateCaloriesFromPhoto - A function that handles the calorie estimation process.
 * - CalorieEstimationFromPhotoInput - The input type for the estimateCaloriesFromPhoto function.
 * - CalorieEstimationFromPhotoOutput - The return type for the estimateCaloriesFromPhoto function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { calorieEstimationFromPhotoPrompt } from '@/ai/prompts/calorie-estimation-from-photo.prompt';

export const CalorieEstimationFromPhotoInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the food, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type CalorieEstimationFromPhotoInput = z.infer<typeof CalorieEstimationFromPhotoInputSchema>;

export const CalorieEstimationFromPhotoOutputSchema = z.object({
  calories: z.number().describe('The estimated calorie count of the food.'),
  protein: z.number().describe('The estimated protein content in grams.'),
  carbohydrates: z.number().describe('The estimated carbohydrate content in grams.'),
  fat: z.number().describe('The estimated fat content in grams.'),
  foodItems: z.array(z.string()).describe('List of food items identified in the photo.'),
});
export type CalorieEstimationFromPhotoOutput = z.infer<typeof CalorieEstimationFromPhotoOutputSchema>;

const estimateCaloriesFromPhotoFlow = ai.defineFlow(
  {
    name: 'estimateCaloriesFromPhotoFlow',
    inputSchema: CalorieEstimationFromPhotoInputSchema,
    outputSchema: CalorieEstimationFromPhotoOutputSchema,
  },
  async (input) => {
    const { output } = await calorieEstimationFromPhotoPrompt(input);
    return output!;
  }
);

export async function estimateCaloriesFromPhoto(
  input: CalorieEstimationFromPhotoInput
): Promise<CalorieEstimationFromPhotoOutput> {
  return estimateCaloriesFromPhotoFlow(input);
}
