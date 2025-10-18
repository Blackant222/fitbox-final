
'use server';

/**
 * @fileOverview AI Gym Coach for generating personalized 30-day workout plans.
 *
 * - generateWorkoutPlan - A function that handles the workout plan generation process.
 * - WorkoutPlanInput - The input type for the generateWorkoutPlan function.
 * - WorkoutPlanOutput - The return type for the generateWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schemas
const UserProfileSchema = z.object({
  name: z.string().describe('User\'s name.'),
  age: z.number().describe('User\'s age.'),
  gender: z.enum(['male', 'female', 'other']).describe('User\'s gender.'),
  height: z.number().describe('User\'s height in centimeters.'),
  weight: z.number().describe('User\'s weight in kilograms.'),
  bmi: z.number().describe('User\'s Body Mass Index.'),
  goal: z.enum(['weight-loss', 'muscle-gain', 'endurance', 'general-fitness', 'toning']).describe('User\'s primary fitness goal.'),
  experience: z.enum(['beginner', 'intermediate', 'advanced']).describe('User\'s fitness experience level.'),
  injuries: z.array(z.string()).optional().describe('Any existing injuries.'),
  bodyFat: z.number().optional().describe('Body fat percentage, if available.'),
  muscleMass: z.number().optional().describe('Muscle mass in kg, if available.'),
});

const UserChoicesSchema = z.object({
    sessionsPerWeek: z.number().min(2).max(7).describe('Desired number of workout sessions per week.'),
    durationPerSession: z.number().min(30).max(120).describe('Desired duration for each session in minutes.')
});

export const WorkoutPlanInputSchema = z.object({
  userProfile: UserProfileSchema,
  userChoices: UserChoicesSchema,
  bodyAnalysis: z.string().optional().describe("An optional body analysis document (PDF or image) as a data URI, like from an InBody scan. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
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
    focus: z.string().describe('The main focus for the day (e.g., "Push", "Pull", "Legs", "Full Body", "Cardio", "Mobility").'),
    isRestDay: z.boolean().describe('Whether this is a rest day.'),
    exercises: z.array(ExerciseSchema).describe('List of exercises for the day. Empty if it\'s a rest day.'),
});

export const WorkoutPlanOutputSchema = z.object({
  plan: z.array(WorkoutDaySchema).length(30).describe('A full 30-day workout plan.'),
});
export type WorkoutPlanOutput = z.infer<typeof WorkoutPlanOutputSchema>;


// The exported function that calls the flow
export async function generateWorkoutPlan(
  input: WorkoutPlanInput
): Promise<WorkoutPlanOutput> {
  return workoutPlanGeneratorFlow(input);
}


// The prompt definition
const prompt = ai.definePrompt({
  name: 'workoutPlanGeneratorPrompt',
  input: {schema: WorkoutPlanInputSchema},
  output: {schema: WorkoutPlanOutputSchema},
  prompt: `You are an expert AI Gym Coach. Your task is to create a comprehensive, personalized 30-day workout plan based on the user's profile, choices, and optional body analysis data.

**User Information:**
- Name: {{{userProfile.name}}}
- Age: {{{userProfile.age}}}
- Gender: {{{userProfile.gender}}}
- Height: {{{userProfile.height}}} cm
- Weight: {{{userProfile.weight}}} kg
- BMI: {{{userProfile.bmi}}}
- Primary Goal: {{{userProfile.goal}}}
- Experience Level: {{{userProfile.experience}}}
{{#if userProfile.injuries}}- Injuries: {{{userProfile.injuries}}}{{/if}}
{{#if userProfile.bodyFat}}- Body Fat: {{{userProfile.bodyFat}}}%{{/if}}
{{#if userProfile.muscleMass}}- Muscle Mass: {{{userProfile.muscleMass}}} kg{{/if}}

**User Preferences:**
- Sessions Per Week: {{{userChoices.sessionsPerWeek}}}
- Duration Per Session: {{{userChoices.durationPerSession}}} minutes

**Body Analysis Document (if provided):**
{{#if bodyAnalysis}}
- Document: {{media url=bodyAnalysis}}
- Analyze this document to extract key metrics like body fat percentage, muscle mass, and any muscular imbalances. Use this information to further tailor the plan. For example, if an imbalance is detected, incorporate unilateral exercises. If body fat is high and the goal is fat loss, increase cardio frequency.
{{else}}
- No body analysis document provided.
{{/if}}

**Your Task:**

1.  **Determine Workout Split:** Based on the user's goal and sessions per week, define a logical workout split.
    -   For **muscle-gain** with 3-4 days/week, a Push/Pull/Legs (PPL) or Upper/Lower split is effective.
    -   For **fat-loss**, combine full-body strength training with 2-3 days of HIIT or LISS cardio.
    -   For **general-fitness** or **toning**, a mix of full-body workouts, core, and mobility is ideal.
    -   For **beginners**, start with 3 full-body workouts per week.
    -   For **advanced** users, you can use more complex splits like PPL twice a week.

2.  **Structure the 30-Day Calendar:** Create an array of 30 \`WorkoutDay\` objects. Distribute workout days and rest days evenly throughout the month according to the \`sessionsPerWeek\` preference. Ensure there's at least one rest day after every 2-3 consecutive training days.

3.  **Design Each Workout Day:** For each non-rest day, populate the \`exercises\` array.
    -   Select 5-8 exercises per session, fitting within the \`durationPerSession\`.
    -   Choose exercises that match the day's focus (e.g., Bench Press for a 'Push' day).
    -   Adjust sets, reps, and rest based on the goal. Hypertrophy (muscle gain) is typically 3-4 sets of 8-12 reps. Strength is lower reps (3-6). Fat loss can use higher reps (12-15) or circuit style.
    -   Include a warm-up and cool-down in your exercise selection (e.g., as 'Mobility' focus days or at the start/end of sessions).
    -   AVOID exercises that could aggravate stated injuries.
    -   The output must be a valid JSON object adhering to the provided schema. The 'plan' array must contain exactly 30 items.
`,
});

// The Genkit Flow
const workoutPlanGeneratorFlow = ai.defineFlow(
  {
    name: 'workoutPlanGeneratorFlow',
    inputSchema: WorkoutPlanInputSchema,
    outputSchema: WorkoutPlanOutputSchema,
  },
  async input => {
    // In a real scenario, you might add pre-processing logic here,
    // for example, calling a separate OCR tool if `bodyAnalysis` is provided
    // and merging the results into the user profile before calling the LLM.
    const {output} = await prompt(input);
    return output!;
  }
);
