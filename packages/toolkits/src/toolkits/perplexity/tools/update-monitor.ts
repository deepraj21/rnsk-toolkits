// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityUpdateMonitor = tool({
  description:
    'Update a Perplexity monitor: change its schedule, rename it, or set/clear the goal that saved findings are judged against. Send only the fields to change; everything else keeps its current value. Use an empty-string goal to clear it.',
  inputSchema: z.object({
    perplexityApiKey: z.string().optional().describe('Injected by system; do not provide'),
    monitorId: z.string().min(1).describe('Monitor id, e.g. mon_01M7AEC2JDKJECVTX0VZRJXPBT'),
    name: z.string().min(1).optional().describe('New display name'),
    schedule: z
      .record(z.any())
      .optional()
      .describe(
        'New run schedule: { "type": "interval", "interval": "1d" } (1m to 31d) or { "type": "cron", "cron": "...", "timezone": "..." }',
      ),
    goal: z.string().optional().describe('New relevance goal; send an empty string to clear it'),
  }),
  execute: async ({ perplexityApiKey, monitorId, name, schedule, goal }) => {
    try {
      if (!perplexityApiKey) {
        return { error: MISSING_KEY_ERROR };
      }
      const body: Record<string, unknown> = {};
      if (name !== undefined) body.name = name;
      if (schedule !== undefined) body.schedule = schedule;
      if (goal !== undefined) body.goal = goal;
      if (Object.keys(body).length === 0) {
        return {
          error: 'Nothing to update',
          message: 'Provide at least one of name, schedule, or goal.',
        };
      }
      return await pplxRequest(
        perplexityApiKey,
        'PATCH',
        `/v1/monitors/${encodeURIComponent(monitorId)}`,
        {
          body,
        },
      );
    } catch (error) {
      return toPplxError(error, 'Failed to update monitor');
    }
  },
});
