// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityGetMonitor = tool({
  description:
    'Get one Perplexity monitor by id: its configuration, status, schedule, next run time, and last run summary. Use to check whether a monitor is active, paused, or auto-paused (read pause_reason) before acting on it.',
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
        'GET',
        `/v1/monitors/${encodeURIComponent(monitorId)}`,
      );
    } catch (error) {
      return toPplxError(error, 'Failed to get monitor');
    }
  },
});
