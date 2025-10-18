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

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedFitnessChallengesInputSchema = z.object({
  fitnessLevel: z
    .string()
    .describe('The user fitness level, e.g., beginner, intermediate, advanced.'),
  preferences: z
    .string()
    .describe('The user preferences, e.g., cardio, strength training, yoga.'),
  goals: z
    .string()
    .describe('The user fitness goals, e.g., weight loss, muscle gain, general fitness.'),
  availableTime: z
    .string()
    .describe('The amount of time the user has available for workouts per day.'),
});
export type PersonalizedFitnessChallengesInput = z.infer<
  typeof PersonalizedFitnessChallengesInputSchema
>;

const PersonalizedFitnessChallengesOutputSchema = z.object({
  challengeName: z.string().describe('The name of the personalized fitness challenge.'),
  challengeDescription: z
    .string()
    .describe('The description of the personalized fitness challenge.'),
  dailyActivities: z
    .array(z.string())
    .describe('The list of daily activities for the challenge.'),
  weeklySchedule: z
    .string()
    .describe('A description of the weekly schedule for the challenge.'),
});
export type PersonalizedFitnessChallengesOutput = z.infer<
  typeof PersonalizedFitnessChallengesOutputSchema
>;

export async function personalizedFitnessChallenges(
  input: PersonalizedFitnessChallengesInput
): Promise<PersonalizedFitnessChallengesOutput> {
  return personalizedFitnessChallengesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedFitnessChallengesPrompt',
  input: {schema: PersonalizedFitnessChallengesInputSchema},
  output: {schema: PersonalizedFitnessChallengesOutputSchema},
  prompt: `You are an AI fitness expert who creates personalized fitness challenges for users.

  Based on the user's fitness level, preferences, goals, and available time, create a fitness challenge.

  Fitness Level: {{{fitnessLevel}}}
  Preferences: {{{preferences}}}
  Goals: {{{goals}}}
  Available Time: {{{availableTime}}}

  Create a challenge that includes a challenge name, a description of the challenge, a list of daily activities, and a weekly schedule. The challenge should include office workouts and sugar detox programs, as appropriate based on user preferences and goals.

  Here is a good example:

  challengeName: "30-Day Office Warrior Challenge"
  challengeDescription: "A 30-day challenge designed to improve your fitness level with short, effective office workouts and a sugar detox program."
  dailyActivities: ["15-minute desk yoga", "30-minute walk during lunch", "Sugar detox drink", "10-minute neck and shoulder stretches"]
  weeklySchedule: "Monday: Cardio, Tuesday: Strength, Wednesday: Rest, Thursday: Cardio, Friday: Strength, Weekend: Active Recovery"
  `,
});

const personalizedFitnessChallengesFlow = ai.defineFlow(
  {
    name: 'personalizedFitnessChallengesFlow',
    inputSchema: PersonalizedFitnessChallengesInputSchema,
    outputSchema: PersonalizedFitnessChallengesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
