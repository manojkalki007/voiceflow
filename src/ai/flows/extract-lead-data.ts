'use server';
/**
 * @fileOverview A Genkit flow for extracting structured lead data from call transcripts.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractLeadInputSchema = z.object({
  transcript: z.string().describe('The full transcript of the conversation.'),
});
export type ExtractLeadInput = z.infer<typeof ExtractLeadInputSchema>;

const ExtractLeadOutputSchema = z.object({
  name: z.string().optional().describe('Full name of the lead.'),
  email: z.string().optional().describe('Email address of the lead.'),
  budget: z.string().optional().describe('Budget information discussed.'),
  timeline: z.string().optional().describe('Decision timeline discussed.'),
  preferences: z.string().optional().describe('Specific preferences or requirements.'),
  intent: z.enum(['interested', 'not_interested', 'callback', 'needs_info']).describe('The detected lead intent.'),
});
export type ExtractLeadOutput = z.infer<typeof ExtractLeadOutputSchema>;

export async function extractLeadData(input: ExtractLeadInput): Promise<ExtractLeadOutput> {
  return extractLeadFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractLeadPrompt',
  input: {schema: ExtractLeadInputSchema},
  output: {schema: ExtractLeadOutputSchema},
  prompt: `Extract structured lead data from the following call transcript. 
If information is missing, leave the field empty.

Transcript:
"""{{{transcript}}}"""`,
});

const extractLeadFlow = ai.defineFlow(
  {
    name: 'extractLeadFlow',
    inputSchema: ExtractLeadInputSchema,
    outputSchema: ExtractLeadOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) throw new Error('Lead extraction failed');
    return output;
  }
);
