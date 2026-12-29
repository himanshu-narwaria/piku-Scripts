(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const library = window.HEERA_LIBRARY || [];
  const meta = window.HEERA_META || {};
  const STORE_KEY = 'heerapadam_next10_progress_v1';
  const SORT_KEY = 'heerapadam_sort_v1';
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
  const hasHindi = text => /[\u0900-\u097f]/.test(text || '');
  const hasBilingual = item => item.segments.some(s => s.roman && s.roman !== s.text && hasHindi(s.text));
  const hasRewriteBilingual = item => !!item?.rewrite?.segments?.some(s => s.roman && s.roman !== s.text && hasHindi(s.text));
  const videoURL = item => item.url || (isOriginal(item) ? '' : (isLocal(item) ? (item.video_file || '') : ('https://www.youtube.com/shorts/' + item.id)));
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

  function mergeProgressItems(incoming) {
    let changed = false;
    let localAhead = false;
    const allIds = new Set([...Object.keys(progress), ...Object.keys(incoming || {})]);
    for (const id of allIds) {
      const loc = progress[id] || {};
      const rem = (incoming && incoming[id]) || null;
      if (!rem) {
        if (loc.shot || loc.edited || loc.hidden || loc.shotAt || loc.editedAt || loc.hiddenAt) localAhead = true;
        continue;
      }
      const next = { ...loc };
      for (const [flag, tsKey] of [['shot', 'shotAt'], ['edited', 'editedAt'], ['hidden', 'hiddenAt']]) {
        const hasLoc = flag in loc || tsKey in loc;
        const hasRem = flag in rem || tsKey in rem;
        if (!hasRem) {
          if (hasLoc) localAhead = true;
          continue;
        }
        const tLoc = Number(loc[tsKey]) || (loc[flag] ? 1 : 0);
        const tRem = Number(rem[tsKey]) || (rem[flag] ? 1 : 0);
        if (!hasLoc || tRem > tLoc) {
          if (!!next[flag] !== !!rem[flag] || (Number(next[tsKey]) || 0) !== tRem) changed = true;
          next[flag] = !!rem[flag];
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
    if (lbl) lbl.textContent = cloudStatus === 'live' ? 'Synced' : (cloudStatus === 'busy' ? 'Syncing…' : 'Share');
    if (head && desc) {
      if (cloudStatus === 'live') {
        const t = lastSyncAt ? new Date(lastSyncAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'just now';
        head.textContent = 'Live Cloud Sync active (' + (cloudDriver || 'cloud') + ')';
        desc.textContent = 'Hidden, Shot, and Edited changes sync automatically across all devices. Last synced ' + t + '.';
      } else if (cloudStatus === 'busy') {
        head.textContent = 'Syncing with cloud…';
        desc.textContent = 'Merging your latest Hidden, Shot, and Edited updates.';
      } else if (cloudStatus === 'err') {
        head.textContent = 'Offline — saved locally';
        desc.textContent = 'Changes are safely stored in this browser and will sync next time you are online. You can also send a WhatsApp share link below.';
      } else if (cloudStatus === 'local') {
        head.textContent = 'Local mode · Share Link ready';
        desc.textContent = 'Live cloud storage is not configured on Vercel yet (connect Upstash Redis in Vercel Storage for automatic sync). Meanwhile, use Copy WhatsApp summary & link below to send updates instantly.';
      } else {
        head.textContent = 'Checking live sync…';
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

  function encodeSharePayload() {
    const h = [], s = [], e = [];
    for (const v of library) {
      const st = getState(v.id);
      if (st.hidden) h.push(v.n);
      if (st.shot) s.push(v.n);
      if (st.edited) e.push(v.n);
    }
    const json = JSON.stringify({ v: 2, t: Math.floor(Date.now() / 1000), h, s, e });
    return btoa(unescape(encodeURIComponent(json))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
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
      'HeeraPadam Library Updates (' + hidden.length + ' hidden, ' + shot.length + ' shot, ' + edited.length + ' edited)'
    ];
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
      const { changed } = mergeProgressItems(patch);
      params.delete('sync');
      const cleanUrl = location.pathname + (params.toString() ? '?' + params.toString() : '') + location.hash;
      try { history.replaceState(null, '', cleanUrl); } catch {}
      const hc = (data.h || []).length, sc = (data.s || []).length, ec = (data.e || []).length;
      if (changed || hc || sc || ec) {
        notify('Applied shared updates: ' + hc + ' hidden, ' + sc + ' shot, ' + ec + ' edited');
      }
      return changed;
    } catch {
      return false;
    }
  }

  const isShort = item => !isIG(item) && !isLocal(item) && !isOriginal(item);
  const terms = new Map(library.map(item => [item.id, normalize([
    pad(item.n), item.n, '#' + pad(item.n), item.title, item.roman, item.speaker, item.channel, item.keywords, item.language,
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

  const groups = [
    ['all', 'All', item => !isHidden(item.id)],
    ...(latestFrom > 1 && library.some(isLatest) ? [['latest', 'New', item => !isHidden(item.id) && isLatest(item)]] : []),
    ['originals', '10M Originals', item => !isHidden(item.id) && isOriginal(item)],
    ['reels', 'Ref Reels', item => !isHidden(item.id) && (isIG(item) || isLocal(item))],
    ['shorts', 'Shorts', item => !isHidden(item.id) && isShort(item)],
    ['edited', 'Edited', item => !isHidden(item.id) && !!getState(item.id).edited, true],
    ['shot', 'Shot', item => !isHidden(item.id) && !!getState(item.id).shot, true],
    ['hidden', 'Hidden', item => isHidden(item.id), true]
  ].filter(group => group[3] || library.some(group[2]));

  const small = matchMedia('(max-width: 860px)');
  const fromHash = () => {
    const h = location.hash.slice(1);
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
  const isRewriteMode = () => viewMode === 'rewrite';

  const sortOrder = mode => {
    if (isPlanCollection() && !planOrderOverride && (mode === 'newest' || mode === 'default')) {
      return (a, b) => (batchOf(a) - batchOf(b)) || ((a.next10?.n ?? 999) - (b.next10?.n ?? 999)) || (a.n - b.n);
    }
    if (isRewriteMode() && !rwOrderOverride && (mode === 'newest' || mode === 'default' || mode === 'viral')) {
      return (a, b) => ((b.rewrite?.score ?? 0) - (a.rewrite?.score ?? 0)) || (b.n - a.n);
    }
    if (category === 'originals' && !rwOrderOverride && (mode === 'newest' || mode === 'default')) {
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
    const visibleLib = library.filter(it => !isHidden(it.id));
    const pool = isPlanCollection() ? visibleLib.filter(matchCollection) : visibleLib;
    const shot = pool.filter(it => getState(it.id).shot).length;
    const edited = pool.filter(it => getState(it.id).edited).length;
    const hiddenCount = library.length - visibleLib.length;
    const colLabel = collectionFilter === 'planned' ? 'Planned' : (collectionFilter.startsWith('batch-') ? 'Batch ' + collectionFilter.slice(6) : '');
    const suffix = colLabel ? ' (' + colLabel + ')' : '';
    $('shotStat').innerHTML = '<b>' + shot + '</b>/' + pool.length + ' shot' + suffix;
    $('editStat').innerHTML = '<b>' + edited + '</b>/' + pool.length + ' edited';
    $('shotStat').setAttribute('aria-pressed', String(category === 'shot'));
    $('editStat').setAttribute('aria-pressed', String(category === 'edited'));
    if ($('hidStat') && $('hidSep')) {
      const showHid = hiddenCount > 0 || category === 'hidden';
      $('hidSep').hidden = !showHid;
      $('hidStat').hidden = !showHid;
      $('hidStat').innerHTML = '<b>' + hiddenCount + '</b>&nbsp;hidden';
      $('hidStat').setAttribute('aria-pressed', String(category === 'hidden'));
    }
    if (active) {
      const st = getState(active.id);
      $('toggleShot').setAttribute('aria-pressed', String(!!st.shot));
      $('toggleShot').querySelector('.chk-box').textContent = st.shot ? '✓' : '';
      $('toggleEdited').setAttribute('aria-pressed', String(!!st.edited));
      $('toggleEdited').querySelector('.chk-box').textContent = st.edited ? '✓' : '';
      if ($('toggleHidden')) {
        $('toggleHidden').setAttribute('aria-pressed', String(!!st.hidden));
        $('toggleHidden').querySelector('span').textContent = st.hidden ? 'Restore' : 'Hide';
        $('toggleHidden').title = st.hidden ? 'Restore video to library (H)' : 'Hide video from library (H)';
      }
    }
  }

  function listItem(item) {
    const st = getState(item.id);
    const rw = item.rewrite;
    const inRw = (isRewriteMode() || isOriginal(item)) && !!rw;
    const dur = inRw ? rw.target_seconds : item.seconds;
    const image = '<span class="mini"><img src="' + thumb(item) + '" alt=""><span>' + clock(dur) + '</span></span>';
    const stat = inRw
      ? (rw.hook_style || '')
      : (item.views != null ? formatCount(item.views) + ' views' : (item.likes != null ? formatCount(item.likes) + ' likes' : (isOriginal(item) ? '10M Original' : (isLocal(item) ? 'Ref Reel' : 'YouTube Short'))));
    const displayTitle = inRw ? rw.title : item.title;
    const titleLang = hasHindi(displayTitle) ? ' lang="hi"' : '';
    const b = batchOf(item);
    let badge = '';
    if (inRw) {
      badge = '<span class="n10-tag ' + (rw.tier === 'S' ? 'rw-tier-s' : 'rw-tier-a') + '">' + rw.tier + ' · ' + rw.score + '</span>';
    } else if (isOriginal(item)) {
      badge = '<span class="n10-tag orig-tag">10M ORIG</span>';
    } else if (item.next10) {
      badge = '<span class="n10-tag' + (b >= 2 ? ' b2' : '') + '">B' + b + ' #' + item.next10.number + '</span>';
    } else if (isLatest(item)) {
      badge = '<span class="n10-tag new-tag">NEW</span>';
    }
    const numDisplay = pad(item.n);
    const info = '<span class="item-info"><span class="item-title"' + titleLang + '>' + esc(displayTitle) + '</span>' +
      '<span class="by">' + esc(item.speaker) + '</span><span class="item-meta"><span class="kind">' +
      (item.kind === 'shayari' ? 'Shayari' : 'Story / Talk') + '</span>' +
      (stat ? '<span class="dot"></span><span class="meta-stat">' + esc(stat) + '</span>' : '') +
      badge + '</span></span>';
    const dots = '<span class="status-dots" aria-hidden="true">' +
      '<span class="sdot' + (st.shot ? ' shot' : '') + '"></span>' +
      '<span class="sdot' + (st.edited ? ' edited' : '') + '"></span></span>';
    return '<button class="result ' + item.kind + (st.hidden ? ' is-hidden' : '') + '" type="button" data-id="' + item.id + '">' +
      image + info + '<span class="number">' + numDisplay + dots + '</span></button>';
  }

  function renderBatchPick(pool) {
    const sel = $('batchPick'), lbl = $('batchPickLabel'), wrap = $('batchPickWrap');
    if (!sel || !lbl || !wrap) return;
    const opts = [
      ['all', 'All batches', pool.length],
      ['planned', 'Planned', pool.filter(x => !!x.next10).length],
      ...batches.map(b => ['batch-' + b, 'Batch ' + b, pool.filter(x => batchOf(x) === b).length]),
      ['today', "Today's Reels", pool.filter(isTodayReel).length],
      ['stier', 'S-Tier 10M', pool.filter(x => x.rewrite?.tier === 'S').length]
    ];
    sel.innerHTML = opts.map(([val, name, cnt]) =>
      '<option value="' + val + '"' + (val === collectionFilter ? ' selected' : '') + '>' + esc(name) + ' (' + cnt + ')</option>'
    ).join('');
    sel.value = collectionFilter;
    const activeOpt = opts.find(o => o[0] === collectionFilter) || opts[0];
    lbl.textContent = collectionFilter === 'all' ? 'Batches' : activeOpt[1];
    wrap.classList.toggle('active', collectionFilter !== 'all');
  }

  function refresh(remember = false) {
    const queryRaw = $('query').value.trim();
    const query = normalize(queryRaw).split(' ').filter(Boolean);
    const searched = library.filter(item => query.every(t => terms.get(item.id).includes(t)));
    const group = groups.find(g => g[0] === category) || groups[0];

    // Primary View Mode segmented switch sync
    document.querySelectorAll('[data-libmode]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.libmode === viewMode));
    });

    // Scope chip counts reflect active query + format + collection (combinable AND facets)
    const scopePool = searched.filter(item => matchFormat(item) && matchCollection(item));
    const tabButtons = [];
    for (const [type, label, accept, dynamic] of groups) {
      const tab = document.querySelector('[data-tab="' + type + '"]');
      if (!tab) continue;
      const cnt = scopePool.filter(accept).length;
      if (dynamic) tab.hidden = (cnt === 0 && category !== type);
      tab.setAttribute('aria-pressed', String(type === category));
      tab.setAttribute('aria-label', label + ', ' + cnt + (cnt === 1 ? ' item' : ' items'));
      tab.querySelector('.cnt').textContent = cnt;
      if (!tab.hidden) tabButtons.push(tab);
    }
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
    if (!matches.includes(active)) active = matches[0] || null;

    // Active Filter Summary Bar (only shown when non-default filter/search active)
    if ($('activeBar') && $('activeSummary')) {
      const parts = [];
      if (category !== 'all') parts.push(group[1]);
      if (formatFilter !== 'all') parts.push(formatFilter === 'shayari' ? 'Shayari' : 'Talks & Stories');
      if (collectionFilter !== 'all') {
        const colName = collectionFilter === 'planned' ? 'Planned' : (collectionFilter === 'today' ? "Today's Reels" : (collectionFilter === 'stier' ? 'S-Tier 10M' : 'Batch ' + collectionFilter.slice(6)));
        parts.push(colName);
      }
      if (queryRaw) parts.push('“' + queryRaw + '”');
      $('activeBar').hidden = parts.length === 0;
      $('activeSummary').textContent = 'Filtered: ' + parts.join(' · ');
    }

    $('count').textContent = matches.length + (matches.length === 1 ? ' script' : ' scripts');
    $('clear').hidden = !$('query').value;
    document.querySelector('.search kbd').hidden = !$('clear').hidden;
    const ord = $('order').value;
    const usingBatch = isPlanCollection() && !planOrderOverride && (ord === 'newest' || ord === 'default');
    const usingRwViral = isRewriteMode() && !rwOrderOverride && (ord === 'newest' || ord === 'default' || ord === 'viral');
    const usingOrigSeq = category === 'originals' && !rwOrderOverride && (ord === 'newest' || ord === 'default');
    const usingRecentStatus = (category === 'edited' || category === 'shot' || category === 'hidden') && (ord === 'newest' || ord === 'default' || ord === 'edited');
    $('orderLabel').textContent = usingBatch
      ? 'Batch order'
      : (usingRwViral ? '10M Score (Best)' : (usingOrigSeq ? 'Originals #' + (meta.sequence?.originals_from || 131) + '→' + (meta.sequence?.originals_to || library.length) : (usingRecentStatus ? (category === 'edited' ? 'Recently edited' : category === 'hidden' ? 'Recently hidden' : 'Recently shot') : $('order').selectedOptions[0].textContent)));
    const flipBtn = $('flipOrder');
    if (flipBtn) {
      const isDesc = ord === 'newest';
      flipBtn.textContent = isDesc ? (library.length + '→1') : ('1→' + library.length);
      flipBtn.setAttribute('aria-pressed', String(isDesc));
      flipBtn.title = isDesc ? 'Showing newest first — click for 01 → ' + library.length : 'Showing oldest first — click for newest first (' + library.length + ' → 01)';
    }
    if ($('hiddenTools')) {
      $('hiddenTools').hidden = !(category === 'hidden' && matches.length > 0);
      if ($('hiddenNote')) $('hiddenNote').textContent = matches.length + ' hidden from main library';
    }
    $('list').innerHTML = matches.map(listItem).join('');
    $('list').hidden = !matches.length;
    $('noMatch').hidden = !!matches.length;
    const visibleCount = library.filter(it => !isHidden(it.id)).length;
    $('filtered').hidden = !matches.length || matches.length === visibleCount;
    $('filtered').textContent = 'Current results (' + matches.length + ')';
    $('single').disabled = !active;
    if ($('expRwSingle')) $('expRwSingle').disabled = !(active && active.rewrite);
    if ($('expRwFiltered')) {
      const rwMatches = matches.filter(x => x.rewrite).length;
      $('expRwFiltered').disabled = !rwMatches;
      $('expRwFiltered').textContent = 'Current 10M rewrites (' + rwMatches + ') (.txt)';
    }
    $('briefSingle').disabled = !(active && active.next10);
    const plannedCount = library.filter(x => !isHidden(x.id) && x.next10).length;
    $('briefNext10').textContent = 'All planned briefs (' + plannedCount + ') (.txt)';
    $('all').textContent = 'All visible videos (' + visibleCount + ')';
    if (!remember) $('list').scrollTop = 0;
    show(remember);
    if ($('syncDialog')?.open) renderSyncModal();
  }

  function selectItem(item, save = true) {
    if (!item) return;
    if (active !== item) $('toast').hidden = true;
    active = item;
    if (save && location.hash.slice(1) !== item.id) location.hash = item.id;
    show(true);
    if (expanded) setDrawer(false);
  }

  function navigate(offset) {
    selectItem(matches[matches.indexOf(active) + offset]);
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
      if (playBtn) playBtn.innerHTML = (playing ? icon('pause') + '<span>Pause video</span>' : icon('play') + '<span>Play inline</span>');
      if (pPlay) pPlay.innerHTML = (playing ? icon('pause') + 'Pause' : icon('play') + 'Play');
    } else if (active && !isIG(active) && !isLocal(active) && !isOriginal(active)) {
      const mounted = ytMountedId === active.id && !!$('ytFrame');
      if (mounted) ytCommand('setPlaybackRate', [slowMode ? 0.75 : 1]);
      if (playBtn) playBtn.innerHTML = (mounted && !ytPaused ? icon('pause') + '<span>Pause video</span>' : icon('play') + '<span>Play inline</span>');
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
    if (active && !isIG(active) && !isLocal(active) && !isOriginal(active)) {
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
    if (!active || isOriginal(active)) return;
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
    if (!active || isOriginal(active)) return;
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

  function rewriteLine(seg, idx) {
    const devLang = hasHindi(seg.text) ? ' lang="hi"' : '';
    const devSpan = '<span class="line-dev"' + devLang + '>' + highlight(seg.text) + '</span>';
    const romSpan = (seg.roman && seg.roman !== seg.text && hasHindi(seg.text))
      ? '<span class="line-rom">' + highlight(seg.roman) + '</span>' : '';
    return '<li data-idx="' + idx + '">' +
      '<span class="beat-tag ' + beatClass(seg.beat) + '">' + esc(seg.beat) + '</span>' +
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
        'EDIT CUES · 1.063x Close-Up · 6-word Maku Bold SRT · Solo Piano',
        '- B&W Dip: ' + rw.cues.bw_dip,
        '- Piano Turn: ' + rw.cues.turn,
        '- Accent Words: ' + (rw.cues.accent_words || []).join(', '),
        '- Loop / Share Trigger: ' + rw.cues.loop_trigger
      ].join('\r\n');
    });
    return '\ufeffHeeraPadam 10M Rewrites  /  ' + sections.length + (sections.length === 1 ? ' script' : ' scripts') +
      '\r\nEngineered from @heerapadam channel audit · Priyanka solo close-up kit (18–34s, 6-word SRT)\r\n\r\n' +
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
      '- Silence / B&W Dip (' + n10.cues.dip.label + '): ' + n10.cues.dip.note,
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
      '- B&W Dip & Turn Hit: ' + n10.breakdown.bw_and_turn,
      '- Epidemic Piano Cue: ' + n10.breakdown.music_cue,
      '- Remotion / Premiere: ' + n10.breakdown.pipeline_notes
    ].filter(x => x !== undefined);
    return lines.join('\r\n');
  }

  function buildTranscriptText(items) {
    const sections = items.map(item => [
      pad(item.n) + '   ' + item.title + (item.title !== item.roman ? ' (' + item.roman + ')' : ''),
      item.speaker + (item.speaker === item.channel ? '' : ' · ' + item.channel),
      videoURL(item),
      ...(item.note ? [item.note] : []), '',
      ...item.segments.map(s => '[' + clock(s.start) + '] ' + s.text + (s.roman && s.roman !== s.text ? '\r\n       ' + s.roman : ''))
    ].join('\r\n'));
    return '\ufeffHeeraPadam  /  ' + items.length + (items.length === 1 ? ' transcript' : ' transcripts') +
      '\r\nApproximate timestamps. Background music omitted.\r\n\r\n' + sections.join('\r\n\r\n——————————————\r\n\r\n');
  }

  function show(scrollList) {
    const pos = matches.indexOf(active);
    $('prev').disabled = pos <= 0;
    $('next').disabled = pos < 0 || pos >= matches.length - 1;
    $('position').textContent = (active ? pad(pos + 1) : '00') + ' / ' + pad(matches.length);
    $('emptyReader').hidden = !!active;
    $('detail').hidden = !active;
    $('focus').disabled = !active;
    $('toggleShot').disabled = !active;
    $('toggleEdited').disabled = !active;
    if ($('toggleHidden')) $('toggleHidden').disabled = !active;
    $('briefSingle').disabled = !(active && active.next10);
    $('scroll').scrollTop = 0;

    for (const row of $('list').children) {
      if (row.dataset.id === active?.id) row.setAttribute('aria-current', 'true');
      else row.removeAttribute('aria-current');
    }
    if (scrollList) reveal();
    updateProgressUI();

    if (!active) {
      $('detail').replaceChildren();
      document.title = 'HeeraPadam · Content Plan & Script Library';
      return;
    }

    const v = active;
    const ig = isIG(v);
    const localOnly = isLocal(v);
    const origScript = isOriginal(v);
    const rw = v.rewrite || null;
    const usingRw = !!(rw && (viewMode === 'rewrite' || origScript));
    const n10 = v.next10 || null;
    const platform = origScript ? 'HeeraPadam 10M Original' : (localOnly ? 'Local Video' : (ig ? 'Instagram' : 'YouTube'));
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
        (rw ? '<span class="n10-tag ' + (rw.tier === 'S' ? 'rw-tier-s' : 'rw-tier-a') + '">★ ' + rw.tier + '-Tier · ' + rw.score + '</span>' : '') +
        (n10 ? '<span class="pill n10-pill' + (batchOf(v) >= 2 ? ' b2' : '') + '">Batch ' + batchOf(v) + ' · #' + n10.number + '</span>' : '') +
        (v.language ? '<span class="pill">' + esc(v.language) + '</span>' : '') +
        (n10 && n10.source_origin === 'reference_videos' ? '<span class="pill topup">Reference Top-Up</span>' : '') +
      '</div>';

    const credit = v.speaker.toLowerCase() === v.channel.toLowerCase() ? '' : '<span class="channel">via ' + esc(v.channel) + '</span>';
    const stats =
      (v.views != null ? '<span title="' + v.views.toLocaleString('en-US') + ' views">' + icon('eye') + formatCount(v.views) + ' views</span>' : '') +
      (v.likes != null ? '<span title="' + v.likes.toLocaleString('en-US') + ' likes">' + icon('like') + formatCount(v.likes) + ' likes</span>' : '') +
      (origScript && rw ? '<span>' + icon('sparkles') + 'Target ~' + rw.target_seconds + 's · ' + esc(rw.hook_style) + '</span>' : '') +
      (v.date ? '<time datetime="' + v.date + '">' + dateFmt.format(new Date(v.date)) + '</time>' : '');

    const cuesStrip = n10 ? (
      '<div class="cue-strip">' +
        '<button type="button" class="cue-btn c-hook" data-seek="' + n10.cues.hook.start + '" title="Jump to Hook (1)"><span class="cue-k">1 · Hook</span><span class="cue-t">' + esc(n10.cues.hook.label) + '</span></button>' +
        '<button type="button" class="cue-btn c-dip" data-seek="' + n10.cues.dip.start + '" title="Jump to B&amp;W Dip (2)"><span class="cue-k">2 · B&amp;W Dip</span><span class="cue-t">' + esc(n10.cues.dip.label) + '</span></button>' +
        '<button type="button" class="cue-btn c-turn" data-seek="' + n10.cues.turn.start + '" title="Jump to Turn / Payoff (3)"><span class="cue-k">3 · Turn</span><span class="cue-t">' + esc(n10.cues.turn.label) + '</span></button>' +
      '</div>'
    ) : '';

    const roleWhy = n10 ? (
      '<div class="role-why"><span class="role-tag">Role · ' + esc(n10.role) + '</span><p class="why-text">' + highlight(n10.why_it_works) + '</p></div>' +
      '<div class="cue-notes">' +
        '<div class="cue-note"><strong>Hook (' + esc(n10.cues.hook.label) + ')</strong>' + esc(n10.cues.hook.note) + '</div>' +
        '<div class="cue-note"><strong>Silence / B&amp;W Dip (' + esc(n10.cues.dip.label) + ')</strong>' + esc(n10.cues.dip.note) + '</div>' +
        '<div class="cue-note"><strong>Turn / Payoff (' + esc(n10.cues.turn.label) + ')</strong>' + esc(n10.cues.turn.note) + '</div>' +
      '</div>'
    ) : '';

    const playerHTML = origScript
      ? '<div class="video-shell portrait">' +
          '<div class="orig-poster"><img src="' + thumb(v) + '" alt="' + esc(v.title) + '"></div>' +
        '</div>' +
        '<div class="codec-bar">' +
          '<span class="codec-ok orig">HeeraPadam 10M Original · Ready to Shoot</span>' +
          '<span>~' + (rw ? rw.target_seconds : v.seconds) + 's</span>' +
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
            '<span class="poster-hint">Play inline</span>' +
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
          '<span class="codec-ok online">YouTube Inline Player</span>' +
          '<span>' + clock(v.seconds) + '</span>' +
        '</div>');

    const linksHTML =
      (!origScript ? '<button type="button" class="primary" id="playInline">' + icon('play') + '<span>Play inline</span></button>' : '') +
      (rw && !origScript ? '<button type="button" class="outline" id="jumpRwBtn">' + icon('sparkles') + '<span>' + (usingRw ? 'View Original' : '10M Rewrite') + '</span></button>' : '') +
      (origScript ? '<button type="button" class="primary" id="copyRwQuick">' + icon('copy') + '<span>Copy 10M Script</span></button>' : '') +
      (n10 ? '<button type="button" class="outline" id="copyBrief">' + icon('copy') + '<span>Copy Edit Brief</span></button>' : '') +
      (hasExtUrl ? '<button type="button" class="outline" id="link" title="Copy ' + platform + ' link">' + icon('link') + '<span>Copy link</span></button>' : '') +
      (hasExtUrl ? '<a class="outline"' + link + '>' + icon(ig ? 'ig' : 'yt') + '<span>Open on ' + platform + '</span></a>' : '');

    const rwCardHTML = (usingRw && rw) ? (
      '<div class="rw-card">' +
        '<div class="rw-top">' +
          '<div class="rw-badges">' +
            '<span class="rw-tier' + (rw.tier === 'A' ? ' tier-a' : '') + '">★ ' + (rw.tier === 'S' ? 'S-Tier · 10M Ceiling' : 'A-Tier · 3M+ Ceiling') + '</span>' +
            '<span class="rw-pill">Score ' + rw.score + '/100</span>' +
            '<span class="rw-pill">~' + rw.target_seconds + 's target</span>' +
            '<span class="rw-pill">' + esc(rw.hook_style) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="rw-title-block">' +
          '<div class="rw-title" lang="hi">' + highlight(rw.title) + '</div>' +
          '<div class="rw-rom">' + highlight(rw.roman_title) + '</div>' +
        '</div>' +
        '<div class="rw-compare">' +
          '<div class="rw-box"><span>' + (origScript ? 'Channel Blueprint' : 'Original Hook (Before)') + '</span><p lang="hi">' + esc(rw.original_hook) + '</p></div>' +
          '<div class="rw-box after"><span>10M Hook (0–2.5s After)</span><p lang="hi">' + highlight(rw.new_hook) + '</p></div>' +
        '</div>' +
        '<p class="rw-why"><strong>Why it hits 10M:</strong> ' + highlight(rw.why_10m) + '</p>' +
      '</div>'
    ) : '';

    const rwCuesHTML = (usingRw && rw && rw.cues) ? (
      '<div class="rw-cues">' +
        '<div class="rw-cue"><strong>Shoot &amp; Subtitle Spec</strong><p>1.063× close-up framing · Maku Bold chest subtitles (max 6 words/line) · trim pauses &gt;0.5s · no SFX.</p>' +
          '<div class="rw-accents">' + (rw.cues.accent_words || []).map(w => '<span class="rw-acc" lang="hi">' + esc(w) + '</span>').join('') + '</div></div>' +
        '<div class="rw-cue"><strong>B&amp;W Dip Cue</strong><p lang="hi">' + esc(rw.cues.bw_dip) + '</p></div>' +
        '<div class="rw-cue"><strong>Piano Swell &amp; Turn</strong><p lang="hi">' + esc(rw.cues.turn) + '</p></div>' +
        '<div class="rw-cue"><strong>Rewatch / Share Trigger</strong><p>' + esc(rw.cues.loop_trigger) + '</p></div>' +
      '</div>'
    ) : '';

    const breakdownHTML = n10 ? (
      '<section class="breakdown-section">' +
        '<div class="section-head"><h2>HeeraPadam Shoot &amp; Edit Breakdown</h2><span class="section-sub">1080×1920 · 16:9 window (y 656–1264) · 30 fps CFR</span></div>' +
        '<div class="breakdown-grid">' +
          '<div class="bcard"><h3>' + icon('camera') + 'Shoot &amp; Mic Framing</h3><p>' + highlight(n10.breakdown.shoot_framing) + '</p></div>' +
          '<div class="bcard"><h3>' + icon('type') + 'Frame-0 Text Hook &amp; Hairline</h3><p>' + highlight(n10.breakdown.frame0_hook) + '</p></div>' +
          '<div class="bcard"><h3>' + icon('scissors') + '0–5 s Hook Framing Cuts</h3><p>' + highlight(n10.breakdown.hook_cuts) + '</p></div>' +
          '<div class="bcard"><h3>' + icon('sparkles') + 'Captions &amp; Colour Accents</h3><p>' + highlight(n10.breakdown.caption_style) + '</p>' +
            '<div class="swatches">' + (n10.breakdown.accent_words || []).map(a => '<span class="swatch ' + esc(a.color) + '">' + esc(a.word) + '</span>').join('') + '</div></div>' +
          '<div class="bcard"><h3>' + icon('contrast') + 'B&amp;W Dip &amp; Emotional Turn</h3><p>' + highlight(n10.breakdown.bw_and_turn) + '</p></div>' +
          '<div class="bcard"><h3>' + icon('music') + 'Epidemic Sound Piano Cue</h3><p>' + highlight(n10.breakdown.music_cue) + '</p></div>' +
          '<div class="bcard full"><h3>' + icon('film') + 'Remotion 4 &amp; Light Premiere Notes</h3><p>' + highlight(n10.breakdown.pipeline_notes) + '</p></div>' +
        '</div>' +
      '</section>'
    ) : '';

    const footNote = origScript
      ? 'Original 10M script engineered for @heerapadam (Priyanka solo close-up kit · 1.063× framing · Maku Bold 6-word SRT · solo piano). Created ' + checked + '.'
      : (v.video_file
      ? 'Video stays pinned beside the script while you practice. Press W anytime to flip Original ↔ 10M Rewrite. Local file: <code>' + esc(v.video_file) + '</code> · Counts checked ' + checked + '.'
      : 'Video stays pinned beside the script while you practice. Press W anytime to flip Original ↔ 10M Rewrite. Counts checked ' + checked + '.');

    const hiddenBanner = isHidden(v.id)
      ? '<div class="hidden-banner"><strong>' + icon('eyeOff') + 'This video is hidden from the main library</strong><button type="button" class="outline" id="restoreInline">Restore to library</button></div>'
      : '';

    const modeSwitcherHTML = (rw && !origScript)
      ? '<div class="mode-switch" role="group" aria-label="Script version">' +
          '<button type="button" data-vmode="original" aria-pressed="' + String(!usingRw) + '">Original</button>' +
          '<button type="button" data-vmode="rewrite" aria-pressed="' + String(usingRw) + '" title="Switch to 10M Rewrite (W)">★ 10M Rewrite</button>' +
        '</div>'
      : '';

    const linesHTML = usingRw
      ? rw.segments.map((s, idx) => rewriteLine(s, idx)).join('')
      : v.segments.map((s, idx) => transcriptLine(v, s, idx)).join('');

    $('detail').innerHTML =
      hiddenBanner +
      '<div class="practice-layout">' +
        '<aside class="player-col">' + playerHTML + cuesStrip + '</aside>' +
        '<div class="content-col">' +
          '<section class="dossier">' +
            eyebrow +
            '<h1' + titleLang + '>' + highlight(v.title) + '</h1>' +
            (v.title !== v.roman ? '<p class="roman-sub">' + highlight(v.roman) + '</p>' : '') +
            '<p class="speaker">' + esc(v.speaker) + credit + '</p>' +
            '<div class="stats" title="' + platform + ' counts checked ' + checked + '">' + stats + '</div>' +
            roleWhy +
            '<div class="links">' + linksHTML + '</div>' +
          '</section>' +
          '<section class="transcript-section">' +
            '<div class="script-tools"><div class="script-head"><h2>' + (usingRw ? '10M Script' : 'Transcript') + '</h2>' + modeSwitcherHTML + '</div><div class="adjust">' +
              (bilingual ? '<div class="seg" role="group" aria-label="Script display">' +
                '<button type="button" data-smode="both">Both</button>' +
                '<button type="button" data-smode="dev">देवनागरी</button>' +
                '<button type="button" data-smode="roman">Roman</button>' +
              '</div>' : '') +
              (!usingRw ? '<label class="toggle" title="Show timestamps (T)"><input id="times" type="checkbox"><span class="switch"></span><span>Timestamps</span></label>' : '') +
              '<div class="font"><button id="smaller" aria-label="Smaller text" title="Smaller text (−)">A−</button><button id="larger" aria-label="Larger text" title="Larger text (+)">A+</button></div>' +
              '<button class="outline" id="copy" title="' + (usingRw ? 'Copy 10M rewritten script' : 'Copy transcript without timestamps') + '">' + icon('copy') + '<span>' + (usingRw ? 'Copy 10M' : 'Copy text') + '</span></button></div></div>' +
            rwCardHTML +
            '<ol class="lines" id="lines">' + linesHTML + '</ol>' +
            rwCuesHTML +
            (!usingRw && v.note ? '<p class="note" lang="hi">' + esc(v.note) + '</p>' : '') +
            (!usingRw && v.idea ? '<section class="idea">' + icon('bulb') + '<div><h3>Recording idea</h3><p>' + esc(v.idea) + '</p></div></section>' : '') +
          '</section>' +
        '</div>' +
      '</div>' +
      breakdownHTML +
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
    if ($('jumpRwBtn')) {
      $('jumpRwBtn').onclick = () => {
        viewMode = usingRw ? 'original' : 'rewrite';
        refresh(true);
        document.querySelector('#detail .transcript-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    }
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
    if ($('copyRwQuick')) $('copyRwQuick').onclick = copyCurrentScript;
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
    if (!on) reveal();
  }

  function initModals() {
    const tk = meta.series_tokens;
    if (tk) {
      $('tokenGrid').innerHTML = [
        ['Stage & Frame Rate', tk.stage],
        ['16:9 Window Spec', tk.window_16_9],
        ['Hook Title Anchor', tk.title_y],
        ['Subtitle Anchor', tk.caption_y],
        ['Series Fonts', (tk.fonts || []).join(' · ')],
        ['Music & Loudness', tk.audio_target]
      ].map(([k, val]) => '<div class="tbox"><strong>' + esc(k) + '</strong>' + esc(val) + '</div>').join('');
      $('colorRow').innerHTML = [
        ['Ink', tk.ink], ['Ember', tk.ember], ['Blood Hairline', tk.blood], ['Amber', tk.amber]
      ].map(([n, hex]) => '<span class="cdot"><i style="background:' + hex + '"></i>' + esc(n) + ' ' + hex + '</span>').join('');
    }
    const au = meta.audit;
    if (au) {
      const c = au.counts || {};
      $('auditStats').innerHTML = [
        [library.length, 'Total scripts'],
        [library.filter(x => x.rewrite).length, '10M Rewrites'],
        [library.filter(isOriginal).length, '10M Originals'],
        [library.filter(x => isIG(x) || isLocal(x)).length, 'Local Videos']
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
    viewMode = 'original';
    planOrderOverride = false;
    rwOrderOverride = false;
    $('query').value = '';
    $('order').value = savedSort;
  }

  function setHidden(item, hide) {
    if (!item) return;
    const prevIdx = matches.indexOf(item);
    const nextCandidate = matches[prevIdx + 1] || matches[prevIdx - 1] || null;
    const st = { ...getState(item.id), hidden: !!hide, hiddenAt: Date.now() };
    progress[item.id] = st;
    saveProgress();
    if (hide && category !== 'hidden' && active === item) {
      active = nextCandidate;
    } else if (!hide && category === 'hidden' && active === item) {
      active = nextCandidate;
    }
    refresh(true);
    if (active && location.hash.slice(1) !== active.id) {
      try { history.replaceState(null, '', '#' + active.id); } catch {}
    }
    pushCloud({ [item.id]: st }, true);
    if (hide) {
      notify('#' + pad(item.n) + ' hidden', { undoLabel: 'Undo', onUndo: () => setHidden(item, false) });
    } else {
      notify('#' + pad(item.n) + ' restored to library');
    }
  }

  function renderSyncModal() {
    const hidden = library.filter(v => isHidden(v.id)).sort((a, b) => (getState(b.id).hiddenAt || 0) - (getState(a.id).hiddenAt || 0) || b.n - a.n);
    const shot = library.filter(v => !isHidden(v.id) && getState(v.id).shot).length;
    const edited = library.filter(v => !isHidden(v.id) && getState(v.id).edited).length;
    if ($('syncStats')) {
      $('syncStats').innerHTML = [
        [hidden.length, 'Hidden'],
        [shot, 'Shot'],
        [edited, 'Edited']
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
      const prevMode = viewMode;
      clearFilters();
      viewMode = prevMode;
      updateResults();
    };
  }
  $('shotStat').onclick = () => {
    const count = library.filter(it => !isHidden(it.id) && getState(it.id).shot).length;
    if (!count && category !== 'shot') { notify('No videos marked Shot yet'); return; }
    category = category === 'shot' ? 'all' : 'shot';
    planOrderOverride = false;
    updateResults();
  };
  $('editStat').onclick = () => {
    const count = library.filter(it => !isHidden(it.id) && getState(it.id).edited).length;
    if (!count && category !== 'edited') { notify('No videos marked Edited yet'); return; }
    category = category === 'edited' ? 'all' : 'edited';
    planOrderOverride = false;
    updateResults();
  };
  if ($('hidStat')) {
    $('hidStat').onclick = () => {
      const count = library.filter(it => isHidden(it.id)).length;
      if (!count && category !== 'hidden') { notify('No hidden videos'); return; }
      category = category === 'hidden' ? 'all' : 'hidden';
      planOrderOverride = false;
      updateResults();
    };
  }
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
  $('flipOrder').onclick = () => {
    const next = $('order').value === 'newest' ? 'default' : 'newest';
    $('order').value = next;
    savedSort = next;
    saveSort(next);
    planOrderOverride = isPlanCollection();
    rwOrderOverride = isRewriteMode() || category === 'originals';
    updateResults();
  };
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
    rwOrderOverride = isRewriteMode() || category === 'originals';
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
      saveFile('HeeraPadam - 10M Original Scripts (#' + items[0].n + '-#' + items[items.length - 1].n + ').txt', buildRewriteText(items));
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
    const next = fromHash() || matches[0] || library[0];
    if (next === active) return;
    if (next && isHidden(next.id)) { category = 'hidden'; refresh(); }
    else if (!matches.includes(next)) { clearFilters(); refresh(); }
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
    if (!active) return;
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
    } else if (key === ' ' && !event.target.matches('button,a') && !isOriginal(active)) {
      event.preventDefault();
      togglePlayInline();
    } else if (key.toLowerCase() === 'j' && ($('player') || (!isIG(active) && !isLocal(active) && !isOriginal(active)))) {
      event.preventDefault();
      rewind3s();
    } else if (key.toLowerCase() === 's' && ($('player') || (!isIG(active) && !isLocal(active) && !isOriginal(active)))) {
      slowMode = !slowMode; syncPracticeButtons();
      notify(slowMode ? 'Practice speed: 0.75×' : 'Normal speed: 1×');
    } else if (key.toLowerCase() === 'l' && ($('player') || (!isIG(active) && !isLocal(active) && !isOriginal(active)))) {
      loopMode = !loopMode; syncPracticeButtons();
      notify(loopMode ? 'Loop enabled' : 'Loop off');
    } else if (key === '1' && active.next10) seekPlayer(active.next10.cues.hook.start);
    else if (key === '2' && active.next10) seekPlayer(active.next10.cues.dip.start);
    else if (key === '3' && active.next10) seekPlayer(active.next10.cues.turn.start);
    else if (key.toLowerCase() === 'w' && active.rewrite && !isOriginal(active)) {
      viewMode = viewMode === 'rewrite' ? 'original' : 'rewrite';
      refresh(true);
      notify(viewMode === 'rewrite' ? '10M Rewrite view' : 'Original transcript view');
    } else if (key.toLowerCase() === 'h') setHidden(active, !isHidden(active.id));
    else if (key.toLowerCase() === 'f') setFocus(!focused);
    else if (key.toLowerCase() === 't') { times = !times; setControls(); }
    else if (key.toLowerCase() === 'r' && (viewMode === 'rewrite' || isOriginal(active) ? hasRewriteBilingual(active) : hasBilingual(active))) {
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
  if (initTab === 'rewrites') {
    viewMode = 'rewrite';
    category = 'all';
  } else if (initTab === 'originals') {
    viewMode = 'rewrite';
    category = 'originals';
  } else if (initTab === 'planned' || (initTab && initTab.startsWith('batch-'))) {
    collectionFilter = initTab;
    category = 'all';
  } else if (initTab === 'shayari' || initTab === 'talk') {
    formatFilter = initTab;
  } else if (initTab && groups.some(g => g[0] === initTab)) {
    category = initTab;
  }
  if (initSub === 'originals') category = 'originals';
  else if (initSub === 'today' || initSub === 'stier') collectionFilter = initSub;
  const initFmt = initParams.get('fmt');
  if (initFmt === 'shayari' || initFmt === 'talk') formatFilter = initFmt;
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
