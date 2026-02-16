/**
 * Runtime config for API: single source of truth for mode, base URL, and prefix.
 * Used by api.ts and Diagnostics.
 */

export type ApiMode = 'dev-proxy' | 'env' | 'missing';

const raw = (import.meta.env.VITE_API_URL ?? '').toString().trim().replace(/\/$/, '');
const isDev = import.meta.env.DEV;

/**
 * - "dev-proxy": development, no VITE_API_URL → use relative /api (Vite proxy).
 * - "env": VITE_API_URL set → use absolute base URL.
 * - "missing": production build without VITE_API_URL → API calls will throw.
 */
export function getApiMode(): ApiMode {
  if (raw) return 'env';
  if (isDev) return 'dev-proxy';
  return 'missing';
}

/**
 * Normalized base URL (trimmed, no trailing slash), or null when using dev-proxy or missing.
 */
export function getApiBaseUrl(): string | null {
  if (raw) return raw;
  return null;
}

/**
 * API path prefix; always "/api".
 */
export function getApiPrefix(): string {
  return '/api';
}

declare const __APP_VERSION__: string;
declare const __CAPACITOR_BUILD__: string;

/** App version from root package.json (injected at build time). */
export const APP_VERSION: string = typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '0.0.0';

/** True when built with CAPACITOR=1 (e.g. for iOS/Android). */
export const IS_CAPACITOR_BUILD: boolean = __CAPACITOR_BUILD__ === 'true';
