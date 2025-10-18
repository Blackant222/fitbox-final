'use server';

/**
 * @fileOverview Generates recipe ideas from a list of ingredients, tailored to user preferences and goals.
 *
 * - generateRecipeIdeas - A function that takes ingredients, dietary preferences, and goals as input and returns recipe ideas.
 * - RecipeGenerationInput - The input type for the generateRecipeIdeas function.
 * - RecipeGenerationOutput - The return type for the generateRecipeIdeas function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { recipeGenerationPrompt } from '@/ai/prompts/recipe-generation-from-ingredients.prompt';

export const RecipeGenerationInputSchema = z.object({
  ingredients: z.string().describe('A comma-separated list of ingredients the user has available.'),
  dietaryPreferences: z.string().describe("The user's dietary preferences (e.g., vegetarian, vegan, gluten-free)."),
  goals: z.string().describe("The user's fitness and health goals (e.g., weight loss, muscle gain)."),
});
export type RecipeGenerationInput = z.infer<typeof RecipeGenerationInputSchema>;

export const RecipeGenerationOutputSchema = z.object({
  recipeIdeas: z
    .array(z.string())
    .describe('An array of recipe ideas tailored to the user\'s ingredients, preferences, and goals.'),
});
export type RecipeGenerationOutput = z.infer<typeof RecipeGenerationOutputSchema>;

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

export async function generateRecipeIdeas(input: RecipeGenerationInput): Promise<RecipeGenerationOutput> {
  return recipeGenerationFlow(input);
}
