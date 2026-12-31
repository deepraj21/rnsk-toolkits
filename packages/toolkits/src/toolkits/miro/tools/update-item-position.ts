// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const updateItemPosition = tool({
  description:
    'Moves an item on a Miro board to new x/y coordinates (board center is 0,0) or re-parents it into a different frame. Use to rearrange board content.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    itemId: z.string().describe('Unique ID of the item to move'),
    x: z.number().optional().describe('New x coordinate (board center is 0,0)'),
    y: z.number().optional().describe('New y coordinate (board center is 0,0)'),
    parentId: z
      .string()
      .optional()
      .describe('Frame ID to move the item into; use null semantics by omitting to keep current'),
  }),
  execute: async ({ miroToken, boardId, itemId, x, y, parentId }) => {
    try {
      const body = prune({
        position: { x, y },
        parent: parentId ? { id: parentId } : undefined,
      });
      if (!body) return { error: 'Nothing to update — provide x, y, or parentId' };
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/items/${itemId}`, {
        method: 'PATCH',
        body,
      });
      if (!result.ok) return { error: 'Failed to update item position', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error updating item position',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
