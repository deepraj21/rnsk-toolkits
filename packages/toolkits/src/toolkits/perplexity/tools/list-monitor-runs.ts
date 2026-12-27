// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityListMonitorRuns = tool({
  description:
    'List run history for a Perplexity monitor with the findings each run saved (changes), errors, counts, and usage. Newest first; history is kept 90 days. A run with status "queued" or "running" is not finished — read it again later. Paginate with limit/after when has_more is true.',
  inputSchema: z.object({
    perplexityApiKey: z.string().optional().describe('Injected by system; do not provide'),
    monitorId: z.string().min(1).describe('Monitor id, e.g. mon_01M7AEC2JDKJECVTX0VZRJXPBT'),
    limit: z.number().min(1).max(100).optional().describe('Runs per page, 1-100 (default 20)'),
    after: z.string().optional().describe('Cursor: id of the last run from the previous page'),
  }),
  execute: async ({ perplexityApiKey, monitorId, limit, after }) => {
    try {
      if (!perplexityApiKey) {
        return { error: MISSING_KEY_ERROR };
      }
      return await pplxRequest(
        perplexityApiKey,
        'GET',
        `/v1/monitors/${encodeURIComponent(monitorId)}/runs`,
        {
          query: { limit, after },
        },
      );
    } catch (error) {
      return toPplxError(error, 'Failed to list monitor runs');
    }
  },
});
