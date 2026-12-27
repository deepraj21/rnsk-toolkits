// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { auth0Request, failedResult, toAuth0Error } from './client.js';

const credField = z.string().optional().describe('Injected by system; do not provide');
const connectionIdField = z
  .string()
  .describe('Connection id, e.g. con_K4b1m... (get it from auth0ListConnections)');

export const auth0ListConnections = tool({
  description:
    'List identity connections in the Auth0 tenant (database, social, enterprise): name, strategy, enabled_clients, and whether they are enabled for sign-up. Use to find a connection name for auth0CreateUser or a connection id for other connection tools.',
  inputSchema: z.object({
    auth0Credentials: credField,
    page: z.number().int().min(0).optional().describe('Page index, starting from 0'),
    perPage: z.number().int().min(1).max(100).optional().describe('Results per page (max 100)'),
    includeTotals: z
      .boolean()
      .optional()
      .describe('Return results in an object with a total count'),
    fields: z
      .string()
      .optional()
      .describe(
        'Comma-separated fields to include or exclude, e.g. id,name,strategy,enabled_clients',
      ),
    includeFields: z
      .boolean()
      .optional()
      .describe('true = include listed fields, false = exclude them'),
    strategy: z
      .string()
      .optional()
      .describe('Only connections of this strategy, e.g. auth0, google-oauth2, adfs, okta'),
    include_fields: z.boolean().optional().describe('Deprecated alias of includeFields'),
  }),
  execute: async ({
    auth0Credentials,
    page,
    perPage,
    includeTotals,
    fields,
    includeFields,
    strategy,
    include_fields,
  }) => {
    try {
      const result = await auth0Request(auth0Credentials, '/connections', {
        query: {
          page,
          per_page: perPage,
          include_totals: includeTotals,
          fields,
          include_fields: includeFields ?? include_fields,
          strategy,
        },
      });
      if (!result.ok) return failedResult('Failed to list connections', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error listing connections');
    }
  },
});

export const auth0GetConnection = tool({
  description:
    'Get one connection by id with its strategy, options (domain, client id, etc.), enabled_clients, and signup enabled flag.',
  inputSchema: z.object({
    auth0Credentials: credField,
    connectionId: connectionIdField,
  }),
  execute: async ({ auth0Credentials, connectionId }) => {
    try {
      const result = await auth0Request(
        auth0Credentials,
        `/connections/${encodeURIComponent(connectionId)}`,
      );
      if (!result.ok) return failedResult('Failed to get connection', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error getting connection');
    }
  },
});

export const auth0CreateConnection = tool({
  description:
    'Create an identity connection. strategy is required (e.g. "auth0" for a database, "google-oauth2" or "github" for social, "adfs"/"okta" for enterprise) and options carries strategy-specific settings such as domain, client_id, and client_secret. Returns the created connection with its id.',
  inputSchema: z.object({
    auth0Credentials: credField,
    name: z.string().min(1).describe('Connection name, e.g. "MyDatabase"'),
    strategy: z
      .string()
      .min(1)
      .describe('Connection strategy, e.g. auth0, google-oauth2, github, adfs, okta, email'),
    options: z
      .record(z.string(), z.any())
      .optional()
      .describe(
        'Strategy-specific options, e.g. { domain, client_id, client_secret } for enterprise connections',
      ),
    enabledClients: z
      .array(z.string())
      .optional()
      .describe('Client ids this connection should be enabled for'),
    isDomainConnection: z
      .boolean()
      .optional()
      .describe('Enable as a domain connection for Universal Login'),
  }),
  execute: async ({
    auth0Credentials,
    name,
    strategy,
    options,
    enabledClients,
    isDomainConnection,
  }) => {
    try {
      const body: Record<string, unknown> = { name, strategy };
      if (options !== undefined) body.options = options;
      if (enabledClients !== undefined) body.enabled_clients = enabledClients;
      if (isDomainConnection !== undefined) body.is_domain_connection = isDomainConnection;
      const result = await auth0Request(auth0Credentials, '/connections', { method: 'POST', body });
      if (!result.ok) return failedResult('Failed to create connection', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error creating connection');
    }
  },
});

export const auth0UpdateConnection = tool({
  description:
    'Update a connection (PATCH /connections/{id}): rename it, change strategy options, or change which applications (enabled_clients) can use it. Send only the fields to change.',
  inputSchema: z.object({
    auth0Credentials: credField,
    connectionId: connectionIdField,
    name: z.string().min(1).optional().describe('New connection name'),
    options: z
      .record(z.string(), z.any())
      .optional()
      .describe('Replace the strategy options (domain, client_id, etc.)'),
    enabledClients: z
      .array(z.string())
      .optional()
      .describe('Replace the list of client ids this connection is enabled for'),
    isDomainConnection: z
      .boolean()
      .optional()
      .describe('Enable as a domain connection for Universal Login'),
  }),
  execute: async ({
    auth0Credentials,
    connectionId,
    name,
    options,
    enabledClients,
    isDomainConnection,
  }) => {
    try {
      const body: Record<string, unknown> = {};
      if (name !== undefined) body.name = name;
      if (options !== undefined) body.options = options;
      if (enabledClients !== undefined) body.enabled_clients = enabledClients;
      if (isDomainConnection !== undefined) body.is_domain_connection = isDomainConnection;
      if (Object.keys(body).length === 0) {
        return { error: 'Nothing to update', message: 'Provide at least one field to update.' };
      }
      const result = await auth0Request(
        auth0Credentials,
        `/connections/${encodeURIComponent(connectionId)}`,
        {
          method: 'PATCH',
          body,
        },
      );
      if (!result.ok) return failedResult('Failed to update connection', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error updating connection');
    }
  },
});

export const auth0DeleteConnection = tool({
  description:
    'Delete a connection from the Auth0 tenant. Every user in that connection can no longer log in through it, and their identities in it are removed. This cannot be undone.',
  inputSchema: z.object({
    auth0Credentials: credField,
    connectionId: connectionIdField,
  }),
  execute: async ({ auth0Credentials, connectionId }) => {
    try {
      const result = await auth0Request(
        auth0Credentials,
        `/connections/${encodeURIComponent(connectionId)}`,
        {
          method: 'DELETE',
        },
      );
      if (!result.ok) return failedResult('Failed to delete connection', result);
      return result.data ?? { deleted: true, connectionId };
    } catch (error) {
      return toAuth0Error(error, 'Error deleting connection');
    }
  },
});
