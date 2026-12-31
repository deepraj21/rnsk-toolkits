// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const deleteBoardItem = tool({
  description:
    'Deletes an item (sticky note, card, text, shape, image, frame, embed, document, etc.) from a Miro board. Irreversible.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    itemId: z.string().describe('Unique ID of the item to delete'),
  }),
  execute: async ({ miroToken, boardId, itemId }) => {
    try {
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/items/${itemId}`, {
        method: 'DELETE',
      });
      if (!result.ok) return { error: 'Failed to delete board item', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error deleting board item',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
