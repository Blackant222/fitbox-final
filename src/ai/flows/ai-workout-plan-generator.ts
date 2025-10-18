'use server';

/**
 * @fileOverview AI Gym Coach for generating personalized 30-day workout plans.
 *
 * - generateWorkoutPlan - A function that handles the workout plan generation process.
 * - WorkoutPlanInput - The input type for the generateWorkoutPlan function.
 * - WorkoutPlanOutput - The return type for the generateWorkoutPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { workoutPlanGeneratorPrompt } from '@/ai/prompts/ai-workout-plan-generator.prompt';

// Input Schemas
const UserProfileSchema = z.object({
  name: z.string().describe("User's name."),
  age: z.number().describe("User's age."),
  gender: z.enum(['male', 'female', 'other']).describe("User's gender."),
  height: z.number().describe("User's height in centimeters."),
  weight: z.number().describe("User's weight in kilograms."),
  bmi: z.number().describe("User's Body Mass Index."),
  goal: z
    .enum(['weight-loss', 'muscle-gain', 'endurance', 'general-fitness', 'toning'])
    .describe("User's primary fitness goal."),
  experience: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe("User's fitness experience level."),
  injuries: z.array(z.string()).optional().describe('Any existing injuries.'),
  bodyFat: z.number().optional().describe('Body fat percentage, if available.'),
  muscleMass: z.number().optional().describe('Muscle mass in kg, if available.'),
});

const UserChoicesSchema = z.object({
  sessionsPerWeek: z.number().min(2).max(7).describe('Desired number of workout sessions per week.'),
  durationPerSession: z.number().min(30).max(120).describe('Desired duration for each session in minutes.'),
});

export const WorkoutPlanInputSchema = z.object({
  userProfile: UserProfileSchema,
  userChoices: UserChoicesSchema,
  bodyAnalysis: z
    .string()
    .optional()
    .describe(
      "An optional body analysis document (PDF or image) as a data URI, like from an InBody scan. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type WorkoutPlanInput = z.infer<typeof WorkoutPlanInputSchema>;

// Output Schemas
const ExerciseSchema = z.object({
  name: z.string().describe('The name of the exercise.'),
  sets: z.number().describe('Number of sets.'),
  reps: z.string().describe('Number of repetitions (e.g., "8-12" or "45s").'),
  restSeconds: z.number().describe('Rest time in seconds between sets.'),
});

const WorkoutDaySchema = z.object({
  day: z.number().describe('The day number in the 30-day plan (1-30).'),
  focus: z
    .string()
    .describe('The main focus for the day (e.g., "Push", "Pull", "Legs", "Full Body", "Cardio", "Mobility").'),
  isRestDay: z.boolean().describe('Whether this is a rest day.'),
  exercises: z.array(ExerciseSchema).describe('List of exercises for the day. Empty if it\'s a rest day.'),
});

export const WorkoutPlanOutputSchema = z.object({
  plan: z.array(WorkoutDaySchema).length(30).describe('A full 30-day workout plan.'),
});
export type WorkoutPlanOutput = z.infer<typeof WorkoutPlanOutputSchema>;

// The Genkit Flow
const workoutPlanGeneratorFlow = ai.defineFlow(
  {
    name: 'workoutPlanGeneratorFlow',
    inputSchema: WorkoutPlanInputSchema,
    outputSchema: WorkoutPlanOutputSchema,
  },
  async (input) => {
    const { output } = await workoutPlanGeneratorPrompt(input);
    return output!;
  }
);

// The exported function that calls the flow
export async function generateWorkoutPlan(input: WorkoutPlanInput): Promise<WorkoutPlanOutput> {
  return workoutPlanGeneratorFlow(input);
}
