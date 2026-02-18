
'use server';
/**
 * @fileOverview A Genkit flow for processing natural language commands to control VoiceFlow AI.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExecuteCommandInputSchema = z.object({
  command: z.string().describe('The natural language command from the user.'),
  context: z.object({
    currentPath: z.string().optional(),
    userRole: z.string().optional(),
  }).optional(),
});
export type ExecuteCommandInput = z.infer<typeof ExecuteCommandInputSchema>;

const ExecuteCommandOutputSchema = z.object({
  intent: z.enum(['create_campaign', 'show_analytics', 'check_billing', 'manage_agents', 'unknown'])
    .describe('The detected primary intent of the user.'),
  action: z.string().describe('A clear description of the action the system will take.'),
  suggestedRoute: z.string().describe('The relative URL path the user should be redirected to, if any.'),
  response: z.string().describe('A helpful, conversational response to show the user.'),
  extractedData: z.record(z.any()).describe('Key parameters extracted from the command (e.g. date ranges, agent names).'),
});
export type ExecuteCommandOutput = z.infer<typeof ExecuteCommandOutputSchema>;

export async function executeAiCommand(input: ExecuteCommandInput): Promise<ExecuteCommandOutput> {
  return executeCommandFlow(input);
}

const prompt = ai.definePrompt({
  name: 'executeCommandPrompt',
  input: {schema: ExecuteCommandInputSchema},
  output: {schema: ExecuteCommandOutputSchema},
  prompt: `You are the VoiceFlow AI Assistant. Your task is to interpret user commands and decide the best action.

User Command: "{{{command}}}"
Context: {{{json context}}}

Intents:
- create_campaign: User wants to start a new call run or campaign.
- show_analytics: User wants to see performance data or reports.
- check_billing: User is asking about credits, invoices, or plans.
- manage_agents: User wants to edit or create AI agents.

Provide a structured response including the detected intent, a helpful conversational reply, and the route they should visit.`,
});

const executeCommandFlow = ai.defineFlow(
  {
    name: 'executeCommandFlow',
    inputSchema: ExecuteCommandInputSchema,
    outputSchema: ExecuteCommandOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) throw new Error('Command execution failed');
    return output;
  }
);
