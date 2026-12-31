// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const createTag = tool({
  description:
    'Creates a tag on a Miro board with a unique title and fill color, ready to attach to cards and sticky notes (up to 8 tags per item).',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    title: z.string().min(1).max(120).describe('Tag text — case-sensitive and unique per board'),
    fillColor: z
      .enum([
        'red',
        'light_green',
        'cyan',
        'yellow',
        'magenta',
        'green',
        'blue',
        'gray',
        'violet',
        'dark_green',
        'dark_blue',
        'black',
      ])
      .optional()
      .describe('Tag fill color (default red)'),
  }),
  execute: async ({ miroToken, boardId, title, fillColor }) => {
    try {
      const body = prune({ title, fillColor });
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/tags`, {
        method: 'POST',
        body,
      });
      if (!result.ok) return { error: 'Failed to create tag', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error creating tag',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
