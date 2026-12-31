// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const shareBoard = tool({
  description:
    'Invites people to a Miro board by email with a role (viewer, commenter, editor, coowner, owner) and an optional invitation message. Up to 20 emails per call.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board'),
    emails: z.array(z.string().email()).min(1).max(20).describe('Email addresses to invite (1-20)'),
    role: z
      .enum(['viewer', 'commenter', 'editor', 'coowner', 'owner'])
      .optional()
      .describe('Role granted to invitees (default commenter)'),
    message: z.string().optional().describe('Message included in the invitation email'),
  }),
  execute: async ({ miroToken, boardId, emails, role, message }) => {
    try {
      const body = prune({ emails, role, message });
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}/members`, {
        method: 'POST',
        body,
      });
      if (!result.ok) return { error: 'Failed to share board', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error sharing board',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
