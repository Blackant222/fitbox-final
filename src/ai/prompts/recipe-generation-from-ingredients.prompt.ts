import { ai } from '@/ai/genkit';
import { z } from 'genkit';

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
