import { ai } from '@/ai/genkit';
import {
  ProductLabelNutritionalScanInputSchema,
  ProductLabelNutritionalScanOutputSchema,
} from '@/ai/flows/product-label-nutritional-scan';

const promptText = `You are an AI-powered tool that analyzes product labels to extract nutritional information and identify health warnings. Respond in Persian.

  Analyze the following product label image and extract the nutritional information and any health warnings present. Provide the information in a clear and concise manner, in Persian.

  Product Label: {{media url=photoDataUri}}`;

export const productLabelNutritionalScanPrompt = ai.definePrompt({
  name: 'productLabelNutritionalScanPrompt',
  input: { schema: ProductLabelNutritionalScanInputSchema },
  output: { schema: ProductLabelNutritionalScanOutputSchema },
  prompt: promptText,
});
