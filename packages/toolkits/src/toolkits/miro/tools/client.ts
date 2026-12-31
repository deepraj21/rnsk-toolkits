// @ts-nocheck
/**
 * Miro REST API v2 client.
 *
 * Base URL: https://api.miro.com
 * Auth: `Authorization: Bearer <OAuth access token>` (oauth2 pattern).
 *
 * Lists paginate with `offset`/`limit` (boards, members, tags) or with a
 * `cursor` token (items): pass the `cursor` value from the previous response
 * to fetch the next page.
 *
 * Item creation bodies share the same shape: `data` (content), `style`,
 * `position` (x/y, board center = 0,0), `geometry` (width/height), and
 * `parent` (frame id).
 *
 * Never throws — always returns { ok, status, data } or { ok: false, error }.
 */
import { z } from 'zod';

export const MIRO_API_BASE = 'https://api.miro.com';

export const miroTokenField = z
  .string()
  .describe('Miro OAuth access token (injected by the host; sent as Bearer)');

export function buildQuery(params: Record<string, string | number | boolean | undefined>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    search.set(key, String(value));
  }
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}

/** Recursively drop undefined/null/'' values; returns undefined if nothing remains. */
export function prune(value: unknown): unknown {
  if (Array.isArray(value)) return value.length ? value : undefined;
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [key, nested] of Object.entries(value)) {
      const pruned = prune(nested);
      if (pruned !== undefined) out[key] = pruned;
    }
    return Object.keys(out).length ? out : undefined;
  }
  if (value === undefined || value === null || value === '') return undefined;
  return value;
}

export async function miroRequest(
  miroToken: string,
  path: string,
  options?: {
    method?: string;
    query?: Record<string, string | number | boolean | undefined>;
    body?: unknown;
  },
) {
  const token = String(miroToken ?? '').trim();
  if (!token) {
    return { ok: false as const, error: 'Miro access token is required. Connect Miro first.' };
  }

  const url = `${MIRO_API_BASE}${path}${buildQuery(options?.query ?? {})}`;
  const response = await fetch(url, {
    method: options?.method ?? 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      ...(options?.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
    },
    body: options?.body !== undefined ? JSON.stringify(options.body) : undefined,
  });

  if (!response.ok) {
    const details = await response.json().catch(() => ({}));
    return { ok: false as const, error: details, status: response.status };
  }

  if (response.status === 204) {
    return { ok: true as const, status: 204, data: { success: true } };
  }

  const data = await response.json().catch(() => ({}));
  return { ok: true as const, status: response.status, data };
}
