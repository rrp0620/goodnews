/**
 * Server config from env. Safe production defaults.
 */
const DEFAULT_RATE_WINDOW_MS = 15 * 60 * 1000; // 15 min
const DEFAULT_RATE_MAX = 200;

function envInt(name, defaultVal) {
  const v = process.env[name];
  if (v === undefined || v === '') return defaultVal;
  const n = parseInt(v, 10);
  return Number.isFinite(n) ? n : defaultVal;
}

function envList(name) {
  const v = process.env[name];
  if (!v || typeof v !== 'string') return [];
  return v.split(',').map((s) => s.trim()).filter(Boolean);
}

module.exports = {
  PORT: envInt('PORT', 3001),
  NODE_ENV: process.env.NODE_ENV || 'development',
  CORS_ORIGINS: envList('CORS_ORIGINS'),
  RATE_LIMIT_WINDOW_MS: envInt('RATE_LIMIT_WINDOW_MS', DEFAULT_RATE_WINDOW_MS),
  RATE_LIMIT_MAX: envInt('RATE_LIMIT_MAX', DEFAULT_RATE_MAX),
  HOST: '0.0.0.0',
};
