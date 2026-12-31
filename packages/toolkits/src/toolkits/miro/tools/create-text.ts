// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const createText = tool({
  description:
    'Adds a text item to a Miro board — a free-standing label or paragraph with optional position, width, and parent frame.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    content: z.string().describe('Text content (simple HTML allowed)'),
    x: z.number().optional().describe('X coordinate (board center is 0,0)'),
    y: z.number().optional().describe('Y coordinate (board center is 0,0)'),
    width: z.number().optional().describe('Text box width in pixels (height is auto)'),
    parentId: z.string().optional().describe('Frame ID to place the text inside'),
  }),
  execute: async ({ miroToken, boardId, content, x, y, width, parentId }) => {
    try {
      const body = prune({
        data: { content },
        position: { x, y },
        geometry: { width },
        parent: parentId ? { id: parentId } : undefined,
      });
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/texts`, {
        method: 'POST',
        body,
      });
      if (!result.ok) return { error: 'Failed to create text item', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error creating text item',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
