
import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-call-transcript.ts';
import '@/ai/flows/qualify-lead-from-call.ts';
import '@/ai/flows/generate-agent-config.ts';
import '@/ai/flows/execute-command-flow.ts';
import '@/ai/flows/extract-lead-data.ts';
import '@/ai/flows/orchestrate-call-flow.ts';
