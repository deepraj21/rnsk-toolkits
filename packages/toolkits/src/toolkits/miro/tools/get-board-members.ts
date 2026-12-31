// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const getBoardMembers = tool({
  description:
    'Lists the members of a Miro board with their roles (viewer, commenter, editor, coowner, owner) and emails, paginated by limit/offset.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    limit: z.number().int().min(1).max(50).optional().describe('Page size, 1-50'),
    offset: z.number().int().min(0).optional().describe('Zero-based offset for pagination'),
  }),
  execute: async ({ miroToken, boardId, limit, offset }) => {
    try {
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/members`, {
        query: { limit, offset },
      });
      if (!result.ok) return { error: 'Failed to list board members', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error listing board members',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
