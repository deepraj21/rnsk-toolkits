import { defineToolkit, defineTool } from '../../core/define.js';
import { inferToolScope } from '../../core/scope.js';
import { PERPLEXITY_ICON } from './icon.js';
import { perplexityTools } from './tools/index.js';

export default defineToolkit({
  id: 'perplexity',
  displayName: 'Perplexity',
  shortDescription:
    'AI answers with citations, ranked web search, page fetching, embeddings, and scheduled monitors.',
  category: 'AI & Machine Learning',
  icon: PERPLEXITY_ICON,
  auth: {
    type: 'api_key',
    tokenField: 'perplexityApiKey',
    provider: {
      in: 'header',
      name: 'Authorization',
      prefix: 'Bearer',
      connectDescription:
        'Connect Perplexity with an API key. Create one in the API Console at console.perplexity.ai (Project > Keys). Every request sends it as Authorization: Bearer <key> to api.perplexity.ai; one key covers the Agent, Search, Context, Decisions, Embeddings, and Monitor APIs.',
    },
  },
  allowedHosts: ['api.perplexity.ai'],
  tools: perplexityTools.map((entry) =>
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
    homepage: 'https://www.perplexity.ai',
    docsUrl: 'https://docs.perplexity.ai/',
    apiDocsUrl: 'https://docs.perplexity.ai/docs/getting-started/overview',
  },
});
