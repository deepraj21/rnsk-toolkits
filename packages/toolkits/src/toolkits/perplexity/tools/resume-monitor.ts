// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityResumeMonitor = tool({
  description:
    'Resume a paused Perplexity monitor: status returns to "active" and the service recalculates the next run time. Use after fixing the pause cause (read pause_reason from perplexityGetMonitor, e.g. failing webhook or exhausted credits).',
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
        'POST',
        `/v1/monitors/${encodeURIComponent(monitorId)}/resume`,
      );
    } catch (error) {
      return toPplxError(error, 'Failed to resume monitor');
    }
  },
});
