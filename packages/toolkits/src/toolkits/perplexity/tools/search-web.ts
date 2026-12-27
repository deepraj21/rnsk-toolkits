// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexitySearchWeb = tool({
  description:
    'Search the web with the Perplexity Search API and get ranked results — title, URL, relevant page text, and dates — with no generated answer. Use when you need fresh sources, URLs, or page excerpts for your own pipeline or another model; for a written answer with citations use perplexityAnswerQuestion instead.',
  inputSchema: z.object({
    perplexityApiKey: z.string().optional().describe('Injected by system; do not provide'),
    query: z
      .union([z.string().min(1), z.array(z.string().min(1)).min(1).max(5)])
      .describe(
        'One search query, or 1-5 queries to cover several angles of a topic in a single request (maxResults applies to the combined list)',
      ),
    maxResults: z
      .number()
      .min(1)
      .max(20)
      .optional()
      .describe(
        'Maximum results across all queries, 1-20 (default 10). searchType "people" allows up to 50',
      ),
    searchType: z
      .enum(['web', 'fast', 'people'])
      .optional()
      .describe('web = general search, fast = lower latency, people = people search'),
    searchLanguageFilter: z
      .array(z.string().length(2))
      .max(20)
      .optional()
      .describe('ISO 639-1 language codes (e.g. en, fr) — keep only results in those languages'),
    searchDomainFilter: z
      .array(z.string().max(253))
      .max(200)
      .optional()
      .describe('Domains or URLs to include; prefix an entry with - to exclude it'),
    searchRecencyFilter: z
      .enum(['hour', 'day', 'week', 'month', 'year'])
      .optional()
      .describe(
        'Only pages published within this period; cannot be combined with the date range filters',
      ),
    searchAfterDateFilter: z
      .string()
      .optional()
      .describe('Only pages published on or after this date (MM/DD/YYYY)'),
    searchBeforeDateFilter: z
      .string()
      .optional()
      .describe('Only pages published before this date (MM/DD/YYYY)'),
    lastUpdatedAfterFilter: z
      .string()
      .optional()
      .describe('Only pages last updated on or after this date (MM/DD/YYYY)'),
    lastUpdatedBeforeFilter: z
      .string()
      .optional()
      .describe('Only pages last updated before this date (MM/DD/YYYY)'),
    country: z
      .string()
      .length(2)
      .optional()
      .describe('ISO 3166-1 alpha-2 country code (e.g. US) for country-relevant results'),
    maxTokensPerPage: z
      .number()
      .min(1)
      .max(1000000)
      .optional()
      .describe('Cap on page-text tokens in each snippet to get shorter excerpts'),
  }),
  execute: async ({
    perplexityApiKey,
    query,
    maxResults,
    searchType,
    maxTokensPerPage,
    searchLanguageFilter,
    searchDomainFilter,
    searchRecencyFilter,
    searchAfterDateFilter,
    searchBeforeDateFilter,
    lastUpdatedAfterFilter,
    lastUpdatedBeforeFilter,
    country,
  }) => {
    try {
      if (!perplexityApiKey) {
        return { error: MISSING_KEY_ERROR };
      }
      const body: Record<string, unknown> = { query };
      if (maxResults !== undefined) body.max_results = maxResults;
      if (searchType !== undefined) body.search_type = searchType;
      if (maxTokensPerPage !== undefined) body.max_tokens_per_page = maxTokensPerPage;
      if (searchLanguageFilter !== undefined) body.search_language_filter = searchLanguageFilter;
      if (searchDomainFilter !== undefined) body.search_domain_filter = searchDomainFilter;
      if (searchRecencyFilter !== undefined) body.search_recency_filter = searchRecencyFilter;
      if (searchAfterDateFilter !== undefined)
        body.search_after_date_filter = searchAfterDateFilter;
      if (searchBeforeDateFilter !== undefined)
        body.search_before_date_filter = searchBeforeDateFilter;
      if (lastUpdatedAfterFilter !== undefined)
        body.last_updated_after_filter = lastUpdatedAfterFilter;
      if (lastUpdatedBeforeFilter !== undefined)
        body.last_updated_before_filter = lastUpdatedBeforeFilter;
      if (country !== undefined) body.country = country;
      return await pplxRequest(perplexityApiKey, 'POST', '/search', { body });
    } catch (error) {
      return toPplxError(error, 'Failed to search the web');
    }
  },
});
