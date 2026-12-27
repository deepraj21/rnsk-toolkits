// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityPauseMonitor = tool({
  description:
    'Pause a Perplexity monitor: scheduled runs stop and the monitor state is kept (status becomes "paused"; a queued run changes to "skipped"). Resume later with perplexityResumeMonitor.',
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
        `/v1/monitors/${encodeURIComponent(monitorId)}/pause`,
      );
    } catch (error) {
      return toPplxError(error, 'Failed to pause monitor');
    }
  },
});
