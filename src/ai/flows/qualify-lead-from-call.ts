'use server';
/**
 * @fileOverview A Genkit flow for qualifying leads from call transcripts.
 *
 * - qualifyLeadFromCall - A function that handles the lead qualification process.
 * - QualifyLeadFromCallInput - The input type for the qualifyLeadFromCall function.
 * - QualifyLeadFromCallOutput - The return type for the qualifyLeadFromCall function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QualifyLeadFromCallInputSchema = z.object({
  callTranscript: z
    .string()
    .describe('The complete transcript of the sales call conversation.'),
});
export type QualifyLeadFromCallInput = z.infer<
  typeof QualifyLeadFromCallInputSchema
>;

const QualifyLeadFromCallOutputSchema = z.object({
  isQualified: z
    .boolean()
    .describe(
      'True if the lead shows positive intent and is considered qualified, false otherwise.'
    ),
  qualificationScore: z
    .number()
    .min(0)
    .max(100)
    .describe(
      'A lead qualification score from 0 to 100, where 0 is no interest and 100 is high interest.'
    ),
  reasoning: z
    .string()
    .describe(
      'Detailed reasoning for the qualification decision and the assigned score, highlighting positive/negative intents detected.'
    ),
});
export type QualifyLeadFromCallOutput = z.infer<
  typeof QualifyLeadFromCallOutputSchema
>;

export async function qualifyLeadFromCall(
  input: QualifyLeadFromCallInput
): Promise<QualifyLeadFromCallOutput> {
  return qualifyLeadFromCallFlow(input);
}

const qualifyLeadFromCallPrompt = ai.definePrompt({
  name: 'qualifyLeadFromCallPrompt',
  input: {schema: QualifyLeadFromCallInputSchema},
  output: {schema: QualifyLeadFromCallOutputSchema},
  prompt: `You are an expert sales lead qualification agent. Your task is to analyze a call transcript and determine if the lead shows positive intent, assigning a qualification score from 0 to 100.

Positive intent indicates a genuine interest in the product/service, potential need, and willingness to consider next steps. This includes:
- Expressing a clear need or pain point that the product/service addresses.
- Asking detailed questions about features, pricing, implementation, or benefits.
- Discussing potential use cases or how the product/service would fit into their operations.
- Mentioning budget, timelines, or decision-making processes.
- Expressing willingness for a follow-up, demo, or meeting.

Conversely, negative indicators include:
- Lack of engagement or short, dismissive answers.
- Stating they are not interested or happy with their current solution.
- Expressing clear budget constraints that make the solution unfeasible.
- Repeatedly trying to end the call.

Analyze the following call transcript:

Transcript:
{{{callTranscript}}}
`,
});

const qualifyLeadFromCallFlow = ai.defineFlow(
  {
    name: 'qualifyLeadFromCallFlow',
    inputSchema: QualifyLeadFromCallInputSchema,
    outputSchema: QualifyLeadFromCallOutputSchema,
  },
  async input => {
    const {output} = await qualifyLeadFromCallPrompt(input);
    return output!;
  }
);
