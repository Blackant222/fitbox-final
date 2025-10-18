
'use server';

/**
 * @fileOverview AI Gym Coach for generating personalized 30-day workout plans.
 * This file orchestrates the generation of the plan in weekly chunks.
 *
 * - generateWorkoutPlan - A function that handles the workout plan generation process.
 */

import { ai } from '@/ai/genkit';
import {
  workoutPlanGeneratorPrompt,
  WeeklyWorkoutPlanInputSchema,
  WeeklyWorkoutPlanOutputSchema,
  WorkoutPlanInput,
  WorkoutPlanOutput,
} from '@/ai/prompts/ai-workout-plan-generator.prompt';

const NUM_WEEKS = 4;

// This flow generates one week of the plan. It will be called multiple times.
const weeklyWorkoutPlanGeneratorFlow = ai.defineFlow(
  {
    name: 'weeklyWorkoutPlanGeneratorFlow',
    inputSchema: WeeklyWorkoutPlanInputSchema,
    outputSchema: WeeklyWorkoutPlanOutputSchema,
  },
  async (input) => {
    const { output } = await workoutPlanGeneratorPrompt(input);
    return output!;
  }
);

// The main exported function that constructs the full 30-day plan.
export async function generateWorkoutPlan(
  input: WorkoutPlanInput,
  onProgress?: (progress: number) => void
): Promise<WorkoutPlanOutput> {
  const fullPlan: WorkoutPlanOutput = { plan: [] };
  let previousWeekPlan: WeeklyWorkoutPlanOutputSchema | undefined = undefined;

  for (let week = 1; week <= NUM_WEEKS; week++) {
    const weeklyInput = {
      ...input,
      week,
      previousWeekPlan: previousWeekPlan ? JSON.stringify(previousWeekPlan) : undefined,
    };
    
    const weeklyPlan = await weeklyWorkoutPlanGeneratorFlow(weeklyInput);

    // Adjust day numbers for the full plan
    const adjustedDays = weeklyPlan.plan.map(day => ({
        ...day,
        day: day.day + (week - 1) * 7
    }));
    
    fullPlan.plan.push(...adjustedDays);
    previousWeekPlan = weeklyPlan; // Pass the result of this week to the next iteration.

    if(onProgress) {
        onProgress(Math.round((week / NUM_WEEKS) * 100));
    }
  }

  // Ensure plan is exactly 30 days
  fullPlan.plan = fullPlan.plan.slice(0, 30);
  // Re-number days to be sequential from 1 to 30
  fullPlan.plan.forEach((day, index) => {
    day.day = index + 1;
  });

  return fullPlan;
}
