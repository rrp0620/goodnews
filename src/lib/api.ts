/**
 * API client: builds URLs and fetches using runtime config.
 * Throws in "missing" mode instead of failing silently.
 */

import { getApiMode, getApiBaseUrl, getApiPrefix } from '../config/runtime';

const MISSING_MSG =
  'API base URL is not set. Set VITE_API_URL to your deployed backend root (HTTPS) before building for production or mobile.';

/**
 * Full URL for an API path. path should be like "/stories" or "stories" (no leading "/api").
 * - dev-proxy: returns "/api/stories" (relative, Vite proxy).
 * - env: returns "https://base/api/stories".
 * - missing: throws.
 */
export function apiUrl(path: string): string {
  const mode = getApiMode();
  if (mode === 'missing') throw new Error(MISSING_MSG);

  const prefix = getApiPrefix();
  const p = path.startsWith('/') ? path.slice(1) : path;
  const pathPart = `${prefix}/${p}`;

  if (mode === 'dev-proxy') return pathPart;

  const base = getApiBaseUrl();
  if (base == null) throw new Error(MISSING_MSG);
  return `${base}${pathPart}`;
}

/**
 * Fetch an API path. Throws in missing mode or on non-OK response (caller can catch).
 */
export async function apiFetch(path: string, init?: RequestInit): Promise<Response> {
  const url = apiUrl(path);
  return fetch(url, init);
}

/**
 * GET JSON from an API path. Throws in missing mode or on non-OK.
 */
export async function apiGetJson<T>(path: string): Promise<T> {
  const res = await apiFetch(path);
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`);
  return res.json() as Promise<T>;
}
