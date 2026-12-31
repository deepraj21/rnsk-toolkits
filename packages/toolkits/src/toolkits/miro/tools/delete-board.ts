// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const deleteBoard = tool({
  description:
    'Deletes a Miro board. On paid plans the board moves to Trash and can be restored from the Miro UI within 90 days. Irreversible on free plans.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board to delete'),
  }),
  execute: async ({ miroToken, boardId }) => {
    try {
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}`, {
        method: 'DELETE',
      });
      if (!result.ok) return { error: 'Failed to delete board', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error deleting board',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
