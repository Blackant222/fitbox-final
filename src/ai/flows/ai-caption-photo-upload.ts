'use server';

/**
 * @fileOverview AI-powered photo captioning for strength training logs.
 *
 * - aiCaptionPhotoUpload - A function that generates captions for uploaded photos.
 * - AICaptionPhotoUploadInput - The input type for the aiCaptionPhotoUpload function.
 * - AICaptionPhotoUploadOutput - The return type for the aiCaptionPhotoUpload function.
 */

import { z } from 'genkit';
import { ai } from '@/ai/genkit';
import { aiCaptionPhotoUploadPrompt } from '@/ai/prompts/ai-caption-photo-upload.prompt';

export const AICaptionPhotoUploadInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo to be captioned, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AICaptionPhotoUploadInput = z.infer<
  typeof AICaptionPhotoUploadInputSchema
>;

export const AICaptionPhotoUploadOutputSchema = z.object({
  caption: z.string().describe('The generated caption for the photo.'),
});
export type AICaptionPhotoUploadOutput = z.infer<
  typeof AICaptionPhotoUploadOutputSchema
>;

const aiCaptionPhotoUploadFlow = ai.defineFlow(
  {
    name: 'aiCaptionPhotoUploadFlow',
    inputSchema: AICaptionPhotoUploadInputSchema,
    outputSchema: AICaptionPhotoUploadOutputSchema,
  },
  async (input) => {
    const { output } = await aiCaptionPhotoUploadPrompt(input);
    return output!;
  }
);

export async function aiCaptionPhotoUpload(
  input: AICaptionPhotoUploadInput
): Promise<AICaptionPhotoUploadOutput> {
  return aiCaptionPhotoUploadFlow(input);
}
