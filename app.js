(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const library = window.HEERA_LIBRARY || [];
  const meta = window.HEERA_META || {};
  const STORE_KEY = 'heerapadam_next10_progress_v1';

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
    like:'<path d="M7.5 10.2c3-2 4.8-5.2 4.8-8 5.5-.1 2.2 7.3 2.2 7.3h5.3c1.5 0 2.2 1.5 1.9 2.8L20 19.2a2.4 2.4 0 0 1-2.4 1.8h-6.3L7.5 20m0-10H2.8V21h4.7z"/>',
    yt:'<rect fill="currentColor" stroke="none" x="1" y="4.5" width="22" height="15" rx="5"/><path fill="var(--play)" stroke="none" d="m10 8 6.3 4L10 16Z"/>',
    ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
    link:'<path d="m9.8 14.2 4.4-4.4m-8 1-1.8 1.8a5 5 0 1 0 7 7l1.8-1.8M10.8 6.2l1.8-1.8a5 5 0 0 1 7 7l-1.8 1.8"/>',
    copy:'<rect x="8" y="8" width="12.5" height="13" rx="2"/><path d="M16 5V4a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 4v10A1.5 1.5 0 0 0 5 15.5h.5"/>',
    bulb:'<path d="M9 17v-1c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8v1ZM10 21h4"/>',
    play:'<path stroke="none" fill="currentColor" d="M7 4q0-1.5 1.6-.6L21 11q1.3 1 0 2L8.6 20.6Q7 21.5 7 20Z"/>',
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
  const hasHindi = text => /[\u0900-\u097f]/.test(text || '');
  const hasBilingual = item => item.segments.some(s => s.roman && s.roman !== s.text && hasHindi(s.text));
  const videoURL = item => item.url || ('https://www.youtube.com/shorts/' + item.id);
  const thumb = item => item.image || ('thumbs/' + item.id + '.jpg');
  const normalize = value => String(value || '').toLowerCase().normalize('NFD').replace(/[\u093c\u200c\u200d]/g, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();

  const terms = new Map(library.map(item => [item.id, normalize([
    pad(item.n), item.n, item.title, item.roman, item.speaker, item.channel, item.keywords, item.language,
    isIG(item) ? 'instagram reel reels local' : 'youtube short shorts',
    item.next10 ? ('next 10 next10 ' + item.next10.number + ' ' + item.next10.role + ' ' + item.next10.why_it_works + ' ' + Object.values(item.next10.breakdown || {}).map(v => typeof v === 'string' ? v : '').join(' ')) : '',
    ...item.segments.flatMap(s => [s.text, s.roman || ''])
  ].join(' '))]));

  const groups = [
    ['all', 'All', () => true],
    ['next10', 'Next 10', item => !!item.next10],
    ['reels', 'Reels', item => isIG(item)],
    ['shayari', 'Shayari', item => item.kind === 'shayari'],
    ['talk', 'Talks', item => item.kind === 'talk']
  ].filter(group => library.some(group[2]));

  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch { progress = {}; }
  const saveProgress = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(progress)); } catch {} };
  const getState = id => progress[id] || { shot: false, edited: false };

  const small = matchMedia('(max-width: 860px)');
  const fromHash = () => {
    const h = location.hash.slice(1);
    if (!h) return null;
    return library.find(v => v.id === h || pad(v.n) === h || String(v.n) === h);
  };

  let active = fromHash() || library[0];
  let matches = [], category = 'all', times = true, scriptMode = 'both', focused = false, expanded = false, fontStep = 0;
  let toastTimer;

  const sortOrder = mode => {
    if (mode === 'default' && category === 'next10') {
      return (a, b) => (a.next10?.n ?? 999) - (b.next10?.n ?? 999);
    }
    const map = {
      default: (a,b) => a.n - b.n,
      views: (a,b) => (b.views ?? -1) - (a.views ?? -1) || (b.likes ?? 0) - (a.likes ?? 0) || a.n - b.n,
      likes: (a,b) => (b.likes ?? -1) - (a.likes ?? -1) || (b.views ?? 0) - (a.views ?? 0) || a.n - b.n,
      date: (a,b) => (b.date || '').localeCompare(a.date || '') || a.n - b.n,
      short: (a,b) => a.seconds - b.seconds || a.n - b.n,
      long: (a,b) => b.seconds - a.seconds || a.n - b.n
    };
    return map[mode] || map.default;
  };

  function notify(text) {
    clearTimeout(toastTimer);
    $('toast').textContent = text;
    $('toast').hidden = false;
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, 2400);
  }

  function updateProgressUI() {
    const pool = category === 'next10' ? library.filter(x => x.next10) : library;
    const shot = pool.filter(it => getState(it.id).shot).length;
    const edited = pool.filter(it => getState(it.id).edited).length;
    const suffix = category === 'next10' ? ' (Next 10)' : '';
    $('shotStat').innerHTML = '<b>' + shot + '</b>/' + pool.length + ' shot' + suffix;
    $('editStat').innerHTML = '<b>' + edited + '</b>/' + pool.length + ' edited';
    if (active) {
      const st = getState(active.id);
      $('toggleShot').setAttribute('aria-pressed', String(!!st.shot));
      $('toggleShot').querySelector('.chk-box').textContent = st.shot ? '✓' : '';
      $('toggleEdited').setAttribute('aria-pressed', String(!!st.edited));
      $('toggleEdited').querySelector('.chk-box').textContent = st.edited ? '✓' : '';
    }
  }

  function listItem(item) {
    const st = getState(item.id);
    const image = '<span class="mini"><img src="' + thumb(item) + '" alt=""><span>' + clock(item.seconds) + '</span></span>';
    const stat = item.views != null ? formatCount(item.views) + ' views' : (item.likes != null ? formatCount(item.likes) + ' likes' : (isIG(item) ? 'Instagram' : ''));
    const titleLang = hasHindi(item.title) ? ' lang="hi"' : '';
    const n10Badge = item.next10 ? '<span class="n10-tag">N10 #' + item.next10.number + '</span>' : '';
    const numDisplay = category === 'next10' && item.next10 ? item.next10.number : pad(item.n);
    const info = '<span class="item-info"><span class="item-title"' + titleLang + '>' + esc(item.title) + '</span>' +
      '<span class="by">' + esc(item.speaker) + '</span><span class="item-meta"><span class="kind">' +
      (item.kind === 'shayari' ? 'Shayari' : 'Talk') + '</span>' +
      (stat ? '<span class="dot"></span><span>' + stat + '</span>' : '') +
      n10Badge + '</span></span>';
    const dots = '<span class="status-dots" aria-hidden="true">' +
      '<span class="sdot' + (st.shot ? ' shot' : '') + '"></span>' +
      '<span class="sdot' + (st.edited ? ' edited' : '') + '"></span></span>';
    return '<button class="result ' + item.kind + '" type="button" data-id="' + item.id + '">' +
      image + info + '<span class="number">' + numDisplay + dots + '</span></button>';
  }

  function refresh(remember = false) {
    const query = normalize($('query').value).split(' ').filter(Boolean);
    const subset = library.filter(item => query.every(t => terms.get(item.id).includes(t)));
    const group = groups.find(g => g[0] === category) || groups[0];
    matches = subset.filter(group[2]).sort(sortOrder($('order').value));
    if (!matches.includes(active)) active = matches[0] || null;
    for (const [type, , accept] of groups) {
      const tab = document.querySelector('[data-tab="' + type + '"]');
      if (!tab) continue;
      tab.setAttribute('aria-pressed', String(type === category));
      tab.querySelector('span').textContent = subset.filter(accept).length;
    }
    $('count').textContent = matches.length + (matches.length === 1 ? ' video' : ' videos');
    $('clear').hidden = !$('query').value;
    document.querySelector('.search kbd').hidden = !$('clear').hidden;
    $('orderLabel').textContent = ($('order').value === 'default' && category === 'next10') ? 'Plan order' : $('order').selectedOptions[0].textContent;
    $('list').innerHTML = matches.map(listItem).join('');
    $('list').hidden = !matches.length;
    $('noMatch').hidden = !!matches.length;
    $('filtered').hidden = !matches.length || matches.length === library.length;
    $('filtered').textContent = 'Current results (' + matches.length + ')';
    $('single').disabled = !active;
    $('briefSingle').disabled = !(active && active.next10);
    $('all').textContent = 'All videos (' + library.length + ')';
    if (!remember) $('list').scrollTop = 0;
    show(remember);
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

  function seekPlayer(sec) {
    const vid = $('player');
    if (!vid) {
      if (active) notify('Local MP4 not loaded — click Original Reel / Watch reel to view');
      return;
    }
    const go = () => {
      vid.currentTime = Math.max(0, Math.min(sec, vid.duration || sec));
      vid.play().catch(() => {});
    };
    if (vid.readyState >= 1) go();
    else { vid.addEventListener('loadedmetadata', go, { once: true }); vid.load(); }
  }

  function setControls() {
    if (!active) return;
    const ul = $('lines');
    if (!ul) return;
    const bilingual = hasBilingual(active);
    const mode = bilingual ? scriptMode : 'dev';
    if ($('times')) $('times').checked = times;
    ul.classList.toggle('plain', !times);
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
    const hasLocal = !!item.video_file;
    const stamp = hasLocal
      ? '<button type="button" class="stamp" data-seek="' + line.start + '" title="Jump video to ' + text + '" aria-label="Jump video to ' + text + '">' + text + '</button>'
      : '<a class="stamp" href="https://www.youtube.com/watch?v=' + item.id + '&amp;t=' + Math.floor(line.start) +
        's" target="_blank" rel="noopener noreferrer" title="Play from ' + text + '" aria-label="Play from ' + text + '">' + text + '</a>';
    const devLang = hasHindi(line.text) ? ' lang="hi"' : '';
    const devSpan = '<span class="line-dev"' + devLang + '>' + highlight(line.text) + '</span>';
    const romSpan = (line.roman && line.roman !== line.text && hasHindi(line.text))
      ? '<span class="line-rom">' + highlight(line.roman) + '</span>' : '';
    return '<li data-idx="' + idx + '" data-start="' + line.start + '" data-end="' + line.end + '">' +
      stamp + '<span class="line-wrap">' + devSpan + romSpan + '</span></li>';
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
    const lines = [
      'HEERAPADAM NEXT 10 · CLIP #' + n10.number + ' (Library #' + pad(v.n) + ') — ' + v.roman.toUpperCase(),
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
    const n10 = v.next10 || null;
    const platform = ig ? 'Instagram' : 'YouTube';
    const checked = ig ? '16 December 2026' : '15 December 2026';
    const titleLang = hasHindi(v.title) ? ' lang="hi"' : '';
    const bilingual = hasBilingual(v);
    const link = ' target="_blank" rel="noopener noreferrer" href="' + esc(videoURL(v)) + '"';
    document.title = v.title + ' · HeeraPadam';
    $('detail').className = v.kind;

    const eyebrow =
      '<div class="eyebrow">' +
        '<span class="badge">' + (v.kind === 'shayari' ? icon('feather') + 'Shayari' : icon('mic') + 'Talk') + '</span>' +
        '<span class="ref">#' + pad(v.n) + (ig ? ' · Instagram' : '') + '</span>' +
        (n10 ? '<span class="pill n10-pill">Next 10 · #' + n10.number + '</span>' : '') +
        (v.language ? '<span class="pill">' + esc(v.language) + '</span>' : '') +
        (n10 && n10.source_origin === 'reference_videos' ? '<span class="pill topup">Reference Top-Up</span>' : '') +
      '</div>';

    const credit = v.speaker.toLowerCase() === v.channel.toLowerCase() ? '' : '<span class="channel">via ' + esc(v.channel) + '</span>';
    const stats =
      (v.views != null ? '<span title="' + v.views.toLocaleString('en-US') + ' views">' + icon('eye') + formatCount(v.views) + ' views</span>' : '') +
      (v.likes != null ? '<span title="' + v.likes.toLocaleString('en-US') + ' likes">' + icon('like') + formatCount(v.likes) + ' likes</span>' : '') +
      (v.date ? '<time datetime="' + v.date + '">' + dateFmt.format(new Date(v.date)) + '</time>' : '');

    let heroHTML = '';
    if (v.video_file) {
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
      const linksHTML = n10
        ? '<button type="button" class="primary" id="copyBrief">' + icon('copy') + '<span>Copy Edit Brief</span></button>' +
          '<a class="outline"' + link + '>' + icon('ig') + '<span>Original Reel</span></a>' +
          '<button class="outline" id="link" title="Copy Instagram link">' + icon('link') + '<span>Copy link</span></button>'
        : '<a class="primary"' + link + '>' + icon('ig') + '<span>Watch reel</span></a>' +
          '<button class="outline" id="link" title="Copy Instagram link">' + icon('link') + '<span>Copy link</span></button>';

      heroHTML =
        '<section class="studio-hero">' +
          '<div class="player-col">' +
            '<div class="video-shell ' + (v.orientation === '16:9' ? 'landscape' : 'portrait') + '">' +
              '<video id="player" controls playsinline preload="metadata" poster="' + thumb(v) + '" src="' + esc(v.video_file) + '"></video>' +
            '</div>' +
            '<div class="codec-bar">' +
              '<span class="codec-ok">' + esc((v.vcodec || 'H264').toUpperCase()) + ' + ' + esc((v.acodec || 'AAC').toUpperCase()) + (v.fps ? ' · ' + v.fps + ' fps' : '') + '</span>' +
              '<span>' + (v.width ? v.width + '×' + v.height + ' · ' : '') + (v.duration ? v.duration.toFixed(1) + 's' : clock(v.seconds)) + '</span>' +
            '</div>' +
            cuesStrip +
          '</div>' +
          '<div class="dossier">' +
            eyebrow +
            '<h1' + titleLang + '>' + highlight(v.title) + '</h1>' +
            (v.title !== v.roman ? '<p class="roman-sub">' + highlight(v.roman) + '</p>' : '') +
            '<p class="speaker">' + esc(v.speaker) + credit + '</p>' +
            '<div class="stats" title="' + platform + ' counts checked ' + checked + '">' + stats + '</div>' +
            roleWhy +
            '<div class="links">' + linksHTML + '</div>' +
          '</div>' +
        '</section>';
    } else {
      heroHTML =
        '<section class="hero">' +
          '<a class="poster" aria-label="Watch ' + esc(v.speaker) + ' on ' + platform + '"' + link + '><img src="' + thumb(v) +
          '" alt=""><span class="play">' + icon('play') + '</span><span class="duration">' + clock(v.seconds) + '</span></a>' +
          '<div class="details">' + eyebrow +
          '<h1' + titleLang + '>' + highlight(v.title) + '</h1>' +
          '<p class="speaker">' + esc(v.speaker) + credit + '</p>' +
          '<div class="stats" title="' + platform + ' counts checked ' + checked + '">' + stats + '</div>' +
          '<div class="links"><a class="primary"' + link + '>' + icon('yt') + 'Watch video</a>' +
          '<button class="outline" id="link" title="Copy YouTube link" aria-label="Copy YouTube link">' + icon('link') + '<span>Copy link</span></button></div></div>' +
        '</section>';
    }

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

    const footNote = v.video_file
      ? 'Click any timestamp to jump the local video. Local file: <code>' + esc(v.video_file) + '</code> · Counts checked ' + checked + '.'
      : 'Timestamps are approximate. Select a time to play that line on YouTube. Counts checked ' + checked + '.';

    $('detail').innerHTML =
      heroHTML +
      '<section class="transcript-section">' +
        '<div class="script-tools"><h2>Transcript</h2><div class="adjust">' +
          (bilingual ? '<div class="seg" role="group" aria-label="Script display">' +
            '<button type="button" data-smode="both">Both</button>' +
            '<button type="button" data-smode="dev">देवनागरी</button>' +
            '<button type="button" data-smode="roman">Roman</button>' +
          '</div>' : '') +
          '<label class="toggle" title="Show timestamps (T)"><input id="times" type="checkbox"><span class="switch"></span><span>Timestamps</span></label>' +
          '<div class="font"><button id="smaller" aria-label="Smaller text" title="Smaller text (−)">A−</button><button id="larger" aria-label="Larger text" title="Larger text (+)">A+</button></div>' +
          '<button class="outline" id="copy" title="Copy transcript without timestamps">' + icon('copy') + '<span>Copy text</span></button></div></div>' +
        '<ol class="lines" id="lines">' + v.segments.map((s, idx) => transcriptLine(v, s, idx)).join('') + '</ol>' +
        (v.note ? '<p class="note" lang="hi">' + esc(v.note) + '</p>' : '') +
        (v.idea ? '<section class="idea">' + icon('bulb') + '<div><h3>Recording idea</h3><p>' + esc(v.idea) + '</p></div></section>' : '') +
      '</section>' +
      breakdownHTML +
      '<p class="foot">' + footNote + '</p>';

    setControls();

    const firstHit = $('lines').querySelector('mark');
    if (firstHit && firstHit.getBoundingClientRect().bottom > $('scroll').getBoundingClientRect().bottom - 24) {
      $('scroll').scrollTop = firstHit.getBoundingClientRect().top - $('scroll').getBoundingClientRect().top - 110;
    }

    $('detail').querySelectorAll('[data-seek]').forEach(btn => {
      btn.onclick = () => seekPlayer(parseFloat(btn.dataset.seek));
    });
    const vid = $('player');
    if (vid) {
      vid.addEventListener('timeupdate', () => {
        const t = vid.currentTime;
        $('lines').querySelectorAll('li').forEach(li => {
          const st = parseFloat(li.dataset.start), en = parseFloat(li.dataset.end);
          li.classList.toggle('active-line', t >= st && t <= en + 0.15);
        });
      });
      vid.addEventListener('error', () => {
        const shell = vid.closest('.video-shell');
        if (shell) shell.innerHTML = '<a class="video-fallback"' + link + '><img src="' + thumb(v) + '" alt=""><span class="play">' + icon('play') + '</span><span class="duration">' + clock(v.seconds) + '</span></a>';
      }, { once: true });
    }

    $('times').onchange = () => { times = $('times').checked; setControls(); };
    $('detail').querySelectorAll('[data-smode]').forEach(b => {
      b.onclick = () => { scriptMode = b.dataset.smode; setControls(); };
    });
    $('smaller').onclick = () => changeSize(-1);
    $('larger').onclick = () => changeSize(1);
    $('link').onclick = () => copy(videoURL(v), 'Video link copied');
    if ($('copyBrief')) $('copyBrief').onclick = () => copy(buildBriefText(v), 'Edit brief copied');
    $('copy').onclick = () => {
      const mode = bilingual ? scriptMode : 'dev';
      const txt = v.segments.map(s => {
        if (!bilingual || mode === 'dev') return s.text;
        if (mode === 'roman') return s.roman || s.text;
        return s.roman && s.roman !== s.text ? s.text + '\n' + s.roman : s.text;
      }).join(mode === 'both' && bilingual ? '\n\n' : '\n');
      copy(txt, 'Transcript copied');
    };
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
    $('focus').innerHTML = on ? icon('shrink') + '<span>Exit focus</span>' : icon('focus') + '<span>Focus</span>';
    $('focus').setAttribute('aria-label', on ? 'Exit focus' : 'Focus mode');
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
        [library.length, 'Total library'],
        [c.total || 10, 'Next 10 picks'],
        [(c.shayari || 5) + ' / ' + (c.talk || 5), 'Next 10 S/T'],
        [library.filter(isIG).length, 'Local Reels']
      ].map(([v, lbl]) => '<div class="astat"><strong>' + v + '</strong><span>' + lbl + '</span></div>').join('');
      $('auditLead').textContent = au.summary || '';
      $('exclList').innerHTML = (au.excluded_local_clips || []).map(e =>
        '<li><code>' + esc(e.file) + '</code> (' + Number(e.duration).toFixed(1) + 's) — ' + esc(e.reason) + '</li>'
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
    $('query').value = '';
    $('order').value = 'default';
  }

  $('tabs').innerHTML = groups.map(([key, label]) => '<button type="button" data-tab="' + key + '">' + label + ' <span></span></button>').join('');
  $('tabs').onclick = event => {
    const button = event.target.closest('[data-tab]');
    if (!button || category === button.dataset.tab) return;
    category = button.dataset.tab;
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
  $('order').onchange = updateResults;
  $('clear').onclick = () => { $('query').value = ''; updateResults(); $('query').focus(); };
  $('reset').onclick = $('resetReader').onclick = () => { clearFilters(); updateResults(); };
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
    progress[active.id] = st;
    saveProgress();
    refresh(true);
    notify('#' + pad(active.n) + (st.shot ? ' marked Shot' : ' unmarked Shot'));
  };
  $('toggleEdited').onclick = () => {
    if (!active) return;
    const st = { ...getState(active.id) };
    st.edited = !st.edited;
    progress[active.id] = st;
    saveProgress();
    refresh(true);
    notify('#' + pad(active.n) + (st.edited ? ' marked Edited' : ' unmarked Edited'));
  };

  $('download').onclick = () => setMenu($('options').hidden);
  $('single').onclick = () => { if (active) download([active]); };
  $('filtered').onclick = () => download(matches);
  $('all').onclick = () => download(library);
  $('briefSingle').onclick = () => {
    if (!active || !active.next10) return;
    saveFile('HeeraPadam - Next 10 #' + active.next10.number + ' ' + active.roman.replace(/[?<>:"/\\|*]/g,'') + '.txt', '\ufeff' + buildBriefText(active));
  };
  $('briefNext10').onclick = () => {
    const n10s = library.filter(x => x.next10).sort((a,b) => a.next10.n - b.next10.n);
    const body = n10s.map(buildBriefText).join('\r\n\r\n============================================================\r\n\r\n');
    saveFile('HeeraPadam - Next 10 Edit Briefs.txt', '\ufeff' + body);
  };
  $('expJson').onclick = () => {
    const clean = library.map(({ image, ...rest }) => rest);
    saveFile('heerapadam-content-plan.json', JSON.stringify({ meta, items: clean }, null, 2), 'application/json;charset=utf-8');
  };
  document.addEventListener('click', event => { if (!event.target.closest('.export')) setMenu(false); });
  document.addEventListener('focusin', event => { if (!event.target.closest('.export')) setMenu(false); });

  window.addEventListener('hashchange', () => {
    const next = fromHash() || library[0];
    if (next === active) return;
    if (!matches.includes(next)) { clearFilters(); refresh(); }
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
    } else if (key === ' ' && $('player') && !event.target.matches('button,a')) {
      event.preventDefault();
      const vid = $('player');
      vid.paused ? vid.play().catch(() => {}) : vid.pause();
    } else if (key === '1' && active.next10) seekPlayer(active.next10.cues.hook.start);
    else if (key === '2' && active.next10) seekPlayer(active.next10.cues.dip.start);
    else if (key === '3' && active.next10) seekPlayer(active.next10.cues.turn.start);
    else if (key.toLowerCase() === 'f') setFocus(!focused);
    else if (key.toLowerCase() === 't') { times = !times; setControls(); }
    else if (key.toLowerCase() === 'r' && hasBilingual(active)) {
      const modes = ['both', 'dev', 'roman'];
      scriptMode = modes[(modes.indexOf(scriptMode) + 1) % modes.length];
      setControls();
    } else if (key === '+' || key === '=') changeSize(1);
    else if (key === '-') changeSize(-1);
  });

  small.addEventListener('change', () => { setDrawer(false); reveal(); });
  $('library').inert = small.matches;
  $('focus').setAttribute('aria-label', 'Focus mode');
  initModals();
  clearFilters();
  refresh(true);
})();
