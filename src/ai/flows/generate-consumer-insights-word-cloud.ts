'use server';
/**
 * @fileOverview A Genkit flow that analyzes consumer interview transcripts to generate a thematic word cloud.
 *
 * - generateConsumerInsightsWordCloud - A function that processes interview transcripts to extract key themes for a word cloud.
 * - GenerateConsumerInsightsWordCloudInput - The input type for the generateConsumerInsightsWordCloud function.
 * - GenerateConsumerInsightsWordCloudOutput - The return type for the generateConsumerInsightsWordCloud function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateConsumerInsightsWordCloudInputSchema = z.object({
  interviewTranscripts: z
    .string()
    .describe(
      'A concatenated string of all consumer interview transcripts (real and AI-simulated).'
    ),
});
export type GenerateConsumerInsightsWordCloudInput = z.infer<
  typeof GenerateConsumerInsightsWordCloudInputSchema
>;

const GenerateConsumerInsightsWordCloudOutputSchema = z.object({
  wordCloud: z
    .array(
      z.object({
        text: z.string().describe('The word or phrase.'),
        value: z.number().describe('The weight or frequency of the word.'),
      })
    )
    .describe(
      'A list of words and their weights/frequencies, suitable for generating a word cloud.'
    ),
});
export type GenerateConsumerInsightsWordCloudOutput = z.infer<
  typeof GenerateConsumerInsightsWordCloudOutputSchema
>;

export async function generateConsumerInsightsWordCloud(
  input: GenerateConsumerInsightsWordCloudInput
): Promise<GenerateConsumerInsightsWordCloudOutput> {
  return generateConsumerInsightsWordCloudFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateConsumerInsightsWordCloudPrompt',
  input: {schema: GenerateConsumerInsightsWordCloudInputSchema},
  output: {schema: GenerateConsumerInsightsWordCloudOutputSchema},
  prompt: `You are an expert marketing analyst. Your task is to analyze the provided consumer interview transcripts and identify the most prevalent and thematic words or phrases.
Focus on terms related to marketing strategy, product perception, and consumer behavior for a dairy-based protein product. Include words like 'Trust', 'Price', 'Certification', 'Gym', 'Transparency', 'Convenience', and other relevant terms related to protein products and consumer concerns.

Extract between 10 and 20 significant words or short phrases. For each word/phrase, estimate its relevance or frequency in the text with a numerical 'value'.

Interview Transcripts: {{{interviewTranscripts}}}

Format the output as a JSON array of objects, where each object has a 'text' (word/phrase) and a 'value' (numeric weight) field, suitable for generating a word cloud.`,
});

const generateConsumerInsightsWordCloudFlow = ai.defineFlow(
  {
    name: 'generateConsumerInsightsWordCloudFlow',
    inputSchema: GenerateConsumerInsightsWordCloudInputSchema,
    outputSchema: GenerateConsumerInsightsWordCloudOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
