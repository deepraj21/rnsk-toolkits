// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityCreateMonitor = tool({
  description:
    'Create a scheduled Perplexity monitor that repeatedly runs a web search, tracks page changes, or runs an Agent task, and saves new findings between runs. The first run starts immediately. Read saved results later with perplexityListMonitorRuns.',
  inputSchema: z.object({
    perplexityApiKey: z.string().optional().describe('Injected by system; do not provide'),
    name: z.string().min(1).describe('Display name for the monitor'),
    targets: z
      .array(z.record(z.any()))
      .min(1)
      .describe(
        'One or more targets that all share the same type. A search target looks like { "type": "search", "query": "...", "max_results": 3 }; see the Monitor API docs for page and agent targets',
      ),
    schedule: z
      .record(z.any())
      .describe(
        'Run schedule: { "type": "interval", "interval": "1w" } with a value from 1m to 31d (e.g. 1h, 1d), or { "type": "cron", "cron": "0 9 * * 1-5", "timezone": "America/New_York" } with runs no more than 31 days apart',
      ),
    goal: z
      .string()
      .optional()
      .describe(
        'Natural-language description of which findings matter; results are judged against it',
      ),
  }),
  execute: async ({ perplexityApiKey, name, targets, schedule, goal }) => {
    try {
      if (!perplexityApiKey) {
        return { error: MISSING_KEY_ERROR };
      }
      const body: Record<string, unknown> = { name, targets, schedule };
      if (goal !== undefined) body.goal = goal;
      return await pplxRequest(perplexityApiKey, 'POST', '/v1/monitors', { body });
    } catch (error) {
      return toPplxError(error, 'Failed to create monitor');
    }
  },
});
