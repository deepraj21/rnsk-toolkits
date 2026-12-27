import { defineToolkit, defineTool } from '../../core/define.js';
import { inferToolScope } from '../../core/scope.js';
import { AUTH0_ICON } from './icon.js';
import { auth0Tools } from './tools/index.js';

export default defineToolkit({
  id: 'auth0',
  displayName: 'Auth0',
  shortDescription:
    'Auth0 identity management: users, roles, applications, connections, organizations, and system log search.',
  category: 'Developer Tools & DevOps',
  icon: AUTH0_ICON,
  auth: {
    type: 'service_account',
    tokenField: 'auth0Credentials',
    provider: {
      fields: ['domain', 'accessToken'],
      connectDescription:
        'Connect Auth0 with your tenant domain (e.g. your-tenant.auth0.com) and a Management API access token. Create the token in Dashboard > Applications > APIs > Auth0 Management API > Machine to Machine Applications, granting the scopes you need (read:users, update:users, read:client_applications, etc.). Credentials are JSON: {"domain":"your-tenant.auth0.com","accessToken":"eyJ..."}. Requests use Authorization: Bearer <token> against https://{domain}/api/v2.',
    },
  },
  allowedHosts: ['auth0.com'],
  tools: auth0Tools.map((entry) =>
    defineTool({
      name: entry.name,
      description: entry.description,
      tool: entry.tool,
      requiredAuth: entry.requiredAuth,
      scope: (entry as any).scope ?? inferToolScope(entry.name),
      keywords: (entry as { keywords?: string[] }).keywords ?? [],
    }),
  ),
  meta: {
    since: '0.0.19',
    homepage: 'https://auth0.com',
    docsUrl: 'https://auth0.com/docs/api/management/v2',
    apiDocsUrl: 'https://auth0.com/docs/api/management/v2',
  },
});
