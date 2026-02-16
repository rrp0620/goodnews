const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const { SAMPLE_STORIES } = require('./sampleStories');
const config = require('./config');
const { version } = require('./package.json');

// CORS: built-in allowlist + CORS_ORIGINS; allow requests with no Origin (curl, server-to-server)
const builtinOrigins = [
  'capacitor://localhost',
  'ionic://localhost',
  'http://localhost:5173',
];
const allowedOrigins = [...new Set([...builtinOrigins, ...config.CORS_ORIGINS])];

const corsOptions = {
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    callback(null, false);
  },
  optionsSuccessStatus: 200,
  credentials: false,
};

const app = express();

app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
}));
app.use(cors(corsOptions));
app.use(express.json());

// Request logger: method, path, status, ms
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`${req.method} ${req.path} ${res.statusCode} ${ms}ms`);
  });
  next();
});

const limiter = rateLimit({
  windowMs: config.RATE_LIMIT_WINDOW_MS,
  max: config.RATE_LIMIT_MAX,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// GET /api/health
app.get('/api/health', (_, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({
    ok: true,
    ts: new Date().toISOString(),
    version,
    env: config.NODE_ENV,
  });
});

// GET /api/stories — ?limit= (default 30, max 50), ?offset=0, ?category=, ?q=
const DEFAULT_LIMIT = 30;
const MAX_LIMIT = 50;

app.get('/api/stories', (req, res, next) => {
  try {
    let list = [...SAMPLE_STORIES];
    const q = (req.query.q || '').trim().toLowerCase();
    const category = (req.query.category || '').trim().toLowerCase();
    const limit = Math.min(
      MAX_LIMIT,
      Math.max(0, parseInt(req.query.limit, 10) || DEFAULT_LIMIT)
    );
    const offset = Math.max(0, parseInt(req.query.offset, 10) || 0);

    if (q) {
      list = list.filter(
        (s) =>
          (s.title && s.title.toLowerCase().includes(q)) ||
          (s.summary && s.summary.toLowerCase().includes(q))
      );
    }
    if (category) {
      list = list.filter((s) => s.category && s.category.toLowerCase() === category);
    }
    const total = list.length;
    const stories = list.slice(offset, offset + limit);

    res.set('Cache-Control', 'public, max-age=60');
    res.json({
      ok: true,
      stories,
      count: stories.length,
      total,
    });
  } catch (err) {
    next(err);
  }
});

// 404 — unknown routes
app.use((_req, _res, next) => {
  next(Object.assign(new Error('Not found'), { statusCode: 404 }));
});

// Centralized error handler
app.use((err, _req, res, _next) => {
  const status = err.statusCode || 500;
  const code = err.code;
  res.status(status).json({
    ok: false,
    error: {
      message: err.message || 'Internal server error',
      ...(code && { code }),
    },
  });
});

app.listen(config.PORT, config.HOST, () => {
  console.log(`API running at http://${config.HOST}:${config.PORT} (version ${version}, env=${config.NODE_ENV})`);
});
