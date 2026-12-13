(function () {
  const $ = id => document.getElementById(id);
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  };
  const favs = new Set(store.get('favorites', []));
  let recent = store.get('recent', []);            // [{id, t}] newest first
  const saveFavs = () => store.set('favorites', [...favs]);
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
  }

  function route() {
    const m = location.hash.match(/^#\/o\/([\w-]+)/);
    if (m) return openGame(m[1]);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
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

  $('g-full').onclick = () => {
    const st = $('stage');
    if (document.fullscreenElement) document.exitFullscreen();
    else if (st.requestFullscreen) st.requestFullscreen().catch(() => U.toast('To\'liq ekran bu brauzerda ishlamaydi', 2000, 'lu:info'));
    else U.toast('To\'liq ekran bu brauzerda ishlamaydi', 2000, 'lu:info');
  };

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
      else if (!$('play').hidden && !document.fullscreenElement) location.hash = '#/';
    }
  });
  hydrate();
  $('year').textContent = Math.max(2026, new Date().getFullYear());
  window.addEventListener('hashchange', route);
  loadAll().then(route);
})();
