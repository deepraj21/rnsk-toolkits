// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { auth0Request, failedResult, toAuth0Error } from './client.js';

const credField = z.string().optional().describe('Injected by system; do not provide');
const userIdField = z
  .string()
  .describe('User id, e.g. auth0|61f2c3..., google-oauth2|123456789, username|jane');

export const auth0ListUsers = tool({
  description:
    'List or search users in the Auth0 tenant with Query String Syntax (q), offset pagination, and field selection. Use to find a user by email or metadata before getting, updating, or deleting them; extract user_id from the results for other user tools.',
  inputSchema: z.object({
    auth0Credentials: credField,
    q: z
      .string()
      .optional()
      .describe(
        'Query String Syntax search, e.g. email:"jane@example.com", user_metadata.plan:"pro", or logins_count:[1 TO 10]',
      ),
    page: z.number().int().min(0).optional().describe('Page index, starting from 0'),
    perPage: z.number().int().min(1).max(100).optional().describe('Results per page (max 100)'),
    includeTotals: z
      .boolean()
      .optional()
      .describe('Return results inside an object with a total count instead of a bare array'),
    sort: z
      .string()
      .optional()
      .describe('Sort field with order, e.g. created_at:-1 for newest first'),
    connection: z.string().optional().describe('Only users from this connection name'),
    fields: z
      .string()
      .optional()
      .describe('Comma-separated fields to include or exclude, e.g. user_id,email,created_at'),
    includeFields: z
      .boolean()
      .optional()
      .describe('true = include listed fields, false = exclude them'),
    searchEngine: z.string().optional().describe('Search engine version, e.g. v2 or v3'),
  }),
  execute: async ({
    auth0Credentials,
    q,
    page,
    perPage,
    includeTotals,
    sort,
    connection,
    fields,
    includeFields,
    searchEngine,
  }) => {
    try {
      const result = await auth0Request(auth0Credentials, '/users', {
        query: {
          q,
          page,
          per_page: perPage,
          include_totals: includeTotals,
          sort,
          connection,
          fields,
          include_fields: includeFields,
          search_engine: searchEngine,
        },
      });
      if (!result.ok) return failedResult('Failed to list users', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error listing users');
    }
  },
});

export const auth0GetUser = tool({
  description:
    'Get one Auth0 user by id, including email, identities, logins_count, last_login, user_metadata, and app_metadata.',
  inputSchema: z.object({
    auth0Credentials: credField,
    userId: userIdField,
  }),
  execute: async ({ auth0Credentials, userId }) => {
    try {
      const result = await auth0Request(auth0Credentials, `/users/${encodeURIComponent(userId)}`);
      if (!result.ok) return failedResult('Failed to get user', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error getting user');
    }
  },
});

export const auth0CreateUser = tool({
  description:
    'Create a user in a database or passwordless connection. connection and email/password are required for Username-Password-Authentication; social and enterprise users are created through their connection instead. Returns the created user with its user_id.',
  inputSchema: z.object({
    auth0Credentials: credField,
    connection: z
      .string()
      .min(1)
      .describe('Connection name, e.g. "Username-Password-Authentication"'),
    email: z.string().optional().describe('Email address (required for database connections)'),
    password: z.string().optional().describe('Password (required for database connections)'),
    emailVerified: z
      .boolean()
      .optional()
      .describe('Mark the email as verified (sets email_verified)'),
    name: z.string().optional().describe('Full name'),
    givenName: z.string().optional().describe('First name (given_name)'),
    familyName: z.string().optional().describe('Last name (family_name)'),
    nickname: z.string().optional().describe('Nickname'),
    picture: z.string().optional().describe('Avatar URL'),
    userMetadata: z
      .record(z.string(), z.any())
      .optional()
      .describe('Custom user metadata (user_metadata) — free-form key/value data'),
    appMetadata: z
      .record(z.string(), z.any())
      .optional()
      .describe(
        'App-owned metadata (app_metadata) — free-form key/value data, only writable by clients with the right scope',
      ),
  }),
  execute: async ({
    auth0Credentials,
    connection,
    email,
    password,
    emailVerified,
    name,
    givenName,
    familyName,
    nickname,
    picture,
    userMetadata,
    appMetadata,
  }) => {
    try {
      const body: Record<string, unknown> = { connection };
      if (email !== undefined) body.email = email;
      if (password !== undefined) body.password = password;
      if (emailVerified !== undefined) body.email_verified = emailVerified;
      if (name !== undefined) body.name = name;
      if (givenName !== undefined) body.given_name = givenName;
      if (familyName !== undefined) body.family_name = familyName;
      if (nickname !== undefined) body.nickname = nickname;
      if (picture !== undefined) body.picture = picture;
      if (userMetadata !== undefined) body.user_metadata = userMetadata;
      if (appMetadata !== undefined) body.app_metadata = appMetadata;
      const result = await auth0Request(auth0Credentials, '/users', {
        method: 'POST',
        body,
      });
      if (!result.ok) return failedResult('Failed to create user', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error creating user');
    }
  },
});

export const auth0UpdateUser = tool({
  description:
    'Update an Auth0 user (PATCH /users/{id}): block or unblock, verify email, change password or profile fields, and merge new keys into user_metadata/app_metadata (top-level keys merge with existing values). Send connection alongside email, password, or username changes.',
  inputSchema: z.object({
    auth0Credentials: credField,
    userId: userIdField,
    connection: z
      .string()
      .optional()
      .describe(
        'Connection name — required when updating email, password, username, or email_verified',
      ),
    email: z.string().optional().describe('New email address'),
    password: z.string().optional().describe('New password'),
    emailVerified: z.boolean().optional().describe('Set email_verified'),
    blocked: z
      .boolean()
      .optional()
      .describe('Block (true) or unblock (false) the user from logging in'),
    name: z.string().optional().describe('Full name'),
    givenName: z.string().optional().describe('First name (given_name)'),
    familyName: z.string().optional().describe('Last name (family_name)'),
    nickname: z.string().optional().describe('Nickname'),
    picture: z.string().optional().describe('Avatar URL'),
    userMetadata: z
      .record(z.string(), z.any())
      .optional()
      .describe('Keys to merge into user_metadata'),
    appMetadata: z
      .record(z.string(), z.any())
      .optional()
      .describe('Keys to merge into app_metadata'),
  }),
  execute: async ({
    auth0Credentials,
    userId,
    connection,
    email,
    password,
    emailVerified,
    blocked,
    name,
    givenName,
    familyName,
    nickname,
    picture,
    userMetadata,
    appMetadata,
  }) => {
    try {
      const body: Record<string, unknown> = {};
      if (connection !== undefined) body.connection = connection;
      if (email !== undefined) body.email = email;
      if (password !== undefined) body.password = password;
      if (emailVerified !== undefined) body.email_verified = emailVerified;
      if (blocked !== undefined) body.blocked = blocked;
      if (name !== undefined) body.name = name;
      if (givenName !== undefined) body.given_name = givenName;
      if (familyName !== undefined) body.family_name = familyName;
      if (nickname !== undefined) body.nickname = nickname;
      if (picture !== undefined) body.picture = picture;
      if (userMetadata !== undefined) body.user_metadata = userMetadata;
      if (appMetadata !== undefined) body.app_metadata = appMetadata;
      if (Object.keys(body).length === 0) {
        return { error: 'Nothing to update', message: 'Provide at least one field to update.' };
      }
      const result = await auth0Request(auth0Credentials, `/users/${encodeURIComponent(userId)}`, {
        method: 'PATCH',
        body,
      });
      if (!result.ok) return failedResult('Failed to update user', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error updating user');
    }
  },
});

export const auth0DeleteUser = tool({
  description:
    'Permanently delete an Auth0 user and all associated identities, refresh tokens, and other data. This cannot be undone. Use auth0UpdateUser with blocked=true to only disable access.',
  inputSchema: z.object({
    auth0Credentials: credField,
    userId: userIdField,
  }),
  execute: async ({ auth0Credentials, userId }) => {
    try {
      const result = await auth0Request(auth0Credentials, `/users/${encodeURIComponent(userId)}`, {
        method: 'DELETE',
      });
      if (!result.ok) return failedResult('Failed to delete user', result);
      return result.data ?? { deleted: true, userId };
    } catch (error) {
      return toAuth0Error(error, 'Error deleting user');
    }
  },
});

export const auth0GetUserRoles = tool({
  description:
    'List the tenant roles assigned to one user (RBAC). Use with auth0AssignRolesToUser and auth0RemoveRolesFromUser to manage a user’s permissions.',
  inputSchema: z.object({
    auth0Credentials: credField,
    userId: userIdField,
    page: z.number().int().min(0).optional().describe('Page index, starting from 0'),
    perPage: z.number().int().min(1).max(100).optional().describe('Results per page (max 100)'),
    includeTotals: z
      .boolean()
      .optional()
      .describe('Return an object with a total count instead of a bare array'),
  }),
  execute: async ({ auth0Credentials, userId, page, perPage, includeTotals }) => {
    try {
      const result = await auth0Request(
        auth0Credentials,
        `/users/${encodeURIComponent(userId)}/roles`,
        {
          query: { page, per_page: perPage, include_totals: includeTotals },
        },
      );
      if (!result.ok) return failedResult('Failed to get user roles', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error getting user roles');
    }
  },
});

export const auth0AssignRolesToUser = tool({
  description:
    'Assign tenant roles to a user (POST /users/{id}/roles). Role ids look like rol_a4b8x9... — get them from auth0ListRoles. Assigning the same role twice is a no-op.',
  inputSchema: z.object({
    auth0Credentials: credField,
    userId: userIdField,
    roleIds: z
      .array(z.string().min(1))
      .min(1)
      .describe('Role ids to assign, e.g. ["rol_a4b8x9..."]'),
  }),
  execute: async ({ auth0Credentials, userId, roleIds }) => {
    try {
      const result = await auth0Request(
        auth0Credentials,
        `/users/${encodeURIComponent(userId)}/roles`,
        {
          method: 'POST',
          body: { roles: roleIds.map((id) => ({ id })) },
        },
      );
      if (!result.ok) return failedResult('Failed to assign roles to user', result);
      return result.data;
    } catch (error) {
      return toAuth0Error(error, 'Error assigning roles to user');
    }
  },
});

export const auth0RemoveRolesFromUser = tool({
  description:
    'Remove tenant roles from a user (DELETE /users/{id}/roles), revoking the permissions those roles granted. The roles are deleted from the assignment, not from the tenant.',
  inputSchema: z.object({
    auth0Credentials: credField,
    userId: userIdField,
    roleIds: z
      .array(z.string().min(1))
      .min(1)
      .describe('Role ids to remove, e.g. ["rol_a4b8x9..."]'),
  }),
  execute: async ({ auth0Credentials, userId, roleIds }) => {
    try {
      const result = await auth0Request(
        auth0Credentials,
        `/users/${encodeURIComponent(userId)}/roles`,
        {
          method: 'DELETE',
          body: { roles: roleIds.map((id) => ({ id })) },
        },
      );
      if (!result.ok) return failedResult('Failed to remove roles from user', result);
      return result.data ?? { removed: roleIds };
    } catch (error) {
      return toAuth0Error(error, 'Error removing roles from user');
    }
  },
});
