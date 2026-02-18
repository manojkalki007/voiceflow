
'use server';
/**
 * @fileOverview A Genkit flow for orchestrating the connection between an AI agent and a telephony provider.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OrchestrateCallInputSchema = z.object({
  agentId: z.string(),
  contactPhone: z.string(),
  provider: z.enum(['twilio', 'exotel']),
  agentConfig: z.object({
    personality: z.string(),
    purpose: z.string(),
    voiceId: z.string(),
  }),
});
export type OrchestrateCallInput = z.infer<typeof OrchestrateCallInputSchema>;

const OrchestrateCallOutputSchema = z.object({
  telephonyCallSid: z.string().describe('The unique ID returned by the telephony provider.'),
  status: z.string().describe('Initial status of the call trigger.'),
  instruction: z.string().describe('The TwiML or Exotel passthrough instruction generated for the provider.'),
});
export type OrchestrateCallOutput = z.infer<typeof OrchestrateCallOutputSchema>;

export async function orchestrateCall(input: OrchestrateCallInput): Promise<OrchestrateCallOutput> {
  return orchestrateCallFlow(input);
}

const orchestrateCallFlow = ai.defineFlow(
  {
    name: 'orchestrateCallFlow',
    inputSchema: OrchestrateCallInputSchema,
    outputSchema: OrchestrateCallOutputSchema,
  },
  async input => {
    // In a production app, this is where you'd call Twilio/Exotel APIs.
    // Here we simulate the response.
    const sid = `CALL_${Math.random().toString(36).substring(7).toUpperCase()}`;
    
    return {
      telephonyCallSid: sid,
      status: 'initiated',
      instruction: input.provider === 'twilio' 
        ? `<Response><Connect><Stream url="wss://api.voiceflow.ai/v1/stream/${input.agentId}"/></Connect></Response>`
        : `exotel-passthrough-v2-config-for-${input.agentId}`,
    };
  }
);
