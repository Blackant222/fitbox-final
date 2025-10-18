'use server';

/**
 * @fileOverview Personalized fitness challenges flow.
 *
 * This file defines a Genkit flow that provides AI-personalized fitness challenges, including office workouts and sugar detox programs,
 * offering tailored recommendations to keep users motivated.
 *
 * @fileOverview Defines:
 * - `personalizedFitnessChallenges`: The main function to generate personalized fitness challenges.
 * - `PersonalizedFitnessChallengesInput`: The input type for the personalizedFitnessChallenges function.
 * - `PersonalizedFitnessChallengesOutput`: The output type for the personalizedFitnessChallenges function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { personalizedFitnessChallengesPrompt } from '@/ai/prompts/personalized-fitness-challenges.prompt';

export const PersonalizedFitnessChallengesInputSchema = z.object({
  fitnessLevel: z.string().describe('The user fitness level, e.g., beginner, intermediate, advanced.'),
  preferences: z.string().describe('The user preferences, e.g., cardio, strength training, yoga.'),
  goals: z.string().describe('The user fitness goals, e.g., weight loss, muscle gain, general fitness.'),
  availableTime: z.string().describe('The amount of time the user has available for workouts per day.'),
});
export type PersonalizedFitnessChallengesInput = z.infer<typeof PersonalizedFitnessChallengesInputSchema>;

export const PersonalizedFitnessChallengesOutputSchema = z.object({
  challengeName: z.string().describe('The name of the personalized fitness challenge.'),
  challengeDescription: z.string().describe('The description of the personalized fitness challenge.'),
  dailyActivities: z.array(z.string()).describe('The list of daily activities for the challenge.'),
  weeklySchedule: z.string().describe('A description of the weekly schedule for the challenge.'),
});
export type PersonalizedFitnessChallengesOutput = z.infer<typeof PersonalizedFitnessChallengesOutputSchema>;

const personalizedFitnessChallengesFlow = ai.defineFlow(
  {
    name: 'personalizedFitnessChallengesFlow',
    inputSchema: PersonalizedFitnessChallengesInputSchema,
    outputSchema: PersonalizedFitnessChallengesOutputSchema,
  },
  async (input) => {
    const { output } = await personalizedFitnessChallengesPrompt(input);
    return output!;
  }
);

export async function personalizedFitnessChallenges(
  input: PersonalizedFitnessChallengesInput
): Promise<PersonalizedFitnessChallengesOutput> {
  return personalizedFitnessChallengesFlow(input);
}
