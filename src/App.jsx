import { useState, useEffect } from 'react';
import { Newspaper, ExternalLink, Loader2, Info, X } from 'lucide-react';
import { apiGetJson } from './lib/api';
import { getApiMode, getApiBaseUrl, APP_VERSION, IS_CAPACITOR_BUILD } from './config/runtime';
import './App.css';

function formatDate(iso) {
  const d = new Date(iso);
  const now = new Date();
  const diff = now - d;
  if (diff < 86400000) return 'Today';
  if (diff < 172800000) return 'Yesterday';
  if (diff < 604800000) return `${Math.floor(diff / 86400000)} days ago`;
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function StoryCard({ story }) {
  return (
    <a
      href={story.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card"
    >
      {story.imageUrl && (
        <img src={story.imageUrl} alt="" className="card-image" />
      )}
      <span className="card-meta">
        {story.source}{story.country ? ` · ${story.country}` : ''} · {story.category}
      </span>
      <h2 className="card-title">{story.title}</h2>
      {story.summary && <p className="card-summary">{story.summary}</p>}
      <span className="card-date">{formatDate(story.publishedAt)}</span>
      <span className="card-link">
        Read story <ExternalLink size={14} />
      </span>
    </a>
  );
}

function DiagnosticsModal({ open, onClose }) {
  const [healthResult, setHealthResult] = useState(null);
  const [testing, setTesting] = useState(false);

  const mode = getApiMode();
  const baseUrl = getApiBaseUrl();
  const effectiveBase = baseUrl ?? '(relative /api via proxy)';

  async function handleTestHealth() {
    setTesting(true);
    setHealthResult(null);
    try {
      const data = await apiGetJson('/health');
      setHealthResult({ ok: true, data });
    } catch (err) {
      setHealthResult({ ok: false, error: err.message });
    } finally {
      setTesting(false);
    }
  }

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Diagnostics</h3>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <dl className="diagnostics-list">
            <dt>API mode</dt>
            <dd>{mode}</dd>
            <dt>Effective API base</dt>
            <dd className="mono">{effectiveBase}</dd>
            <dt>App version</dt>
            <dd>{APP_VERSION}</dd>
            <dt>Capacitor build</dt>
            <dd>{IS_CAPACITOR_BUILD ? 'Yes' : 'No'}</dd>
          </dl>
          <div className="diagnostics-actions">
            <button
              type="button"
              className="btn-test"
              onClick={handleTestHealth}
              disabled={testing}
            >
              {testing ? 'Testing…' : 'Test Health'}
            </button>
            {healthResult && (
              <div className={`health-result ${healthResult.ok ? 'success' : 'error'}`}>
                {healthResult.ok
                  ? `OK — ${JSON.stringify(healthResult.data)}`
                  : `Failed — ${healthResult.error}`}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [diagnosticsOpen, setDiagnosticsOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    apiGetJson('/stories')
      .then((data) => {
        if (!cancelled) setStories(Array.isArray(data) ? data : data.stories || []);
      })
      .catch((e) => {
        if (!cancelled) setError(e.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="app">
      <header className="header">
        <div className="brand-row">
          <div className="brand">
            <Newspaper size={28} className="brand-icon" />
            <h1>Good News</h1>
          </div>
          <button
            type="button"
            className="btn-diagnostics"
            onClick={() => setDiagnosticsOpen(true)}
            aria-label="Diagnostics"
          >
            <Info size={22} />
          </button>
        </div>
        <p className="tagline">Feel-good stories, sorted by date</p>
      </header>

      <main className="main">
        {error && (
          <div className="message error">
            Couldn't load stories. Check your connection or try again later.
          </div>
        )}
        {loading && (
          <div className="message loading">
            <Loader2 size={24} className="spin" />
            Loading good news…
          </div>
        )}
        {!loading && !error && stories.length === 0 && (
          <div className="message empty">No stories right now. Try again later.</div>
        )}
        {!loading && !error && stories.length > 0 && (
          <div className="cards">
            {stories.map((s) => (
              <StoryCard key={s.id} story={s} />
            ))}
          </div>
        )}
      </main>

      <DiagnosticsModal open={diagnosticsOpen} onClose={() => setDiagnosticsOpen(false)} />
    </div>
  );
}
