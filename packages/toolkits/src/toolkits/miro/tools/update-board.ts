// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const updateBoard = tool({
  description:
    'Updates a Miro board: rename it, change its description, move it to another team or project (space), or adjust its sharing/permissions policy.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    boardId: z.string().describe('Unique ID of the Miro board to update'),
    name: z.string().min(1).max(60).optional().describe('New board name (1-60 characters)'),
    description: z.string().max(300).optional().describe('New board description'),
    teamId: z.string().optional().describe('Move the board to this team ID'),
    projectId: z.string().optional().describe('Move the board to this project/space ID'),
    policy: z
      .record(z.any())
      .optional()
      .describe('Sharing/permissions policy object to replace the current one'),
  }),
  execute: async ({ miroToken, boardId, name, description, teamId, projectId, policy }) => {
    try {
      const body = prune({ name, description, teamId, projectId, policy });
      if (!body) return { error: 'Nothing to update — provide at least one field' };
      const result = await miroRequest(miroToken, `/v2/boards/${boardId}`, {
        method: 'PATCH',
        body,
      });
      if (!result.ok) return { error: 'Failed to update board', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error updating board',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
