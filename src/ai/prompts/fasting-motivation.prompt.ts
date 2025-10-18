import { ai } from '@/ai/genkit';
import {
  FastingMotivationInputSchema,
  FastingMotivationOutputSchema,
} from '@/ai/flows/fasting-motivation';

const promptText = `You are a motivational coach specializing in intermittent fasting. Generate a short, positive, and encouraging message for a user, in Persian.

The user's goal is: {{{userGoals}}}
They are {{{fastingProgress}}}% through their current fast.

Keep the message under 15 words. Be inspiring and empathetic.

Example for 50% progress and "weight loss" goal: "You're halfway there! Your body is tapping into its fat stores. Keep going!"
Example for 90% progress and "improved energy" goal: "Almost done! You're building incredible metabolic flexibility. You've got this."
`;

export const fastingMotivationPrompt = ai.definePrompt({
  name: 'fastingMotivationPrompt',
  input: { schema: FastingMotivationInputSchema },
  output: { schema: FastingMotivationOutputSchema },
  prompt: promptText,
});
