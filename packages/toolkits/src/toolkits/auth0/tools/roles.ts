// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { auth0Request, failedResult, toAuth0Error } from './client.js';

const credField = z.string().optional().describe('Injected by system; do not provide');
const roleIdField = z.string().describe('Role id, e.g. rol_a4b8x9... (get it from auth0ListRoles)');

export const auth0ListRoles = tool({
  description:
    'List tenant roles (RBAC) with their names and descriptions. Use to find role ids before assigning them with auth0AssignRolesToUser or managing role permissions.',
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
      .describe('Comma-separated fields to include, e.g. id,name,description'),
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
      const result = await auth0Request(auth0Credentials, '/roles', {
        query: {
          page,
          per_page: perPage,
          include_totals: includeTotals,
          fields,
          include_fields: includeFields ?? include_fields,
        },
      });
      if (!result.ok) return failedResult('Failed to list roles', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error listing roles');
    }
  },
});

export const auth0GetRole = tool({
  description: 'Get one tenant role by id with its name, description, and permissions.',
  inputSchema: z.object({
    auth0Credentials: credField,
    roleId: roleIdField,
  }),
  execute: async ({ auth0Credentials, roleId }) => {
    try {
      const result = await auth0Request(auth0Credentials, `/roles/${encodeURIComponent(roleId)}`);
      if (!result.ok) return failedResult('Failed to get role', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error getting role');
    }
  },
});

export const auth0CreateRole = tool({
  description:
    'Create a tenant role (RBAC). Give it a name, optional description, and optionally a permissions array of { permission, identifier } objects. Returns the created role with its id.',
  inputSchema: z.object({
    auth0Credentials: credField,
    name: z.string().min(1).describe('Role name, e.g. "Support Agent"'),
    description: z.string().optional().describe('Role description'),
    permissions: z
      .array(
        z.object({
          permission: z.string().min(1).describe('Permission name, e.g. "read:tickets"'),
          identifier: z.string().min(1).describe('API identifier, e.g. "https://my-api.com"'),
        }),
      )
      .optional()
      .describe('Permissions to grant with this role'),
  }),
  execute: async ({ auth0Credentials, name, description, permissions }) => {
    try {
      const body: Record<string, unknown> = { name };
      if (description !== undefined) body.description = description;
      if (permissions !== undefined) body.permissions = permissions;
      const result = await auth0Request(auth0Credentials, '/roles', { method: 'POST', body });
      if (!result.ok) return failedResult('Failed to create role', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error creating role');
    }
  },
});

export const auth0UpdateRole = tool({
  description:
    'Update a tenant role (PATCH /roles/{id}): rename it or change its description. Permissions are managed separately through the role permissions endpoints.',
  inputSchema: z.object({
    auth0Credentials: credField,
    roleId: roleIdField,
    name: z.string().min(1).optional().describe('New role name'),
    description: z.string().optional().describe('New role description'),
  }),
  execute: async ({ auth0Credentials, roleId, name, description }) => {
    try {
      const body: Record<string, unknown> = {};
      if (name !== undefined) body.name = name;
      if (description !== undefined) body.description = description;
      if (Object.keys(body).length === 0) {
        return { error: 'Nothing to update', message: 'Provide name or description.' };
      }
      const result = await auth0Request(auth0Credentials, `/roles/${encodeURIComponent(roleId)}`, {
        method: 'PATCH',
        body,
      });
      if (!result.ok) return failedResult('Failed to update role', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error updating role');
    }
  },
});

export const auth0DeleteRole = tool({
  description:
    'Delete a tenant role. Users keep their other roles, but this role and its permissions are removed from their assignments. This cannot be undone.',
  inputSchema: z.object({
    auth0Credentials: credField,
    roleId: roleIdField,
  }),
  execute: async ({ auth0Credentials, roleId }) => {
    try {
      const result = await auth0Request(auth0Credentials, `/roles/${encodeURIComponent(roleId)}`, {
        method: 'DELETE',
      });
      if (!result.ok) return failedResult('Failed to delete role', result);
      return result.data ?? { deleted: true, roleId };
    } catch (error) {
      return toAuth0Error(error, 'Error deleting role');
    }
  },
});
