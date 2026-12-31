// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const getBoards = tool({
  description:
    'Lists Miro boards visible to the connected user. Filter by search query, team, project (space), or owner, sort, and page with limit/offset. Board IDs from here feed the other Miro tools.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    query: z.string().optional().describe('Search term matched against board name and description'),
    teamId: z.string().optional().describe('Only boards in this team (ignores query/owner)'),
    projectId: z
      .string()
      .optional()
      .describe('Only boards in this project/space (ignores query/owner)'),
    owner: z.string().optional().describe('Only boards owned by this user ID'),
    limit: z.number().int().min(1).max(50).optional().describe('Page size, 1-50 (default 20)'),
    offset: z.number().int().min(0).optional().describe('Zero-based offset for pagination'),
    sort: z
      .enum(['default', 'last_modified', 'last_opened', 'last_created', 'alphabetically'])
      .optional()
      .describe('Sort order (applicable when filtering by team or project)'),
  }),
  execute: async ({ miroToken, query, teamId, projectId, owner, limit, offset, sort }) => {
    try {
      const result = await miroRequest(miroToken, '/v2/boards', {
        query: {
          query,
          team_id: teamId,
          project_id: projectId,
          owner,
          limit,
          offset,
          sort,
        },
      });
      if (!result.ok) return { error: 'Failed to list boards', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error listing boards',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
