// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { auth0Request, failedResult, toAuth0Error } from './client.js';

const credField = z.string().optional().describe('Injected by system; do not provide');
const clientIdField = z
  .string()
  .describe('Application (client) id, e.g. a1B2c3D4e5F6g7H8i9J0k1L2m3N4o5P6');

export const auth0ListApplications = tool({
  description:
    'List applications (clients) registered in the Auth0 tenant: name, client_id, app_type, callbacks, and is_first_party. Use to find a client_id before getting, updating, or deleting an application.',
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
      .describe('Comma-separated fields to include or exclude, e.g. name,client_id,app_type'),
    includeFields: z
      .boolean()
      .optional()
      .describe('true = include listed fields, false = exclude them'),
    include_fields: z.boolean().optional().describe('Deprecated alias of includeFields'),
  }),
  execute: async ({
    auth0Credentials,
    page,
    perPage,
    includeTotals,
    fields,
    includeFields,
    include_fields,
  }) => {
    try {
      const result = await auth0Request(auth0Credentials, '/apps', {
        query: {
          page,
          per_page: perPage,
          include_totals: includeTotals,
          fields,
          include_fields: includeFields ?? include_fields,
        },
      });
      if (!result.ok) return failedResult('Failed to list applications', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error listing applications');
    }
  },
});

export const auth0GetApplication = tool({
  description:
    'Get one application (client) by id with its callbacks, allowed origins, grant types, app_type, and token lifetime settings.',
  inputSchema: z.object({
    auth0Credentials: credField,
    clientId: clientIdField,
  }),
  execute: async ({ auth0Credentials, clientId }) => {
    try {
      const result = await auth0Request(auth0Credentials, `/apps/${encodeURIComponent(clientId)}`);
      if (!result.ok) return failedResult('Failed to get application', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error getting application');
    }
  },
});

export const auth0CreateApplication = tool({
  description:
    'Create an application (client) in the Auth0 tenant. app_type decides the flow: "spa" and "regular_web" for web apps, "native" for mobile/desktop, "machine_to_machine" for services, "backend" for M2M with JWT grant. Returns the created client with client_id and client_secret.',
  inputSchema: z.object({
    auth0Credentials: credField,
    name: z.string().min(1).describe('Application name, e.g. "My Web App"'),
    appType: z
      .enum(['native', 'spa', 'regular_web', 'machine_to_machine', 'backend'])
      .describe('Application type: native, spa, regular_web, machine_to_machine, or backend'),
    callbacks: z
      .array(z.string())
      .optional()
      .describe('Allowed callback URLs, e.g. ["https://example.com/callback"]'),
    allowedLogoutUrls: z.array(z.string()).optional().describe('Allowed logout URLs'),
    allowedOrigins: z
      .array(z.string())
      .optional()
      .describe('Allowed CORS origins (API Authorization only), e.g. ["https://example.com"]'),
    webOrigins: z
      .array(z.string())
      .optional()
      .describe('Allowed web origins for the /userinfo endpoint'),
    grantTypes: z
      .array(z.string())
      .optional()
      .describe(
        'Allowed grant types, e.g. ["authorization_code","client_credentials","refresh_token"]',
      ),
    oidcConformant: z.boolean().optional().describe('Enable OIDC-conformant configuration'),
  }),
  execute: async ({
    auth0Credentials,
    name,
    appType,
    callbacks,
    allowedLogoutUrls,
    allowedOrigins,
    webOrigins,
    grantTypes,
    oidcConformant,
  }) => {
    try {
      const body: Record<string, unknown> = { name, app_type: appType };
      if (callbacks !== undefined) body.callbacks = callbacks;
      if (allowedLogoutUrls !== undefined) body.allowed_logout_urls = allowedLogoutUrls;
      if (allowedOrigins !== undefined) body.allowed_origins = allowedOrigins;
      if (webOrigins !== undefined) body.web_origins = webOrigins;
      if (grantTypes !== undefined) body.grant_types = grantTypes;
      if (oidcConformant !== undefined) body.oidc_conformant = oidcConformant;
      const result = await auth0Request(auth0Credentials, '/apps', { method: 'POST', body });
      if (!result.ok) return failedResult('Failed to create application', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error creating application');
    }
  },
});

export const auth0UpdateApplication = tool({
  description:
    'Update an application (PATCH /apps/{client_id}): rename it, change callbacks, allowed origins, grant types, or token settings. Send only the fields to change.',
  inputSchema: z.object({
    auth0Credentials: credField,
    clientId: clientIdField,
    name: z.string().min(1).optional().describe('New application name'),
    callbacks: z.array(z.string()).optional().describe('Replace the allowed callback URLs'),
    allowedLogoutUrls: z.array(z.string()).optional().describe('Replace the allowed logout URLs'),
    allowedOrigins: z.array(z.string()).optional().describe('Replace the allowed CORS origins'),
    webOrigins: z.array(z.string()).optional().describe('Replace the allowed web origins'),
    grantTypes: z.array(z.string()).optional().describe('Replace the allowed grant types'),
    oidcConformant: z.boolean().optional().describe('Enable OIDC-conformant configuration'),
  }),
  execute: async ({
    auth0Credentials,
    clientId,
    name,
    callbacks,
    allowedLogoutUrls,
    allowedOrigins,
    webOrigins,
    grantTypes,
    oidcConformant,
  }) => {
    try {
      const body: Record<string, unknown> = {};
      if (name !== undefined) body.name = name;
      if (callbacks !== undefined) body.callbacks = callbacks;
      if (allowedLogoutUrls !== undefined) body.allowed_logout_urls = allowedLogoutUrls;
      if (allowedOrigins !== undefined) body.allowed_origins = allowedOrigins;
      if (webOrigins !== undefined) body.web_origins = webOrigins;
      if (grantTypes !== undefined) body.grant_types = grantTypes;
      if (oidcConformant !== undefined) body.oidc_conformant = oidcConformant;
      if (Object.keys(body).length === 0) {
        return { error: 'Nothing to update', message: 'Provide at least one field to update.' };
      }
      const result = await auth0Request(auth0Credentials, `/apps/${encodeURIComponent(clientId)}`, {
        method: 'PATCH',
        body,
      });
      if (!result.ok) return failedResult('Failed to update application', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error updating application');
    }
  },
});

export const auth0DeleteApplication = tool({
  description:
    'Delete an application (client) from the Auth0 tenant. All its tokens and grants stop working immediately. This cannot be undone — confirm the client_id first.',
  inputSchema: z.object({
    auth0Credentials: credField,
    clientId: clientIdField,
  }),
  execute: async ({ auth0Credentials, clientId }) => {
    try {
      const result = await auth0Request(auth0Credentials, `/apps/${encodeURIComponent(clientId)}`, {
        method: 'DELETE',
      });
      if (!result.ok) return failedResult('Failed to delete application', result);
      return result.data ?? { deleted: true, clientId };
    } catch (error) {
      return toAuth0Error(error, 'Error deleting application');
    }
  },
});

export const auth0RegenerateClientSecret = tool({
  description:
    'Regenerate the client_secret of an application. The old secret stops working immediately — update every service that uses it right away. Returns the new client_secret.',
  inputSchema: z.object({
    auth0Credentials: credField,
    clientId: clientIdField,
  }),
  execute: async ({ auth0Credentials, clientId }) => {
    try {
      const result = await auth0Request(
        auth0Credentials,
        `/apps/${encodeURIComponent(clientId)}/regenerate-secret`,
        {
          method: 'POST',
          body: {},
        },
      );
      if (!result.ok) return failedResult('Failed to regenerate client secret', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error regenerating client secret');
    }
  },
});
