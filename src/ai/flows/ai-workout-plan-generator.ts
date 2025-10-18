'use server';

/**
 * @fileOverview AI Gym Coach for generating personalized 30-day workout plans.
 *
 * - generateWorkoutPlan - A function that handles the workout plan generation process.
 * - WorkoutPlanInput - The input type for the generateWorkoutPlan function.
 * - WorkoutPlanOutput - The return type for the generateWorkoutPlan function.
 */

import { ai } from '@/ai/genkit';
import {
  workoutPlanGeneratorPrompt,
  WorkoutPlanInputSchema,
  WorkoutPlanOutputSchema,
  type WorkoutPlanInput,
  type WorkoutPlanOutput,
} from '@/ai/prompts/ai-workout-plan-generator.prompt';

// Re-export types
export type { WorkoutPlanInput, WorkoutPlanOutput };
export { WorkoutPlanInputSchema, WorkoutPlanOutputSchema };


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
