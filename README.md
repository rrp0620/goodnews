# Good News

Feel-good positive news: web app and optional iOS/Android via Capacitor. Backend API serves sample stories (v0).

## Local development

### 1. Install dependencies

```bash
npm install
cd server && npm install && cd ..
```

### 2. Run frontend + backend together

```bash
npm run dev
```

- **Frontend:** http://localhost:5173 (Vite; proxies `/api` to the backend)
- **Backend:** http://localhost:3001 (Express)

### Other commands

- **Frontend only:** `npm run dev:web` (needs API on 3001 for /api to work)
- **Backend only:** `npm run dev:api` (runs `server` with `node --watch`)
- **Build frontend:** `npm run build`
- **Preview production build:** `npm run preview`

## API (backend)

- **GET /api/health** — `{ ok: true, ts, version, env }` (no cache)
- **GET /api/stories** — `{ ok: true, stories: [...], count, total }` (cache 60s). Query: `?limit=30` (max 50), `?offset=0`, `?category=...`, `?q=...` (search title/summary)

Story shape: `id`, `title`, `summary`, `source`, `url`, `imageUrl` (nullable), `country` (nullable), `category`, `publishedAt`, `createdAt`.

**Environment (server):**

- `PORT` — default `3001`
- `NODE_ENV` — `development` / `production`
- `CORS_ORIGINS` — comma-separated extra origins (capacitor://localhost, ionic://localhost, http://localhost:5173 allowed by default; requests with no Origin are allowed)
- `RATE_LIMIT_WINDOW_MS` — default `900000` (15 min)
- `RATE_LIMIT_MAX` — default `200` requests per window per IP

### Run API alone

```bash
cd server
npm install
npm run dev    # node --watch (development)
# or
npm start      # production
```

### Deploy (Render / Railway / Fly.io)

- **Build:** none (Node app) or `npm install --prefix server` if from repo root.
- **Start:** `node index.js` or `npm start` from the `server` directory (set root to `server` or run from `server`).
- **Env:** Set `NODE_ENV=production`, `PORT` (often provided by platform), `CORS_ORIGINS` if you need extra origins.
- **Health:** Expose HTTPS and ensure `/api/health` is reachable (load balancer checks).

### Example curl

```bash
curl -s http://localhost:3001/api/health
curl -s "http://localhost:3001/api/stories?limit=5"
curl -s "http://localhost:3001/api/stories?category=environment&q=solar"
```

## Production / HTTPS

- Deploy the **server** (e.g. Railway, Render, Fly.io) and expose it over **HTTPS**.
- Set **VITE_API_URL** to that backend root URL when building the frontend (e.g. for Capacitor or static deploy). The app will call `VITE_API_URL/api/stories` and `VITE_API_URL/api/health`.

## Mobile troubleshooting

- **Verify the deployed API** — In a browser or with `curl`, confirm your HTTPS API responds at `/api/health`, e.g. `curl https://your-api.example.com/api/health`. You should see `{ "ok": true, "ts": "...", "version": "..." }`.
- **No trailing slash on VITE_API_URL** — Set `VITE_API_URL=https://your-api.example.com` (no `/` at the end). The app appends `/api/...` itself.
- **CORS** — The server allows `capacitor://localhost`, `ionic://localhost`, and `http://localhost:5173` by default. For production, add your app’s origin to **CORS_ORIGINS** (comma-separated) if needed. Common Capacitor origins:
  - `capacitor://localhost` (iOS/Android)
  - `https://your-app-domain.com` if the WebView loads from a URL
