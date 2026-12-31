// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const createCard = tool({
  description:
    'Adds a card item to a Miro board with title, description, due date, assignee, position, size, and parent frame. Use cards for tasks and structured notes.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    title: z.string().optional().describe('Card header text'),
    description: z.string().optional().describe('Card body text'),
    dueDate: z
      .string()
      .optional()
      .describe('Due date as ISO 8601 UTC, e.g. 2026-10-12T22:00:55.000Z'),
    assigneeId: z.string().optional().describe('Miro user ID to assign the card to'),
    x: z.number().optional().describe('X coordinate (board center is 0,0)'),
    y: z.number().optional().describe('Y coordinate (board center is 0,0)'),
    width: z.number().optional().describe('Card width in pixels'),
    height: z.number().optional().describe('Card height in pixels'),
    parentId: z.string().optional().describe('Frame ID to place the card inside'),
  }),
  execute: async ({
    miroToken,
    boardId,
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
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/cards`, {
        method: 'POST',
        body,
      });
      if (!result.ok) return { error: 'Failed to create card', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error creating card',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
