'use server';

/**
 * @fileOverview Estimates calories and macronutrients from a food photo using AI.
 *
 * - estimateCaloriesFromPhoto - A function that handles the calorie estimation process.
 * - CalorieEstimationFromPhotoInput - The input type for the estimateCaloriesFromPhoto function.
 * - CalorieEstimationFromPhotoOutput - The return type for the estimateCaloriesFromPhoto function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CalorieEstimationFromPhotoInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the food, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type CalorieEstimationFromPhotoInput = z.infer<
  typeof CalorieEstimationFromPhotoInputSchema
>;

const CalorieEstimationFromPhotoOutputSchema = z.object({
  calories: z.number().describe('The estimated calorie count of the food.'),
  protein: z.number().describe('The estimated protein content in grams.'),
  carbohydrates: z
    .number()
    .describe('The estimated carbohydrate content in grams.'),
  fat: z.number().describe('The estimated fat content in grams.'),
  foodItems: z
    .array(z.string())
    .describe('List of food items identified in the photo.'),
});
export type CalorieEstimationFromPhotoOutput = z.infer<
  typeof CalorieEstimationFromPhotoOutputSchema
>;

export async function estimateCaloriesFromPhoto(
  input: CalorieEstimationFromPhotoInput
): Promise<CalorieEstimationFromPhotoOutput> {
  return estimateCaloriesFromPhotoFlow(input);
}

const prompt = ai.definePrompt({
  name: 'calorieEstimationFromPhotoPrompt',
  input: {schema: CalorieEstimationFromPhotoInputSchema},
  output: {schema: CalorieEstimationFromPhotoOutputSchema},
  prompt: `You are an AI food expert that estimates calories and macronutrients from a food photo.

  Analyze the image and provide estimates for the following:
  - Total calories
  - Protein (in grams)
  - Carbohydrates (in grams)
  - Fat (in grams)
  - List of food items identified in the photo

  Ensure the output is a valid JSON object matching the schema.

  Photo: {{media url=photoDataUri}}
  `,
});

const estimateCaloriesFromPhotoFlow = ai.defineFlow(
  {
    name: 'estimateCaloriesFromPhotoFlow',
    inputSchema: CalorieEstimationFromPhotoInputSchema,
    outputSchema: CalorieEstimationFromPhotoOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
