'use server';

/**
 * @fileOverview AI-powered photo captioning for strength training logs.
 *
 * - aiCaptionPhotoUpload - A function that generates captions for uploaded photos.
 * - AICaptionPhotoUploadInput - The input type for the aiCaptionPhotoUpload function.
 * - AICaptionPhotoUploadOutput - The return type for the aiCaptionPhotoUpload function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AICaptionPhotoUploadInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to be captioned, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AICaptionPhotoUploadInput = z.infer<typeof AICaptionPhotoUploadInputSchema>;

const AICaptionPhotoUploadOutputSchema = z.object({
  caption: z.string().describe('The generated caption for the photo.'),
});
export type AICaptionPhotoUploadOutput = z.infer<typeof AICaptionPhotoUploadOutputSchema>;

export async function aiCaptionPhotoUpload(input: AICaptionPhotoUploadInput): Promise<AICaptionPhotoUploadOutput> {
  return aiCaptionPhotoUploadFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCaptionPhotoUploadPrompt',
  input: {schema: AICaptionPhotoUploadInputSchema},
  output: {schema: AICaptionPhotoUploadOutputSchema},
  prompt: `You are an AI assistant that specializes in generating captions for fitness-related photos. Generate a short, motivational, and engaging caption for the following photo.

Photo: {{media url=photoDataUri}}`,
});

const aiCaptionPhotoUploadFlow = ai.defineFlow(
  {
    name: 'aiCaptionPhotoUploadFlow',
    inputSchema: AICaptionPhotoUploadInputSchema,
    outputSchema: AICaptionPhotoUploadOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
