// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const createBoard = tool({
  description:
    'Creates a new Miro board with an optional description and optional team or project (space) placement. Returns the new board including its ID, which you need to add items.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    name: z.string().min(1).max(60).describe('Board name (1-60 characters)'),
    description: z.string().max(300).optional().describe('Board description (max 300 characters)'),
    teamId: z.string().optional().describe('Team ID where the board will be created'),
    projectId: z.string().optional().describe('Project/space ID where the board will be created'),
    policy: z
      .record(z.any())
      .optional()
      .describe(
        'Optional sharing/permissions policy, e.g. {"sharingPolicy":{"access":"private","teamAccess":"team_members_with_editing_rights"}}',
      ),
  }),
  execute: async ({ miroToken, name, description, teamId, projectId, policy }) => {
    try {
      const body = prune({ name, description, teamId, projectId, policy });
      const result = await miroRequest(miroToken, '/v2/boards', {
        method: 'POST',
        body,
      });
      if (!result.ok) return { error: 'Failed to create board', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error creating board',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
