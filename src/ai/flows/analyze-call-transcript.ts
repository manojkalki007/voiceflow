'use server';
/**
 * @fileOverview A Genkit flow for analyzing call transcripts to generate summaries, sentiment, and extract key information.
 *
 * - analyzeCallTranscript - A function that processes a call transcript for analysis.
 * - CallTranscriptInput - The input type for the analyzeCallTranscript function.
 * - CallAnalysisOutput - The return type for the analyzeCallTranscript function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CallTranscriptInputSchema = z.object({
  transcript: z.string().describe('The full transcript of the phone call.'),
});
export type CallTranscriptInput = z.infer<typeof CallTranscriptInputSchema>;

const CallAnalysisOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the conversation.'),
  sentiment: z
    .enum(['Positive', 'Negative', 'Neutral', 'Mixed'])
    .describe('The overall sentiment of the conversation.'),
  keyInformation: z
    .string()
    .describe(
      'Key information extracted from the call, such as product interest, specific requests, or next steps.'
    ),
});
export type CallAnalysisOutput = z.infer<typeof CallAnalysisOutputSchema>;

export async function analyzeCallTranscript(
  input: CallTranscriptInput
): Promise<CallAnalysisOutput> {
  return analyzeCallTranscriptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCallTranscriptPrompt',
  input: {schema: CallTranscriptInputSchema},
  output: {schema: CallAnalysisOutputSchema},
  prompt: `You are an expert call analyst. Your task is to process a call transcript and provide a concise summary, determine the overall sentiment, and extract key information.

Transcript:
"""{{{transcript}}}"""

Carefully analyze the transcript and provide the following:
1. A concise summary of the conversation.
2. The overall sentiment (Positive, Negative, Neutral, or Mixed).
3. Any key information such as product interest, specific requests from the customer, or important action items. Combine all key information into a single string.
`,
});

const analyzeCallTranscriptFlow = ai.defineFlow(
  {
    name: 'analyzeCallTranscriptFlow',
    inputSchema: CallTranscriptInputSchema,
    outputSchema: CallAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to analyze call transcript.');
    }
    return output;
  }
);
