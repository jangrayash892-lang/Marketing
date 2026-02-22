'use server';
/**
 * @fileOverview This file provides a Genkit flow for comparing insights from AI-simulated and real consumer interviews.
 *
 * - compareAIvsRealInterviews - A function that analyzes and compares key consumer insights.
 * - CompareAIvsRealInterviewsInput - The input type for the compareAIvsRealInterviews function.
 * - CompareAIvsRealInterviewsOutput - The return type for the compareAIvsRealInterviews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const InterviewDataSchema = z.object({
  decisionStyle: z.string().describe('Describes the consumer\'s decision-making style.'),
  priceSensitivity: z.string().describe('Describes the consumer\'s price sensitivity (e.g., high, medium, low).'),
  brandTrust: z.string().describe('Describes the consumer\'s trust in brands (e.g., high, moderate, low).'),
  sustainabilityImportance: z.string().describe('Describes the importance of sustainability to the consumer (e.g., critical, important, minor, none).')
});

const CompareAIvsRealInterviewsInputSchema = z.object({
  aiSimulatedInterviews: z.array(InterviewDataSchema).describe('An array of summarized insights from AI-simulated consumer interviews.'),
  realInterviews: z.array(InterviewDataSchema).describe('An array of summarized insights from real consumer interviews.')
}).describe('Input data for comparing AI-simulated and real consumer interview insights.');

export type CompareAIvsRealInterviewsInput = z.infer<typeof CompareAIvsRealInterviewsInputSchema>;

// Output Schema
const ComparisonResultSchema = z.object({
  insight: z.string().describe('The key insight being compared (e.g., Decision Style, Price Sensitivity).'),
  aiSummary: z.string().describe('A summary of this insight from AI-simulated interviews.'),
  realSummary: z.string().describe('A summary of this insight from real consumer interviews.'),
  discrepancyOrAlignment: z.string().describe('A statement highlighting key discrepancies or alignments between AI and real interviews for this insight.')
}).describe('A single comparison entry for a specific consumer insight.');

const CompareAIvsRealInterviewsOutputSchema = z.object({
  comparisons: z.array(ComparisonResultSchema).describe('A list of comparisons for key consumer insights between AI-simulated and real interviews, presented as a comparison table.')
}).describe('Output table summarizing the comparison between AI-simulated and real interview data.');

export type CompareAIvsRealInterviewsOutput = z.infer<typeof CompareAIvsRealInterviewsOutputSchema>;

// Wrapper function
export async function compareAIvsRealInterviews(
  input: CompareAIvsRealInterviewsInput
): Promise<CompareAIvsRealInterviewsOutput> {
  return compareAIvsRealInterviewsFlow(input);
}

// Prompt definition
const comparePrompt = ai.definePrompt({
  name: 'compareAIvsRealInterviewsPrompt',
  input: {schema: CompareAIvsRealInterviewsInputSchema},
  output: {schema: CompareAIvsRealInterviewsOutputSchema},
  prompt: `You are an expert marketing analyst with a focus on consumer behavior. Your task is to meticulously analyze and compare insights derived from two distinct sets of interview data: AI-simulated consumer interviews and real consumer interviews.\n\nYour primary objective is to identify and articulate both discrepancies and alignments across the following key consumer insights:\n- Decision Style\n- Price Sensitivity\n- Brand Trust\n- Sustainability Importance\n\nFor each of these four insights, you must:\n1.  Provide a concise summary of what the AI-simulated interviews reveal.\n2.  Provide a concise summary of what the real consumer interviews reveal.\n3.  Clearly state any significant discrepancies or notable alignments observed between the AI and real data.\n\nThe final output must strictly adhere to the JSON schema provided, returning an array of comparison objects, each detailing one of the specified insights.\n\nHere is the AI-simulated interview data:\n{{json aiSimulatedInterviews}}\n\nHere is the real consumer interview data:\n{{json realInterviews}}`
});

// Flow definition
const compareAIvsRealInterviewsFlow = ai.defineFlow(
  {
    name: 'compareAIvsRealInterviewsFlow',
    inputSchema: CompareAIvsRealInterviewsInputSchema,
    outputSchema: CompareAIvsRealInterviewsOutputSchema
  },
  async (input) => {
    const {output} = await comparePrompt(input);
    if (!output) {
      throw new Error('No output received from the AI prompt.');
    }
    return output;
  }
);
