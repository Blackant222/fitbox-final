
import { config } from 'dotenv';
config();

import '@/ai/prompts/ai-caption-photo-upload.prompt.ts';
import '@/ai/prompts/product-label-nutritional-scan.prompt.ts';
import '@/ai/prompts/personalized-fitness-challenges.prompt.ts';
import '@/ai/prompts/calorie-estimation-from-photo.prompt.ts';
import '@/ai/prompts/recipe-generation-from-ingredients.prompt.ts';
import '@/ai/prompts/fasting-motivation.prompt.ts';
import '@/ai/prompts/onboarding-calorie-recommendation.prompt.ts';
import '@/ai/prompts/ai-workout-plan-generator.prompt.ts';

import '@/ai/flows/ai-caption-photo-upload.ts';
import '@/ai/flows/product-label-nutritional-scan.ts';
import '@/ai/flows/personalized-fitness-challenges.ts';
import '@/ai/flows/calorie-estimation-from-photo.ts';
import '@/ai/flows/recipe-generation-from-ingredients.ts';
import '@/ai/flows/fasting-motivation.ts';
import '@/ai/flows/onboarding-calorie-recommendation.ts';
import '@/ai/flows/ai-workout-plan-generator.ts';
