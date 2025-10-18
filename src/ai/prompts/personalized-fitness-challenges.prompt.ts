import { ai } from '@/ai/genkit';
import {
  PersonalizedFitnessChallengesInputSchema,
  PersonalizedFitnessChallengesOutputSchema,
} from '@/ai/flows/personalized-fitness-challenges';

const promptText = `You are an AI fitness expert who creates personalized fitness challenges for users. All output must be in Persian.

  Based on the user's fitness level, preferences, goals, and available time, create a fitness challenge.

  Fitness Level: {{{fitnessLevel}}}
  Preferences: {{{preferences}}}
  Goals: {{{goals}}}
  Available Time: {{{availableTime}}}

  Create a challenge that includes a challenge name, a description of the challenge, a list of daily activities, and a weekly schedule. The challenge should include office workouts and sugar detox programs, as appropriate based on user preferences and goals. The output must be valid JSON.

  Here is a good example (translate to Persian in your response):

  challengeName: "30-Day Office Warrior Challenge"
  challengeDescription: "A 30-day challenge designed to improve your fitness level with short, effective office workouts and a sugar detox program."
  dailyActivities: ["15-minute desk yoga", "30-minute walk during lunch", "Sugar detox drink", "10-minute neck and shoulder stretches"]
  weeklySchedule: "Monday: Cardio, Tuesday: Strength, Wednesday: Rest, Thursday: Cardio, Friday: Strength, Weekend: Active Recovery"
  `;

export const personalizedFitnessChallengesPrompt = ai.definePrompt({
  name: 'personalizedFitnessChallengesPrompt',
  input: { schema: PersonalizedFitnessChallengesInputSchema },
  output: { schema: PersonalizedFitnessChallengesOutputSchema },
  prompt: promptText,
});
