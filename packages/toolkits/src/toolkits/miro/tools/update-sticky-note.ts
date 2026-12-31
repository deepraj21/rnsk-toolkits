// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

const STICKY_COLORS = [
  'gray',
  'light_yellow',
  'yellow',
  'orange',
  'light_green',
  'green',
  'dark_green',
  'cyan',
  'light_pink',
  'pink',
  'violet',
  'red',
  'light_blue',
  'blue',
  'dark_blue',
  'black',
] as const;

export const updateStickyNote = tool({
  description:
    'Updates a sticky note on a Miro board: change its text, shape, fill color, position, size, or parent frame.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    itemId: z.string().describe('Unique ID of the sticky note'),
    content: z.string().optional().describe('New sticky note text'),
    shape: z.enum(['square', 'rectangle']).optional().describe('New sticky note shape'),
    fillColor: z.enum(STICKY_COLORS).optional().describe('New fill color'),
    textAlign: z.enum(['left', 'center', 'right']).optional().describe('Horizontal text alignment'),
    textAlignVertical: z
      .enum(['top', 'middle', 'bottom'])
      .optional()
      .describe('Vertical text alignment'),
    x: z.number().optional().describe('New x coordinate (board center is 0,0)'),
    y: z.number().optional().describe('New y coordinate (board center is 0,0)'),
    width: z.number().optional().describe('Width in pixels (set width OR height, not both)'),
    height: z.number().optional().describe('Height in pixels (set width OR height, not both)'),
    parentId: z.string().optional().describe('Frame ID to move the sticky note into'),
  }),
  execute: async ({
    miroToken,
    boardId,
    itemId,
    content,
    shape,
    fillColor,
    textAlign,
    textAlignVertical,
    x,
    y,
    width,
    height,
    parentId,
  }) => {
    try {
      const body = prune({
        data: { content, shape },
        style: { fillColor, textAlign, textAlignVertical },
        position: { x, y },
        geometry: { width, height },
        parent: parentId ? { id: parentId } : undefined,
      });
      if (!body) return { error: 'Nothing to update — provide at least one field' };
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/sticky_notes/${itemId}`, {
        method: 'PATCH',
        body,
      });
      if (!result.ok) return { error: 'Failed to update sticky note', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error updating sticky note',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
