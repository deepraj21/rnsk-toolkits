// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const removeTagFromItem = tool({
  description:
    'Removes a tag from a card or sticky note on a Miro board. The tag itself stays on the board and remains available for other items.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    itemId: z.string().describe('ID of the card or sticky note'),
    tagId: z.string().describe('ID of the tag to remove from the item'),
  }),
  execute: async ({ miroToken, boardId, itemId, tagId }) => {
    try {
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/items/${itemId}/tags`, {
        method: 'DELETE',
        query: { tag_id: tagId },
      });
      if (!result.ok) return { error: 'Failed to remove tag', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error removing tag',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
