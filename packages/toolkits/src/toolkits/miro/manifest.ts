import { defineToolkit, defineTool } from '../../core/define.js';
import { MIRO_ICON } from './icon.js';
import { miroTools } from './tools/index.js';

export default defineToolkit({
  id: 'miro',
  displayName: 'Miro',
  shortDescription:
    'Read, create, and organize Miro whiteboards — boards, sticky notes, cards, shapes, frames, images, members, and tags.',
  category: 'Collaboration & Communication',
  icon: MIRO_ICON,
  auth: {
    type: 'oauth2',
    tokenField: 'miroToken',
    provider: {
      slug: 'miro',
      env: { clientId: 'MIRO_CLIENT_ID', clientSecret: 'MIRO_CLIENT_SECRET' },
      authorizeUrl: 'https://miro.com/oauth/authorize',
      tokenUrl: 'https://api.miro.com/v1/oauth/token',
      scopes: ['boards:read', 'boards:write'],
      exchangeStyle: 'form',
      extraAuthParams: {},
      connectDescription:
        'Connect Miro to read and create boards, sticky notes, cards, and more. Create an app under Miro Profile settings > Apps & integrations, grant the boards:read and boards:write scopes, and register the callback URL shown here.',
      callbackPath: '/api/auth/miro/callback',
      stateCookie: 'miro_oauth_state',
    },
  },
  allowedHosts: ['api.miro.com'],
  tools: miroTools.map((entry) =>
    defineTool({
      name: entry.name,
      description: entry.description,
      tool: entry.tool,
      requiredAuth: entry.requiredAuth,
      scope: entry.scope,
      keywords: entry.keywords ?? [],
    }),
  ),
  meta: {
    since: '0.0.19',
    homepage: 'https://miro.com',
    docsUrl: 'https://developers.miro.com/docs/rest-api-reference-guide',
    apiDocsUrl: 'https://developers.miro.com/reference',
  },
});
