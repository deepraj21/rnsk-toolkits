// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { auth0Request, failedResult, toAuth0Error } from './client.js';

const credField = z.string().optional().describe('Injected by system; do not provide');

export const auth0SearchLogs = tool({
  description:
    'Search Auth0 tenant log events (the system log): logins, signups, failed passwords, API usage, and more, sorted newest first by default. Use q for field filters (e.g. type:s OR type:f, user_id:"auth0|...") and from/take for checkpoint pagination. Common types: s = success login, f = failed login, fp = failed password, ss = signup, sc = successful change password, sv = social login success.',
  inputSchema: z.object({
    auth0Credentials: credField,
    q: z
      .string()
      .optional()
      .describe(
        'Query String Syntax filter, e.g. type:s, type:f AND client_name:"My App", user_id:"auth0|123", date:[2026-01-01 TO 2026-12-31]',
      ),
    from: z
      .string()
      .optional()
      .describe('Checkpoint: log_id of the last event from the previous page'),
    take: z
      .number()
      .int()
      .min(1)
      .max(100)
      .optional()
      .describe('Events to return, 1-100 (default 50)'),
    sort: z
      .string()
      .optional()
      .describe('Sort field with order, e.g. date:-1 for newest first (default)'),
    searchEngine: z.string().optional().describe('Search engine version, e.g. v2 or v3'),
    includeTotals: z
      .boolean()
      .optional()
      .describe('Return results in an object with a total count'),
    fields: z
      .string()
      .optional()
      .describe('Comma-separated fields to include or exclude, e.g. date,type,user_id'),
    includeFields: z
      .boolean()
      .optional()
      .describe('true = include listed fields, false = exclude them'),
    perPage: z
      .number()
      .int()
      .min(1)
      .max(100)
      .optional()
      .describe('Offset pagination: results per page (max 100)'),
    page: z
      .number()
      .int()
      .min(0)
      .optional()
      .describe('Offset pagination: page index, starting from 0'),
    include_fields: z.boolean().optional().describe('Deprecated alias of includeFields'),
  }),
  execute: async ({
    auth0Credentials,
    q,
    from,
    take,
    sort,
    searchEngine,
    includeTotals,
    fields,
    includeFields,
    perPage,
    page,
    include_fields,
  }) => {
    try {
      const result = await auth0Request(auth0Credentials, '/logs', {
        query: {
          q,
          from,
          take,
          sort,
          search_engine: searchEngine,
          include_totals: includeTotals,
          fields,
          include_fields: includeFields ?? include_fields,
          per_page: perPage,
          page,
        },
      });
      if (!result.ok) return failedResult('Failed to search logs', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error searching logs');
    }
  },
});
