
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


// The main exported function that constructs the weekly plan.
const generateWeeklyWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'weeklyWorkoutPlanGeneratorFlow',
    inputSchema: WeeklyWorkoutPlanInputSchema,
    outputSchema: WeeklyWorkoutPlanOutputSchema,
  },
  async (input) => {
    const weeklyInput = { ...input, week: 1 };
    const { output } = await workoutPlanGeneratorPrompt(weeklyInput);

    // Ensure the days are numbered 1-7
    if (output?.plan) {
        output.plan.forEach((day, index) => {
            day.day = index + 1;
        });
    }

    return output!;
  }
);


export async function generateWeeklyWorkoutPlan(
  input: WorkoutPlanInput
): Promise<WeeklyWorkoutPlanOutputSchema> {
    return await generateWeeklyWorkoutPlanFlow({
        ...input,
        week: 1, // Always generate week 1 as a standalone plan
    });
}
