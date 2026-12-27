// @ts-nocheck
// Auth0 Management API v2 — https://auth0.com/docs/api/management/v2
// Base: https://{domain}/api/v2
// Auth: Authorization: Bearer {accessToken}

export interface Auth0Credentials {
  domain: string;
  accessToken: string;
}

export interface Auth0Response {
  ok: boolean;
  status: number;
  data: unknown;
  headers: Record<string, string>;
}

export const AUTH0_CONNECT_ERROR =
  'Auth0 credentials are required. Connect Auth0 with JSON {"domain":"your-tenant.auth0.com","accessToken":"..."} — create the Management API token under Applications > APIs > Auth0 Management API > Machine to Machine Applications.';

export function parseAuth0Credentials(auth0Credentials: string | undefined): Auth0Credentials {
  if (!auth0Credentials) {
    throw new Error(AUTH0_CONNECT_ERROR);
  }
  let parsed: Partial<Auth0Credentials>;
  try {
    parsed = JSON.parse(auth0Credentials);
  } catch {
    throw new Error(
      'Auth0 credentials must be valid JSON like {"domain":"your-tenant.auth0.com","accessToken":"eyJ..."}',
    );
  }
  if (!parsed.domain || !parsed.accessToken) {
    throw new Error('Auth0 credentials must include domain and accessToken');
  }
  return {
    domain: String(parsed.domain).trim(),
    accessToken: String(parsed.accessToken).trim(),
  };
}

export function auth0ApiBase(credentials: Auth0Credentials): string {
  let host = credentials.domain.replace(/\/+$/, '');
  if (!/^https?:\/\//i.test(host)) {
    host = `https://${host}`;
  }
  host = host.replace(/\/+$/, '').replace(/\/api\/v2\/?$/i, '');
  return `${host}/api/v2`;
}

function appendQuery(url: URL, query?: Record<string, unknown>) {
  if (!query) return;
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) continue;
    url.searchParams.set(key, String(value));
  }
}

export async function auth0Request(
  auth0Credentials: string | undefined,
  path: string,
  options?: {
    method?: string;
    query?: Record<string, unknown>;
    body?: unknown;
  },
): Promise<Auth0Response> {
  let credentials: Auth0Credentials;
  try {
    credentials = parseAuth0Credentials(auth0Credentials);
  } catch (error) {
    return {
      ok: false,
      status: 401,
      data: { error: error instanceof Error ? error.message : AUTH0_CONNECT_ERROR },
      headers: {},
    };
  }

  const url = new URL(`${auth0ApiBase(credentials)}${path.startsWith('/') ? path : `/${path}`}`);
  appendQuery(url, options?.query);

  const headers: Record<string, string> = {
    Accept: 'application/json',
    Authorization: `Bearer ${credentials.accessToken}`,
  };
  const fetchOptions: RequestInit = { method: options?.method ?? 'GET', headers };
  if (options?.body !== undefined) {
    fetchOptions.body = JSON.stringify(options.body);
    headers['Content-Type'] = 'application/json';
  }

  try {
    const response = await fetch(url.toString(), fetchOptions);
    const raw = await response.text();
    let data: unknown = null;
    if (raw) {
      try {
        data = JSON.parse(raw);
      } catch {
        data = raw;
      }
    }
    return {
      ok: response.ok,
      status: response.status,
      data,
      headers: Object.fromEntries(response.headers.entries()),
    };
  } catch (error) {
    return {
      ok: false,
      status: 502,
      data: { error: error instanceof Error ? error.message : 'Auth0 request failed' },
      headers: {},
    };
  }
}

export function failedResult(action: string, result: Auth0Response) {
  return {
    error: action,
    statusCode: result.status,
    details: result.data,
  };
}

export function toAuth0Error(error: unknown, action: string) {
  return {
    error: action,
    message: error instanceof Error ? error.message : 'Unknown error',
  };
}
