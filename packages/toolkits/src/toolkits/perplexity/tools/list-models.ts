// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityListModels = tool({
  description:
    'List the model ids available to the Perplexity Agent API in provider/model form (e.g. openai/gpt-6-luna, anthropic/claude-sonnet-5-5, perplexity/sonar). Use before calling perplexityAnswerQuestion with an explicit model to see what is valid.',
  inputSchema: z.object({
    perplexityApiKey: z.string().optional().describe('Injected by system; do not provide'),
  }),
  execute: async ({ perplexityApiKey }) => {
    try {
      if (!perplexityApiKey) {
        return { error: MISSING_KEY_ERROR };
      }
      return await pplxRequest(perplexityApiKey, 'GET', '/v1/models');
    } catch (error) {
      return toPplxError(error, 'Failed to list models');
    }
  },
});
