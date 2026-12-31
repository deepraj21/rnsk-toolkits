// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const createImage = tool({
  description:
    'Adds an image to a Miro board from a publicly reachable image URL, with optional title, position, size, and parent frame.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    url: z.string().url().describe('Public URL of the image to add'),
    title: z.string().optional().describe('Short header shown for the image'),
    x: z.number().optional().describe('X coordinate (board center is 0,0)'),
    y: z.number().optional().describe('Y coordinate (board center is 0,0)'),
    width: z.number().optional().describe('Width in pixels (set width OR height, not both)'),
    height: z.number().optional().describe('Height in pixels (set width OR height, not both)'),
    parentId: z.string().optional().describe('Frame ID to place the image inside'),
  }),
  execute: async ({ miroToken, boardId, url, title, x, y, width, height, parentId }) => {
    try {
      const body = prune({
        data: { url, title },
        position: { x, y },
        geometry: { width, height },
        parent: parentId ? { id: parentId } : undefined,
      });
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/images`, {
        method: 'POST',
        body,
      });
      if (!result.ok) return { error: 'Failed to create image item', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error creating image item',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
