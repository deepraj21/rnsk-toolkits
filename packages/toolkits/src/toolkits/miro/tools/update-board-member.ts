// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const updateBoardMember = tool({
  description:
    "Changes a member's role on a Miro board (viewer, commenter, editor, coowner, owner). Get the board member ID from miroGetBoardMembers.",
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    boardMemberId: z.string().describe('ID of the board member to update'),
    role: z
      .enum(['viewer', 'commenter', 'editor', 'coowner', 'owner'])
      .describe('New role for the member'),
  }),
  execute: async ({ miroToken, boardId, boardMemberId, role }) => {
    try {
      const result = await miroRequest(
        miroToken,
        `/v2/boards/${boardId}/members/${boardMemberId}`,
        { method: 'PATCH', body: { role } },
      );
      if (!result.ok) return { error: 'Failed to update board member', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error updating board member',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
