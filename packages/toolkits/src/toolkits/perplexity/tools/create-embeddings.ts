// @ts-nocheck
import { tool } from 'ai';
import { z } from 'zod';
import { MISSING_KEY_ERROR, pplxRequest, toPplxError } from './client.js';

export const perplexityCreateEmbeddings = tool({
  description:
    'Create embedding vectors for text with Perplexity embedding models (default pplx-embed-v2-context-0.6b) for semantic search, RAG, or clustering. Each embedding is returned as a base64-encoded string of signed int8 values — decode it before comparing vectors (cosine similarity for base64_int8, Hamming distance for base64_binary).',
  inputSchema: z.object({
    perplexityApiKey: z.string().optional().describe('Injected by system; do not provide'),
    input: z
      .union([
        z.string().min(1),
        z.array(z.union([z.string().min(1), z.array(z.string().min(1)), z.record(z.any())])).min(1),
      ])
      .describe(
        'Text(s) to embed: a single string, a flat array of strings (queries or whole documents), nested arrays of ordered chunks (one inner array per document), or image objects as base64 data URIs',
      ),
    model: z
      .string()
      .optional()
      .describe(
        'pplx-embed-v2-context-0.6b (default, 1024 dims, fast) or pplx-embed-v2-context-9b (best retrieval quality); older v1 models are also accepted',
      ),
    inputType: z
      .enum(['query', 'document'])
      .optional()
      .describe(
        '"query" for search text a user types, "document" for content you index (including chunks and images). Required for v2 models — when omitted on a v2 model it defaults to "query"; must be omitted for v1 models',
      ),
    encodingFormat: z
      .enum(['base64_int8', 'base64_binary'])
      .optional()
      .describe(
        'base64_int8 (default) = one signed byte per dimension; base64_binary = one packed bit per dimension',
      ),
  }),
  execute: async ({ perplexityApiKey, input, model, inputType, encodingFormat }) => {
    try {
      if (!perplexityApiKey) {
        return { error: MISSING_KEY_ERROR };
      }
      const effectiveModel = model ?? 'pplx-embed-v2-context-0.6b';
      const body: Record<string, unknown> = { model: effectiveModel, input };
      if (inputType !== undefined) {
        body.input_type = inputType;
      } else if (effectiveModel.includes('v2')) {
        body.input_type = 'query';
      }
      if (encodingFormat !== undefined) body.encoding_format = encodingFormat;
      return await pplxRequest(perplexityApiKey, 'POST', '/v1/embeddings', { body });
    } catch (error) {
      return toPplxError(error, 'Failed to create embeddings');
    }
  },
});
