'use server';

/**
 * @fileOverview AI OCR tool for product label nutritional scans and health warnings.
 *
 * - productLabelNutritionalScan - A function that handles the product label nutritional scan process.
 * - ProductLabelNutritionalScanInput - The input type for the productLabelNutritionalScan function.
 * - ProductLabelNutritionalScanOutput - The return type for the productLabelNutritionalScan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { productLabelNutritionalScanPrompt } from '@/ai/prompts/product-label-nutritional-scan.prompt';

export const ProductLabelNutritionalScanInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a product label, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ProductLabelNutritionalScanInput = z.infer<typeof ProductLabelNutritionalScanInputSchema>;

export const ProductLabelNutritionalScanOutputSchema = z.object({
  nutritionalInformation: z.string().describe('The extracted nutritional information from the product label.'),
  healthWarnings: z.string().describe('Any health warnings identified on the product label.'),
});
export type ProductLabelNutritionalScanOutput = z.infer<typeof ProductLabelNutritionalScanOutputSchema>;

const productLabelNutritionalScanFlow = ai.defineFlow(
  {
    name: 'productLabelNutritionalScanFlow',
    inputSchema: ProductLabelNutritionalScanInputSchema,
    outputSchema: ProductLabelNutritionalScanOutputSchema,
  },
  async (input) => {
    const { output } = await productLabelNutritionalScanPrompt(input);
    return output!;
  }
);

export async function productLabelNutritionalScan(
  input: ProductLabelNutritionalScanInput
): Promise<ProductLabelNutritionalScanOutput> {
  return productLabelNutritionalScanFlow(input);
}
