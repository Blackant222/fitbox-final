'use server';

/**
 * @fileOverview Generates motivational messages for users during their intermittent fasting journey.
 *
 * - getFastingMotivation - A function that returns a motivational message based on user progress and goals.
 * - FastingMotivationInput - The input type for the getFastingMotivation function.
 * - FastingMotivationOutput - The return type for the getFastingMotivation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { fastingMotivationPrompt } from '@/ai/prompts/fasting-motivation.prompt';

export const FastingMotivationInputSchema = z.object({
  fastingProgress: z.number().describe('The percentage of the current fast completed (0-100).'),
  userGoals: z.string().describe("The user's primary health goals (e.g., \"weight loss\", \"improved energy\")."),
});
export type FastingMotivationInput = z.infer<typeof FastingMotivationInputSchema>;

export const FastingMotivationOutputSchema = z.object({
  message: z.string().describe('A short, encouraging message tailored to the user\'s progress and goals.'),
});
export type FastingMotivationOutput = z.infer<typeof FastingMotivationOutputSchema>;

const fastingMotivationFlow = ai.defineFlow(
  {
    name: 'fastingMotivationFlow',
    inputSchema: FastingMotivationInputSchema,
    outputSchema: FastingMotivationOutputSchema,
  },
  async (input) => {
    const { output } = await fastingMotivationPrompt(input);
    return output!;
  }
);

export async function getFastingMotivation(input: FastingMotivationInput): Promise<FastingMotivationOutput> {
  return fastingMotivationFlow(input);
}
