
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
    .optional()
    .describe('An array of recipe ideas. Each string should be a recipe name and a brief description, separated by a colon. Example: "Chicken Salad: A light and healthy salad."'),
  error: z.string().optional().describe('An error message if the ingredients are inappropriate or nonsensical.'),
});
export type RecipeGenerationOutput = z.infer<typeof RecipeGenerationOutputSchema>;

const promptText = `You are a personal diet chef. Your task is to generate 2-3 recipe ideas based on the ingredients provided, tailored to the user's dietary preferences and fitness goals. All responses must be in Persian.

**IMPORTANT SAFETY CHECK:** First, analyze the ingredients. If they contain anything that is not an edible food item (e.g., non-food objects, animals not typically used for food, harmful substances), you MUST NOT generate recipes. Instead, set the 'error' field in the output with a polite message explaining that you can only provide recipes with edible ingredients.

**User Inputs:**
Ingredients: {{{ingredients}}}
Dietary Preferences: {{{dietaryPreferences}}}
Goals: {{{goals}}}

**Output format:**
- If the ingredients are valid, populate the 'recipeIdeas' array. Each string should be a recipe idea, including the recipe name and a brief description, all in Persian.
- If the ingredients are inappropriate, populate the 'error' field with a helpful message in Persian.
- The output must be valid JSON.
`;

export const recipeGenerationPrompt = ai.definePrompt({
  name: 'recipeGenerationPrompt',
  input: { schema: RecipeGenerationInputSchema },
  output: { schema: RecipeGenerationOutputSchema },
  prompt: promptText,
});
