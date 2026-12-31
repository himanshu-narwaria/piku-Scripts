// Vercel Serverless Function: shared live sync for the marks people make: hidden, shot, edited, verify, note, hook and tune choice.
// Zero npm dependencies (uses Node 18+ global fetch).
// Supports either:
//   1) Upstash Redis / Vercel KV (UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN, or KV_REST_API_URL + KV_REST_API_TOKEN)
//   2) Private GitHub Gist (SYNC_GIST_ID + SYNC_GIST_TOKEN)

const REDIS_KEY = 'heerapadam:library:state:v2';
const GIST_FILE = 'heerapadam-state.json';

function emptyState() {
  return { version: 2, updatedAt: 0, items: {} };
}

// Field, its timestamp, and how to clean a value from outside. Keep in step with FIELDS in app.js.
const FIELDS = [
  ['shot', 'shotAt', v => !!v],
  ['edited', 'editedAt', v => !!v],
  ['hidden', 'hiddenAt', v => !!v],
  ['verify', 'verifyAt', v => (v === 'ok' || v === 'change') ? v : ''],
  ['note', 'noteAt', v => typeof v === 'string' ? v.slice(0, 600) : ''],
  ['hook', 'hookAt', v => v === 'B' ? 'B' : 'A'],
  ['theme', 'themeAt', v => [1, 2, 3].includes(Number(v)) ? Number(v) : 0]
];

function cleanEntry(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const out = {};
  for (const [flag, tsKey, clean] of FIELDS) {
    if (!(flag in raw) && !(tsKey in raw)) continue;
    out[flag] = clean(raw[flag]);
    out[tsKey] = Number(raw[tsKey]) || (raw[flag] ? 1 : 0);
  }
  return Object.keys(out).length ? out : null;
}

function mergeStates(base, incoming) {
  const result = {
    version: 2,
    updatedAt: Math.max(Number(base?.updatedAt) || 0, Number(incoming?.updatedAt) || 0),
    items: {}
  };
  const bItems = (base && typeof base.items === 'object' && base.items) || {};
  const iItems = (incoming && typeof incoming.items === 'object' && incoming.items) || {};
  const ids = new Set([...Object.keys(bItems), ...Object.keys(iItems)]);

  for (const id of ids) {
    if (typeof id !== 'string' || id.length > 40) continue;
    const a = cleanEntry(bItems[id]) || {};
    const b = cleanEntry(iItems[id]) || {};
    const merged = {};

    for (const [flag, tsKey] of FIELDS) {
      const hasA = flag in a;
      const hasB = flag in b;
      if (!hasA && !hasB) continue;
      const ta = Number(a[tsKey]) || 0;
      const tb = Number(b[tsKey]) || 0;
      if (hasB && (!hasA || tb >= ta)) {
        merged[flag] = b[flag];
        merged[tsKey] = tb;
      } else {
        merged[flag] = a[flag];
        merged[tsKey] = ta;
      }
      if (merged[tsKey] > result.updatedAt) result.updatedAt = merged[tsKey];
    }

    // Keep entries that have any active flag or timestamp history (so un-hiding/un-marking syncs across devices)
    if (Object.keys(merged).length) result.items[id] = merged;
  }
  return result;
}

function getDriver() {
  const redisUrl = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (redisUrl && redisToken) {
    const base = redisUrl.replace(/\/+$/, '');
    return {
      name: 'redis',
      async read() {
        const res = await fetch(`${base}/get/${encodeURIComponent(REDIS_KEY)}`, {
          headers: { Authorization: `Bearer ${redisToken}` }
        });
        if (!res.ok) throw new Error(`Redis GET failed (${res.status})`);
        const data = await res.json();
        if (!data || data.result == null) return emptyState();
        const parsed = typeof data.result === 'string' ? JSON.parse(data.result) : data.result;
        return mergeStates(emptyState(), parsed);
      },
      async write(state) {
        const res = await fetch(base, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${redisToken}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(['SET', REDIS_KEY, JSON.stringify(state)])
        });
        if (!res.ok) throw new Error(`Redis SET failed (${res.status})`);
      }
    };
  }

  const gistId = process.env.SYNC_GIST_ID;
  const gistToken = process.env.SYNC_GIST_TOKEN;
  if (gistId && gistToken) {
    const url = `https://api.github.com/gists/${encodeURIComponent(gistId)}`;
    const headers = {
      Authorization: `Bearer ${gistToken}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'heerapadam-piku-scripts'
    };
    return {
      name: 'gist',
      async read() {
        const res = await fetch(url, { headers });
        if (!res.ok) throw new Error(`Gist GET failed (${res.status})`);
        const data = await res.json();
        const content = data?.files?.[GIST_FILE]?.content;
        if (!content) return emptyState();
        return mergeStates(emptyState(), JSON.parse(content));
      },
      async write(state) {
        const res = await fetch(url, {
          method: 'PATCH',
          headers: { ...headers, 'Content-Type': 'application/json' },
          body: JSON.stringify({
            files: { [GIST_FILE]: { content: JSON.stringify(state, null, 2) } }
          })
        });
        if (!res.ok) throw new Error(`Gist PATCH failed (${res.status})`);
      }
    };
  }

  return null;
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  const driver = getDriver();
  if (!driver) {
    res.status(200).json({ configured: false, reason: 'no_storage_env', state: emptyState() });
    return;
  }

  try {
    if (req.method === 'GET') {
      const state = await driver.read();
      res.status(200).json({ configured: true, driver: driver.name, state });
      return;
    }

    if (req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') {
        try { body = JSON.parse(body); } catch { body = null; }
      }
      if (!body || typeof body !== 'object' || typeof body.items !== 'object') {
        res.status(400).json({ error: 'Expected JSON body with an items object' });
        return;
      }
      if (Object.keys(body.items).length > 500) {
        res.status(413).json({ error: 'Too many items in payload' });
        return;
      }
      const current = await driver.read();
      const merged = mergeStates(current, { items: body.items, updatedAt: Date.now() });
      await driver.write(merged);
      res.status(200).json({ configured: true, driver: driver.name, state: merged });
      return;
    }

    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    res.status(502).json({ configured: true, error: err.message || 'Storage error' });
  }
};
