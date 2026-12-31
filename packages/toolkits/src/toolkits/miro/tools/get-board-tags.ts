// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const getBoardTags = tool({
  description:
    'Lists all tags defined on a Miro board with their titles and fill colors. Tag IDs from here can be attached to cards and sticky notes.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    limit: z.number().int().min(1).max(50).optional().describe('Page size, 1-50'),
    offset: z.number().int().min(0).optional().describe('Zero-based offset for pagination'),
  }),
  execute: async ({ miroToken, boardId, limit, offset }) => {
    try {
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/tags`, {
        query: { limit, offset },
      });
      if (!result.ok) return { error: 'Failed to list board tags', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error listing board tags',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
