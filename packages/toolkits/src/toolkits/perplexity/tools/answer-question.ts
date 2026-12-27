// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityAnswerQuestion = tool({
  description:
    'Ask a question and get a generated answer with citations from the Perplexity Agent API, which searches the web and reasons in a research loop. Use for current-events research, summaries, comparisons, and any question needing fresh web information. Pick an effort level (fast to ultra) or an explicit model. Response.output contains search_results items (the sources) and a message item with the answer text.',
  inputSchema: z.object({
    perplexityApiKey: z.string().optional().describe('Injected by system; do not provide'),
    input: z.string().min(1).describe('The question or instruction to answer'),
    effort: z
      .enum(['fast', 'low', 'medium', 'high', 'xhigh', 'ultra'])
      .optional()
      .describe(
        'Pre-configured quality level bundling model, search config, and research steps: fast = quick lookups, low/medium = everyday research, high/xhigh/ultra = deep research. Required unless model is set',
      ),
    model: z
      .string()
      .optional()
      .describe(
        'Explicit model in provider/model form (e.g. openai/gpt-6-luna, anthropic/claude-sonnet-5-5) instead of an effort level; set maxSteps too when the model should use tools',
      ),
    instructions: z
      .string()
      .optional()
      .describe('System instructions steering answer style or constraints'),
    maxSteps: z
      .number()
      .min(1)
      .max(500)
      .optional()
      .describe('Maximum research loop steps (1-500); overrides the effort level default'),
    maxOutputTokens: z.number().min(1).optional().describe('Total output-token budget for the run'),
    languagePreference: z
      .string()
      .length(2)
      .optional()
      .describe('ISO 639-1 language code for the answer language'),
  }),
  execute: async ({
    perplexityApiKey,
    input,
    effort,
    model,
    instructions,
    maxSteps,
    maxOutputTokens,
    languagePreference,
  }) => {
    try {
      if (!perplexityApiKey) {
        return { error: MISSING_KEY_ERROR };
      }
      if (!effort && !model) {
        return {
          error: 'Missing effort or model',
          message:
            'Provide either an effort level (recommended, e.g. low) or a model id such as openai/gpt-6-luna.',
        };
      }
      const body: Record<string, unknown> = { input };
      if (effort !== undefined) body.effort = effort;
      if (model !== undefined) body.model = model;
      if (instructions !== undefined) body.instructions = instructions;
      if (maxSteps !== undefined) body.max_steps = maxSteps;
      if (maxOutputTokens !== undefined) body.max_output_tokens = maxOutputTokens;
      if (languagePreference !== undefined) body.language_preference = languagePreference;
      return await pplxRequest(perplexityApiKey, 'POST', '/v1/agent', { body });
    } catch (error) {
      return toPplxError(error, 'Failed to answer the question');
    }
  },
});
