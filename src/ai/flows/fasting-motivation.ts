
'use server';

/**
 * @fileOverview Generates motivational messages for users during their intermittent fasting journey.
 *
 * - getFastingMotivation - A function that returns a motivational message based on user progress and goals.
 * - FastingMotivationInput - The input type for the getFastingMotivation function.
 * - FastingMotivationOutput - The return type for the getFastingMotivation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FastingMotivationInputSchema = z.object({
  fastingProgress: z
    .number()
    .describe('The percentage of the current fast completed (0-100).'),
  userGoals: z.string().describe('The user\'s primary health goals (e.g., "weight loss", "improved energy").'),
});
export type FastingMotivationInput = z.infer<typeof FastingMotivationInputSchema>;

const FastingMotivationOutputSchema = z.object({
  message: z
    .string()
    .describe('A short, encouraging message tailored to the user\'s progress and goals.'),
});
export type FastingMotivationOutput = z.infer<typeof FastingMotivationOutputSchema>;

export async function getFastingMotivation(
  input: FastingMotivationInput
): Promise<FastingMotivationOutput> {
  return fastingMotivationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fastingMotivationPrompt',
  input: {schema: FastingMotivationInputSchema},
  output: {schema: FastingMotivationOutputSchema},
  prompt: `You are a motivational coach specializing in intermittent fasting. Generate a short, positive, and encouraging message for a user.

The user's goal is: {{{userGoals}}}
They are {{{fastingProgress}}}% through their current fast.

Keep the message under 15 words. Be inspiring and empathetic.

Example for 50% progress and "weight loss" goal: "You're halfway there! Your body is tapping into its fat stores. Keep going!"
Example for 90% progress and "improved energy" goal: "Almost done! You're building incredible metabolic flexibility. You've got this."
`,
});

const fastingMotivationFlow = ai.defineFlow(
  {
    name: 'fastingMotivationFlow',
    inputSchema: FastingMotivationInputSchema,
    outputSchema: FastingMotivationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
