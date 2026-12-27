// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityListMonitors = tool({
  description:
    'List your Perplexity monitors with their ids, names, statuses, schedules, and next run times. Use to find a monitor id before reading runs, updating, pausing, or deleting it. Paginate with limit/after when has_more is true.',
  inputSchema: z.object({
    perplexityApiKey: z.string().optional().describe('Injected by system; do not provide'),
    limit: z.number().min(1).max(100).optional().describe('Monitors per page, 1-100 (default 20)'),
    after: z.string().optional().describe('Cursor: id of the last monitor from the previous page'),
  }),
  execute: async ({ perplexityApiKey, limit, after }) => {
    try {
      if (!perplexityApiKey) {
        return { error: MISSING_KEY_ERROR };
      }
      return await pplxRequest(perplexityApiKey, 'GET', '/v1/monitors', {
        query: { limit, after },
      });
    } catch (error) {
      return toPplxError(error, 'Failed to list monitors');
    }
  },
});
