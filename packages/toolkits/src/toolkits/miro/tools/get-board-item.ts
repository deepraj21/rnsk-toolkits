// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const getBoardItem = tool({
  description:
    'Retrieves one item on a Miro board by item ID, including its data, style, position, geometry, parent frame, and links.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    itemId: z.string().describe('Unique ID of the item'),
  }),
  execute: async ({ miroToken, boardId, itemId }) => {
    try {
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/items/${itemId}`);
      if (!result.ok) return { error: 'Failed to get board item', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error getting board item',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
