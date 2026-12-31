// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const attachTagToItem = tool({
  description:
    'Attaches an existing tag to a card or sticky note on a Miro board (up to 8 tags per item). Get tag IDs from miroGetBoardTags and item IDs from miroGetBoardItems.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    itemId: z.string().describe('ID of the card or sticky note to tag'),
    tagId: z.string().describe('ID of the tag to attach'),
  }),
  execute: async ({ miroToken, boardId, itemId, tagId }) => {
    try {
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/items/${itemId}/tags`, {
        method: 'POST',
        query: { tag_id: tagId },
      });
      if (!result.ok) return { error: 'Failed to attach tag', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error attaching tag',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
