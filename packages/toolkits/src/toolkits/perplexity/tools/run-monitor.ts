// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityRunMonitor = tool({
  description:
    'Trigger a manual run of a Perplexity monitor now, outside its schedule. Returns the queued run (status "queued") — poll perplexityListMonitorRuns to read the result. Fails with 409 if a run is already in progress or the monitor is paused.',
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
        `/v1/monitors/${encodeURIComponent(monitorId)}/run`,
      );
    } catch (error) {
      return toPplxError(error, 'Failed to run monitor');
    }
  },
});
