// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityFetchPageContent = tool({
  description:
    'Fetch full page content for URLs you already have as Markdown via the Perplexity Context API, plus page metadata (title, language, publication dates). Use to read article or documentation content after finding URLs with perplexitySearchWeb. Returns one result per URL in request order with a status field — only results with status.type "ok" contain markdown.',
  inputSchema: z.object({
    perplexityApiKey: z.string().optional().describe('Injected by system; do not provide'),
    urls: z
      .array(z.string().url())
      .min(1)
      .describe('Public HTTP(S) URLs to fetch; one result per URL, in request order'),
  }),
  execute: async ({ perplexityApiKey, urls }) => {
    try {
      if (!perplexityApiKey) {
        return { error: MISSING_KEY_ERROR };
      }
      return await pplxRequest(perplexityApiKey, 'POST', '/v1/context', {
        body: { urls },
      });
    } catch (error) {
      return toPplxError(error, 'Failed to fetch page content');
    }
  },
});
