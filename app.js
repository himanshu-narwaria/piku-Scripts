(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const library = window.HEERA_LIBRARY;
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
    link:'<path d="m9.8 14.2 4.4-4.4m-8 1-1.8 1.8a5 5 0 1 0 7 7l1.8-1.8M10.8 6.2l1.8-1.8a5 5 0 0 1 7 7l-1.8 1.8"/>',
    copy:'<rect x="8" y="8" width="12.5" height="13" rx="2"/><path d="M16 5V4a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 4v10A1.5 1.5 0 0 0 5 15.5h.5"/>',
    bulb:'<path d="M9 17v-1c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8v1ZM10 21h4"/>',
    play:'<path stroke="none" fill="currentColor" d="M7 4q0-1.5 1.6-.6L21 11q1.3 1 0 2L8.6 20.6Q7 21.5 7 20Z"/>'
  };
  const icon = name => '<svg aria-hidden="true" class="icon ic-' + name + '" viewBox="0 0 24 24">' + icons[name] + '</svg>';
  document.querySelectorAll('[data-icon]').forEach(el => { el.outerHTML = icon(el.dataset.icon); });

  const esc = value => String(value).replace(/[&<>"']/g, s => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[s]));
  const pad = num => String(num).padStart(2, '0');
  const clock = seconds => Math.floor(seconds / 60) + ':' + pad(Math.floor(seconds % 60));
  const formatCount = num => num >= 1e6 ? (num/1e6).toFixed(2).replace(/\.?0+$/, '') + 'M' : (num/1e3).toFixed(1).replace(/\.0$/, '') + 'K';
  const date = new Intl.DateTimeFormat('en-GB', { day:'numeric', month:'short', year:'numeric', timeZone:'UTC' });
  const videoURL = item => 'https://www.youtube.com/shorts/' + item.id;
  const thumb = item => item.image || 'thumbs/' + item.id + '.jpg';
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u093c\u200c\u200d]/g, '').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
  const terms = new Map(library.map(item => [item.id, normalize([
    pad(item.n), item.n, item.title, item.roman, item.speaker, item.channel, item.keywords,
    ...item.segments.map(s => s.text)
  ].join(' '))]));
  const groups = [
    ['all', 'All', () => true],
    ['new', 'New', item => item.n > 10],
    ['shayari', 'Shayari', item => item.kind === 'shayari'],
    ['talk', 'Love talks', item => item.kind === 'talk']
  ].filter(group => library.some(group[2]));
  const orderings = {
    default: (a,b) => a.n - b.n,
    views: (a,b) => b.views - a.views,
    date: (a,b) => b.date.localeCompare(a.date),
    short: (a,b) => a.seconds - b.seconds,
    long: (a,b) => b.seconds - a.seconds
  };

  const small = matchMedia('(max-width: 820px)');
  const fromHash = () => library.find(v => v.id === location.hash.slice(1) || pad(v.n) === location.hash.slice(1));
  let active = fromHash() || library[0];
  let matches = [], category = 'all', times = true, focused = false, expanded = false, fontStep = 0;
  let toastTimer;

  function notify(text) {
    clearTimeout(toastTimer);
    $('toast').textContent = text;
    $('toast').hidden = false;
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, 2400);
  }

  function listItem(item) {
    const image = '<span class="mini"><img src="' + thumb(item) + '" alt=""><span>' + clock(item.seconds) + '</span></span>';
    const info = '<span class="item-info"><span class="item-title" lang="hi">' + esc(item.title) + '</span>' +
      '<span class="by">' + esc(item.speaker) + '</span><span class="item-meta"><span class="kind">' +
      (item.kind === 'shayari' ? 'Shayari' : 'Love talk') + '</span><span>' + formatCount(item.views) + ' views</span></span></span>';
    return '<button class="result ' + item.kind + '" type="button" data-id="' + item.id + '">' +
      image + info + '<span class="number">' + pad(item.n) + '</span></button>';
  }

  function refresh(remember = false) {
    const query = normalize($('query').value).split(' ').filter(Boolean);
    const subset = library.filter(item => query.every(t => terms.get(item.id).includes(t)));
    const group = groups.find(g => g[0] === category);
    matches = subset.filter(group[2]).sort(orderings[$('order').value]);
    if (!matches.includes(active)) active = matches[0] || null;
    for (const [type, , accept] of groups) {
      const tab = document.querySelector('[data-tab="' + type + '"]');
      tab.setAttribute('aria-pressed', String(type === category));
      tab.querySelector('span').textContent = subset.filter(accept).length;
    }
    $('count').textContent = matches.length + (matches.length === 1 ? ' video' : ' videos');
    $('clear').hidden = !$('query').value;
    document.querySelector('.search kbd').hidden = !$('clear').hidden;
    $('orderLabel').textContent = $('order').selectedOptions[0].textContent;
    $('list').innerHTML = matches.map(listItem).join('');
    $('list').hidden = !matches.length;
    $('noMatch').hidden = !!matches.length;
    $('filtered').hidden = !matches.length || matches.length === library.length;
    $('filtered').textContent = 'Current results (' + matches.length + ')';
    $('single').disabled = !active;
    $('all').textContent = 'All videos (' + library.length + ')';
    if (!remember) $('list').scrollTop = 0;
    show(remember);
  }

  function selectItem(item, save = true) {
    if (!item) return;
    if (active !== item) $('toast').hidden = true;
    if (active !== item) $('toast').hidden = true;
    active = item;
    if (save && location.hash.slice(1) !== item.id) location.hash = item.id;
    show(true);
    if (expanded) setDrawer(false);
  }

  function navigate(offset) {
    selectItem(matches[matches.indexOf(active) + offset]);
  }

  function setControls() {
    if (!active) return;
    $('times').checked = times;
    $('lines').classList.toggle('plain', !times);
    $('detail').style.setProperty('--delta', (fontStep * 2) + 'px');
    $('smaller').disabled = fontStep <= -2;
    $('larger').disabled = fontStep >= 5;
  }

  // Match whole fragments without splitting Devanagari vowel signs.
  function highlight(text) {
    const query = normalize($('query').value).split(' ').filter(Boolean);
    if (!query.length) return esc(text);
    return text.split(/([^\p{L}\p{M}\p{N}]+)/gu).map(part => {
      const word = normalize(part);
      return query.some(term => word.includes(term)) ? '<mark>' + esc(part) + '</mark>' : esc(part);
    }).join('');
  }

  function transcriptLine(item, line) {
    const text = clock(line.start);
    return '<li><a class="stamp" href="https://www.youtube.com/watch?v=' + item.id + '&amp;t=' + Math.floor(line.start) +
      's" target="_blank" rel="noopener noreferrer" title="Play from ' + text + '" aria-label="Play from ' + text + '">' +
      text + '</a><span class="line">' + highlight(line.text) + '</span></li>';
  }

  function reveal() {
    const current = $('list').querySelector('[aria-current=true]');
    if (!current) return;
    const list = $('list');
    const offset = current.getBoundingClientRect().top - list.getBoundingClientRect().top;
    if (offset < 0) list.scrollTop += offset;
    else if (offset + current.offsetHeight > list.clientHeight) list.scrollTop += offset + current.offsetHeight - list.clientHeight;
  }

  function show(scrollList) {
    const pos = matches.indexOf(active);
    $('prev').disabled = pos <= 0;
    $('next').disabled = pos < 0 || pos >= matches.length - 1;
    $('position').textContent = (active ? pad(pos + 1) : '00') + ' / ' + pad(matches.length);
    $('emptyReader').hidden = !!active;
    $('detail').hidden = !active;
    $('focus').disabled = !active;
    $('scroll').scrollTop = 0;
    for (const row of $('list').children) {
      if (row.dataset.id === active?.id) row.setAttribute('aria-current', 'true');
      else row.removeAttribute('aria-current');
    }
    if (scrollList) reveal();
    if (!active) {
      $('detail').replaceChildren();
      document.title = 'HeeraPadam · Script library';
      return;
    }
    const v = active;
    document.title = v.title + ' · HeeraPadam';
    $('detail').className = v.kind;
    const link = ' target="_blank" rel="noopener noreferrer" href="' + videoURL(v) + '"';
    const heading = '<div class="badge">' + (v.kind === 'shayari' ? icon('feather') + 'Shayari' : icon('mic') + 'Love talk') +
      '</div><span class="ref">#' + pad(v.n) + '</span>';
    const credit = v.speaker.toLowerCase() === v.channel.toLowerCase() ? '' : '<span class="channel">via ' + esc(v.channel) + '</span>';
    const stats = '<span title="' + v.views.toLocaleString('en-US') + ' views">' + icon('eye') + formatCount(v.views) + ' views</span>' +
      (v.likes ? '<span title="' + v.likes.toLocaleString('en-US') + ' likes">' + icon('like') + formatCount(v.likes) + ' likes</span>' : '') +
      '<time datetime="' + v.date + '">' + date.format(new Date(v.date)) + '</time>';
    $('detail').innerHTML =
      '<section class="hero">' +
        '<a class="poster" aria-label="Watch ' + esc(v.speaker) + ' on YouTube"' + link + '><img src="' + thumb(v) +
        '" alt=""><span class="play">' + icon('play') + '</span><span class="duration">' + clock(v.seconds) + '</span></a>' +
        '<div class="details"><div class="eyebrow">' + heading + '</div>' +
        '<h1 lang="hi">' + esc(v.title) + '</h1>' +
        '<p class="speaker">' + esc(v.speaker) + credit + '</p>' +
        '<div class="stats" title="YouTube counts checked 15 December 2026">' + stats + '</div>' +
        '<div class="links"><a class="primary" ' + link + '>' + icon('yt') + 'Watch video</a>' +
        '<button class="outline" id="link" title="Copy YouTube link" aria-label="Copy YouTube link">' + icon('link') + '<span>Copy link</span></button></div></div>' +
      '</section>' +
      '<div class="script-tools"><h2>Transcript</h2><div class="adjust">' +
        '<label class="toggle" title="Show timestamps (T)"><input id="times" type="checkbox"><span class="switch"></span><span>Timestamps</span></label>' +
        '<div class="font"><button id="smaller" aria-label="Smaller text" title="Smaller text (−)">A−</button><button id="larger" aria-label="Larger text" title="Larger text (+)">A+</button></div>' +
        '<button class="outline" id="copy" title="Copy transcript without timestamps">' + icon('copy') + '<span>Copy text</span></button></div></div>' +
      '<ol class="lines" id="lines" lang="hi">' + v.segments.map(s => transcriptLine(v, s)).join('') + '</ol>' +
      (v.note ? '<p class="note" lang="hi">' + esc(v.note) + '</p>' : '') +
      '<section class="idea">' + icon('bulb') + '<div><h3>Recording idea</h3><p>' + esc(v.idea) + '</p></div></section>' +
      '<p class="foot">Timestamps are approximate. Select a time to play that line on YouTube. Counts checked 15 December 2026.</p>';
    setControls();
    const firstHit = $('lines').querySelector('mark');
    if (firstHit && firstHit.getBoundingClientRect().bottom > $('scroll').getBoundingClientRect().bottom - 24) {
      $('scroll').scrollTop = firstHit.getBoundingClientRect().top - $('scroll').getBoundingClientRect().top - 110;
    }
    $('times').onchange = () => { times = $('times').checked; setControls(); };
    $('smaller').onclick = () => changeSize(-1);
    $('larger').onclick = () => changeSize(1);
    $('link').onclick = () => copy(videoURL(v), 'Video link copied');
    $('copy').onclick = () => copy(v.segments.map(s => s.text).join('\n'), 'Transcript copied');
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
      field.setSelectionRange(0,text.length);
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
      last.focus({preventScroll:true});
    }
    notify(success);
  }

  function download(items) {
    if (!items.length) return;
    const sections = items.map(item => [
      pad(item.n) + '   ' + item.title,
      item.speaker + (item.speaker === item.channel ? '' : ' · ' + item.channel),
      videoURL(item),
      ...(item.note ? [item.note] : []), '',
      ...item.segments.map(s => '[' + clock(s.start) + '] ' + s.text)
    ].join('\r\n'));
    const content = '\ufeffHeeraPadam  /  ' + items.length + (items.length === 1 ? ' transcript' : ' transcripts') +
      '\r\nApproximate timestamps. Background music omitted.\r\n\r\n' + sections.join('\r\n\r\n——————————————\r\n\r\n');
    const url = URL.createObjectURL(new Blob([content], {type:'text/plain;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'HeeraPadam - ' + (items.length === 1 ? pad(items[0].n) + ' ' + items[0].roman.replace(/[?<>:"/\\|*]/g,'') : 'Transcripts (' + items.length + ')') + '.txt';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    setMenu(false);
  }

  function setMenu(open) {
    $('options').hidden = !open;
    $('download').setAttribute('aria-expanded', String(open));
  }

  function setDrawer(open, search = false) {
    const wasOpen = expanded;
    expanded = open && small.matches;
    document.body.classList.toggle('drawer', expanded);
    $('browse').setAttribute('aria-expanded', String(expanded));
    $('reader').inert = expanded;
    document.querySelector('.mast').inert = expanded;
    $('library').inert = small.matches && !expanded;
    if (expanded) {
      reveal();
      (search ? $('query') : $('dismiss')).focus({preventScroll:true});
    } else if (small.matches && wasOpen) {
      $('browse').focus({preventScroll:true});
    }
  }

  function setFocus(on) {
    focused = on;
    document.body.classList.toggle('focused', on);
    $('focus').setAttribute('aria-pressed', String(on));
    $('focus').innerHTML = on ? icon('shrink') + '<span>Exit focus</span>' : icon('focus') + '<span>Focus mode</span>';
    $('focus').setAttribute('aria-label', on ? 'Exit focus' : 'Focus mode');
    $('scroll').scrollTop = 0;
    if (!on) reveal();
  }

  function search() {
    if (focused) setFocus(false);
    if (small.matches) setDrawer(true, true);
    $('query').focus();
    $('query').select();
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

  function help() {
    setMenu(false);
    $('help').showModal();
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
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      $('list').firstElementChild?.focus();
    }
  };
  $('order').onchange = updateResults;
  $('clear').onclick = () => { $('query').value = ''; updateResults(); $('query').focus(); };
  $('reset').onclick = $('resetReader').onclick = () => { clearFilters(); updateResults(); };
  $('prev').onclick = () => navigate(-1);
  $('next').onclick = () => navigate(1);
  $('focus').onclick = () => setFocus(!focused);
  $('browse').onclick = () => { if (focused) setFocus(false); setDrawer(true); };
  $('dismiss').onclick = $('scrim').onclick = () => setDrawer(false);
  $('keys').onclick = help;
  $('help').querySelector('button').onclick = () => $('help').close();
  $('help').onclick = event => { if (event.target === $('help')) $('help').close(); };
  $('download').onclick = () => setMenu($('options').hidden);
  $('single').onclick = () => { if (active) download([active]); };
  $('filtered').onclick = () => download(matches);
  $('all').onclick = () => download(library);
  document.addEventListener('click', event => { if (!event.target.closest('.export')) setMenu(false); });
  document.addEventListener('focusin', event => { if (!event.target.closest('.export')) setMenu(false); });

  window.addEventListener('hashchange', () => {
    const next = fromHash() || library[0];
    if (next === active) return;
    if (!matches.includes(next)) { clearFilters(); refresh(); }
    selectItem(next, false);
  });
  document.addEventListener('keydown', event => {
    if ($('help').open || event.altKey || event.ctrlKey || event.metaKey || event.isComposing) return;
    const key = event.key;
    if (key === 'Escape') {
      if (!$('options').hidden) { setMenu(false); $('download').focus(); }
      else if (event.target === $('query') && $('query').value) {
        event.preventDefault();
        $('query').value = '';
        updateResults();
      }
      else if (expanded) setDrawer(false);
      else if (focused) setFocus(false);
      else $('query').blur();
      return;
    }
    if (event.target.matches('input[type=search],select,textarea')) return;
    if (key === '/') { event.preventDefault(); search(); return; }
    if (key === '?') { help(); return; }
    if (!active) return;
    if (event.target.matches('.result') && (key === 'ArrowUp' || key === 'ArrowDown')) {
      event.preventDefault();
      const sibling = key === 'ArrowUp' ? 'previousElementSibling' : 'nextElementSibling';
      event.target[sibling]?.focus();
      return;
    }
    if (expanded) return;
    if (key === 'ArrowLeft' || key === 'ArrowRight') {
      event.preventDefault();
      navigate(key === 'ArrowLeft' ? -1 : 1);
      if (event.target.matches('.result')) $('list').querySelector('[aria-current]')?.focus({preventScroll:true});
    } else if (key.toLowerCase() === 'f') setFocus(!focused);
    else if (key.toLowerCase() === 't') { times = !times; setControls(); }
    else if (key === '+' || key === '=') changeSize(1);
    else if (key === '-') changeSize(-1);
  });
  small.addEventListener('change', () => { setDrawer(false); reveal(); });
  $('library').inert = small.matches;
  $('focus').setAttribute('aria-label', 'Focus mode');
  clearFilters();
  refresh(true);
})();
