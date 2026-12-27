// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityRunDecisions = tool({
  description:
    'Get calibrated probabilities for yes/no, multiple-choice, or rubric questions about text or JSON using the Perplexity Decisions API. Use to classify, screen, or score content (e.g. "does this review report a defect?") and get a confidence value instead of prose. Answers come back keyed by question id; a "noul" answer is the probability of yes from 0 to 1.',
  inputSchema: z.object({
    perplexityApiKey: z.string().optional().describe('Injected by system; do not provide'),
    model: z.string().optional().describe('Decision model id; defaults to pplx-decider-latest'),
    state: z
      .string()
      .min(1)
      .describe('The content to judge — text, or JSON serialized as a string'),
    questions: z
      .record(
        z.object({
          type: z.string(),
          instructions: z.string(),
        }),
      )
      .describe(
        'Map of question id to { type, instructions }. Use type "noul" for a yes/no question; the answer then returns noul = probability of yes (0-1)',
      ),
  }),
  execute: async ({ perplexityApiKey, model, state, questions }) => {
    try {
      if (!perplexityApiKey) {
        return { error: MISSING_KEY_ERROR };
      }
      return await pplxRequest(perplexityApiKey, 'POST', '/v1/decisions', {
        body: {
          model: model ?? 'pplx-decider-latest',
          state,
          questions,
        },
      });
    } catch (error) {
      return toPplxError(error, 'Failed to run decisions');
    }
  },
});
