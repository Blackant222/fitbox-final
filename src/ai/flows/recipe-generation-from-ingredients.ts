
'use server';

/**
 * @fileOverview Generates recipe ideas from a list of ingredients, tailored to user preferences and goals.
 *
 * - generateRecipeIdeas - A function that takes ingredients, dietary preferences, and goals as input and returns recipe ideas.
 */

import { ai } from '@/ai/genkit';
import {
  recipeGenerationPrompt,
  RecipeGenerationInputSchema,
  RecipeGenerationOutputSchema,
  type RecipeGenerationInput,
} from '@/ai/prompts/recipe-generation-from-ingredients.prompt';

const recipeGenerationFlow = ai.defineFlow(
  {
    name: 'recipeGenerationFlow',
    inputSchema: RecipeGenerationInputSchema,
    outputSchema: RecipeGenerationOutputSchema,
  },
  async (input) => {
    const { output } = await recipeGenerationPrompt(input);
    return output!;
  }
);

export async function generateRecipeIdeas(
  input: RecipeGenerationInput
): Promise<RecipeGenerationOutputSchema> {
  return recipeGenerationFlow(input);
}
