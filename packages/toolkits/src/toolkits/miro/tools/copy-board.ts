// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField, prune } from './client.js';

export const copyBoard = tool({
  description:
    'Copies an existing Miro board into a new board, optionally renaming it and overriding its description, team/project placement, or policy. Use to duplicate a template board.',
  inputSchema: z.object({
    miroToken: miroTokenField,
    copyFrom: z.string().describe('ID of the board to copy'),
    name: z.string().min(1).max(60).optional().describe('Name for the new copied board'),
    description: z.string().max(300).optional().describe('Description for the new board'),
    teamId: z.string().optional().describe('Team ID where the copy will be placed'),
    projectId: z.string().optional().describe('Project/space ID where the copy will be placed'),
    policy: z.record(z.any()).optional().describe('Policy object for the new board'),
  }),
  execute: async ({ miroToken, copyFrom, name, description, teamId, projectId, policy }) => {
    try {
      const body = prune({ name, description, teamId, projectId, policy });
      const result = await miroRequest(miroToken, '/v2/boards', {
        method: 'PUT',
        query: { copy_from: copyFrom },
        body,
      });
      if (!result.ok) return { error: 'Failed to copy board', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error copying board',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
