(function () {
  const $ = id => document.getElementById(id);
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  };
  const favs = new Set(store.get('favorites', []));
  let recent = store.get('recent', []);            // [{id, t}] newest first
  const saveFavs = () => store.set('favorites', [...favs]);
  // per-game play stats: {id: {plays, ms, last}}
  const pstats = store.get('pstats', {});
  const pst = id => pstats[id] || (pstats[id] = { plays: 0, ms: 0, last: 0 });
  let sessionAt = 0;
  const bestOf = id => { const v = localStorage.getItem('best:' + id); return v == null ? null : +v; };
  const fmtDur = ms => { const m = Math.round(ms / 60000); return m < 1 ? '< 1 daq' : m < 60 ? m + ' daq' : Math.floor(m / 60) + ' soat ' + (m % 60) + ' daq'; };
  const fmtAgo = t => { if (!t) return '—'; const d = (Date.now() - t) / 1000; if (d < 90) return 'hozirgina'; if (d < 3600) return Math.round(d / 60) + ' daqiqa oldin'; if (d < 86400) return Math.round(d / 3600) + ' soat oldin'; const n = Math.round(d / 86400); return n === 1 ? 'kecha' : n + ' kun oldin'; };
  function closeSession() { if (current && sessionAt) { pst(current.g.id).ms += Date.now() - sessionAt; store.set('pstats', pstats); } sessionAt = 0; }
  window.addEventListener('pagehide', closeSession);
  let cat = 'all', current = null;
  const catColor = k => `var(--c-${k})`;
  const gIcon = (g, o) => U.icon(g.icon, o);
  const hydrate = (el = document) => el.querySelectorAll('i[data-icon]').forEach(i => i.replaceWith(U.icon(i.dataset.icon)));

  function loadAll() {
    return Promise.all((window.GAME_FILES || []).map(f => new Promise(res => {
      const s = document.createElement('script');
      s.src = 'games/' + f; s.onload = res;
      s.onerror = () => { console.error('Failed to load', f); res(); };
      document.body.append(s);
    })));
  }

  /* ---------------- home ---------------- */
  function renderStats() {
    $('st-fav').textContent = favs.size;
    $('st-played').textContent = recent.length;
  }

  function renderRecent() {
    const list = recent.map(r => GAMES.get(r.id)).filter(Boolean).slice(0, 12);
    $('recent-sec').hidden = !list.length;
    const box = $('recent'); box.innerHTML = '';
    for (const g of list) box.append(U.el('a', { href: '#/o/' + g.id, style: `--cc:${catColor(g.cat)}` }, [U.el('i', {}, gIcon(g)), g.name]));
  }

  function renderCats() {
    const wrap = $('cats'); wrap.innerHTML = '';
    const counts = {}; GAMES.list.forEach(g => counts[g.cat] = (counts[g.cat] || 0) + 1);
    const items = [['all', 'lu:layout-grid', 'Hammasi', GAMES.list.length, 'var(--accent)'], ['fav', 'lu:star', 'Sevimlilar', favs.size, 'var(--warn)'],
      ...Object.entries(CATEGORIES).map(([k, v]) => [k, CAT_ICONS[k], v, counts[k] || 0, catColor(k)])];
    for (const [k, ic, label, n, color] of items) {
      wrap.append(U.el('button', { class: k === cat ? 'on' : '', style: `--cc:${color}`, onclick: () => { cat = k; U.sound('click'); renderCats(); renderGrid(); } }, [U.icon(ic), label, U.el('small', { text: n })]));
    }
  }

  function card(g, i) {
    const fav = favs.has(g.id);
    const favBtn = U.el('button', { class: 'favb' + (fav ? ' on' : ''), title: fav ? 'Sevimlilardan olib tashlash' : 'Sevimlilarga qo\'shish', 'aria-label': 'Sevimli',
      onclick: e => { e.preventDefault(); e.stopPropagation(); toggleFav(g.id); renderCats(); renderGrid(); renderStats(); } }, U.icon('lu:star'));
    const art = U.el('div', { class: 'art' + (g.cover ? ' has-cover' : '') }, [U.el('span', { class: 'num', text: '#' + String(g.n).padStart(3, '0') }), favBtn]);
    if (g.cover) { const c = U.el('div', { class: 'cover', html: g.cover }); art.prepend(c); art.append(U.el('span', { class: 'badge-ic' }, gIcon(g))); }
    else art.append(U.el('span', { class: 'ic' }, gIcon(g)));
    return U.el('a', { class: 'card', href: '#/o/' + g.id, style: `--cc:${catColor(g.cat)};animation-delay:${Math.min(i, 24) * 18}ms` }, [
      art,
      U.el('div', { class: 'body' }, [
        U.el('span', { class: 'nm', text: g.name }),
        U.el('span', { class: 'ds', text: g.desc }),
        U.el('div', { class: 'meta' }, [
          U.el('span', { class: 'chip cat' }, [U.icon(CAT_ICONS[g.cat]), CATEGORIES[g.cat]]),
          g.players ? U.el('span', { class: 'chip' }, [U.icon('lu:users'), g.players]) : null,
          bestOf(g.id) != null ? U.el('span', { class: 'chip rec', title: 'Rekordingiz' }, [U.icon('lu:trophy'), String(bestOf(g.id))]) : null,
          pstats[g.id] && pstats[g.id].plays ? U.el('span', { class: 'chip', title: "Necha marta o'ynalgan" }, [U.icon('lu:play'), pstats[g.id].plays + ' marta']) : null,
        ]),
      ]),
    ]);
  }

  function renderGrid() {
    const q = $('search').value.trim().toLowerCase();
    let list = GAMES.list.filter(g =>
      (cat === 'all' || (cat === 'fav' ? favs.has(g.id) : g.cat === cat)) &&
      (!q || (g.name + ' ' + g.desc + ' ' + (CATEGORIES[g.cat] || '') + ' ' + g.id).toLowerCase().includes(q)));
    const sort = $('sort').value;
    if (sort === 'name') list = list.slice().sort((a, b) => a.name.localeCompare(b.name, 'uz'));
    if (sort === 'recent') { const pos = id => { const i = recent.findIndex(r => r.id === id); return i < 0 ? 1e9 : i; }; list = list.slice().sort((a, b) => pos(a.id) - pos(b.id) || a.n - b.n); }
    const grid = $('grid'); grid.innerHTML = '';
    $('count').textContent = list.length ? `${list.length} ta o'yin` + (q ? ` · «${$('search').value.trim()}» bo'yicha` : '') : '';
    if (!list.length) {
      grid.append(U.el('div', { class: 'empty' }, [U.el('b', {}, U.icon(cat === 'fav' && !q ? 'lu:star' : 'lu:search-x')),
        cat === 'fav' && !q ? 'Hali sevimli o\'yin yo\'q. Kartochkadagi yulduzcha belgisini bosing.' : 'Hech narsa topilmadi. Boshqa so\'z bilan qidirib ko\'ring.']));
      return;
    }
    list.forEach((g, i) => grid.append(card(g, i)));
  }

  function toggleFav(id) {
    const on = !favs.has(id); on ? favs.add(id) : favs.delete(id); saveFavs();
    U.toast(on ? 'Sevimlilarga qo\'shildi' : 'Sevimlilardan olib tashlandi', 1400, on ? 'lu:star' : 'lu:star-off');
    U.sound(on ? 'coin' : 'click');
    return on;
  }

  /* ---------------- game page ---------------- */
  function stopGame() {
    if (!current) return;
    closeSession();
    try { current.cleanup && current.cleanup(); } catch (e) { console.error(e); }
    current.ctx._dispose();
    current = null;
    $('g-root').innerHTML = '';
  }

  function startGame(g) {
    stopGame();
    const root = $('g-root'); root.innerHTML = '';
    const status = $('g-status'); status.className = 'status'; status.textContent = '';
    const ctx = makeCtx(status, () => startGame(g));
    current = { g, ctx };
    try { current.cleanup = g.start(root, ctx); }
    catch (e) { console.error(e); status.textContent = 'Xatolik: ' + e.message; }
    fitSoon(30);
  }

  function setFavBtn(id) {
    const on = favs.has(id);
    
    $('g-fav').classList.toggle('on', on);
  }

  function openGame(id) {
    const g = GAMES.get(id);
    if (!g) { location.hash = '#/'; return; }
    closeDrawer();
    $('home').hidden = true; $('play').hidden = false;
    $('play').style.setProperty('--cc', catColor(g.cat));
    $('g-icon').innerHTML = ''; $('g-icon').append(gIcon(g));
    $('g-title').textContent = g.name;
    $('g-sub').textContent = `#${g.n} · ${CATEGORIES[g.cat]}${g.players ? ' · ' + g.players : ''}`;
    $('g-cat').textContent = CATEGORIES[g.cat];
    $('g-cat').onclick = e => { e.preventDefault(); cat = g.cat; location.hash = '#/'; };
    $('g-crumb').textContent = g.name;
    $('d-icon').innerHTML = ''; $('d-icon').append(gIcon(g)); $('d-title').textContent = g.name + ' — qoidalar';
    const ol = $('d-rules'); ol.innerHTML = '';
    String(g.rules).split('\n').map(s => s.trim()).filter(Boolean).forEach(s => ol.append(U.el('li', { text: s })));
    setFavBtn(id);
    const i = GAMES.list.indexOf(g), L = GAMES.list.length;
    const prev = GAMES.list[(i - 1 + L) % L], next = GAMES.list[(i + 1) % L];
    $('g-prev').href = '#/o/' + prev.id; $('g-prev').innerHTML = ''; $('g-prev').append(U.icon('lu:chevron-left'), U.el('span', { class: 'pi' }, gIcon(prev)), U.el('span', {}, [U.el('small', { text: 'Oldingi' }), prev.name]));
    $('g-next').href = '#/o/' + next.id; $('g-next').innerHTML = ''; $('g-next').append(U.el('span', {}, [U.el('small', { text: 'Keyingi' }), next.name]), U.el('span', { class: 'pi' }, gIcon(next)), U.icon('lu:chevron-right'));
    document.title = g.name + ' · 100 O\'yin';
    recent = [{ id, t: Date.now() }, ...recent.filter(r => r.id !== id)].slice(0, 30); store.set('recent', recent);
    window.scrollTo({ top: 0, behavior: 'instant' });
    startGame(g);
    const s = pst(id), lastBefore = s.last; s.plays++; s.last = Date.now(); store.set('pstats', pstats); sessionAt = Date.now();
    renderInfo(g, lastBefore);
  }

  // info panel under the game: personal stats, how to play, similar games
  function renderInfo(g, lastBefore) {
    const box = $('g-info'); box.innerHTML = '';
    const s = pst(g.id), best = bestOf(g.id);
    const tile = (ic, label, value, cls = '') => U.el('div', { class: 'gi-tile ' + cls }, [U.el('span', { class: 'gi-ic' }, U.icon(ic)), U.el('div', {}, [U.el('small', { text: label }), U.el('b', { text: value })])]);
    const tiles = U.el('div', { class: 'gi-tiles' }, [
      tile('lu:play', "O'ynalgan", s.plays + ' marta'),
      tile('lu:clock', 'Umumiy vaqt', fmtDur(s.ms)),
      tile('lu:trophy', 'Rekordingiz', best == null ? 'hali yo\'q' : String(best), best == null ? '' : 'rec'),
      tile('lu:history', 'Oldingi safar', fmtAgo(lastBefore)),
    ]);
    const rules = String(g.rules).split('\n').map(x => x.trim()).filter(Boolean);
    const ctrl = rules.slice(3).filter(r => /klaviatura|sichqoncha|telefon|barmoq|tugma|bosing|enter|space|strelka|←|→|↑|↓/i.test(r)).slice(0, 3);
    const how = U.el('div', { class: 'gi-card' }, [
      U.el('h3', {}, [U.icon('lu:book-open'), " Qanday o'ynaladi"]),
      U.el('ol', {}, rules.slice(0, 3).map(r => U.el('li', { text: r }))),
      rules.length > 3 ? U.el('button', { class: 'btn sm ghost', onclick: () => openDrawer() }, [U.icon('lu:list'), ` Barcha qoidalar (${rules.length})`]) : null,
    ]);
    const kb = ctrl.length ? U.el('div', { class: 'gi-card' }, [U.el('h3', {}, [U.icon('lu:keyboard'), ' Boshqaruv']), U.el('ul', {}, ctrl.map(r => U.el('li', { text: r })))]) : null;
    const same = GAMES.list.filter(x => x.cat === g.cat && x.id !== g.id);
    const pickSim = same.slice().sort((a, b) => ((pstats[b.id] || {}).plays || 0) - ((pstats[a.id] || {}).plays || 0) || Math.abs(a.n - g.n) - Math.abs(b.n - g.n)).slice(0, 6);
    const sim = U.el('div', { class: 'gi-card gi-sim' }, [
      U.el('h3', {}, [U.icon(CAT_ICONS[g.cat]), ' ' + CATEGORIES[g.cat] + ' — yana']),
      U.el('div', { class: 'gi-simlist' }, pickSim.map(x => U.el('a', { href: '#/o/' + x.id, title: x.desc }, [U.el('span', { class: 'pi' }, gIcon(x)), U.el('span', {}, [x.name, U.el('small', { text: x.players || '' })])]))),
    ]);
    box.append(tiles, U.el('div', { class: 'gi-grid' }, [how, kb, sim]));
  }

  function route() {
    const m = location.hash.match(/^#\/o\/([\w-]+)/);
    if (m) return openGame(m[1]);
    exitFs();
    stopGame(); closeDrawer();
    $('home').hidden = false; $('play').hidden = true;
    document.title = '100 O\'yin — brauzerda 100 ta o\'yin';
    renderStats(); renderRecent(); renderCats(); renderGrid();
  }

  /* ---------------- drawer, mute, fullscreen ---------------- */
  const openDrawer = () => { $('drawer').classList.add('open'); $('drawer-bg').classList.add('open'); };
  const closeDrawer = () => { $('drawer').classList.remove('open'); $('drawer-bg').classList.remove('open'); };
  $('g-rules-btn').onclick = openDrawer; $('d-close').onclick = closeDrawer; $('drawer-bg').onclick = closeDrawer;

  const drawMute = () => { $('mute').innerHTML = ''; $('mute').append(U.icon(U.muted ? 'lu:volume-x' : 'lu:volume-2')); $('mute').title = U.muted ? 'Ovozni yoqish' : 'Ovozni o\'chirish'; };
  $('mute').onclick = () => { U.setMuted(!U.muted); drawMute(); U.toast(U.muted ? 'Ovoz o\'chirildi' : 'Ovoz yoqildi', 1200, U.muted ? 'lu:volume-x' : 'lu:volume-2'); U.sound('click'); };
  drawMute();

  // ---- fullscreen (native, or a CSS fallback where the API is missing, e.g. iPhone)
  const isFs = () => document.fullscreenElement === $('stage') || $('stage').classList.contains('pseudo-fs');
  function exitFs() {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if ($('stage').classList.contains('pseudo-fs')) { $('stage').classList.remove('pseudo-fs'); document.documentElement.classList.remove('no-scroll'); fitSoon(); }
  }
  const pseudoFs = () => { $('stage').classList.add('pseudo-fs'); document.documentElement.classList.add('no-scroll'); fitSoon(); };
  $('g-full').onclick = () => {
    const st = $('stage');
    if (isFs()) return exitFs();
    if (st.requestFullscreen) st.requestFullscreen().catch(pseudoFs);
    else if (st.webkitRequestFullscreen) { try { st.webkitRequestFullscreen(); } catch (e) { pseudoFs(); } }
    else pseudoFs();
  };
  $('fs-exit').onclick = exitFs;
  document.addEventListener('fullscreenchange', () => fitSoon());

  // ---- fit the game to the available space.
  // Canvas games: the main canvas is resized to fill the free height (in fullscreen it may grow
  // up to 2.5x its native size). DOM games: in fullscreen the whole game is scaled with CSS zoom.
  let fitT = 0, lastZoom = 1;
  function fitSoon(ms = 60) { clearTimeout(fitT); fitT = setTimeout(fitGame, ms); }
  // visual height of the game's own content (the root itself may be stretched by flex)
  function contentH(root, skip) {
    const kids = [...root.children].filter(k => k.offsetParent && getComputedStyle(k).position !== 'absolute');
    let h = 0; for (const k of kids) { if (k === skip) continue; const st = getComputedStyle(k); h += k.getBoundingClientRect().height + (parseFloat(st.marginTop) + parseFloat(st.marginBottom)) * lastZoom; }
    return h + (parseFloat(getComputedStyle(root).rowGap) || 0) * lastZoom * Math.max(0, kids.length - 1);
  }
  function fitGame() {
    if ($('play').hidden) return;
    const st = $('stage'), root = $('g-root'), fs = isFs();
    st.classList.toggle('is-fs', fs);
    const cs = getComputedStyle(st);
    const padV = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom), padH = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    const stat = $('g-status'), statH = stat.offsetHeight + parseFloat(getComputedStyle(stat).marginBottom || 0);
    const headH = fs ? 0 : (document.querySelector('header') || { offsetHeight: 64 }).offsetHeight;
    const boxH = (fs ? st.clientHeight - padV : window.innerHeight - headH - padV - 24) - statH - 6;
    const boxW = st.clientWidth - padH;
    const cvs = [...root.querySelectorAll('canvas[data-w]')].filter(c => c.offsetParent);
    if (cvs.length) {
      if (root.style.zoom) { root.style.zoom = ''; lastZoom = 1; }
      const main = cvs.reduce((a, c) => (+c.dataset.w * +c.dataset.h > +a.dataset.w * +a.dataset.h ? c : a));
      const w = +main.dataset.w, h = +main.dataset.h, ar = w / h;
      let top = main; while (top.parentElement && top.parentElement !== root) top = top.parentElement;
      const otherH = contentH(root, top) + top.getBoundingClientRect().height - main.getBoundingClientRect().height;
      const freeH = Math.max(fs ? 200 : 300, boxH - otherH);
      const target = Math.max(200, Math.min(boxW, freeH * ar, fs ? w * 2.5 : w));
      if (Math.abs(parseFloat(main.style.width) - target) > 1) main.style.width = Math.floor(target) + 'px';
      return;
    }
    if (!fs) { if (root.style.zoom) { root.style.zoom = ''; lastZoom = 1; } return; }
    // DOM game in fullscreen: scale by height, then shrink until nothing overflows
    const natH = contentH(root) / lastZoom;
    let z = Math.max(.6, Math.min(2.2, boxH / natH));
    if (Math.abs(z - lastZoom) < .03) return;
    for (let i = 0; i < 8; i++) {
      root.style.zoom = z;
      const prevZ = lastZoom; lastZoom = z;
      const over = root.scrollWidth > root.clientWidth + 2 || contentH(root) > boxH + 4;
      lastZoom = prevZ;
      if (!over || z <= .6) break;
      z = Math.max(.6, z * .93);
    }
    lastZoom = z;
  }
  window.addEventListener('resize', () => fitSoon(120));
  new MutationObserver(() => fitSoon(250)).observe($('g-root'), { childList: true, subtree: true });

  /* ---------------- events ---------------- */
  const goRandom = () => { U.sound('click'); const g = U.pick(GAMES.list); location.hash = '#/o/' + g.id; };
  $('search').addEventListener('input', () => { if (location.hash.startsWith('#/o/')) location.hash = '#/'; renderGrid(); });
  $('search').addEventListener('keydown', e => { if (e.key === 'Enter') { const a = document.querySelector('#grid .card'); if (a) location.hash = a.getAttribute('href'); } if (e.key === 'Escape') { e.target.value = ''; renderGrid(); e.target.blur(); } });
  $('sort').onchange = renderGrid;
  $('random').onclick = goRandom; $('hero-random').onclick = goRandom;
  $('clear-recent').onclick = () => { recent = []; store.set('recent', recent); renderRecent(); renderStats(); };
  $('g-restart').onclick = () => { if (current) { U.sound('click'); startGame(current.g); } };
  $('g-fav').onclick = () => { if (!current) return; toggleFav(current.g.id); setFavBtn(current.g.id); };
  document.querySelector('a[href="#all"]').onclick = e => { e.preventDefault(); $('all').scrollIntoView({ behavior: 'smooth' }); };
  document.addEventListener('keydown', e => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    if (e.key === '/' && !typing && !$('home').hidden) { e.preventDefault(); $('search').focus(); }
    if (e.key === 'Escape' && !typing) {
      if ($('drawer').classList.contains('open')) closeDrawer();
      else if ($('stage').classList.contains('pseudo-fs')) exitFs();
      else if (!$('play').hidden && !document.fullscreenElement) location.hash = '#/';
    }
  });
  hydrate();
  $('year').textContent = Math.max(2026, new Date().getFullYear());
  window.addEventListener('hashchange', route);
  loadAll().then(route);
})();
