
'use server';

/**
 * @fileOverview AI Gym Coach for generating personalized 7-day workout plans.
 *
 * - generateWeeklyWorkoutPlan - A function that handles the workout plan generation process.
 */

import { ai } from '@/ai/genkit';
import {
  workoutPlanGeneratorPrompt,
  WeeklyWorkoutPlanInputSchema,
  WeeklyWorkoutPlanOutputSchema,
  WorkoutPlanInput
} from '@/ai/prompts/ai-workout-plan-generator.prompt';


// This flow generates one week of the plan.
const weeklyWorkoutPlanGeneratorFlow = ai.defineFlow(
  {
    name: 'weeklyWorkoutPlanGeneratorFlow',
    inputSchema: WeeklyWorkoutPlanInputSchema,
    outputSchema: WeeklyWorkoutPlanOutputSchema,
  },
  async (input) => {
    // We only generate for week 1, so we'll hardcode it.
    const weeklyInput = { ...input, week: 1 };
    const { output } = await workoutPlanGeneratorPrompt(weeklyInput);
    return output!;
  }
);

// The main exported function that constructs the weekly plan.
export async function generateWeeklyWorkoutPlan(
  input: WorkoutPlanInput
): Promise<WeeklyWorkoutPlanOutputSchema> {
    const result = await weeklyWorkoutPlanGeneratorFlow({
        ...input,
        week: 1, // Always generate week 1 as a standalone plan
    });
    // Ensure the days are numbered 1-7
    result.plan.forEach((day, index) => {
        day.day = index + 1;
    });
    return result;
}
