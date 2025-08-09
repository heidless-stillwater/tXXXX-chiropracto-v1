'use server';
/**
 * @fileOverview AI-powered chiropractic tip generator.
 *
 * - generateChiropracticTips - A function that generates chiropractic tips.
 * - GenerateChiropracticTipsInput - The input type for the generateChiropracticTips function.
 * - GenerateChiropracticTipsOutput - The return type for the generateChiropracticTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateChiropracticTipsInputSchema = z.object({
  topic: z
    .string()
    .describe("The specific topic or area of interest for the chiropractic tips.  If the user doesn't specify a topic, provide general chiropractic tips."),
});
export type GenerateChiropracticTipsInput = z.infer<typeof GenerateChiropracticTipsInputSchema>;

const GenerateChiropracticTipsOutputSchema = z.object({
  tips: z.array(z.string()).describe('A list of AI-generated chiropractic tips.'),
});
export type GenerateChiropracticTipsOutput = z.infer<typeof GenerateChiropracticTipsOutputSchema>;

export async function generateChiropracticTips(input: GenerateChiropracticTipsInput): Promise<GenerateChiropracticTipsOutput> {
  return generateChiropracticTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateChiropracticTipsPrompt',
  input: {schema: GenerateChiropracticTipsInputSchema},
  output: {schema: GenerateChiropracticTipsOutputSchema},
  prompt: `You are an expert chiropractor providing helpful and actionable tips to improve health and well-being.

  Generate a list of chiropractic tips related to the following topic: {{{topic}}}.  If no topic is provided, provide general chiropractic tips.

  The tips should be clear, concise, and easy to understand.
  Each tip should be a separate item in the list.
  Provide at least 3 tips.
  `,
});

const generateChiropracticTipsFlow = ai.defineFlow(
  {
    name: 'generateChiropracticTipsFlow',
    inputSchema: GenerateChiropracticTipsInputSchema,
    outputSchema: GenerateChiropracticTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
