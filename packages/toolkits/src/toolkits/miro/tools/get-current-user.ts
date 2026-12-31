// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { miroRequest, miroTokenField } from './client.js';

export const getCurrentUser = tool({
  description:
    'Returns the authenticated Miro user, their team, organization, and the scopes granted to the access token. Use to verify the connection or discover which permissions are available.',
  inputSchema: z.object({
    miroToken: miroTokenField,
  }),
  execute: async ({ miroToken }) => {
    try {
      const result = await miroRequest(miroToken, '/v1/oauth-token');
      if (!result.ok) return { error: 'Failed to get current user', details: result.error };
      return result.data;
    } catch (error) {
      return {
        error: 'Error getting current user',
        message: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  },
});
