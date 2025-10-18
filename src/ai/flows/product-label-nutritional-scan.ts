'use server';

/**
 * @fileOverview AI OCR tool for product label nutritional scans and health warnings.
 *
 * - productLabelNutritionalScan - A function that handles the product label nutritional scan process.
 * - ProductLabelNutritionalScanInput - The input type for the productLabelNutritionalScan function.
 * - ProductLabelNutritionalScanOutput - The return type for the productLabelNutritionalScan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductLabelNutritionalScanInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a product label, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ProductLabelNutritionalScanInput = z.infer<typeof ProductLabelNutritionalScanInputSchema>;

const ProductLabelNutritionalScanOutputSchema = z.object({
  nutritionalInformation: z.string().describe('The extracted nutritional information from the product label.'),
  healthWarnings: z.string().describe('Any health warnings identified on the product label.'),
});
export type ProductLabelNutritionalScanOutput = z.infer<typeof ProductLabelNutritionalScanOutputSchema>;

export async function productLabelNutritionalScan(input: ProductLabelNutritionalScanInput): Promise<ProductLabelNutritionalScanOutput> {
  return productLabelNutritionalScanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'productLabelNutritionalScanPrompt',
  input: {schema: ProductLabelNutritionalScanInputSchema},
  output: {schema: ProductLabelNutritionalScanOutputSchema},
  prompt: `You are an AI-powered tool that analyzes product labels to extract nutritional information and identify health warnings.

  Analyze the following product label image and extract the nutritional information and any health warnings present. Provide the information in a clear and concise manner.

  Product Label: {{media url=photoDataUri}}`,
});

const productLabelNutritionalScanFlow = ai.defineFlow(
  {
    name: 'productLabelNutritionalScanFlow',
    inputSchema: ProductLabelNutritionalScanInputSchema,
    outputSchema: ProductLabelNutritionalScanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
