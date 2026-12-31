// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const removeBoardMember = tool({
  description:
    'Removes a member from a Miro board, revoking their access. Get the board member ID from miroGetBoardMembers.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    boardMemberId: z.string().describe('ID of the board member to remove'),
  }),
  execute: async ({ miroToken, boardId, boardMemberId }) => {
    try {
      const result = await miroRequest(
        miroToken,
        `/v2/boards/${boardId}/members/${boardMemberId}`,
        { method: 'DELETE' },
      );
      if (!result.ok) return { error: 'Failed to remove board member', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error removing board member',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
