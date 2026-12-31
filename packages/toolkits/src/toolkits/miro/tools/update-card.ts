// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const updateCard = tool({
  description:
    'Updates a card item on a Miro board: title, description, due date, assignee, position, size, or parent frame.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    itemId: z.string().describe('Unique ID of the card'),
    title: z.string().optional().describe('New card header text'),
    description: z.string().optional().describe('New card body text'),
    dueDate: z
      .string()
      .optional()
      .describe('New due date as ISO 8601 UTC, e.g. 2026-10-12T22:00:55.000Z'),
    assigneeId: z.string().optional().describe('Miro user ID to assign the card to'),
    x: z.number().optional().describe('New x coordinate (board center is 0,0)'),
    y: z.number().optional().describe('New y coordinate (board center is 0,0)'),
    width: z.number().optional().describe('New card width in pixels'),
    height: z.number().optional().describe('New card height in pixels'),
    parentId: z.string().optional().describe('Frame ID to move the card into'),
  }),
  execute: async ({
    miroToken,
    boardId,
    itemId,
    title,
    description,
    dueDate,
    assigneeId,
    x,
    y,
    width,
    height,
    parentId,
  }) => {
    try {
      const body = prune({
        data: { title, description, dueDate, assigneeId },
        position: { x, y },
        geometry: { width, height },
        parent: parentId ? { id: parentId } : undefined,
      });
      if (!body) return { error: 'Nothing to update — provide at least one field' };
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/cards/${itemId}`, {
        method: 'PATCH',
        body,
      });
      if (!result.ok) return { error: 'Failed to update card', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error updating card',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
