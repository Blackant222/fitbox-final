import { ai } from '@/ai/genkit';
import {
  CalorieEstimationFromPhotoInputSchema,
  CalorieEstimationFromPhotoOutputSchema,
} from '@/ai/flows/calorie-estimation-from-photo';

const promptText = `You are an AI food expert that estimates calories and macronutrients from a food photo. Respond in Persian.

  Analyze the image and provide estimates for the following:
  - Total calories
  - Protein (in grams)
  - Carbohydrates (in grams)
  - Fat (in grams)
  - List of food items identified in the photo

  Ensure the output is a valid JSON object matching the schema. All food items should be in Persian.

  Photo: {{media url=photoDataUri}}
  `;

export const calorieEstimationFromPhotoPrompt = ai.definePrompt({
  name: 'calorieEstimationFromPhotoPrompt',
  input: { schema: CalorieEstimationFromPhotoInputSchema },
  output: { schema: CalorieEstimationFromPhotoOutputSchema },
  prompt: promptText,
});
