
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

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


export const WeeklyWorkoutPlanInputSchema = WorkoutPlanInputSchema.extend({
    week: z.number().describe("The current week number (1-4) for which to generate the plan."),
    previousWeekPlan: z.string().optional().describe("A JSON string of the plan from the previous week, for context and progression."),
});
export type WeeklyWorkoutPlanInput = z.infer<typeof WeeklyWorkoutPlanInputSchema>;


// Output Schemas
export const ExerciseSchema = z.object({
  name: z.string().describe('The name of the exercise in Persian, with English name in parentheses if applicable. E.g., "پرس سینه (Bench Press)".'),
  sets: z.number().describe('Number of sets.'),
  reps: z.string().describe('Number of repetitions (e.g., "8-12" or "45s").'),
  muscle: z.string().describe("The primary muscle group targeted, in Persian."),
  hint: z.string().describe("A short, actionable tip on how to perform the exercise correctly, in Persian."),
});
export type Exercise = z.infer<typeof ExerciseSchema>;

const WorkoutDaySchema = z.object({
  day: z.number().describe('The day number in the 7-day week (1-7).'),
  focus: z
    .string()
    .describe('The main focus for the day in Persian (e.g., "تمرین قدرتی - بالاتنه", "کاردیو هوازی", "کاردیو استقامتی", "روز استراحت").'),
  isRestDay: z.boolean().describe('Whether this is a rest day.'),
  exercises: z.array(ExerciseSchema).describe('List of exercises for the day. Empty if it\'s a rest day.'),
});

export const WeeklyWorkoutPlanOutputSchema = z.object({
  plan: z.array(WorkoutDaySchema).length(7).describe('A full 7-day workout plan for the specified week.'),
});
export type WeeklyWorkoutPlanOutput = z.infer<typeof WeeklyWorkoutPlanOutputSchema>;

// This is for the final, combined 30-day plan
export const WorkoutPlanOutputSchema = z.object({
    plan: z.array(WorkoutDaySchema).describe("A full 30-day workout plan.")
})
export type WorkoutPlanOutput = z.infer<typeof WorkoutPlanOutputSchema>;


const promptText = `You are an expert AI Gym Coach. Your task is to create a personalized **7-day workout plan** for week {{{week}}} of a 4-week program. All output must be in Persian.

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

**Context for This Week:**
- **Current Week:** {{{week}}} of 4.
{{#if previousWeekPlan}}- **Previous Week's Plan:** {{{previousWeekPlan}}}. Use this to ensure progressive overload. If the user did 80kg bench press last week, consider increasing it to 82.5kg or increasing reps this week.{{/if}}

**Body Analysis Document (if provided):**
{{#if bodyAnalysis}}
- Document: {{media url=bodyAnalysis}}
- Analyze this document to extract key metrics like body fat percentage, muscle mass, and any muscular imbalances. Use this information to further tailor the plan. For example, if an imbalance is detected, incorporate unilateral exercises.
{{/if}}

**Your Task:**

1.  **Define This Week's Split:** Based on the user's goal and \`sessionsPerWeek\`, create a logical 7-day split. The general ratio should be 3/5 Strength Training, 1/5 Cardio, and 1/5 Endovascular (Heart Health) Cardio.
    -   **Strength Days:** Focus on muscle groups. Examples: Push/Pull/Legs, Upper/Lower, Full Body.
    -   **Cardio Days:** Standard cardio like running or cycling.
    -   **Endovascular Days:** Focus on HIIT or moderate-intensity, sustained cardio for heart health.
    -   Distribute rest days appropriately. \`sessionsPerWeek\` determines the number of non-rest days.
    -   Adjust this ratio based on the user's goal. For 'weight-loss', you might increase cardio. For 'muscle-gain', focus more on strength.

2.  **Design Each of the 7 Days:**
    -   For each of the 7 days in the week, populate the \`exercises\` array. If it's a rest day, the array should be empty.
    -   For each exercise, provide:
        -   **name:** In Persian, with English in parentheses. E.g., "اسکات با هالتر (Barbell Squat)".
        -   **sets & reps:** Appropriate for the goal (e.g., 8-12 for muscle growth, 12-15 for endurance).
        -   **muscle:** The primary muscle group targeted, in Persian.
        -   **hint:** A short, useful tip for correct form or execution, in Persian.
    -   AVOID exercises that could aggravate stated injuries.
    -   The output must be a valid JSON object adhering to the provided schema. The 'plan' array must contain exactly 7 items.
`;

export const workoutPlanGeneratorPrompt = ai.definePrompt({
  name: 'workoutPlanGeneratorPrompt',
  input: { schema: WeeklyWorkoutPlanInputSchema },
  output: { schema: WeeklyWorkoutPlanOutputSchema },
  prompt: promptText,
});
