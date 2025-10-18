import { ai } from '@/ai/genkit';
import {
  AICaptionPhotoUploadInputSchema,
  AICaptionPhotoUploadOutputSchema,
} from '@/ai/flows/ai-caption-photo-upload';

const promptText = `You are an AI assistant that specializes in generating captions for fitness-related photos. Generate a short, motivational, and engaging caption for the following photo, in Persian.

Photo: {{media url=photoDataUri}}`;

export const aiCaptionPhotoUploadPrompt = ai.definePrompt({
  name: 'aiCaptionPhotoUploadPrompt',
  input: { schema: AICaptionPhotoUploadInputSchema },
  output: { schema: AICaptionPhotoUploadOutputSchema },
  prompt: promptText,
});
