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

export const createStickyNote = tool({
  description:
    'Adds a sticky note to a Miro board with text content, optional color, square/rectangle shape, position, size, and parent frame. Board center is 0,0.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    content: z.string().describe('Text displayed on the sticky note (simple HTML allowed)'),
    shape: z
      .enum(['square', 'rectangle'])
      .optional()
      .describe('Sticky note shape (default square)'),
    fillColor: z.enum(STICKY_COLORS).optional().describe('Fill color (default light_yellow)'),
    textAlign: z.enum(['left', 'center', 'right']).optional().describe('Horizontal text alignment'),
    textAlignVertical: z
      .enum(['top', 'middle', 'bottom'])
      .optional()
      .describe('Vertical text alignment'),
    x: z.number().optional().describe('X coordinate (board center is 0,0)'),
    y: z.number().optional().describe('Y coordinate (board center is 0,0)'),
    width: z.number().optional().describe('Width in pixels (set width OR height, not both)'),
    height: z.number().optional().describe('Height in pixels (set width OR height, not both)'),
    parentId: z.string().optional().describe('Frame ID to place the sticky note inside'),
  }),
  execute: async ({
    miroToken,
    boardId,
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
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/sticky_notes`, {
        method: 'POST',
        body,
      });
      if (!result.ok) return { error: 'Failed to create sticky note', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error creating sticky note',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
