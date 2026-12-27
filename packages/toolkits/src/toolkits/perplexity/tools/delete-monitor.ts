// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityDeleteMonitor = tool({
  description:
    'Delete a Perplexity monitor permanently, together with its run history and saved state; no more runs are scheduled. Returns { id, deleted: true }. Save any findings you still need (via perplexityListMonitorRuns) before deleting.',
  inputSchema: z.object({
    perplexityApiKey: z.string().optional().describe('Injected by system; do not provide'),
    monitorId: z.string().min(1).describe('Monitor id, e.g. mon_01M7AEC2JDKJECVTX0VZRJXPBT'),
  }),
  execute: async ({ perplexityApiKey, monitorId }) => {
    try {
      if (!perplexityApiKey) {
        return { error: MISSING_KEY_ERROR };
      }
      return await pplxRequest(
        perplexityApiKey,
        'DELETE',
        `/v1/monitors/${encodeURIComponent(monitorId)}`,
      );
    } catch (error) {
      return toPplxError(error, 'Failed to delete monitor');
    }
  },
});
