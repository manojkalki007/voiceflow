'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating an AI agent configuration
 * from a natural language description.
 *
 * - aiAgentConfigFromPrompt - A function that takes a text description and
 *   returns a structured AI agent configuration.
 * - AiAgentConfigFromPromptInput - The input type for the aiAgentConfigFromPrompt function.
 * - AiAgentConfigFromPromptOutput - The return type for the aiAgentConfigFromPrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiAgentConfigFromPromptInputSchema = z.object({
  description: z.string().describe('A natural language description of the AI agent, including its purpose, personality, and conversation goals.'),
});
export type AiAgentConfigFromPromptInput = z.infer<typeof AiAgentConfigFromPromptInputSchema>;

const AiAgentConfigFromPromptOutputSchema = z.object({
  name: z.string().describe('A concise and clear name for the AI agent (e.g., "SalesBot", "SupportAssistant").'),
  purpose: z.string().describe('A detailed description of the primary function and objectives of this AI agent.'),
  personality: z.string().describe('A description of the agent\'s demeanor, tone, and communication style (e.g., "energetic and persuasive", "calm and empathetic").'),
  conversationGoals: z.array(z.string()).describe('A list of specific, measurable goals the agent should aim to achieve during conversations (e.g., "schedule a demo", "resolve customer complaint").'),
  knowledgeBaseInstructions: z.string().describe('Instructions regarding the type of information the agent should have access to or how it should handle information retrieval (e.g., "knows all product details", "accesses CRM for customer history").'),
  fallbackResponses: z.string().describe('General responses or strategies the agent should use when it cannot understand a query, fulfill a request, or encounters an unexpected situation (e.g., "politely redirect to a human agent", "ask for clarification").'),
});
export type AiAgentConfigFromPromptOutput = z.infer<typeof AiAgentConfigFromPromptOutputSchema>;

export async function aiAgentConfigFromPrompt(input: AiAgentConfigFromPromptInput): Promise<AiAgentConfigFromPromptOutput> {
  return generateAgentConfigFlow(input);
}

const generateAgentConfigPrompt = ai.definePrompt({
  name: 'generateAgentConfigPrompt',
  input: { schema: AiAgentConfigFromPromptInputSchema },
  output: { schema: AiAgentConfigFromPromptOutputSchema },
  prompt: `You are an expert AI agent configuration generator. Your task is to analyze the provided natural language description and extract all relevant details to create a structured configuration for an AI voice agent.\n\nStrictly adhere to the following JSON schema for your output. Populate every field based on the input description. If a specific detail is not explicitly mentioned, infer a reasonable default or state "Not specified" for string fields, or an empty array for array fields.\n\nDescription of the AI Agent:\n{{{description}}}`,
});

const generateAgentConfigFlow = ai.defineFlow(
  {
    name: 'generateAgentConfigFlow',
    inputSchema: AiAgentConfigFromPromptInputSchema,
    outputSchema: AiAgentConfigFromPromptOutputSchema,
  },
  async (input) => {
    const {output} = await generateAgentConfigPrompt(input);
    if (!output) {
      throw new Error('Failed to generate agent configuration.');
    }
    return output;
  }
);
