// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { auth0Request, failedResult, toAuth0Error } from './client.js';

const credField = z.string().optional().describe('Injected by system; do not provide');
const orgIdField = z
  .string()
  .describe(
    'Organization id, e.g. org_01M7AEC2JDKJECVTX0VZRJXPBT (get it from auth0ListOrganizations)',
  );

export const auth0ListOrganizations = tool({
  description:
    'List organizations (B2B tenants) in Auth0 with their names, display names, and branding. Use to find an org id before getting details, adding members, or checking membership.',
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
      .describe('Comma-separated fields to include, e.g. id,name,display_name'),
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
      const result = await auth0Request(auth0Credentials, '/organizations', {
        query: {
          page,
          per_page: perPage,
          include_totals: includeTotals,
          fields,
          include_fields: includeFields ?? include_fields,
        },
      });
      if (!result.ok) return failedResult('Failed to list organizations', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error listing organizations');
    }
  },
});

export const auth0GetOrganization = tool({
  description: 'Get one organization by id with its branding, metadata, and enabled connections.',
  inputSchema: z.object({
    auth0Credentials: credField,
    orgId: orgIdField,
  }),
  execute: async ({ auth0Credentials, orgId }) => {
    try {
      const result = await auth0Request(
        auth0Credentials,
        `/organizations/${encodeURIComponent(orgId)}`,
      );
      if (!result.ok) return failedResult('Failed to get organization', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error getting organization');
    }
  },
});

export const auth0CreateOrganization = tool({
  description:
    'Create an organization (B2B tenant). name is the unique identifier-like name; display_name is what users see. Optionally set branding (logo/color) and metadata. Returns the created organization with its id.',
  inputSchema: z.object({
    auth0Credentials: credField,
    name: z
      .string()
      .min(1)
      .describe('Unique organization name, e.g. "acme-corp" (used in org_id and tokens)'),
    displayName: z.string().optional().describe('Human-readable display name, e.g. "Acme Corp"'),
    branding: z
      .object({
        logo_url: z.string().optional().describe('Logo URL'),
        color: z.string().optional().describe('Primary color, e.g. "#000000"'),
      })
      .optional()
      .describe('Branding shown in Universal Login for this organization'),
    metadata: z
      .record(z.string(), z.any())
      .optional()
      .describe('Custom org metadata (key/value strings)'),
  }),
  execute: async ({ auth0Credentials, name, displayName, branding, metadata }) => {
    try {
      const body: Record<string, unknown> = { name };
      if (displayName !== undefined) body.display_name = displayName;
      if (branding !== undefined) body.branding = branding;
      if (metadata !== undefined) body.metadata = metadata;
      const result = await auth0Request(auth0Credentials, '/organizations', {
        method: 'POST',
        body,
      });
      if (!result.ok) return failedResult('Failed to create organization', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error creating organization');
    }
  },
});

export const auth0ListOrganizationMembers = tool({
  description:
    'List the members of an organization with their user ids and identities. Use to check who belongs to an org before adding or removing members. Paginate with from/take (checkpoint pagination).',
  inputSchema: z.object({
    auth0Credentials: credField,
    orgId: orgIdField,
    from: z
      .string()
      .optional()
      .describe('Checkpoint: id of the last member from the previous page'),
    take: z
      .number()
      .int()
      .min(1)
      .max(50)
      .optional()
      .describe('Members to return, 1-50 (default 50)'),
    includeTotals: z
      .boolean()
      .optional()
      .describe('Return results in an object with a total count'),
  }),
  execute: async ({ auth0Credentials, orgId, from, take, includeTotals }) => {
    try {
      const result = await auth0Request(
        auth0Credentials,
        `/organizations/${encodeURIComponent(orgId)}/members`,
        {
          query: { from, take, include_totals: includeTotals },
        },
      );
      if (!result.ok) return failedResult('Failed to list organization members', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error listing organization members');
    }
  },
});

export const auth0AddOrganizationMembers = tool({
  description:
    'Add members to an organization. Each member needs user_id (e.g. "auth0|61f2c3...") and an identity object { connection, provider, user_id } describing which identity to link. Users must already exist — create them first with auth0CreateUser. Returns the members added.',
  inputSchema: z.object({
    auth0Credentials: credField,
    orgId: orgIdField,
    members: z
      .array(
        z.object({
          userId: z.string().min(1).describe('User id, e.g. "auth0|61f2c3..."'),
          connection: z
            .string()
            .min(1)
            .describe('Connection name, e.g. "Username-Password-Authentication"'),
          provider: z
            .string()
            .optional()
            .describe('Identity provider, e.g. "auth0"; defaults to the connection strategy'),
        }),
      )
      .min(1)
      .describe('Members to add, each with userId and connection'),
  }),
  execute: async ({ auth0Credentials, orgId, members }) => {
    try {
      const body = {
        members: members.map((m) => ({
          user_id: m.userId,
          identity: {
            connection: m.connection,
            provider: m.provider ?? 'auth0',
            user_id: m.userId,
          },
        })),
      };
      const result = await auth0Request(
        auth0Credentials,
        `/organizations/${encodeURIComponent(orgId)}/members`,
        {
          method: 'POST',
          body,
        },
      );
      if (!result.ok) return failedResult('Failed to add organization members', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error adding organization members');
    }
  },
});
