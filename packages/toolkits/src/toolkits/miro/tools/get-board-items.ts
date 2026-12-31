// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const getBoardItems = tool({
  description:
    'Lists items on a Miro board (sticky notes, cards, texts, shapes, images, frames, embeds, documents), optionally filtered by item type. Cursor-paginated: pass the returned cursor to fetch the next page.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    type: z
      .enum([
        'text',
        'shape',
        'sticky_note',
        'image',
        'document',
        'card',
        'app_card',
        'preview',
        'frame',
        'embed',
        'doc_format',
        'data_table_format',
      ])
      .optional()
      .describe('Only return items of this type'),
    limit: z.number().int().min(10).max(50).optional().describe('Page size, 10-50 (default 10)'),
    cursor: z.string().optional().describe('Cursor from a previous page response'),
  }),
  execute: async ({ miroToken, boardId, type, limit, cursor }) => {
    try {
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/items`, {
        query: { type, limit, cursor },
      });
      if (!result.ok) return { error: 'Failed to list board items', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error listing board items',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
