// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const createFrame = tool({
  description:
    'Adds a frame to a Miro board — a titled section or page area that groups the content placed inside it. Use to organize boards into regions.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    title: z.string().optional().describe('Frame title shown at the top of the frame'),
    x: z.number().optional().describe('X coordinate of the frame (board center is 0,0)'),
    y: z.number().optional().describe('Y coordinate of the frame (board center is 0,0)'),
    width: z.number().optional().describe('Frame width in pixels'),
    height: z.number().optional().describe('Frame height in pixels'),
  }),
  execute: async ({ miroToken, boardId, title, x, y, width, height }) => {
    try {
      const body = prune({
        data: { title },
        position: { x, y },
        geometry: { width, height },
      });
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/frames`, {
        method: 'POST',
        body,
      });
      if (!result.ok) return { error: 'Failed to create frame', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error creating frame',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
