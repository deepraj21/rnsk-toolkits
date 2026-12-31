// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const getBoard = tool({
  description:
    'Retrieves a single Miro board by ID, including name, description, sharing policy, view link, and creation/modification dates.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
  }),
  execute: async ({ miroToken, boardId }) => {
    try {
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}`);
      if (!result.ok) return { error: 'Failed to get board', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error getting board',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
