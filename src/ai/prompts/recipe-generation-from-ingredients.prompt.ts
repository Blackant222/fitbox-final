import { ai } from '@/ai/genkit';
import {
  RecipeGenerationInputSchema,
  RecipeGenerationOutputSchema,
} from '@/ai/flows/recipe-generation-from-ingredients';

const promptText = `You are a personal diet chef. Generate 2-3 recipe ideas based on the ingredients provided, tailored to the user's dietary preferences and fitness goals. Respond in Persian.

Ingredients: {{{ingredients}}}
Dietary Preferences: {{{dietaryPreferences}}}
Goals: {{{goals}}}

Format the output as a JSON array of strings. Each string should be a recipe idea, including the recipe name and a brief description, all in Persian.
`;

export const recipeGenerationPrompt = ai.definePrompt({
  name: 'recipeGenerationPrompt',
  input: { schema: RecipeGenerationInputSchema },
  output: { schema: RecipeGenerationOutputSchema },
  prompt: promptText,
});
