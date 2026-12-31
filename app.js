(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const kanha = window.HEERA_KANHA || null;
  const kanhaAudio = window.HEERA_KANHA_AUDIO || null; // local file only: licensed music is never published
  const library = [...(window.HEERA_LIBRARY || []), ...(kanha?.items || [])];
  const meta = window.HEERA_META || {};
  const STORE_KEY = 'heerapadam_next10_progress_v1';
  const SORT_KEY = 'heerapadam_sort_v1';
  const THEME_KEY = 'heerapadam_theme_v1';
  const CLOUD_ORIGIN = 'https://piku-scripts.vercel.app';
  const SYNC_ENDPOINT = (location.protocol.startsWith('http') && !/^(localhost|127\.0\.0\.1)$/i.test(location.hostname))
    ? '/api/state'
    : (CLOUD_ORIGIN + '/api/state');

  const icons = {
    search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
    download:'<path d="M12 3v12m-5-5 5 5 5-5M4 15v4a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-4"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',
    down:'<path d="m6 9 6 6 6-6"/>',
    left:'<path d="m15 6-6 6 6 6"/>',
    right:'<path d="m9 6 6 6-6 6"/>',
    keyboard:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15.2h8"/>',
    book:'<path d="M12 6c-3-2-6-3-10-2v15q5-1 10 2 5-3 10-2V4c-4-1-7 0-10 2v15"/>',
    sort:'<path d="M7 20V4L3 8m4-4 4 4m6-4v16l-4-4m4 4 4-4"/>',
    list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.1M3 12h.1M3 19h.1"/>',
    focus:'<path d="M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5"/>',
    shrink:'<path d="M8 3v5H3m13-5v5h5M3 16h5v5m13-5h-5v5"/>',
    feather:'<path d="M3 21 15 9M6 18l1-7 7-7a4.25 4.25 0 0 1 6 6l-4 4h-4l1.5 2L12 17.5Z"/>',
    mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v1.5a7 7 0 0 0 14 0V10m-7 9v3m-4 0h8"/>',
    eye:'<path d="M1.5 12c1.9-3.6 5.6-7 10.5-7s8.6 3.4 10.5 7c-1.9 3.6-5.6 7-10.5 7S3.4 15.6 1.5 12Z"/><circle cx="12" cy="12" r="3"/>',
    eyeOff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><path d="M1 1l22 22"/>',
    like:'<path d="M7.5 10.2c3-2 4.8-5.2 4.8-8 5.5-.1 2.2 7.3 2.2 7.3h5.3c1.5 0 2.2 1.5 1.9 2.8L20 19.2a2.4 2.4 0 0 1-2.4 1.8h-6.3L7.5 20m0-10H2.8V21h4.7z"/>',
    yt:'<rect fill="currentColor" stroke="none" x="1" y="4.5" width="22" height="15" rx="5"/><path fill="var(--play)" stroke="none" d="m10 8 6.3 4L10 16Z"/>',
    ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
    link:'<path d="m9.8 14.2 4.4-4.4m-8 1-1.8 1.8a5 5 0 1 0 7 7l1.8-1.8M10.8 6.2l1.8-1.8a5 5 0 0 1 7 7l-1.8 1.8"/>',
    copy:'<rect x="8" y="8" width="12.5" height="13" rx="2"/><path d="M16 5V4a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 4v10A1.5 1.5 0 0 0 5 15.5h.5"/>',
    bulb:'<path d="M9 17v-1c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8v1ZM10 21h4"/>',
    play:'<path stroke="none" fill="currentColor" d="M7 4q0-1.5 1.6-.6L21 11q1.3 1 0 2L8.6 20.6Q7 21.5 7 20Z"/>',
    pause:'<rect x="6" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" rx="1" fill="currentColor" stroke="none"/>',
    rewind:'<path d="M11 19 2 12l9-7v14Zm11 0-9-7 9-7v14Z"/>',
    repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    speed:'<path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    pin:'<path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1Z"/>',
    sliders:'<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M1 14h6m2-6h6m2 8h6"/>',
    check:'<path d="M20 6 9 17l-5-5"/>',
    camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
    type:'<path d="M4 7V4h16v3M9 20h6M12 4v16"/>',
    scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
    more:'<path d="M4 7h16M4 12h16M4 17h16"/>',
    moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    pencil:'<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17Z"/>',
    sparkles:'<path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/>',
    contrast:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor" stroke="none"/>',
    music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    film:'<rect x="2" y="2" width="20" height="20" rx="2.2"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/>'
  };
  const icon = name => '<svg aria-hidden="true" class="icon ic-' + name + '" viewBox="0 0 24 24">' + (icons[name] || '') + '</svg>';
  document.querySelectorAll('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon); });

  const esc = value => String(value ?? '').replace(/[&<>"']/g, s => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[s]));
  const pad = num => String(num).padStart(2, '0');
  const clock = seconds => Math.floor(seconds / 60) + ':' + pad(Math.floor(seconds % 60));
  const formatCount = num => num >= 1e6 ? (num/1e6).toFixed(2).replace(/\.?0+$/, '') + 'M' : num >= 1e3 ? (num/1e3).toFixed(1).replace(/\.0$/, '') + 'K' : String(num);
  const dateFmt = new Intl.DateTimeFormat('en-GB', { day:'numeric', month:'short', year:'numeric', timeZone:'UTC' });
  const isIG = item => item.platform === 'instagram';
  const isLocal = item => item.platform === 'local';
  const isOriginal = item => item.platform === 'original';
  const isKanha = item => item.platform === 'kanha';
  const noVideo = item => isOriginal(item) || isKanha(item);
  const sectionOf = item => isKanha(item) ? 'kanha' : (isOriginal(item) ? 'ours' : 'refs');
  const hasHindi = text => /[\u0900-\u097f]/.test(text || '');
  const hasBilingual = item => item.segments.some(s => s.roman && s.roman !== s.text && hasHindi(s.text));
  const hasRewriteBilingual = item => !!item?.rewrite?.segments?.some(s => s.roman && s.roman !== s.text && hasHindi(s.text));
  const videoURL = item => item.url || (noVideo(item) ? '' : (isLocal(item) ? (item.video_file || '') : ('https://www.youtube.com/shorts/' + item.id)));
  const thumb = item => item.image || ('thumbs/' + item.id + '.jpg');
  const normalize = value => String(value || '').toLowerCase().normalize('NFD').replace(/[\u093c\u200c\u200d]/g, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();

  const batchOf = item => item.next10 ? (item.next10.batch || 1) : 0;
  const batches = [...new Set(library.map(batchOf).filter(Boolean))].sort((a, b) => a - b);
  const latestFrom = meta.sequence?.latest_added_from || (() => {
    const dated = library.filter(v => v.checked);
    if (!dated.length) return Math.max(1, library.length - 14);
    const newestDate = dated[dated.length - 1].checked;
    const first = dated.find(v => v.checked === newestDate);
    return first ? first.n : Math.max(1, library.length - 14);
  })();
  const isLatest = item => item.n >= latestFrom;
  const todaysFrom = meta.sequence?.todays_from || 109;
  const todaysTo = meta.sequence?.todays_to || 130;
  const isTodayReel = item => item.n >= todaysFrom && item.n <= todaysTo;

  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch { progress = {}; }
  const saveProgress = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch {} };
  const getState = id => progress[id] || { shot: false, edited: false, hidden: false };
  const isHidden = id => !!getState(id).hidden;

  // Every saved mark: field, its timestamp, and how to clean a value that came from outside. Keep in step with api/state.js.
  const NOTE_MAX = 600;
  const FIELDS = [
    ['shot', 'shotAt', v => !!v],
    ['edited', 'editedAt', v => !!v],
    ['hidden', 'hiddenAt', v => !!v],
    ['verify', 'verifyAt', v => (v === 'ok' || v === 'change') ? v : ''],
    ['note', 'noteAt', v => typeof v === 'string' ? v.slice(0, NOTE_MAX) : ''],
    ['hook', 'hookAt', v => v === 'B' ? 'B' : 'A'],
    ['theme', 'themeAt', v => [1, 2, 3].includes(Number(v)) ? Number(v) : 0]
  ];
  function saveField(id, field, value) {
    const [, tsKey, clean] = FIELDS.find(f => f[0] === field);
    const st = { ...getState(id), [field]: clean(value), [tsKey]: Date.now() };
    progress[id] = st;
    saveProgress();
    pushCloud({ [id]: st }, true);
    return st;
  }

  function mergeProgressItems(incoming) {
    let changed = false;
    let localAhead = false;
    const allIds = new Set([...Object.keys(progress), ...Object.keys(incoming || {})]);
    for (const id of allIds) {
      const loc = progress[id] || {};
      const rem = (incoming && incoming[id]) || null;
      if (!rem) {
        if (FIELDS.some(([flag, tsKey]) => loc[flag] || loc[tsKey])) localAhead = true;
        continue;
      }
      const next = { ...loc };
      for (const [flag, tsKey, clean] of FIELDS) {
        const hasLoc = flag in loc || tsKey in loc;
        const hasRem = flag in rem || tsKey in rem;
        if (!hasRem) {
          if (hasLoc) localAhead = true;
          continue;
        }
        const tLoc = Number(loc[tsKey]) || (loc[flag] ? 1 : 0);
        const tRem = Number(rem[tsKey]) || (rem[flag] ? 1 : 0);
        if (!hasLoc || tRem > tLoc) {
          if (clean(next[flag]) !== clean(rem[flag]) || (Number(next[tsKey]) || 0) !== tRem) changed = true;
          next[flag] = clean(rem[flag]);
          next[tsKey] = tRem;
        } else if (tLoc > tRem) {
          localAhead = true;
        }
      }
      progress[id] = next;
    }
    if (changed) saveProgress();
    return { changed, localAhead };
  }

  let cloudStatus = 'checking'; // checking | live | local | busy | err
  let cloudDriver = '';
  let lastSyncAt = 0;

  function updateSyncUI() {
    const dot = $('syncDot'), lbl = $('syncLabel');
    const mdot = $('syncModalDot'), head = $('syncStatusHeading'), desc = $('syncStatusDesc');
    const cls = 'sync-dot' + (cloudStatus === 'live' ? ' live' : cloudStatus === 'busy' ? ' busy' : cloudStatus === 'err' ? ' err' : '');
    if (dot) dot.className = cls;
    if (mdot) mdot.className = cls;
    if (lbl) lbl.textContent = cloudStatus === 'live' ? 'Share (synced)' : 'Share and sync';
    if (head && desc) {
      if (cloudStatus === 'live') {
        const t = lastSyncAt ? new Date(lastSyncAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'just now';
        head.textContent = 'Synced (' + (cloudDriver || 'cloud') + ')';
        desc.textContent = 'Your marks and notes sync across devices by themselves. Last synced ' + t + '.';
      } else if (cloudStatus === 'busy') {
        head.textContent = 'Syncing…';
        desc.textContent = 'Merging your latest marks.';
      } else if (cloudStatus === 'err') {
        head.textContent = 'Offline. Your marks are saved in this browser';
        desc.textContent = 'They will sync the next time you are online. You can also send them with the link below.';
      } else if (cloudStatus === 'local') {
        head.textContent = 'Your marks are saved in this browser only';
        desc.textContent = 'Automatic sync is not switched on yet (it needs Upstash Redis connected in Vercel Storage). Until then, use the link below to carry your marks to another device.';
      } else {
        head.textContent = 'Checking…';
        desc.textContent = 'Connecting to ' + SYNC_ENDPOINT;
      }
    }
    if ($('syncDialog')?.open) renderSyncModal();
  }

  async function pullCloud(manual = false) {
    cloudStatus = 'busy';
    updateSyncUI();
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 7000);
      const res = await fetch(SYNC_ENDPOINT, { method: 'GET', cache: 'no-store', signal: ctrl.signal });
      clearTimeout(timer);
      if (res.status === 404) {
        cloudStatus = 'local';
        updateSyncUI();
        if (manual) notify('Cloud sync endpoint not deployed yet — use Share Link');
        return;
      }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (!data.configured) {
        cloudStatus = 'local';
        updateSyncUI();
        if (manual) notify('Cloud storage not enabled yet — use Share Link');
        return;
      }
      cloudDriver = data.driver || 'cloud';
      const { changed, localAhead } = mergeProgressItems(data.state?.items || {});
      lastSyncAt = Date.now();
      cloudStatus = 'live';
      if (changed) refresh(true);
      if (localAhead && Object.keys(progress).length) {
        await pushCloud(progress, true);
      } else {
        updateSyncUI();
      }
      if (manual) notify(changed ? 'Synced latest updates from cloud' : 'Already up to date');
    } catch {
      cloudStatus = 'err';
      updateSyncUI();
      if (manual) notify('Could not reach cloud sync — saved locally');
    }
  }

  async function pushCloud(itemsPatch, silent = false) {
    if (cloudStatus === 'local') return;
    cloudStatus = 'busy';
    updateSyncUI();
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 7000);
      const res = await fetch(SYNC_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: itemsPatch }),
        signal: ctrl.signal
      });
      clearTimeout(timer);
      if (res.status === 404) {
        cloudStatus = 'local';
        updateSyncUI();
        return;
      }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const data = await res.json();
      if (!data.configured) {
        cloudStatus = 'local';
        updateSyncUI();
        return;
      }
      cloudDriver = data.driver || 'cloud';
      const { changed } = mergeProgressItems(data.state?.items || {});
      lastSyncAt = Date.now();
      cloudStatus = 'live';
      if (changed) refresh(true);
      updateSyncUI();
    } catch {
      cloudStatus = 'err';
      updateSyncUI();
      if (!silent) notify('Saved locally (will sync when online)');
    }
  }

  function encodeSharePayload(withNotes = true) {
    const h = [], s = [], e = [], k = [];
    for (const v of library) {
      const st = getState(v.id);
      if (st.hidden) h.push(v.n);
      if (st.shot) s.push(v.n);
      if (st.edited) e.push(v.n);
      if (isKanha(v) && !v.old) { const r = reviewOf(v); if (r.verify || r.note) k.push([v.n, r.verify, hookKey(v), withNotes ? r.note : '']); }
    }
    const data = { v: 3, t: Math.floor(Date.now() / 1000), h, s, e };
    if (k.length) data.k = k;
    if (kanha && getState(kanha.state_id).theme) data.m = getState(kanha.state_id).theme;
    const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    // A very long link breaks in chat apps. The notes are always in the copied summary, so drop them from the link first.
    return withNotes && b64.length > 3500 ? encodeSharePayload(false) : b64;
  }

  function buildShareLink() {
    const base = (location.protocol.startsWith('http') && !/^(localhost|127\.0\.0\.1)$/i.test(location.hostname))
      ? (location.origin + location.pathname)
      : (CLOUD_ORIGIN + '/');
    return base + '?sync=' + encodeSharePayload();
  }

  function buildWhatsAppSummary() {
    const hidden = library.filter(v => isHidden(v.id)).sort((a, b) => (getState(b.id).hiddenAt || 0) - (getState(a.id).hiddenAt || 0) || b.n - a.n);
    const shot = library.filter(v => !isHidden(v.id) && getState(v.id).shot);
    const edited = library.filter(v => !isHidden(v.id) && getState(v.id).edited);
    const lines = [
      'HeeraPadam scripts (' + hidden.length + ' hidden, ' + shot.length + ' shot, ' + edited.length + ' edited)'
    ];
    if (kanha && kanhaTouched()) lines.push('', buildReviewText());
    if (hidden.length) {
      lines.push('');
      lines.push('Hidden (' + hidden.length + '):');
      hidden.forEach(v => lines.push('• #' + pad(v.n) + ' — ' + v.title + ' (' + v.id + ')'));
    }
    lines.push('');
    lines.push('Open link to sync on your device:');
    lines.push(buildShareLink());
    return lines.join('\n');
  }

  function applyUrlSync() {
    const params = new URLSearchParams(location.search);
    const raw = params.get('sync');
    if (!raw) return false;
    try {
      const b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
      const padded = b64 + '==='.slice((b64.length + 3) % 4);
      const data = JSON.parse(decodeURIComponent(escape(atob(padded))));
      if (!data || typeof data !== 'object') return false;
      const ts = (Number(data.t) || Math.floor(Date.now() / 1000)) * 1000;
      const byN = new Map(library.map(v => [v.n, v.id]));
      const patch = {};
      const mark = (arr, flag, tsKey) => {
        if (!Array.isArray(arr)) return;
        for (const num of arr) {
          const id = byN.get(Number(num));
          if (!id) continue;
          if (!patch[id]) patch[id] = {};
          patch[id][flag] = true;
          patch[id][tsKey] = ts;
        }
      };
      mark(data.h, 'hidden', 'hiddenAt');
      mark(data.s, 'shot', 'shotAt');
      mark(data.e, 'edited', 'editedAt');
      for (const row of Array.isArray(data.k) ? data.k : []) {
        const id = Array.isArray(row) && byN.get(Number(row[0]));
        if (!id) continue;
        const p = patch[id] || (patch[id] = {});
        p.verify = row[1]; p.verifyAt = ts; p.hook = row[2]; p.hookAt = ts;
        if (row[3]) { p.note = row[3]; p.noteAt = ts; }
      }
      if (kanha && data.m) patch[kanha.state_id] = { theme: data.m, themeAt: ts };
      const { changed } = mergeProgressItems(patch);
      params.delete('sync');
      const cleanUrl = location.pathname + (params.toString() ? '?' + params.toString() : '') + location.hash;
      try { history.replaceState(null, '', cleanUrl); } catch {}
      const hc = (data.h || []).length, sc = (data.s || []).length, ec = (data.e || []).length;
      const kc = (data.k || []).length;
      if (changed || hc || sc || ec || kc) {
        notify('Marks added from the link: ' + (kc ? kc + ' episodes checked, ' : '') + hc + ' hidden, ' + sc + ' shot, ' + ec + ' edited');
      }
      return changed;
    } catch {
      return false;
    }
  }

  const isShort = item => !isIG(item) && !isLocal(item) && !noVideo(item);
  const terms = new Map(library.map(item => [item.id, normalize([
    pad(item.n), item.n, '#' + pad(item.n), item.title, item.roman, item.speaker, item.channel, item.keywords, item.language,
    isKanha(item) ? 'ep ' + pad(item.ep) + ' ep' + pad(item.ep) + ' ' + item.mood + ' ' + item.who + ' ' + (item.hooks.B?.text || '') + ' ' + Object.values(item.publish).join(' ') :
    isOriginal(item) ? 'original 10m heerapadam script' : (isLocal(item) ? 'local clip video mp4 ref reel reels' : (isIG(item) ? 'instagram reel reels ref local' : 'youtube short shorts')),
    isLatest(item) ? 'latest new recent recently added' : '',
    isTodayReel(item) ? 'today todays 22' : '',
    item.next10 ? ('planned next 10 next10 batch ' + batchOf(item) + ' b' + batchOf(item) + ' ' + item.next10.number + ' ' + item.next10.role + ' ' + item.next10.why_it_works + ' ' + Object.values(item.next10.breakdown || {}).map(v => typeof v === 'string' ? v : '').join(' ')) : '',
    item.rewrite ? ('10m rewrite rewritten viral ' + item.rewrite.tier + '-tier tier-' + item.rewrite.tier + ' ' + item.rewrite.hook_style + ' ' + item.rewrite.title + ' ' + item.rewrite.roman_title + ' ' + item.rewrite.new_hook + ' ' + item.rewrite.why_10m + ' ' + item.rewrite.segments.flatMap(s => [s.text, s.roman || '']).join(' ')) : '',
    ...item.segments.flatMap(s => [s.text, s.roman || ''])
  ].join(' '))]));

  let formatFilter = 'all'; // all | shayari | talk
  let collectionFilter = 'all'; // all | planned | batch-1 | batch-2 | today | stier

  const matchFormat = item => formatFilter === 'all' || item.kind === formatFilter;
  const matchCollection = item => {
    if (collectionFilter === 'all') return true;
    if (collectionFilter === 'planned') return !!item.next10;
    if (collectionFilter.startsWith('batch-')) return batchOf(item) === Number(collectionFilter.slice(6));
    if (collectionFilter === 'today') return isTodayReel(item);
    if (collectionFilter === 'stier') return item.rewrite?.tier === 'S';
    return true;
  };

  // Three places to be. Filters only ever narrow the section you are in.
  const SECTIONS = { kanha: 'Kanha ki Duniya', ours: 'Our scripts', refs: 'Reference reels' };
  let section = kanha ? 'kanha' : 'ours';
  const lastActive = {};
  const inSection = item => sectionOf(item) === section;
  // A rewritten episode starts fresh: marks made on its earlier version no longer count. An old draft can't be verified.
  const reviewOf = item => {
    const st = getState(item.id), fresh = at => !item.revised || (at || 0) >= item.revised;
    return { verify: !item.old && fresh(st.verifyAt) && st.verify || '', note: fresh(st.noteAt) && st.note || '' };
  };
  const verifyOf = item => reviewOf(item).verify;
  const kanhaItems = () => library.filter(item => isKanha(item) && !isHidden(item.id));
  const has = (sec, accept) => library.some(item => sectionOf(item) === sec && accept(item));

  // key, label, test, "hide when empty", sections it belongs to
  const groups = [
    ['all', 'All', item => !isHidden(item.id), false, ['kanha', 'ours', 'refs']],
    ['toread', 'To read', item => !isHidden(item.id) && !item.old && !verifyOf(item), false, ['kanha']],
    ['verified', 'Verified', item => !isHidden(item.id) && verifyOf(item) === 'ok', false, ['kanha']],
    ['change', 'To change', item => !isHidden(item.id) && verifyOf(item) === 'change', true, ['kanha']],
    ['old', 'Old drafts', item => !isHidden(item.id) && !!item.old, true, ['kanha']],
    ['latest', 'New', item => !isHidden(item.id) && isLatest(item), false, ['ours', 'refs'].filter(s => has(s, isLatest))],
    ['reels', 'Reels', item => !isHidden(item.id) && (isIG(item) || isLocal(item)), false, ['refs']],
    ['shorts', 'Shorts', item => !isHidden(item.id) && isShort(item), false, ['refs']],
    ['shot', 'Shot', item => !isHidden(item.id) && !!getState(item.id).shot, true, ['kanha', 'ours', 'refs']],
    ['edited', 'Edited', item => !isHidden(item.id) && !!getState(item.id).edited, true, ['kanha', 'ours', 'refs']],
    ['hidden', 'Hidden', item => isHidden(item.id), true, ['kanha', 'ours', 'refs']]
  ];

  const small = matchMedia('(max-width: 860px)');
  const fromHash = () => {
    let h = '';
    try { h = decodeURIComponent(location.hash.slice(1)); } catch {}
    if (!h) return null;
    return library.find(v => v.id === h || pad(v.n) === h || String(v.n) === h);
  };

  let savedSort = 'newest';
  try {
    const s = localStorage.getItem(SORT_KEY);
    if (s && ['newest', 'viral', 'edited', 'default', 'views', 'likes', 'date', 'short', 'long'].includes(s)) savedSort = s;
  } catch {}
  const saveSort = val => { try { localStorage.setItem(SORT_KEY, val); } catch {} };

  let active = fromHash() || null;
  let matches = [], category = 'all', times = true, scriptMode = 'both', viewMode = 'original', focused = false, expanded = false, fontStep = 0;
  let slowMode = false, loopMode = false, pinnedMobile = false, planOrderOverride = false, rwOrderOverride = false;
  let ytMountedId = null, ytPaused = false, ytTime = 0, ytReady = false, ytPingTimer = null;
  let toastTimer;

  const isPlanCollection = () => collectionFilter === 'planned' || collectionFilter.startsWith('batch-');
  const isRewriteMode = () => section === 'refs' && viewMode === 'rewrite';

  const sortOrder = mode => {
    if (section === 'kanha') return (a, b) => a.n - b.n;
    if (isPlanCollection() && !planOrderOverride && (mode === 'newest' || mode === 'default')) {
      return (a, b) => (batchOf(a) - batchOf(b)) || ((a.next10?.n ?? 999) - (b.next10?.n ?? 999)) || (a.n - b.n);
    }
    if (isRewriteMode() && !rwOrderOverride && (mode === 'newest' || mode === 'default' || mode === 'viral')) {
      return (a, b) => ((b.rewrite?.score ?? 0) - (a.rewrite?.score ?? 0)) || (b.n - a.n);
    }
    if (section === 'ours' && category === 'all' && !rwOrderOverride && (mode === 'newest' || mode === 'default')) {
      return (a, b) => a.n - b.n;
    }
    if (category === 'edited' && (mode === 'newest' || mode === 'default' || mode === 'edited')) {
      return (a, b) => ((getState(b.id).editedAt || 0) - (getState(a.id).editedAt || 0)) || (b.n - a.n);
    }
    if (category === 'shot' && (mode === 'newest' || mode === 'default' || mode === 'edited')) {
      return (a, b) => ((getState(b.id).shotAt || 0) - (getState(a.id).shotAt || 0)) || (b.n - a.n);
    }
    if (category === 'hidden' && (mode === 'newest' || mode === 'default' || mode === 'edited')) {
      return (a, b) => ((getState(b.id).hiddenAt || 0) - (getState(a.id).hiddenAt || 0)) || (b.n - a.n);
    }
    const map = {
      newest: (a,b) => b.n - a.n,
      viral: (a,b) => ((b.rewrite?.score ?? 0) - (a.rewrite?.score ?? 0)) || (b.n - a.n),
      edited: (a,b) => {
        const sa = getState(a.id), sb = getState(b.id);
        const ea = sa.edited ? (sa.editedAt || 1) : 0;
        const eb = sb.edited ? (sb.editedAt || 1) : 0;
        if (eb !== ea) return eb - ea;
        const sha = sa.shot ? (sa.shotAt || 1) : 0;
        const shb = sb.shot ? (sb.shotAt || 1) : 0;
        if (shb !== sha) return shb - sha;
        return b.n - a.n;
      },
      default: (a,b) => a.n - b.n,
      views: (a,b) => (b.views ?? -1) - (a.views ?? -1) || (b.likes ?? 0) - (a.likes ?? 0) || a.n - b.n,
      likes: (a,b) => (b.likes ?? -1) - (a.likes ?? -1) || (b.views ?? 0) - (a.views ?? 0) || a.n - b.n,
      date: (a,b) => (b.date || '').localeCompare(a.date || '') || a.n - b.n,
      short: (a,b) => a.seconds - b.seconds || a.n - b.n,
      long: (a,b) => b.seconds - a.seconds || a.n - b.n
    };
    return map[mode] || map.newest;
  };

  function notify(text, opts = null) {
    clearTimeout(toastTimer);
    const toast = $('toast');
    toast.replaceChildren();
    const span = document.createElement('span');
    span.textContent = text;
    toast.append(span);
    if (opts && opts.onUndo) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-undo';
      btn.textContent = opts.undoLabel || 'Undo';
      btn.onclick = () => { toast.hidden = true; opts.onUndo(); };
      toast.append(btn);
    }
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, opts?.onUndo ? 5200 : 2600);
  }

  function updateProgressUI() {
    const pool = library.filter(it => inSection(it) && !isHidden(it.id));
    const stat = (el, key, label, n) => {
      el.innerHTML = '<b>' + n + '</b> ' + label;
      el.setAttribute('aria-pressed', String(category === key));
      el.disabled = !n && category !== key;
    };
    stat($('shotStat'), 'shot', 'shot', pool.filter(it => getState(it.id).shot).length);
    stat($('editStat'), 'edited', 'edited', pool.filter(it => getState(it.id).edited).length);
    stat($('hidStat'), 'hidden', 'hidden', library.filter(it => inSection(it) && isHidden(it.id)).length);
    if (active) {
      const st = getState(active.id);
      for (const [id, on] of [['toggleShot', st.shot], ['toggleEdited', st.edited]]) {
        $(id).setAttribute('aria-pressed', String(!!on));
        $(id).querySelector('.chk-box').textContent = on ? '✓' : '';
      }
      $('toggleHidden').setAttribute('aria-pressed', String(!!st.hidden));
      $('toggleHidden').querySelector('span').textContent = st.hidden ? 'Put back in the list' : 'Hide from the list';
    }
  }

  function listItem(item) {
    if (isKanha(item)) return episodeRow(item);
    const st = getState(item.id);
    const rw = item.rewrite;
    const inRw = (isRewriteMode() || isOriginal(item)) && !!rw;
    const dur = inRw ? rw.target_seconds : item.seconds;
    const image = isOriginal(item) ? '<span class="ep-no small">' + pad(item.n) + '</span>' : '<span class="mini"><img loading="lazy" src="' + thumb(item) + '" alt=""><span>' + clock(dur) + '</span></span>';
    const stat = inRw
      ? (rw.hook_style || '')
      : (item.views != null ? formatCount(item.views) + ' views' : (item.likes != null ? formatCount(item.likes) + ' likes' : (isOriginal(item) ? '10M Original' : (isLocal(item) ? 'Ref Reel' : 'YouTube Short'))));
    const displayTitle = inRw ? rw.title : item.title;
    const titleLang = hasHindi(displayTitle) ? ' lang="hi"' : '';
    const b = batchOf(item);
    const tag = inRw ? rw.tier + ' ' + rw.score : (item.next10 ? 'Batch ' + b : '');
    const numDisplay = pad(item.n);
    const info = '<span class="item-info"><span class="item-title"' + titleLang + '>' + esc(displayTitle) + '</span>' +
      (isOriginal(item) ? '' : '<span class="by">' + esc(item.speaker) + '</span>') + '<span class="item-meta">' +
      [item.kind === 'shayari' ? 'Shayari' : 'Talk', isOriginal(item) ? stat : (inRw ? '' : stat), tag].filter(Boolean).map(x => '<span>' + esc(x) + '</span>').join('') +
      '</span></span>';
    const dots = (st.shot || st.edited) ? '<span class="status-dots">' + (st.shot ? '<span class="sdot shot" title="Shot"></span>' : '') + (st.edited ? '<span class="sdot edited" title="Edited"></span>' : '') + '</span>' : '';
    return '<button class="result ' + item.kind + (st.hidden ? ' is-hidden' : '') + '" type="button" data-id="' + item.id + '">' +
      image + info + '<span class="number">' + (isOriginal(item) ? '' : numDisplay) + dots + '</span></button>';
  }

  function renderBatchPick(pool) {
    const sel = $('batchPick'), lbl = $('batchPickLabel'), wrap = $('batchPickWrap');
    if (!sel || !lbl || !wrap) return;
    const opts = [
      ['all', 'All batches', pool.length],
      ['planned', 'Planned', pool.filter(x => !!x.next10).length],
      ...batches.map(b => ['batch-' + b, 'Batch ' + b, pool.filter(x => batchOf(x) === b).length]),
      ['today', 'Added 28 December', pool.filter(isTodayReel).length],
      ['stier', 'S tier only', pool.filter(x => x.rewrite?.tier === 'S').length]
    ].filter(o => o[0] === 'all' || o[2] || o[0] === collectionFilter);
    sel.innerHTML = opts.map(([val, name, cnt]) =>
      '<option value="' + val + '"' + (val === collectionFilter ? ' selected' : '') + '>' + esc(name) + ' (' + cnt + ')</option>'
    ).join('');
    sel.value = collectionFilter;
    const activeOpt = opts.find(o => o[0] === collectionFilter) || opts[0];
    lbl.textContent = activeOpt[1];
    wrap.classList.toggle('active', collectionFilter !== 'all');
  }

  function refresh(remember = false) {
    const queryRaw = $('query').value.trim();
    const query = normalize(queryRaw).split(' ').filter(Boolean);
    const found = query.length ? library.filter(item => query.every(t => terms.get(item.id).includes(t))) : library;
    const searched = found.filter(inSection);
    if (!groups.some(g => g[0] === category && g[4].includes(section))) category = 'all';
    const group = groups.find(g => g[0] === category);
    document.body.dataset.section = section;
    $('drawerName').textContent = SECTIONS[section];
    document.querySelectorAll('#sections [data-section]').forEach(btn => {
      if (btn.dataset.section === section) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
      btn.querySelector('.cnt').textContent = library.filter(v => sectionOf(v) === btn.dataset.section && !isHidden(v.id)).length;
    });
    const others = query.length ? Object.keys(SECTIONS).filter(s => s !== section).map(s => [s, found.filter(v => sectionOf(v) === s && !isHidden(v.id)).length]).filter(x => x[1]) : [];
    $('elsewhere').hidden = !others.length;
    $('elsewhere').innerHTML = others.length ? '<span>Also in</span>' + others.map(([s, n]) => '<button type="button" class="quiet" data-goto="' + s + '">' + SECTIONS[s] + ' (' + n + ')</button>').join('') : '';
    $('viewSwitch').hidden = section !== 'refs';
    $('browseInfo').hidden = section === 'kanha';
    $('kanhaHome').hidden = section !== 'kanha';

    // Primary View Mode segmented switch sync
    document.querySelectorAll('[data-libmode]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.libmode === viewMode));
    });

    // Scope chip counts reflect active query + format + collection (combinable AND facets)
    const scopePool = searched.filter(item => matchFormat(item) && matchCollection(item));
    const tabButtons = [];
    for (const [type, label, accept, dynamic, secs] of groups) {
      const tab = document.querySelector('[data-tab="' + type + '"]');
      if (!tab) continue;
      if (!secs.includes(section)) { tab.hidden = true; continue; }
      const cnt = scopePool.filter(accept).length;
      tab.hidden = dynamic && cnt === 0 && category !== type;
      tab.setAttribute('aria-pressed', String(type === category));
      tab.setAttribute('aria-label', label + ', ' + cnt + (cnt === 1 ? ' item' : ' items'));
      tab.querySelector('.cnt').textContent = cnt;
      if (!tab.hidden) tabButtons.push(tab);
    }
    $('tabs').hidden = tabButtons.length < 2;
    // Keep roving tabindex: active tab (or first visible) gets tabindex="0", others "-1"
    const focusTab = tabButtons.find(t => t.dataset.tab === category) || tabButtons[0];
    tabButtons.forEach(t => { t.tabIndex = (t === focusTab) ? 0 : -1; });

    // Format segmented control sync
    document.querySelectorAll('[data-fmt]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.fmt === formatFilter));
    });

    // Batch / collection dropdown sync
    const batchPool = searched.filter(item => group[2](item) && matchFormat(item));
    renderBatchPick(batchPool);

    // Final matched set (Scope AND Format AND Collection)
    const filtered = searched.filter(item => group[2](item) && matchFormat(item) && matchCollection(item));
    matches = filtered.sort(sortOrder($('order').value));
    if (section === 'kanha') { if (active && !isKanha(active)) active = null; } // the open episode stays open whatever the filter
    else if (!matches.includes(active)) active = matches[0] || null;

    // Active Filter Summary Bar (only shown when non-default filter/search active)
    if ($('activeBar') && $('activeSummary')) {
      const parts = [];
      if (formatFilter !== 'all') parts.push(formatFilter === 'shayari' ? 'Shayari' : 'Talks and stories');
      if (collectionFilter !== 'all') {
        const colName = collectionFilter === 'planned' ? 'Planned' : (collectionFilter === 'today' ? 'Added 28 December' : (collectionFilter === 'stier' ? 'S tier only' : 'Batch ' + collectionFilter.slice(6)));
        parts.push(colName);
      }
      $('filtersLabel').textContent = parts.length ? 'Filters (' + parts.length + ')' : 'Filters';
      $('activeBar').hidden = parts.length === 0 || !$('filterPanel').hidden;
      $('activeSummary').textContent = parts.join(' · ');
    }

    $('count').textContent = matches.length + (matches.length === 1 ? ' script' : ' scripts');
    $('clear').hidden = !$('query').value;
    document.querySelector('.search kbd').hidden = !$('clear').hidden;
    const ord = $('order').value;
    const usingBatch = isPlanCollection() && !planOrderOverride && (ord === 'newest' || ord === 'default');
    const usingRwViral = isRewriteMode() && !rwOrderOverride && (ord === 'newest' || ord === 'default' || ord === 'viral');
    const usingOrigSeq = section === 'ours' && category === 'all' && !rwOrderOverride && (ord === 'newest' || ord === 'default');
    const usingRecentStatus = (category === 'edited' || category === 'shot' || category === 'hidden') && (ord === 'newest' || ord === 'default' || ord === 'edited');
    $('orderLabel').textContent = usingBatch
      ? 'Batch order'
      : (usingRwViral ? '10M score, best first' : (usingOrigSeq ? 'In number order' : (usingRecentStatus ? (category === 'edited' ? 'Recently edited' : category === 'hidden' ? 'Recently hidden' : 'Recently shot') : $('order').selectedOptions[0].textContent)));
    if ($('hiddenTools')) {
      $('hiddenTools').hidden = !(category === 'hidden' && matches.length > 0);
      if ($('hiddenNote')) $('hiddenNote').textContent = matches.length + ' hidden';
    }
    if (category === 'hidden' && !matches.length) $('hiddenTools').hidden = true;
    $('list').innerHTML = matches.map(listItem).join('');
    $('list').hidden = !matches.length;
    $('noMatch').hidden = !!matches.length;
    const visibleCount = library.filter(it => !isHidden(it.id)).length;
    $('filtered').hidden = !matches.length || matches.length === visibleCount;
    $('filtered').textContent = 'This list (' + matches.length + ')';
    $('single').disabled = !active;
    if ($('expRwSingle')) $('expRwSingle').disabled = !(active && active.rewrite);
    if ($('expRwFiltered')) {
      const rwMatches = matches.filter(x => x.rewrite).length;
      $('expRwFiltered').disabled = !rwMatches;
      $('expRwFiltered').textContent = '10M rewrites in this list (' + rwMatches + ')';
    }
    $('briefSingle').disabled = !(active && active.next10);
    const plannedCount = library.filter(x => !isHidden(x.id) && x.next10).length;
    $('briefNext10').textContent = 'All planned briefs (' + plannedCount + ')';
    $('all').textContent = 'Everything (' + visibleCount + ')';
    if (!remember) $('list').scrollTop = 0;
    show(remember);
    if ($('syncDialog')?.open) renderSyncModal();
  }

  function selectItem(item, save = true) {
    if (!item) return;
    if (active !== item) $('toast').hidden = true;
    active = item;
    lastActive[section] = item;
    if (save && location.hash.slice(1) !== item.id) location.hash = item.id;
    show(true);
    if (expanded) setDrawer(false);
  }

  // Episodes are read in release order, whatever the list is filtered to.
  const walkList = () => section === 'kanha' ? kanhaItems() : matches;
  function navigate(offset) {
    const list = walkList();
    selectItem(list[(active ? list.indexOf(active) : -1) + offset]);
  }

  function openSection(name, keepQuery = false) {
    if (active) lastActive[section] = active;
    const q = $('query').value;
    section = name;
    clearFilters();
    if (keepQuery) $('query').value = q;
    active = (name !== 'kanha' && lastActive[name]) || null;
    refresh();
    const hash = active ? active.id : 'kanha';
    if (location.hash.slice(1) !== hash) location.hash = hash;
  }

  function openHome() {
    if (section !== 'kanha') { openSection('kanha'); return; }
    active = null;
    if (location.hash.slice(1) !== 'kanha') location.hash = 'kanha';
    show(true);
    if (expanded) setDrawer(false);
  }

  function highlightLineAt(t) {
    const ul = $('lines');
    if (!ul) return;
    ul.querySelectorAll('li').forEach(li => {
      const st = parseFloat(li.dataset.start), en = parseFloat(li.dataset.end);
      li.classList.toggle('active-line', t >= st && t <= en + 0.15);
    });
  }

  function ytCommand(func, args = []) {
    const frame = $('ytFrame');
    if (!frame || !frame.contentWindow) return false;
    try {
      frame.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args }), '*');
      return true;
    } catch { return false; }
  }

  function mountYouTube(item, startSec = 0) {
    const shell = document.querySelector('#detail .video-shell');
    if (!shell || !item) return;
    const sec = Math.max(0, Math.floor(startSec || 0));
    if (ytMountedId === item.id && $('ytFrame')) {
      ytTime = sec;
      ytCommand('seekTo', [sec, true]);
      ytCommand('setPlaybackRate', [slowMode ? 0.75 : 1]);
      ytCommand('playVideo');
      ytPaused = false;
      syncPracticeButtons();
      return;
    }
    clearInterval(ytPingTimer);
    ytReady = false;
    ytTime = sec;
    shell.className = 'video-shell embed-yt';
    const originParam = location.protocol.startsWith('http') ? '&origin=' + encodeURIComponent(location.origin) : '';
    const src = 'https://www.youtube.com/embed/' + encodeURIComponent(item.id) +
      '?autoplay=1&rel=0&playsinline=1&enablejsapi=1&start=' + sec + originParam;
    shell.innerHTML =
      '<iframe id="ytFrame" src="' + src + '" title="' + esc(item.title) + '"' +
      ' referrerpolicy="strict-origin-when-cross-origin"' +
      ' allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"' +
      ' allowfullscreen></iframe>';
    const frame = $('ytFrame');
    const ping = () => {
      if (ytReady || !$('ytFrame') || !frame.contentWindow) { clearInterval(ytPingTimer); return; }
      try { frame.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'hp-yt' }), '*'); } catch {}
    };
    frame.addEventListener('load', () => {
      ping();
      ytPingTimer = setInterval(ping, 500);
      setTimeout(() => clearInterval(ytPingTimer), 6000);
    });
    ytMountedId = item.id;
    ytPaused = false;
    if (location.protocol === 'file:' && $('fileTip')) $('fileTip').hidden = false;
    syncPracticeButtons();
  }

  window.addEventListener('message', event => {
    if (!event.origin || !/youtube(-nocookie)?\.com$/.test(event.origin)) return;
    let data = event.data;
    if (typeof data === 'string') {
      try { data = JSON.parse(data); } catch { return; }
    }
    if (!data || typeof data !== 'object' || !ytMountedId || !$('ytFrame')) return;
    if (data.event === 'onReady' || data.event === 'initialDelivery') {
      ytReady = true;
      clearInterval(ytPingTimer);
      if (slowMode) ytCommand('setPlaybackRate', [0.75]);
    }
    if (data.info && typeof data.info === 'object') {
      if (typeof data.info.currentTime === 'number') {
        ytTime = data.info.currentTime;
        highlightLineAt(ytTime);
      }
      if (typeof data.info.playerState === 'number') {
        const ps = data.info.playerState;
        if (ps === 1) { ytPaused = false; syncPracticeButtons(); }
        else if (ps === 2) { ytPaused = true; syncPracticeButtons(); }
        else if (ps === 0) {
          if (loopMode) { ytCommand('seekTo', [0, true]); ytCommand('playVideo'); }
          else { ytPaused = true; syncPracticeButtons(); }
        }
      }
    }
  });

  function mountInstagramEmbed(item) {
    const shell = document.querySelector('#detail .video-shell');
    if (!shell || !item) return;
    shell.className = 'video-shell embed-ig';
    shell.innerHTML =
      '<iframe id="igFrame" src="https://www.instagram.com/reel/' + encodeURIComponent(item.id) + '/embed/"' +
      ' title="' + esc(item.title) + '" referrerpolicy="strict-origin-when-cross-origin"' +
      ' allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    const bar = document.querySelector('#detail .codec-bar');
    if (bar) bar.innerHTML = '<span class="codec-ok online">Instagram Inline Embed</span><span>' + clock(item.seconds) + '</span>';
    const col = document.querySelector('#detail .player-col');
    if (col) col.classList.add('ig-embed');
    const pb = document.querySelector('#detail .practice-bar');
    if (pb) pb.querySelectorAll('[data-local-only], #pPlay').forEach(el => { el.hidden = true; });
    if ($('playInline')) $('playInline').hidden = true;
  }

  function syncPracticeButtons() {
    const vid = $('player');
    const playBtn = $('playInline');
    const pPlay = $('pPlay');
    if (vid) {
      vid.playbackRate = slowMode ? 0.75 : 1;
      vid.loop = loopMode;
      const playing = !vid.paused && !vid.ended;
      if (playBtn) playBtn.innerHTML = (playing ? icon('pause') + '<span>Pause video</span>' : icon('play') + '<span>Play here</span>');
      if (pPlay) pPlay.innerHTML = (playing ? icon('pause') + 'Pause' : icon('play') + 'Play');
    } else if (active && !isIG(active) && !isLocal(active) && !noVideo(active)) {
      const mounted = ytMountedId === active.id && !!$('ytFrame');
      if (mounted) ytCommand('setPlaybackRate', [slowMode ? 0.75 : 1]);
      if (playBtn) playBtn.innerHTML = (mounted && !ytPaused ? icon('pause') + '<span>Pause video</span>' : icon('play') + '<span>Play here</span>');
      if (pPlay) pPlay.innerHTML = (mounted && !ytPaused ? icon('pause') + 'Pause' : icon('play') + 'Play');
    }
    if ($('pSlow')) $('pSlow').setAttribute('aria-pressed', String(slowMode));
    if ($('pLoop')) $('pLoop').setAttribute('aria-pressed', String(loopMode));
    if ($('pPin')) $('pPin').setAttribute('aria-pressed', String(pinnedMobile));
  }

  function rewind3s() {
    const vid = $('player');
    if (vid) {
      vid.currentTime = Math.max(0, vid.currentTime - 3);
      vid.play().catch(() => {});
      return;
    }
    if (active && !isIG(active) && !isLocal(active) && !noVideo(active)) {
      if (ytMountedId === active.id && $('ytFrame')) {
        const target = Math.max(0, ytTime - 3);
        ytTime = target;
        ytCommand('seekTo', [target, true]);
        ytCommand('playVideo');
        ytPaused = false;
        syncPracticeButtons();
      } else {
        mountYouTube(active, 0);
      }
    }
  }

  function togglePlayInline() {
    if (!active || noVideo(active)) return;
    const vid = $('player');
    if (vid) {
      if (vid.paused) vid.play().catch(() => {});
      else vid.pause();
      syncPracticeButtons();
      return;
    }
    if (!isIG(active) && !isLocal(active)) {
      if (ytMountedId === active.id && $('ytFrame')) {
        if (ytPaused) { ytCommand('playVideo'); ytPaused = false; }
        else { ytCommand('pauseVideo'); ytPaused = true; }
        syncPracticeButtons();
      } else {
        mountYouTube(active, 0);
      }
      return;
    }
    if (isLocal(active)) {
      notify('Open locally via Open HeeraPadam Library.bat to play this local clip');
      return;
    }
    if ($('igFrame')) {
      $('igFrame').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      notify('Tap the play button inside the Instagram player');
    }
  }

  function seekPlayer(sec) {
    if (!active || noVideo(active)) return;
    const vid = $('player');
    if (vid) {
      const go = () => {
        vid.currentTime = Math.max(0, Math.min(sec, vid.duration || sec));
        vid.playbackRate = slowMode ? 0.75 : 1;
        vid.play().catch(() => {});
      };
      if (vid.readyState >= 1) go();
      else { vid.addEventListener('loadedmetadata', go, { once: true }); vid.load(); }
      return;
    }
    if (!isIG(active) && !isLocal(active)) {
      mountYouTube(active, sec);
      return;
    }
    notify(isLocal(active) ? 'Local clip — open locally via Open HeeraPadam Library.bat to seek video' : 'Playing via Instagram embed — use the inline player controls');
  }

  function setControls() {
    if (!active) return;
    const ul = $('lines');
    if (!ul) return;
    const usingRw = !!(active.rewrite && (viewMode === 'rewrite' || isOriginal(active)));
    const bilingual = usingRw ? hasRewriteBilingual(active) : hasBilingual(active);
    const mode = bilingual ? scriptMode : 'dev';
    if ($('times')) $('times').checked = times;
    ul.classList.toggle('plain', !usingRw && !times);
    ul.classList.toggle('only-rom', bilingual && mode === 'roman');
    ul.querySelectorAll('.line-dev').forEach(el => { el.hidden = bilingual && mode === 'roman'; });
    ul.querySelectorAll('.line-rom').forEach(el => { el.hidden = !bilingual || mode === 'dev'; });
    document.querySelectorAll('[data-smode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.smode === mode)));
    $('detail').style.setProperty('--delta', (fontStep * 2) + 'px');
    document.body.dataset.smode = mode;
    if ($('smaller')) $('smaller').disabled = fontStep <= -2;
    if ($('larger')) $('larger').disabled = fontStep >= 5;
  }

  function highlight(text) {
    const query = normalize($('query').value).split(' ').filter(Boolean);
    if (!query.length) return esc(text);
    return String(text).split(/([^\p{L}\p{M}\p{N}]+)/gu).map(part => {
      const word = normalize(part);
      return word && query.some(term => word.includes(term)) ? '<mark>' + esc(part) + '</mark>' : esc(part);
    }).join('');
  }

  function transcriptLine(item, line, idx) {
    const text = clock(line.start);
    const stamp = '<button type="button" class="stamp" data-seek="' + line.start + '" title="Play inline from ' + text + '" aria-label="Play inline from ' + text + '">' + text + '</button>';
    const devLang = hasHindi(line.text) ? ' lang="hi"' : '';
    const devSpan = '<span class="line-dev"' + devLang + '>' + highlight(line.text) + '</span>';
    const romSpan = (line.roman && line.roman !== line.text && hasHindi(line.text))
      ? '<span class="line-rom">' + highlight(line.roman) + '</span>' : '';
    return '<li data-idx="' + idx + '" data-start="' + line.start + '" data-end="' + line.end + '">' +
      stamp + '<span class="line-wrap">' + devSpan + romSpan + '</span></li>';
  }

  function beatClass(beat) {
    const b = String(beat || '').toUpperCase();
    if (b === 'HOOK') return 'b-hook';
    if (b === 'B&W DIP') return 'b-dip';
    if (b === 'TURN') return 'b-turn';
    if (b === 'LOOP') return 'b-loop';
    return 'b-build';
  }

  function rewriteLine(seg, idx, prevBeat) {
    const devLang = hasHindi(seg.text) ? ' lang="hi"' : '';
    const devSpan = '<span class="line-dev"' + devLang + '>' + highlight(seg.text) + '</span>';
    const romSpan = (seg.roman && seg.roman !== seg.text && hasHindi(seg.text))
      ? '<span class="line-rom">' + highlight(seg.roman) + '</span>' : '';
    return '<li data-idx="' + idx + '">' +
      '<span class="beat-tag ' + beatClass(seg.beat) + '">' + (seg.beat === prevBeat ? '' : esc(seg.beat === 'B&W DIP' ? 'Hush' : seg.beat)) + '</span>' +
      '<span class="line-wrap">' + devSpan + romSpan + '</span></li>';
  }

  function buildRewriteText(items) {
    const sections = items.filter(x => x.rewrite).map(item => {
      const rw = item.rewrite;
      return [
        '#' + pad(item.n) + '  [' + rw.tier + '-TIER · ' + rw.score + '/100 · ~' + rw.target_seconds + 's · ' + rw.hook_style + ']  ' + rw.title,
        'Roman: ' + rw.roman_title,
        (isOriginal(item) ? 'Source: HeeraPadam 10M Original Script' : 'Source Ref: ' + item.title + ' (' + item.speaker + ') · ' + videoURL(item)),
        'Hook Before: ' + rw.original_hook,
        'Hook After (10M): ' + rw.new_hook,
        'Why 10M: ' + rw.why_10m,
        '',
        ...rw.segments.map(s => '[' + s.beat + '] ' + s.text + (s.roman && s.roman !== s.text ? '\r\n       ' + s.roman : '')),
        '',
        'EDIT CUES · whole picture at full width, no zoomed-in crop · one subtitle line, 6 words at most',
        '- Hush: ' + rw.cues.bw_dip,
        '- Music change, on the turn: ' + rw.cues.turn,
        '- Accent Words: ' + (rw.cues.accent_words || []).join(', '),
        '- Loop / Share Trigger: ' + rw.cues.loop_trigger
      ].join('\r\n');
    });
    return '\ufeffHeeraPadam 10M Rewrites  /  ' + sections.length + (sections.length === 1 ? ' script' : ' scripts') +
      '\r\nEngineered from @heerapadam channel audit · 18–34 s, 6-word subtitles\r\n\r\n' +
      sections.join('\r\n\r\n============================================================\r\n\r\n');
  }

  function reveal() {
    const current = $('list').querySelector('[aria-current=true]');
    if (!current) return;
    const list = $('list');
    const offset = current.getBoundingClientRect().top - list.getBoundingClientRect().top;
    if (offset < 0) list.scrollTop += offset;
    else if (offset + current.offsetHeight > list.clientHeight) list.scrollTop += offset + current.offsetHeight - list.clientHeight;
  }

  function buildBriefText(v) {
    const n10 = v.next10;
    if (!n10) return buildTranscriptText([v]);
    const b = batchOf(v);
    const lines = [
      'HEERAPADAM · VIDEO #' + pad(v.n) + ' (BATCH ' + b + ' · #' + n10.number + ') — ' + v.roman.toUpperCase(),
      (v.title !== v.roman ? 'Title: ' + v.title + ' (' + v.roman + ')' : 'Title: ' + v.title),
      'Category: ' + (v.kind === 'shayari' ? 'Shayari & Poetry' : 'Talk') + ' · Language: ' + (v.language || '') + ' · Role: ' + n10.role,
      'Source: ' + n10.source_label + ' · ' + v.speaker + ' (' + v.channel + ') · ' + videoURL(v),
      (v.video_file ? 'File: ' + v.video_file + ' (' + v.width + 'x' + v.height + ', ' + v.fps + ' fps, ' + (v.vcodec || 'H264').toUpperCase() + '+' + (v.acodec || 'AAC').toUpperCase() + ', ' + v.duration + 's)' : ''),
      '',
      'WHY IT WORKS',
      n10.why_it_works,
      '',
      'KEY CUES',
      '- Hook (' + n10.cues.hook.label + '): ' + n10.cues.hook.note,
      '- Hush (' + n10.cues.dip.label + '): ' + n10.cues.dip.note,
      '- Turn / Payoff (' + n10.cues.turn.label + '): ' + n10.cues.turn.note,
      '',
      'TRANSCRIPT',
      ...v.segments.map(s => '[' + clock(s.start) + '] ' + s.text + (s.roman && s.roman !== s.text ? '  |  ' + s.roman : '')),
      '',
      'HEERAPADAM SHOOT & EDIT BREAKDOWN',
      '- Shoot & Mic Framing: ' + n10.breakdown.shoot_framing,
      '- Frame-0 Hook & Hairline: ' + n10.breakdown.frame0_hook,
      '- 0–5 s Hook Framing Cuts: ' + n10.breakdown.hook_cuts,
      '- Captions & Accents: ' + n10.breakdown.caption_style,
      '- Hush and turn: ' + n10.breakdown.bw_and_turn,
      '- Epidemic Piano Cue: ' + n10.breakdown.music_cue,
      '- Remotion / Premiere: ' + n10.breakdown.pipeline_notes
    ].filter(x => x !== undefined);
    return lines.join('\r\n');
  }

  function buildTranscriptText(items) {
    const sections = items.map(item => isKanha(item) ? buildEpisodeText(item) : [
      pad(item.n) + '   ' + item.title + (item.title !== item.roman ? ' (' + item.roman + ')' : ''),
      item.speaker + (item.speaker === item.channel ? '' : ' · ' + item.channel),
      videoURL(item),
      ...(item.note ? [item.note] : []), '',
      ...item.segments.map(s => '[' + clock(s.start) + '] ' + s.text + (s.roman && s.roman !== s.text ? '\r\n       ' + s.roman : ''))
    ].join('\r\n'));
    return '\ufeffHeeraPadam  /  ' + items.length + (items.length === 1 ? ' transcript' : ' transcripts') +
      '\r\nApproximate timestamps. Background music omitted.\r\n\r\n' + sections.join('\r\n\r\n——————————————\r\n\r\n');
  }

  /* ---------- Kanha ki Duniya ---------- */
  const VERIFY_LABEL = { ok: 'Verified', change: 'To change', '': 'To read' };
  const BEAT_LABEL = { HOOK: 'Hook', WELCOME: 'Welcome', WOUND: 'Wound', SCENE: 'Scene', VERSE: 'Verse', TURN: 'Turn', LAND: 'Landing', OUTRO: 'Follow line' };
  const SOURCE_LABEL = { text: 'From scripture', poet: 'From a poet', tradition: 'From tradition', folk: 'A folk story', ours: 'Our own verse' };
  const stateIcon = v => v === 'ok' ? icon('check') : (v === 'change' ? icon('pencil') : '');
  const hookKey = item => item.hooks.B && getState(item.id).hook === 'B' ? 'B' : 'A';
  const hookNote = item => item.hooks.B ? ', hook ' + hookKey(item) : '';
  const tuneOf = () => kanha?.themes.find(x => x.n === getState(kanha.state_id).theme) || null;
  const kanhaTouched = () => !!kanha && (!!tuneOf() || kanha.items.some(v => { const r = reviewOf(v); return !v.old && (r.verify || r.note); }));
  const tally = () => {
    const eps = kanhaItems(), ready = eps.filter(v => !v.old);
    const ok = ready.filter(v => verifyOf(v) === 'ok').length, change = ready.filter(v => verifyOf(v) === 'change').length;
    return { eps, ready, ok, change, left: ready.length - ok - change, old: eps.length - ready.length };
  };

  function episodeRow(item) {
    const state = verifyOf(item);
    return '<button class="result ep-row' + (item.old ? ' is-old' : '') + (isHidden(item.id) ? ' is-hidden' : '') + '" type="button" data-id="' + item.id + '">' +
      '<span class="ep-no">' + pad(item.ep) + '</span>' +
      '<span class="item-info"><span class="item-title">' + esc(item.title) + '</span><span class="by">' + (item.old ? 'Old draft, to be rewritten' : esc(item.hooks[hookKey(item)].text)) + '</span></span>' +
      (item.old ? '</button>' : '<span class="ep-state s-' + (state || 'none') + '" title="' + VERIFY_LABEL[state] + '">' + stateIcon(state) + '<span class="visually-hidden">' + VERIFY_LABEL[state] + '</span></span></button>');
  }

  function buildReviewText() {
    const { ready, ok, change, left, old } = tally();
    const tune = tuneOf();
    return [
      'KANHA KI DUNIYA: MY REVIEW',
      ok + ' verified, ' + change + ' to change, ' + left + ' not read yet',
      'Opening tune: ' + (tune ? 'option ' + tune.n + ' (' + tune.title + ')' : 'not chosen yet'),
      '',
      ...ready.map(v => {
        const st = reviewOf(v);
        const state = (st.verify === 'ok' ? 'verified' : (st.verify === 'change' ? 'CHANGE' : 'not read yet')) + hookNote(v);
        return 'EP ' + pad(v.ep) + ' ' + v.title + ': ' + state + (st.note ? '\n   Note: ' + st.note.trim().replace(/\s*\n\s*/g, ' / ') : '');
      }),
      ...(old ? ['', old + ' old drafts are waiting to be rewritten.'] : [])
    ].join('\n');
  }

  // The script with the chosen hook in place of the first line.
  const beatsOf = item => item.beats.map(b => b.beat === 'HOOK' && hookKey(item) === 'B'
    ? { ...b, lines: [...item.hooks.B.lines, ...b.lines.filter(l => l.pause)] } : b);

  // A poem is read in couplets. Two lines belong together; a pause only ever falls between couplets.
  const coupletsOf = beat => {
    const out = [];
    for (const l of beat.lines) {
      const last = out[out.length - 1];
      if (l.pause) out.push({ pause: l.pause });
      else if (last && !last.pause && last.lines.length < 2) last.lines.push(l);
      else out.push({ lines: [l] });
    }
    return out;
  };
  const poemText = (v, mode) => v.beats.flatMap(b => coupletsOf(b)).filter(c => c.lines)
    .flatMap((c, i) => [...(i ? [''] : []), ...c.lines.map(l => mode === 'dev' ? l.d : l.r)]);

  function buildEpisodeText(v) {
    const h = v.hooks[hookKey(v)];
    const strip = html => { const el = document.createElement('div'); el.innerHTML = html; return el.textContent; };
    return [
      'KANHA KI DUNIYA · EPISODE ' + pad(v.ep) + ' · ' + v.title + '  (#' + v.n + ')',
      v.speaker + ' · ' + v.mood + ' · ' + h.seconds + ' s · ' + v.who,
      'Status: ' + (v.old ? 'Old draft, to be rewritten' : VERIFY_LABEL[verifyOf(v)]) + hookNote(v) + (reviewOf(v).note ? ' · Note: ' + reviewOf(v).note : ''),
      '',
      ...v.poem ? poemText(v, 'dev').concat('', poemText(v, 'roman')) : beatsOf(v).flatMap(b => ['— ' + BEAT_LABEL[b.beat].toUpperCase(), ...b.lines.map(l => l.pause ? '(' + l.pause + ')' : l.d + '\r\n    ' + l.r)]),
      '',
      'Source: ' + strip([v.source.lead, ...v.source.notes].filter(Boolean).join(' ')),
      'Turn: ' + strip(v.turn),
      ...(v.onScreen ? ['On screen: ' + strip(v.onScreen)] : []),
      'Music: ' + strip(v.music),
      'Voice: ' + strip(v.performance) + (v.phonetics ? ' Say it: ' + strip(v.phonetics) : ''),
      '',
      'Cover: ' + v.publish.cover, 'Caption: ' + v.publish.caption, 'Source line: ' + v.publish.source,
      'Pinned comment: ' + v.publish.pinned, 'YouTube title: ' + v.publish.youtube, 'Hashtags: ' + v.publish.tags
    ].join('\r\n');
  }

  // Tunes: loaded once so they start at once; starting one stops the other.
  const tunePlayers = kanhaAudio ? Object.fromEntries(kanha.themes.map(x => [x.n, new Audio(kanhaAudio[x.n])])) : null;
  let tunePlaying = 0;
  function syncTunes() {
    const picked = getState(kanha.state_id).theme || 0;
    const now = tunePlaying ? tunePlayers[tunePlaying] : null;
    const at = now?.duration ? now.currentTime / now.duration : 0;
    $('detail').querySelectorAll('[data-tune]').forEach(card => {
      const n = Number(card.dataset.tune), on = n === tunePlaying;
      card.classList.toggle('picked', n === picked);
      card.classList.toggle('playing', on);
      const play = card.querySelector('.tune-play'), pick = card.querySelector('.tune-pick');
      if (play.dataset.on !== String(on)) {
        play.dataset.on = String(on);
        play.innerHTML = icon(on ? 'pause' : 'play');
        play.setAttribute('aria-label', (on ? 'Stop' : 'Play') + ' option ' + n);
      }
      pick.setAttribute('aria-pressed', String(n === picked));
      pick.innerHTML = n === picked ? icon('check') + 'Your tune' : 'Use this tune';
      const bars = card.querySelectorAll('.wave i');
      bars.forEach((b, i) => b.classList.toggle('on', on && i / bars.length < at));
    });
    if (tunePlaying) requestAnimationFrame(syncTunes);
  }
  function stopTune() {
    if (!tunePlaying) return;
    tunePlayers[tunePlaying].pause();
    tunePlaying = 0;
    syncTunes();
  }
  if (tunePlayers) for (const a of Object.values(tunePlayers)) { a.preload = 'auto'; a.addEventListener('ended', () => { tunePlaying = 0; syncTunes(); }); }

  function renderHome() {
    const { eps, ready, ok, change, left, old } = tally();
    const next = ready.find(v => !verifyOf(v));
    const quote = lines => '<p class="fixed-dev" lang="hi">' + lines.map(l => esc(l.d)).join('<br>') + '</p><p class="fixed-rom">' + lines.map(l => esc(l.r)).join('<br>') + '</p>';
    $('detail').className = 'home';
    $('detail').innerHTML =
      '<header class="home-head">' +
        '<h1>Kanha ki Duniya</h1>' +
        '<p class="home-lead">' + (old ? 'The scripts are being rewritten as poems. Read the ones that are ready, then mark each one verified or say what should change.' : left ? 'Read an episode, then mark it verified or say what should change.' : 'You have checked every episode. Copy your review and paste it into the chat.') + '</p>' +
        '<ol class="ep-strip" aria-label="Episodes">' + eps.map(v => {
          const s = verifyOf(v);
          return '<li><button type="button" class="' + (v.old ? 's-old' : 's-' + (s || 'none')) + '" data-open="' + v.id + '" title="' + esc(v.title) + '" aria-label="Episode ' + v.ep + ', ' + esc(v.title) + ', ' + (v.old ? 'old draft' : VERIFY_LABEL[s]) + '">' + pad(v.ep) + '</button></li>';
        }).join('') + '</ol>' +
        '<p class="home-count"><b>' + ok + '</b> verified <span>·</span> <b>' + change + '</b> to change <span>·</span> <b>' + left + '</b> to read' + (old ? ' <span>·</span> <b>' + old + '</b> waiting for a rewrite' : '') + '</p>' +
        '<div class="links">' +
          (next ? '<button type="button" class="primary" data-open="' + next.id + '">' + (ok + change ? 'Continue with episode ' : 'Start with episode ') + pad(next.ep) + icon('right') + '</button>' : '') +
          '<button type="button" class="' + (next ? 'outline' : 'primary') + '" id="copyReview">' + icon('copy') + 'Copy my review</button>' +
        '</div>' +
      '</header>' +
      '<section class="home-part"><h2>Choose the opening tune</h2>' +
        '<p class="part-lead">It plays under the welcome and comes back at the end, the same in every episode.' + (tunePlayers ? '' : ' The music is licensed, so it only plays in the file on your computer: HeeraPadam - Video References.html.') + '</p>' +
        '<div class="tunes">' + kanha.themes.map(x =>
          '<article class="tune" data-tune="' + x.n + '">' +
            '<div class="tune-top"><button type="button" class="tune-play"' + (tunePlayers ? '' : ' disabled') + ' aria-label="Play option ' + x.n + '">' + icon('play') + '</button>' +
              '<div><h3>Option ' + x.n + '</h3><p>' + esc(x.shape) + '</p></div></div>' +
            '<div class="wave" aria-hidden="true">' + x.peaks.map(k => '<i style="height:' + Math.max(6, Math.round(Math.sqrt(k) * 100)) + '%"></i>').join('') + '</div>' +
            '<p class="tune-why">' + esc(x.why) + '</p>' +
            '<p class="tune-src">' + x.seconds.toFixed(1) + ' s, flute from “' + esc(x.title) + '” by ' + esc(x.artist) + '</p>' +
            '<button type="button" class="outline tune-pick" aria-pressed="false">Use this tune</button>' +
          '</article>').join('') + '</div></section>' +
      '<section class="home-part"><h2>The same in every episode</h2>' +
        '<div class="fixed"><div><h3>After the hook</h3>' + quote(kanha.welcome) + '</div><div><h3>At the end</h3>' + quote(kanha.outro) + '</div></div></section>';
    $('detail').querySelectorAll('[data-open]').forEach(b => { b.onclick = () => selectItem(library.find(v => v.id === b.dataset.open)); });
    $('copyReview').onclick = () => copy(buildReviewText(), 'Review copied. Paste it into the chat.');
    $('detail').querySelectorAll('[data-tune]').forEach(card => {
      const n = Number(card.dataset.tune);
      card.querySelector('.tune-play').onclick = () => {
        if (tunePlaying === n) { stopTune(); return; }
        stopTune();
        tunePlaying = n;
        tunePlayers[n].currentTime = 0;
        tunePlayers[n].play().then(syncTunes, () => { if (tunePlaying !== n) return; tunePlaying = 0; syncTunes(); notify('The tune could not play in this browser'); });
      };
      card.querySelector('.tune-pick').onclick = () => {
        const off = getState(kanha.state_id).theme === n;
        saveField(kanha.state_id, 'theme', off ? 0 : n);
        syncTunes();
        notify(off ? 'Tune choice cleared' : 'Option ' + n + ' chosen');
      };
    });
    syncTunes();
  }

  function renderEpisode(v) {
    const pick = hookKey(v), h = v.hooks[pick];
    const line = l => l.pause
      ? '<p class="pause">' + esc(l.pause) + '</p>'
      : '<div class="line-wrap' + (l.turn ? ' is-turn' : '') + '"><span class="line-dev" lang="hi">' + highlight(l.d) + '</span><span class="line-rom">' + highlight(l.r) + '</span></div>';
    // On a narrow screen a line of verse breaks only at its own pause, where the subtitle breaks too.
    const verse = (l, k) => '<span class="verse">' + (l.subs || [l]).map(s => '<span class="half">' + highlight(s[k]) + '</span>').join(' ') + '</span>';
    const couplet = c => c.pause
      ? '<p class="pause">' + esc(c.pause) + '</p>'
      : '<div class="couplet"><p class="line-dev" lang="hi">' + c.lines.map(l => verse(l, 'd')).join('') + '</p><p class="line-rom">' + c.lines.map(l => verse(l, 'r')).join('') + '</p></div>';
    const choice = L => '<label class="hook-card"><input type="radio" name="hook" value="' + L + '"' + (L === pick ? ' checked' : '') + '>' +
      '<span class="hook-body"><span class="hook-name">Hook ' + L + ' <small>' + esc(v.hooks[L].type) + '</small></span><span class="hook-text">' + esc(v.hooks[L].text) + '</span></span></label>';
    const pub = [['Cover', 'cover'], ['Caption', 'caption'], ['Source line', 'source'], ['Pinned comment', 'pinned'], ['YouTube title', 'youtube'], ['Hashtags', 'tags']];
    $('detail').className = 'episode' + (v.poem ? ' poem' : '');
    $('detail').innerHTML =
      (isHidden(v.id) ? hiddenBannerHTML : '') +
      '<header class="ep-head">' +
        '<p class="ep-kicker">Episode ' + pad(v.ep) + '<span>' + esc(v.speaker) + '</span></p>' +
        '<h1>' + highlight(v.title) + '</h1>' +
        '<p class="ep-for">' + esc(v.who) + '</p>' +
        '<p class="ep-facts"><span>' + esc(v.mood) + '</span><span>' + h.seconds.toFixed(1) + ' s in all</span><span>' + (v.poem ? v.beats.filter(b => !b.wrap).flatMap(coupletsOf).filter(c => c.lines).length + ' couplets' : h.words + ' words in the story') + '</span></p>' +
      '</header>' +
      (v.old ? '<p class="ask"><strong>Old draft.</strong> It will be rewritten as a poem, so there is nothing to verify here yet.</p>' : v.review ? '<p class="ask"><strong>Ask your devotee reviewer.</strong> ' + esc(v.review.charAt(0).toUpperCase() + v.review.slice(1)) + '</p>' : '') +
      '<div class="ep-grid">' +
        '<section class="ep-script" aria-label="Script">' +
          (v.hooks.B ? '<fieldset class="hooks"><legend>Opening line</legend>' + choice('A') + choice('B') + '</fieldset>' : '') +
          '<div class="script-tools"><div class="seg" role="group" aria-label="Script display">' +
              '<button type="button" data-smode="both">Both</button><button type="button" data-smode="dev">देवनागरी</button><button type="button" data-smode="roman">Roman</button></div>' +
            '<div class="adjust"><div class="font"><button type="button" id="smaller" aria-label="Smaller text" title="Smaller text (−)">A−</button><button type="button" id="larger" aria-label="Larger text" title="Larger text (+)">A+</button></div>' +
            '<button type="button" class="outline" id="copy" aria-label="Copy the script">' + icon('copy') + '<span>Copy</span></button></div></div>' +
          '<ol class="lines beats" id="lines">' + beatsOf(v).map(b =>
            '<li class="beat b-' + b.beat.toLowerCase() + (b.wrap ? ' wrap' : '') + '"><span class="beat-name">' + BEAT_LABEL[b.beat] + '</span><div class="beat-lines">' + (v.poem ? coupletsOf(b).map(couplet) : b.lines.map(line)).join('') + '</div></li>').join('') + '</ol>' +
        '</section>' +
        '<aside class="ep-side" aria-label="Notes on this script">' +
          '<section class="note-card"><h2>' + (SOURCE_LABEL[v.source.kind.split(',')[0]] || 'Source') + '</h2>' +
            (v.source.lead ? '<p>' + v.source.lead + '</p>' : '') + (v.source.notes.length ? '<ul>' + v.source.notes.map(x => '<li>' + x + '</li>').join('') + '</ul>' : '') + '</section>' +
          '<section class="note-card"><h2>Voice and music</h2><dl class="facts">' +
            [['Turn', v.turn], ['Voice', v.performance], ['Say it', v.phonetics], ['Music', v.music], ['On screen', v.onScreen]].filter(x => x[1]).map(([a, b]) => '<div><dt>' + a + '</dt><dd>' + b + '</dd></div>').join('') + '</dl></section>' +
          panel('publish', 'Cover, caption and title', '<dl class="facts">' + pub.map(([a, k]) =>
            '<div><dt>' + a + '</dt><dd>' + esc(v.publish[k]) + '</dd><button type="button" class="quiet" data-copy="' + k + '" aria-label="Copy ' + a.toLowerCase() + '">' + icon('copy') + '</button></div>').join('') + '</dl>') +
        '</aside>' +
      '</div>';
    setControls();
    $('smaller').onclick = () => changeSize(-1);
    $('larger').onclick = () => changeSize(1);
    $('detail').querySelectorAll('[data-smode]').forEach(b => { b.onclick = () => { scriptMode = b.dataset.smode; setControls(); }; });
    $('detail').querySelectorAll('[name=hook]').forEach(b => { b.onchange = () => {
      saveField(v.id, 'hook', b.value);
      refresh(true);
      $('detail').querySelector('[name=hook]:checked')?.focus({ preventScroll: true });
      notify('Hook ' + b.value + ' is in the script');
    }; });
    $('detail').querySelectorAll('[data-copy]').forEach(b => { b.onclick = () => copy(v.publish[b.dataset.copy], 'Copied'); });
    $('copy').onclick = () => copy(v.poem ? (scriptMode === 'both' ? [...poemText(v, 'dev'), '', '', ...poemText(v, 'roman')] : poemText(v, scriptMode)).join('\n') : beatsOf(v).flatMap(b => b.lines).filter(l => l.r)
      .map(l => scriptMode === 'dev' ? l.d : (scriptMode === 'roman' ? l.r : l.d + '\n' + l.r)).join(scriptMode === 'both' ? '\n\n' : '\n'), 'Script copied');
    if ($('restoreInline')) $('restoreInline').onclick = () => setHidden(v, false);
  }

  let noteTimer, notePending = null;
  function flushNote() {
    clearTimeout(noteTimer);
    if (!notePending) return;
    const { id, text } = notePending;
    notePending = null;
    if ((getState(id).note || '') !== text) saveField(id, 'note', text);
    if ($('vSaved')) $('vSaved').textContent = 'Saved';
  }
  function setVerify(value) {
    if (!active || !isKanha(active) || active.old) return;
    flushNote();
    const v = active, same = verifyOf(v) === value;
    saveField(v.id, 'verify', same ? '' : value);
    refresh(true);
    if (same) notify('Mark removed');
    else if (value === 'ok') notify(tally().left || tally().old ? 'Episode ' + pad(v.ep) + ' verified' : 'Every episode is checked. Copy your review from the overview.');
    if (!same && value === 'change') $('vNote').focus();
  }
  function renderVerifyBar() {
    const bar = $('verifyBar');
    const show = !!active && isKanha(active) && !active.old && !focused;
    bar.hidden = !show;
    if (!show) { bar.dataset.for = ''; return; }
    const st = reviewOf(active), state = st.verify;
    const eps = kanhaItems().filter(v => !v.old), after = eps[eps.indexOf(active) + 1];
    if (bar.dataset.for !== active.id) {
      bar.dataset.for = active.id;
      bar.innerHTML =
        '<div class="vb-note" id="vbNote"><label for="vNote"></label><textarea id="vNote" rows="2" maxlength="' + NOTE_MAX + '" placeholder="For example: line 3 sounds too formal"></textarea><span id="vSaved" role="status"></span></div>' +
        '<div class="vb-main"><button type="button" class="vbtn ok" id="vOk">' + icon('check') + '<span>Verified</span></button>' +
        '<button type="button" class="vbtn change" id="vChange">' + icon('pencil') + '<span>Needs a change</span></button>' +
        '<button type="button" class="outline vb-next" id="vNext"></button></div>';
      $('vNote').value = st.note || '';
      $('vOk').onclick = () => setVerify('ok');
      $('vChange').onclick = () => setVerify('change');
      const id = active.id;
      $('vNote').oninput = () => {
        notePending = { id, text: $('vNote').value };
        $('vSaved').textContent = '';
        clearTimeout(noteTimer);
        noteTimer = setTimeout(flushNote, 500);
      };
      $('vNote').onblur = flushNote;
    } else if (document.activeElement !== $('vNote') && !notePending) $('vNote').value = st.note || '';
    $('vOk').setAttribute('aria-pressed', String(state === 'ok'));
    $('vChange').setAttribute('aria-pressed', String(state === 'change'));
    $('vbNote').hidden = state !== 'change' && !st.note;
    $('vbNote').querySelector('label').textContent = state === 'change' ? 'What should change?' : 'Your note';
    $('vNext').innerHTML = after ? '<span>Next<span class="vb-title">: ' + esc(after.title) + '</span></span>' + icon('right') : '<span>Overview</span>' + icon('right');
    $('vNext').onclick = () => after ? selectItem(after) : openHome();
  }
  window.addEventListener('pagehide', flushNote);

  // Details that stay as you left them while you move from script to script.
  const openPanels = new Set();
  const panel = (key, title, html) => html
    ? '<details class="more" data-panel="' + key + '"' + (openPanels.has(key) ? ' open' : '') + '><summary><span>' + title + '</span>' + icon('down') + '</summary><div class="more-body">' + html + '</div></details>' : '';
  const hiddenBannerHTML = '<div class="hidden-banner"><strong>' + icon('eyeOff') + 'Hidden from the list</strong><button type="button" class="outline" id="restoreInline">Put it back</button></div>';
  let renderedKey = '', renderedId = '';

  function show(scrollList) {
    const list = walkList();
    const pos = list.indexOf(active);
    const home = section === 'kanha' && !active;
    document.body.dataset.view = home ? 'home' : 'script';
    if (!home) stopTune();
    flushNote();
    $('prev').disabled = pos <= 0;
    $('next').disabled = pos >= list.length - 1;
    $('position').innerHTML = home ? 'Overview' : (section === 'kanha' && active ? '<span class="wide">Episode </span>' + active.ep + ' of ' + kanha.items.length : (active ? pos + 1 : 0) + ' of ' + list.length);
    $('emptyReader').hidden = !!active || home;
    $('detail').hidden = !active && !home;
    for (const id of ['focus', 'toggleShot', 'toggleEdited']) { $(id).disabled = !active; $(id).hidden = home; }
    $('toggleHidden').disabled = !active;
    $('single').disabled = !active;
    $('briefSingle').disabled = !(active && active.next10);
    for (const row of $('list').children) {
      if (row.dataset.id === active?.id) row.setAttribute('aria-current', 'true');
      else row.removeAttribute('aria-current');
    }
    if (home) $('kanhaHome').setAttribute('aria-current', 'true'); else $('kanhaHome').removeAttribute('aria-current');
    if (scrollList) reveal();
    updateProgressUI();
    renderVerifyBar();

    // Marking a script must not reload it: the page keeps its place and a playing video keeps playing.
    const key = home
      ? 'home|' + kanhaItems().map(v => v.id + verifyOf(v)).join()
      : [active?.id, viewMode, active && isHidden(active.id), active && isKanha(active) ? hookKey(active) : '', $('query').value.trim()].join('|');
    if (key === renderedKey) return;
    const sameScript = renderedId === (active?.id || 'home');
    const keepScroll = sameScript ? $('scroll').scrollTop : 0;
    renderedKey = key;
    renderedId = active?.id || 'home';

    if (home || !active || isKanha(active)) {
      clearInterval(ytPingTimer);
      ytMountedId = null;
      document.title = (active ? active.title : (home ? 'Kanha ki Duniya' : 'Scripts')) + ' · HeeraPadam';
      if (home) renderHome();
      else if (active) renderEpisode(active);
      else $('detail').replaceChildren();
      $('scroll').scrollTop = keepScroll;
      return;
    }
    $('scroll').scrollTop = 0;

    const v = active;
    const ig = isIG(v);
    const localOnly = isLocal(v);
    const origScript = isOriginal(v);
    const rw = v.rewrite || null;
    const usingRw = !!(rw && (viewMode === 'rewrite' || origScript));
    const n10 = v.next10 || null;
    const platform = origScript ? 'HeeraPadam original' : (localOnly ? 'Local Video' : (ig ? 'Instagram' : 'YouTube'));
    const checked = v.checked || (ig ? '16 December 2026' : '15 December 2026');
    const titleLang = hasHindi(v.title) ? ' lang="hi"' : '';
    const bilingual = usingRw ? hasRewriteBilingual(v) : hasBilingual(v);
    const hasExtUrl = !origScript && (!localOnly || !!v.url);
    const link = ' target="_blank" rel="noopener noreferrer" href="' + esc(videoURL(v)) + '"';
    clearInterval(ytPingTimer);
    ytMountedId = null;
    ytPaused = false;
    ytReady = false;
    ytTime = 0;
    document.title = (usingRw ? rw.title : v.title) + ' · HeeraPadam';
    $('detail').className = v.kind + (pinnedMobile ? ' pinned' : '');

    const eyebrow =
      '<div class="eyebrow">' +
        '<span class="badge">' + (v.kind === 'shayari' ? icon('feather') + 'Shayari' : icon('mic') + 'Talk') + '</span>' +
        '<span class="ref">#' + pad(v.n) + ' · ' + platform + '</span>' +
        (n10 ? '<span class="pill">Batch ' + batchOf(v) + ', #' + n10.number + '</span>' : '') +
        (v.language ? '<span class="pill">' + esc(v.language) + '</span>' : '') +
        (n10 && n10.source_origin === 'reference_videos' ? '<span class="pill">Reference top-up</span>' : '') +
      '</div>';

    const credit = v.speaker.toLowerCase() === v.channel.toLowerCase() ? '' : '<span class="channel">via ' + esc(v.channel) + '</span>';
    const stats =
      (v.views != null ? '<span title="' + v.views.toLocaleString('en-US') + ' views">' + icon('eye') + formatCount(v.views) + ' views</span>' : '') +
      (v.likes != null ? '<span title="' + v.likes.toLocaleString('en-US') + ' likes">' + icon('like') + formatCount(v.likes) + ' likes</span>' : '') +
      (origScript && rw ? '<span>' + 'About ' + rw.target_seconds + ' s, ' + esc(rw.hook_style) + '</span>' : '') +
      (v.date ? '<time datetime="' + v.date + '">' + dateFmt.format(new Date(v.date)) + '</time>' : '');

    const cuesStrip = n10 ? (
      '<div class="cue-strip">' +
        '<button type="button" class="cue-btn c-hook" data-seek="' + n10.cues.hook.start + '" title="Jump to Hook (1)"><span class="cue-k">1 · Hook</span><span class="cue-t">' + esc(n10.cues.hook.label) + '</span></button>' +
        '<button type="button" class="cue-btn c-dip" data-seek="' + n10.cues.dip.start + '" title="Jump to the hush (2)"><span class="cue-k">2 · Hush</span><span class="cue-t">' + esc(n10.cues.dip.label) + '</span></button>' +
        '<button type="button" class="cue-btn c-turn" data-seek="' + n10.cues.turn.start + '" title="Jump to Turn / Payoff (3)"><span class="cue-k">3 · Turn</span><span class="cue-t">' + esc(n10.cues.turn.label) + '</span></button>' +
      '</div>'
    ) : '';

    const roleWhy = n10 ? (
      '<div class="role-why"><span class="role-tag">Role · ' + esc(n10.role) + '</span><p class="why-text">' + highlight(n10.why_it_works) + '</p></div>' +
      '<div class="cue-notes">' +
        '<div class="cue-note"><strong>Hook (' + esc(n10.cues.hook.label) + ')</strong>' + esc(n10.cues.hook.note) + '</div>' +
        '<div class="cue-note"><strong>Hush (' + esc(n10.cues.dip.label) + ')</strong>' + esc(n10.cues.dip.note) + '</div>' +
        '<div class="cue-note"><strong>Turn / Payoff (' + esc(n10.cues.turn.label) + ')</strong>' + esc(n10.cues.turn.note) + '</div>' +
      '</div>'
    ) : '';

    const playerHTML = origScript
      ? '<div class="video-shell portrait">' +
          '<div class="orig-poster"><img src="' + thumb(v) + '" alt="' + esc(v.title) + '"></div>' +
        '</div>' +
        '<div class="codec-bar">' +
          '<span class="codec-ok">Ready to shoot</span>' +
          '<span>about ' + (rw ? rw.target_seconds : v.seconds) + ' s</span>' +
        '</div>'
      : (v.video_file
      ? '<div class="video-shell ' + (v.orientation === '16:9' ? 'landscape' : 'portrait') + '">' +
          '<video id="player" controls playsinline preload="metadata" poster="' + thumb(v) + '" src="' + esc(v.video_file) + '"></video>' +
        '</div>' +
        '<div class="practice-bar">' +
          '<button type="button" class="pbtn" id="pPlay" title="Play / pause (Space)">' + icon('play') + 'Play</button>' +
          '<button type="button" class="pbtn" id="pBack" data-local-only title="Rewind 3 seconds (J)">' + icon('rewind') + '−3s</button>' +
          '<button type="button" class="pbtn" id="pSlow" data-local-only aria-pressed="' + slowMode + '" title="0.75× practice speed (S)">' + icon('speed') + '0.75×</button>' +
          '<button type="button" class="pbtn" id="pLoop" data-local-only aria-pressed="' + loopMode + '" title="Loop clip while practicing (L)">' + icon('repeat') + 'Loop</button>' +
          '<button type="button" class="pbtn pin-btn" id="pPin" aria-pressed="' + pinnedMobile + '" title="Pin video while scrolling script">' + icon('pin') + 'Pin</button>' +
        '</div>' +
        '<div class="codec-bar">' +
          '<span class="codec-ok">' + esc((v.vcodec || 'H264').toUpperCase()) + ' + ' + esc((v.acodec || 'AAC').toUpperCase()) + (v.fps ? ' · ' + v.fps + ' fps' : '') + '</span>' +
          '<span>' + (v.width ? v.width + '×' + v.height + ' · ' : '') + (v.duration ? v.duration.toFixed(1) + 's' : clock(v.seconds)) + '</span>' +
        '</div>'
      : '<div class="video-shell portrait">' +
          '<button type="button" class="poster-btn" id="ytStart" aria-label="Play ' + esc(v.title) + ' inline">' +
            '<img src="' + thumb(v) + '" alt="">' +
            '<span class="poster-play">' + icon('play') + '</span>' +
            '<span class="poster-hint">Play here</span>' +
            '<span class="duration">' + clock(v.seconds) + '</span>' +
          '</button>' +
        '</div>' +
        '<div class="practice-bar">' +
          '<button type="button" class="pbtn" id="pPlay" title="Play / pause inline (Space)">' + icon('play') + 'Play</button>' +
          '<button type="button" class="pbtn" id="pBack" title="Rewind 3 seconds (J)">' + icon('rewind') + '−3s</button>' +
          '<button type="button" class="pbtn" id="pSlow" aria-pressed="' + slowMode + '" title="0.75× practice speed (S)">' + icon('speed') + '0.75×</button>' +
          '<button type="button" class="pbtn" id="pLoop" aria-pressed="' + loopMode + '" title="Loop clip while practicing (L)">' + icon('repeat') + 'Loop</button>' +
          '<button type="button" class="pbtn pin-btn" id="pPin" aria-pressed="' + pinnedMobile + '" title="Pin video while scrolling script">' + icon('pin') + 'Pin</button>' +
        '</div>' +
        '<div class="file-tip" id="fileTip" hidden>YouTube blocks embeds opened directly via <code>file://</code> (Error 153). Run <b>Open HeeraPadam Library.bat</b> (or use the hosted web link) to play YouTube Shorts inline, or <a' + link + '>open on YouTube</a>.</div>' +
        '<div class="codec-bar">' +
          '<span class="codec-ok">Plays here, from YouTube</span>' +
          '<span>' + clock(v.seconds) + '</span>' +
        '</div>');

    const linksHTML =
      (!origScript ? '<button type="button" class="primary" id="playInline">' + icon('play') + '<span>Play here</span></button>' : '') +
      (n10 ? '<button type="button" class="outline" id="copyBrief">' + icon('copy') + '<span>Copy edit brief</span></button>' : '') +
      (hasExtUrl ? '<button type="button" class="outline" id="link" title="Copy ' + platform + ' link">' + icon('link') + '<span>Copy link</span></button>' : '') +
      (hasExtUrl ? '<a class="outline"' + link + '>' + icon(ig ? 'ig' : 'yt') + '<span>Open on ' + platform + '</span></a>' : '');

    const rwCardHTML = (usingRw && rw) ? (
      '<p class="rw-line"><span>Rated ' + rw.tier + ', ' + rw.score + ' of 100</span><span>about ' + rw.target_seconds + ' s</span><span>' + esc(rw.hook_style) + '</span></p>' +
      '<div class="rw-compare">' +
        '<div class="rw-box"><span>' + (origScript ? 'Built on' : 'Hook before') + '</span><p lang="hi">' + esc(rw.original_hook) + '</p></div>' +
        '<div class="rw-box after"><span>Hook now</span><p lang="hi">' + highlight(rw.new_hook) + '</p></div>' +
      '</div>' +
      '<p class="rw-why">' + highlight(rw.why_10m) + '</p>'
    ) : '';

    const rwCuesHTML = (usingRw && rw && rw.cues) ? (
      '<div class="rw-cues">' +
        '<div class="rw-cue"><strong>Picture and subtitles</strong><p>The whole picture at full width, no zoomed-in crop. One centred line of up to 6 words, right under it.</p>' +
          '<div class="rw-accents">' + (rw.cues.accent_words || []).map(w => '<span class="rw-acc" lang="hi">' + esc(w) + '</span>').join('') + '</div></div>' +
        '<div class="rw-cue"><strong>Hush</strong><p lang="hi">' + esc(rw.cues.bw_dip) + '</p></div>' +
        '<div class="rw-cue"><strong>Music change, on the turn</strong><p lang="hi">' + esc(rw.cues.turn) + '</p></div>' +
        '<div class="rw-cue"><strong>Why they replay or share</strong><p>' + esc(rw.cues.loop_trigger) + '</p></div>' +
      '</div>'
    ) : '';

    const breakdownHTML = n10 ? (
        '<div class="breakdown-grid">' +
          '<div class="bcard"><h3>' + icon('camera') + 'Framing and mic</h3><p>' + highlight(n10.breakdown.shoot_framing) + '</p></div>' +
          '<div class="bcard"><h3>' + icon('type') + 'First frame and text hook</h3><p>' + highlight(n10.breakdown.frame0_hook) + '</p></div>' +
          '<div class="bcard"><h3>' + icon('scissors') + 'First 5 seconds</h3><p>' + highlight(n10.breakdown.hook_cuts) + '</p></div>' +
          '<div class="bcard"><h3>' + icon('sparkles') + 'Subtitles and colour</h3><p>' + highlight(n10.breakdown.caption_style) + '</p>' +
            '<div class="swatches">' + (n10.breakdown.accent_words || []).map(a => '<span class="swatch ' + esc(a.color) + '">' + esc(a.word) + '</span>').join('') + '</div></div>' +
          '<div class="bcard"><h3>' + icon('contrast') + 'Hush and turn</h3><p>' + highlight(n10.breakdown.bw_and_turn) + '</p></div>' +
          '<div class="bcard"><h3>' + icon('music') + 'Music</h3><p>' + highlight(n10.breakdown.music_cue) + '</p></div>' +
          '<div class="bcard full"><h3>' + icon('film') + 'Build notes</h3><p>' + highlight(n10.breakdown.pipeline_notes) + '</p></div>' +
        '</div>'
    ) : '';

    const footNote = (v.video_file ? 'File: <code>' + esc(v.video_file) + '</code>. ' : '') + (origScript ? 'Written ' : 'Counts checked ') + checked + '.';

    const hiddenBanner = isHidden(v.id) ? hiddenBannerHTML : '';

    const modeSwitcherHTML = (rw && !origScript)
      ? '<div class="mode-switch" role="group" aria-label="Script version">' +
          '<button type="button" data-vmode="original" aria-pressed="' + String(!usingRw) + '">Original words</button>' +
          '<button type="button" data-vmode="rewrite" aria-pressed="' + String(usingRw) + '" title="Switch to 10M Rewrite (W)">10M rewrite</button>' +
        '</div>'
      : '';

    const linesHTML = usingRw
      ? rw.segments.map((s, idx) => rewriteLine(s, idx, rw.segments[idx - 1]?.beat)).join('')
      : v.segments.map((s, idx) => transcriptLine(v, s, idx)).join('');

    $('detail').innerHTML =
      hiddenBanner +
      '<div class="practice-layout' + (origScript ? ' ours' : '') + '">' +
        '<aside class="player-col">' + playerHTML + cuesStrip + '</aside>' +
        '<div class="content-col">' +
          '<section class="dossier">' +
            eyebrow +
            '<h1' + titleLang + '>' + highlight(v.title) + '</h1>' +
            (v.title !== v.roman ? '<p class="roman-sub">' + highlight(v.roman) + '</p>' : '') +
            '<p class="speaker">' + esc(v.speaker) + credit + '</p>' +
            '<div class="stats" title="' + platform + ' counts checked ' + checked + '">' + stats + '</div>' +
            '<div class="links">' + linksHTML + '</div>' +
          '</section>' +
          '<section class="transcript-section">' +
            '<div class="script-tools"><div class="script-head">' + (modeSwitcherHTML || '<h2>Script</h2>') + '</div><div class="adjust">' +
              (bilingual ? '<div class="seg" role="group" aria-label="Script display">' +
                '<button type="button" data-smode="both">Both</button>' +
                '<button type="button" data-smode="dev">देवनागरी</button>' +
                '<button type="button" data-smode="roman">Roman</button>' +
              '</div>' : '') +
              (!usingRw ? '<label class="toggle" title="Show timestamps (T)"><input id="times" type="checkbox"><span class="switch"></span><span>Timestamps</span></label>' : '') +
              '<div class="font"><button id="smaller" aria-label="Smaller text" title="Smaller text (−)">A−</button><button id="larger" aria-label="Larger text" title="Larger text (+)">A+</button></div>' +
              '<button class="outline" id="copy" aria-label="Copy the script" title="' + (usingRw ? 'Copy 10M rewritten script' : 'Copy transcript without timestamps') + '">' + icon('copy') + '<span>' + (usingRw ? 'Copy' : 'Copy') + '</span></button></div></div>' +
            '<ol class="lines" id="lines">' + linesHTML + '</ol>' +
            (!usingRw && v.note ? '<p class="note" lang="hi">' + esc(v.note) + '</p>' : '') +
            (!usingRw && v.idea ? '<section class="idea">' + icon('bulb') + '<div><h3>Recording idea</h3><p>' + esc(v.idea) + '</p></div></section>' : '') +
          '</section>' +
          '<div class="panels">' +
            panel('why', 'Why this version should work', rwCardHTML) +
            panel('cues', 'Edit cues', rwCuesHTML) +
            panel('role', 'Why it is in the plan', roleWhy) +
            panel('breakdown', 'Shoot and edit plan', breakdownHTML) +
          '</div>' +
        '</div>' +
      '</div>' +
      '<p class="foot">' + footNote + '</p>';

    setControls();
    syncPracticeButtons();

    const firstHit = $('lines').querySelector('mark');
    if (firstHit && firstHit.getBoundingClientRect().bottom > $('scroll').getBoundingClientRect().bottom - 24) {
      $('scroll').scrollTop = firstHit.getBoundingClientRect().top - $('scroll').getBoundingClientRect().top - 110;
    }

    $('detail').querySelectorAll('[data-seek]').forEach(btn => {
      btn.onclick = () => seekPlayer(parseFloat(btn.dataset.seek));
    });
    if ($('restoreInline')) $('restoreInline').onclick = () => setHidden(v, false);
    if ($('ytStart')) $('ytStart').onclick = () => mountYouTube(v, 0);
    if ($('playInline')) $('playInline').onclick = togglePlayInline;
    if ($('pPlay')) $('pPlay').onclick = togglePlayInline;
    if ($('pBack')) $('pBack').onclick = rewind3s;
    if ($('pSlow')) $('pSlow').onclick = () => {
      slowMode = !slowMode;
      syncPracticeButtons();
      notify(slowMode ? 'Practice speed: 0.75×' : 'Normal speed: 1×');
    };
    if ($('pLoop')) $('pLoop').onclick = () => {
      loopMode = !loopMode;
      syncPracticeButtons();
      notify(loopMode ? 'Loop enabled' : 'Loop off');
    };
    if ($('pPin')) $('pPin').onclick = () => {
      pinnedMobile = !pinnedMobile;
      $('detail').classList.toggle('pinned', pinnedMobile);
      syncPracticeButtons();
    };

    const vid = $('player');
    if (vid) {
      vid.playbackRate = slowMode ? 0.75 : 1;
      vid.loop = loopMode;
      vid.addEventListener('play', syncPracticeButtons);
      vid.addEventListener('pause', syncPracticeButtons);
      vid.addEventListener('ended', syncPracticeButtons);
      vid.addEventListener('timeupdate', () => highlightLineAt(vid.currentTime));
      let triedParent = false;
      vid.addEventListener('error', () => {
        if (!triedParent && v.video_file && !v.video_file.startsWith('../')) {
          triedParent = true;
          vid.src = '../' + v.video_file;
          vid.load();
          return;
        }
        if (isLocal(v)) {
          const shell = document.querySelector('#detail .video-shell');
          if (shell) {
            shell.className = 'video-shell landscape';
            shell.innerHTML = '<div class="poster-btn" style="cursor:default;aspect-ratio:16/9;min-height:175px"><img src="' + thumb(v) + '" alt=""><span class="poster-hint">Local clip · ' + esc(v.video_file || '') + '</span><span class="duration">' + clock(v.seconds) + '</span></div>';
          }
          const bar = document.querySelector('#detail .practice-bar');
          if (bar) bar.hidden = true;
          return;
        }
        mountInstagramEmbed(v);
      });
    }

    if ($('times')) $('times').onchange = () => { times = $('times').checked; setControls(); };
    $('detail').querySelectorAll('[data-smode]').forEach(b => {
      b.onclick = () => { scriptMode = b.dataset.smode; setControls(); };
    });
    $('detail').querySelectorAll('[data-vmode]').forEach(b => {
      b.onclick = () => {
        const next = b.dataset.vmode;
        if (viewMode === next) return;
        viewMode = next;
        refresh(true);
      };
    });
    if (keepScroll) $('scroll').scrollTop = keepScroll;
    $('smaller').onclick = () => changeSize(-1);
    $('larger').onclick = () => changeSize(1);
    if ($('link')) $('link').onclick = () => copy(videoURL(v), 'Video link copied');
    if ($('copyBrief')) $('copyBrief').onclick = () => copy(buildBriefText(v), 'Edit brief copied');
    const copyCurrentScript = () => {
      const mode = bilingual ? scriptMode : 'dev';
      const segs = usingRw ? rw.segments : v.segments;
      const txt = segs.map(s => {
        if (!bilingual || mode === 'dev') return s.text;
        if (mode === 'roman') return s.roman || s.text;
        return s.roman && s.roman !== s.text ? s.text + '\n' + s.roman : s.text;
      }).join(mode === 'both' && bilingual ? '\n\n' : '\n');
      copy(txt, usingRw ? '10M script copied' : 'Transcript copied');
    };
    $('copy').onclick = copyCurrentScript;
  }

  function changeSize(n) {
    fontStep = Math.min(5, Math.max(-2, fontStep + n));
    setControls();
  }

  async function copy(text, success) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const field = document.createElement('textarea');
      field.value = text;
      field.readOnly = true;
      field.className = 'copy-buffer';
      document.body.append(field);
      const last = document.activeElement;
      field.select();
      field.setSelectionRange(0, text.length);
      let ok = false;
      try { ok = document.execCommand('copy'); } catch {}
      if (!ok) {
        field.className = 'manual-copy';
        field.select();
        field.addEventListener('blur', () => field.remove(), {once:true});
        notify('Select Copy, then tap outside to close.');
        return;
      }
      field.remove();
      last?.focus({preventScroll:true});
    }
    notify(success);
  }

  function saveFile(filename, content, mime = 'text/plain;charset=utf-8') {
    const url = URL.createObjectURL(new Blob([content], { type: mime }));
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    setMenu(false);
  }

  function download(items) {
    if (!items.length) return;
    const name = 'HeeraPadam - ' + (items.length === 1 ? pad(items[0].n) + ' ' + items[0].roman.replace(/[?<>:"/\\|*]/g,'') : 'Transcripts (' + items.length + ')') + '.txt';
    saveFile(name, buildTranscriptText(items));
  }

  function setMenu(open) {
    $('options').hidden = !open;
    $('download').setAttribute('aria-expanded', String(open));
  }

  function setDrawer(open, focusSearch = false) {
    const wasOpen = expanded;
    expanded = open && small.matches;
    document.body.classList.toggle('drawer', expanded);
    $('browse').setAttribute('aria-expanded', String(expanded));
    $('reader').inert = expanded;
    document.querySelector('.mast').inert = expanded;
    $('library').inert = small.matches && !expanded;
    if (expanded) {
      reveal();
      (focusSearch ? $('query') : $('dismiss')).focus({preventScroll:true});
    } else if (small.matches && wasOpen) {
      $('browse').focus({preventScroll:true});
    }
  }

  function setFocus(on) {
    focused = on;
    document.body.classList.toggle('focused', on);
    $('focus').setAttribute('aria-pressed', String(on));
    $('focus').innerHTML = on ? icon('shrink') + '<span>Exit practice</span>' : icon('focus') + '<span>Practice</span>';
    $('focus').setAttribute('aria-label', on ? 'Exit practice mode' : 'Practice mode');
    $('scroll').scrollTop = 0;
    renderVerifyBar();
    if (!on) reveal();
  }

  function initModals() {
    const tk = meta.series_tokens;
    if (tk) {
      $('tokenGrid').innerHTML = [
        ['Frame', tk.stage],
        ['Picture', tk.window_16_9],
        ['Title', tk.title_y],
        ['Subtitles', tk.caption_y],
        ['Fonts', (tk.fonts || []).join(' · ')],
        ['Sound', tk.audio_target]
      ].map(([k, val]) => '<div class="tbox"><strong>' + esc(k) + '</strong>' + esc(val) + '</div>').join('');
      $('colorRow').innerHTML = [
        ['Ink', tk.ink], ['Ember', tk.ember], ['Blood Hairline', tk.blood], ['Amber', tk.amber]
      ].map(([n, hex]) => '<span class="cdot"><i style="background:' + hex + '"></i>' + esc(n) + ' ' + hex + '</span>').join('');
    }
    const au = meta.audit;
    if (au) {
      const c = au.counts || {};
      $('auditStats').innerHTML = [
        [library.length, 'Scripts in all'],
        [library.filter(isKanha).length, 'Kanha episodes'],
        [library.filter(isOriginal).length, 'Our 10M scripts'],
        [library.filter(x => sectionOf(x) === 'refs').length, 'Reference reels']
      ].map(([v, lbl]) => '<div class="astat"><strong>' + v + '</strong><span>' + lbl + '</span></div>').join('');
      $('auditLead').textContent = au.summary || '';
      $('exclList').innerHTML = (au.excluded_local_clips || []).map(e =>
        '<li>' + (e.batch ? '<b>[Batch ' + e.batch + ']</b> ' : '') + '<code>' + esc(e.file) + '</code> (' + Number(e.duration).toFixed(1) + 's) — ' + esc(e.reason) + '</li>'
      ).join('');
    }
    const ca = meta.channel_audit;
    if (ca && $('channelAuditWrap')) {
      $('channelAuditWrap').hidden = false;
      $('channelAuditRule').textContent = 'Winning formula: ' + (ca.winning_sweet_spot || '');
      $('channelWinnersList').innerHTML = (ca.top_winners || []).map(w =>
        '<li><b>' + esc(w.title) + '</b> (' + formatCount(w.views) + ' views · ' + w.seconds + 's) — ' + esc(w.driver) + '</li>'
      ).join('');
    }
    document.querySelectorAll('dialog').forEach(dlg => {
      dlg.querySelector('.close-dlg')?.addEventListener('click', () => dlg.close());
      dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); });
    });
  }

  function updateResults() {
    $('toast').hidden = true;
    if (section === 'kanha') { refresh(true); return; }
    active = null;
    refresh();
    if (active && location.hash.slice(1) !== active.id) {
      try { history.replaceState(null, '', '#' + active.id); } catch {}
    }
  }

  function clearFilters() {
    category = 'all';
    formatFilter = 'all';
    collectionFilter = 'all';
    planOrderOverride = false;
    rwOrderOverride = false;
    $('query').value = '';
    $('order').value = savedSort;
    setFilterPanel(false);
  }

  function setFilterPanel(open) {
    $('filterPanel').hidden = !open;
    $('filtersBtn').setAttribute('aria-expanded', String(open));
  }

  function setHidden(item, hide) {
    if (!item) return;
    const prevIdx = matches.indexOf(item);
    const nextCandidate = matches[prevIdx + 1] || matches[prevIdx - 1] || null;
    const st = { ...getState(item.id), hidden: !!hide, hiddenAt: Date.now() };
    progress[item.id] = st;
    saveProgress();
    if (hide && category !== 'hidden' && active === item) {
      active = isKanha(item) ? null : nextCandidate;
    } else if (!hide && category === 'hidden' && active === item) {
      active = isKanha(item) ? item : nextCandidate;
    }
    refresh(true);
    if (section === 'kanha' && !active) { try { history.replaceState(null, '', '#kanha'); } catch {} }
    if (active && location.hash.slice(1) !== active.id) {
      try { history.replaceState(null, '', '#' + active.id); } catch {}
    }
    pushCloud({ [item.id]: st }, true);
    if (hide) {
      notify('#' + pad(item.n) + ' hidden', { undoLabel: 'Undo', onUndo: () => setHidden(item, false) });
    } else {
      notify('#' + pad(item.n) + ' is back in the list');
    }
  }

  function renderSyncModal() {
    const hidden = library.filter(v => isHidden(v.id)).sort((a, b) => (getState(b.id).hiddenAt || 0) - (getState(a.id).hiddenAt || 0) || b.n - a.n);
    const shot = library.filter(v => !isHidden(v.id) && getState(v.id).shot).length;
    const edited = library.filter(v => !isHidden(v.id) && getState(v.id).edited).length;
    if ($('syncStats')) {
      $('syncStats').innerHTML = [
        [kanha ? tally().ok : 0, 'Verified'],
        [shot, 'Shot'],
        [edited, 'Edited'],
        [hidden.length, 'Hidden']
      ].map(([val, lbl]) => '<div class="astat"><strong>' + val + '</strong><span>' + lbl + '</span></div>').join('');
    }
    if ($('syncHiddenWrap') && $('syncHiddenList') && $('syncHiddenCount')) {
      $('syncHiddenWrap').hidden = !hidden.length;
      $('syncHiddenCount').textContent = String(hidden.length);
      $('syncHiddenList').innerHTML = hidden.map(v =>
        '<li><span class="sync-hidden-meta"><b>#' + pad(v.n) + '</b>' + esc(v.title) + '</span>' +
        '<button type="button" class="mini-btn" data-restore-id="' + v.id + '">Restore</button></li>'
      ).join('');
      $('syncHiddenList').querySelectorAll('[data-restore-id]').forEach(btn => {
        btn.onclick = () => {
          const item = library.find(x => x.id === btn.dataset.restoreId);
          if (item) setHidden(item, false);
        };
      });
    }
  }

  $('tabs').innerHTML = groups.map(([key, label, , dynamic]) =>
    '<button type="button" data-tab="' + key + '"' + (dynamic ? ' hidden' : '') + '>' +
      esc(label) + '<span class="cnt" aria-hidden="true">0</span>' +
    '</button>'
  ).join('');
  $('tabs').onclick = event => {
    const button = event.target.closest('[data-tab]');
    if (!button || category === button.dataset.tab) return;
    category = button.dataset.tab;
    planOrderOverride = false;
    rwOrderOverride = false;
    updateResults();
    button.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  };
  // Roving ArrowLeft/ArrowRight inside scope chip group so Tab crosses in 1 stop
  $('tabs').addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight' && event.key !== 'Home' && event.key !== 'End') return;
    const vis = [...$('tabs').querySelectorAll('button:not([hidden])')];
    const idx = vis.indexOf(event.target.closest('button'));
    if (idx < 0 || !vis.length) return;
    event.preventDefault();
    event.stopPropagation();
    let nextIdx = idx;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % vis.length;
    else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + vis.length) % vis.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = vis.length - 1;
    const target = vis[nextIdx];
    target.focus();
    target.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    target.click();
  });
  if ($('viewSwitch')) {
    $('viewSwitch').onclick = event => {
      const btn = event.target.closest('[data-libmode]');
      if (!btn || viewMode === btn.dataset.libmode) return;
      viewMode = btn.dataset.libmode;
      rwOrderOverride = false;
      refresh(true);
    };
  }
  if ($('formatSeg')) {
    $('formatSeg').onclick = event => {
      const btn = event.target.closest('[data-fmt]');
      if (!btn || formatFilter === btn.dataset.fmt) return;
      formatFilter = btn.dataset.fmt;
      updateResults();
    };
  }
  if ($('batchPick')) {
    $('batchPick').onchange = () => {
      collectionFilter = $('batchPick').value || 'all';
      planOrderOverride = false;
      updateResults();
    };
  }
  if ($('clearFiltersBtn')) {
    $('clearFiltersBtn').onclick = () => {
      clearFilters();
      updateResults();
    };
  }
  for (const [id, key] of [['shotStat', 'shot'], ['editStat', 'edited'], ['hidStat', 'hidden']]) {
    $(id).onclick = () => {
      category = category === key ? 'all' : key;
      planOrderOverride = false;
      setMenu(false);
      updateResults();
      if (small.matches) setDrawer(true);
    };
  }
  $('sections').onclick = event => {
    const button = event.target.closest('[data-section]');
    if (!button) return;
    if (button.dataset.section === 'kanha') openHome();
    else if (button.dataset.section !== section) openSection(button.dataset.section);
  };
  $('elsewhere').onclick = event => {
    const button = event.target.closest('[data-goto]');
    if (button) openSection(button.dataset.goto, true);
  };
  document.querySelector('.brand').onclick = event => { event.preventDefault(); if (kanha) openHome(); };
  $('kanhaHome').onclick = openHome;
  $('filtersBtn').onclick = () => { setFilterPanel($('filterPanel').hidden); refresh(true); };
  $('detail').addEventListener('toggle', event => {
    const key = event.target.dataset?.panel;
    if (key) openPanels[event.target.open ? 'add' : 'delete'](key);
  }, true);

  const nightNow = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
  function syncTheme() {
    const night = nightNow();
    $('themeBtn').innerHTML = icon(night ? 'sun' : 'moon');
    $('themeBtn').setAttribute('aria-label', night ? 'Switch to day colours' : 'Switch to night colours');
    document.querySelector('meta[name=theme-color]').content = night ? '#131c1e' : '#f3f7f5';
  }
  const flipTheme = () => {
    const next = nightNow() ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch {}
    syncTheme();
  };
  $('themeBtn').onclick = flipTheme;
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', syncTheme);
  syncTheme();

  if ($('copyHiddenList')) {
    $('copyHiddenList').onclick = () => copy(buildWhatsAppSummary(), 'Hidden list & sync link copied');
  }
  if ($('restoreAllBtn')) {
    $('restoreAllBtn').onclick = () => {
      const hidden = library.filter(it => isHidden(it.id));
      if (!hidden.length) return;
      const now = Date.now();
      const patch = {};
      for (const v of hidden) {
        const st = { ...getState(v.id), hidden: false, hiddenAt: now };
        progress[v.id] = st;
        patch[v.id] = st;
      }
      saveProgress();
      category = 'all';
      refresh();
      pushCloud(patch, true);
      notify('Restored ' + hidden.length + (hidden.length === 1 ? ' video' : ' videos'));
    };
  }
  if ($('syncBtn')) {
    $('syncBtn').onclick = () => {
      setMenu(false);
      renderSyncModal();
      updateSyncUI();
      $('syncDialog').showModal();
    };
  }
  if ($('syncNowBtn')) $('syncNowBtn').onclick = () => pullCloud(true);
  if ($('copyWaShare')) $('copyWaShare').onclick = () => copy(buildWhatsAppSummary(), 'WhatsApp summary & sync link copied');
  if ($('copySyncLink')) $('copySyncLink').onclick = () => copy(buildShareLink(), 'Sync link copied');
  if ($('exportStateBtn')) {
    $('exportStateBtn').onclick = () => {
      const payload = { version: 2, exportedAt: new Date().toISOString(), items: progress };
      saveFile('heerapadam-state.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
      notify('State exported');
    };
  }
  if ($('importStateInput')) {
    $('importStateInput').onchange = async ev => {
      const file = ev.target.files?.[0];
      ev.target.value = '';
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        const items = parsed?.items || parsed?.progress || parsed;
        if (!items || typeof items !== 'object') throw new Error('Invalid state file');
        const { changed } = mergeProgressItems(items);
        refresh(true);
        renderSyncModal();
        if (changed) pushCloud(progress, true);
        notify(changed ? 'Imported & merged updates' : 'No newer changes in file');
      } catch {
        notify('Could not read state JSON file');
      }
    };
  }
  $('list').onclick = event => {
    const button = event.target.closest('[data-id]');
    if (button) selectItem(matches.find(v => v.id === button.dataset.id));
  };
  $('query').oninput = updateResults;
  $('query').onkeydown = event => {
    if (event.key === 'Enter' && active) { selectItem(active); $('scroll').focus(); }
    if (event.key === 'ArrowDown') { event.preventDefault(); $('list').firstElementChild?.focus(); }
  };
  $('order').onchange = () => {
    savedSort = $('order').value;
    saveSort(savedSort);
    planOrderOverride = isPlanCollection();
    rwOrderOverride = isRewriteMode() || section === 'ours';
    updateResults();
  };
  $('clear').onclick = () => { $('query').value = ''; updateResults(); $('query').focus(); };
  $('reset').onclick = $('resetReader').onclick = () => { savedSort = 'newest'; saveSort('newest'); clearFilters(); updateResults(); };
  $('prev').onclick = () => navigate(-1);
  $('next').onclick = () => navigate(1);
  $('focus').onclick = () => setFocus(!focused);
  $('browse').onclick = () => { if (focused) setFocus(false); setDrawer(true); };
  $('dismiss').onclick = $('scrim').onclick = () => setDrawer(false);
  $('specBtn').onclick = () => { setMenu(false); $('specDialog').showModal(); };
  $('auditBtn').onclick = () => { setMenu(false); $('auditDialog').showModal(); };
  $('keys').onclick = () => { setMenu(false); $('help').showModal(); };

  $('toggleShot').onclick = () => {
    if (!active) return;
    const st = { ...getState(active.id) };
    st.shot = !st.shot;
    st.shotAt = Date.now();
    progress[active.id] = st;
    saveProgress();
    refresh(true);
    pushCloud({ [active.id]: st }, true);
    notify('#' + pad(active.n) + (st.shot ? ' marked Shot' : ' unmarked Shot'));
  };
  $('toggleEdited').onclick = () => {
    if (!active) return;
    const st = { ...getState(active.id) };
    st.edited = !st.edited;
    st.editedAt = Date.now();
    progress[active.id] = st;
    saveProgress();
    refresh(true);
    pushCloud({ [active.id]: st }, true);
    notify('#' + pad(active.n) + (st.edited ? ' marked Edited' : ' unmarked Edited'));
  };
  if ($('toggleHidden')) {
    $('toggleHidden').onclick = () => {
      if (!active) return;
      setMenu(false);
      setHidden(active, !isHidden(active.id));
    };
  }

  $('download').onclick = () => setMenu($('options').hidden);
  if ($('expRwSingle')) {
    $('expRwSingle').onclick = () => {
      if (!active || !active.rewrite) return;
      saveFile('HeeraPadam 10M - #' + pad(active.n) + ' ' + active.rewrite.roman_title.replace(/[?<>:"/\\|*]/g,'').slice(0, 60) + '.txt', buildRewriteText([active]));
    };
  }
  if ($('expRwFiltered')) {
    $('expRwFiltered').onclick = () => {
      const items = matches.filter(x => x.rewrite);
      if (!items.length) return;
      saveFile('HeeraPadam - 10M Rewrites (' + items.length + ').txt', buildRewriteText(items));
    };
  }
  if ($('expRwOriginals')) {
    $('expRwOriginals').onclick = () => {
      const items = library.filter(x => !isHidden(x.id) && isOriginal(x)).sort((a, b) => a.n - b.n);
      if (!items.length) return;
      saveFile('HeeraPadam - Our 10M Scripts (#' + items[0].n + '-#' + items[items.length - 1].n + ').txt', buildRewriteText(items));
    };
  }
  $('single').onclick = () => { if (active) download([active]); };
  $('filtered').onclick = () => download(matches);
  $('all').onclick = () => download(library.filter(it => !isHidden(it.id)));
  $('briefSingle').onclick = () => {
    if (!active || !active.next10) return;
    saveFile('HeeraPadam - #' + pad(active.n) + ' B' + batchOf(active) + ' ' + active.roman.replace(/[?<>:"/\\|*]/g,'') + '.txt', '\ufeff' + buildBriefText(active));
  };
  $('briefNext10').onclick = () => {
    const n10s = library.filter(x => !isHidden(x.id) && x.next10).sort((a,b) => (batchOf(a) - batchOf(b)) || (a.next10.n - b.next10.n));
    const body = n10s.map(buildBriefText).join('\r\n\r\n============================================================\r\n\r\n');
    saveFile('HeeraPadam - All Planned Edit Briefs (' + n10s.length + ').txt', '\ufeff' + body);
  };
  $('expJson').onclick = () => {
    const clean = library.map(({ image, ...rest }) => rest);
    saveFile('heerapadam-content-plan.json', JSON.stringify({ meta, progress, items: clean }, null, 2), 'application/json;charset=utf-8');
  };
  document.addEventListener('click', event => { if (!event.target.closest('.export')) setMenu(false); });
  document.addEventListener('focusin', event => { if (!event.target.closest('.export')) setMenu(false); });

  window.addEventListener('hashchange', () => {
    const next = fromHash();
    if (!next) { if (kanha && (section !== 'kanha' || active)) openHome(); return; }
    if (next === active) return;
    if (sectionOf(next) !== section) { if (active) lastActive[section] = active; section = sectionOf(next); clearFilters(); refresh(true); }
    if (isHidden(next.id)) { category = 'hidden'; refresh(true); }
    else if (section !== 'kanha' && !matches.includes(next)) { clearFilters(); refresh(true); }
    selectItem(next, false);
  });
  document.addEventListener('keydown', event => {
    if (document.querySelector('dialog[open]') || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    const key = event.key;
    if (key === 'Escape') {
      if (!$('options').hidden) { setMenu(false); $('download').focus(); }
      else if (event.target === $('query') && $('query').value) { event.preventDefault(); $('query').value = ''; updateResults(); }
      else if (expanded) setDrawer(false);
      else if (focused) setFocus(false);
      else $('query').blur();
      return;
    }
    if (event.target.matches('input[type=search],select,textarea')) return;
    if (key === '/') {
      event.preventDefault();
      if (focused) setFocus(false);
      if (small.matches) setDrawer(true, true);
      $('query').focus(); $('query').select();
      return;
    }
    if (key === '?') { setMenu(false); $('help').showModal(); return; }
    if (key.toLowerCase() === 'd') { flipTheme(); return; }
    if (event.target.matches('input[type=radio]') && key.startsWith('Arrow')) return;
    if (!active && !(section === 'kanha' && key === 'ArrowRight')) return;
    if (event.target.matches('.result') && (key === 'ArrowUp' || key === 'ArrowDown')) {
      event.preventDefault();
      event.target[key === 'ArrowUp' ? 'previousElementSibling' : 'nextElementSibling']?.focus();
      return;
    }
    if (expanded) return;
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      event.preventDefault();
      navigate(key === 'ArrowLeft' ? -1 : 1);
      if (event.target.matches('.result')) $('list').querySelector('[aria-current]')?.focus({preventScroll:true});
    } else if (key === ' ' && !event.target.matches('button,a,summary,input') && !noVideo(active)) {
      event.preventDefault();
      togglePlayInline();
    } else if (key.toLowerCase() === 'j' && ($('player') || (!isIG(active) && !isLocal(active) && !noVideo(active)))) {
      event.preventDefault();
      rewind3s();
    } else if (key.toLowerCase() === 's' && ($('player') || (!isIG(active) && !isLocal(active) && !noVideo(active)))) {
      slowMode = !slowMode; syncPracticeButtons();
      notify(slowMode ? 'Practice speed: 0.75×' : 'Normal speed: 1×');
    } else if (key.toLowerCase() === 'l' && ($('player') || (!isIG(active) && !isLocal(active) && !noVideo(active)))) {
      loopMode = !loopMode; syncPracticeButtons();
      notify(loopMode ? 'Loop enabled' : 'Loop off');
    } else if (key === '1' && active.next10) seekPlayer(active.next10.cues.hook.start);
    else if (key === '2' && active.next10) seekPlayer(active.next10.cues.dip.start);
    else if (key === '3' && active.next10) seekPlayer(active.next10.cues.turn.start);
    else if (key.toLowerCase() === 'w' && active.rewrite && !isOriginal(active)) {
      viewMode = viewMode === 'rewrite' ? 'original' : 'rewrite';
      refresh(true);
      notify(viewMode === 'rewrite' ? '10M rewrite' : 'Original words');
    } else if (key.toLowerCase() === 'v' && isKanha(active)) setVerify('ok');
    else if (key.toLowerCase() === 'h') setHidden(active, !isHidden(active.id));
    else if (key.toLowerCase() === 'f') setFocus(!focused);
    else if (key.toLowerCase() === 't') { times = !times; setControls(); }
    else if (key.toLowerCase() === 'r' && (!isKanha(active) && (viewMode === 'rewrite' || isOriginal(active)) ? hasRewriteBilingual(active) : hasBilingual(active))) {
      const modes = ['both', 'dev', 'roman'];
      scriptMode = modes[(modes.indexOf(scriptMode) + 1) % modes.length];
      setControls();
    } else if (key === '+' || key === '=') changeSize(1);
    else if (key === '-') changeSize(-1);
  });

  small.addEventListener('change', () => { setDrawer(false); reveal(); });
  $('library').inert = small.matches;
  $('focus').setAttribute('aria-label', 'Practice mode');
  initModals();
  clearFilters();
  applyUrlSync();
  const initParams = new URLSearchParams(location.search);
  const initTab = initParams.get('tab');
  const initSub = initParams.get('sub');
  const initFmt = initParams.get('fmt');
  const oldLink = initTab || initSub || initFmt; // links made before the three sections still open the right place
  if (active) section = sectionOf(active);
  else if (initTab === 'originals' || initSub === 'originals' || initTab === 'latest') section = 'ours';
  else if (oldLink) section = 'refs';
  if (initTab === 'rewrites') viewMode = 'rewrite';
  if (initTab === 'planned' || initTab?.startsWith('batch-')) collectionFilter = initTab;
  else if (initSub === 'today' || initSub === 'stier') collectionFilter = initSub;
  for (const f of [initTab, initFmt]) if (f === 'shayari' || f === 'talk') formatFilter = f;
  if (initTab && groups.some(g => g[0] === initTab && g[4].includes(section))) category = initTab;
  if (active && isHidden(active.id)) category = 'hidden';
  refresh(true);
  updateSyncUI();
  pullCloud(false);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && cloudStatus !== 'local' && Date.now() - lastSyncAt > 15000) {
      pullCloud(false);
    }
  });
})();
