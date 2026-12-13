(function () {
  const $ = id => document.getElementById(id);
  const FAV_KEY = 'favorites';
  const favs = new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]'));
  const saveFavs = () => localStorage.setItem(FAV_KEY, JSON.stringify([...favs]));
  let cat = 'all', current = null;

  function loadAll() {
    return Promise.all((window.GAME_FILES || []).map(f => new Promise(res => {
      const s = document.createElement('script');
      s.src = 'games/' + f; s.onload = res;
      s.onerror = () => { console.error('Failed to load', f); res(); };
      document.body.append(s);
    })));
  }

  function renderCats() {
    const wrap = $('cats'); wrap.innerHTML = '';
    const counts = {}; GAMES.list.forEach(g => counts[g.cat] = (counts[g.cat] || 0) + 1);
    const items = [['all', 'Hammasi', GAMES.list.length], ['fav', '★ Sevimlilar', favs.size],
      ...Object.entries(CATEGORIES).map(([k, v]) => [k, v, counts[k] || 0])];
    for (const [k, label, n] of items) {
      wrap.append(U.el('button', { class: k === cat ? 'on' : '', onclick: () => { cat = k; renderCats(); renderGrid(); } }, `${label} (${n})`));
    }
  }

  function renderGrid() {
    const q = $('search').value.trim().toLowerCase();
    const list = GAMES.list.filter(g =>
      (cat === 'all' || (cat === 'fav' ? favs.has(g.id) : g.cat === cat)) &&
      (!q || (g.name + ' ' + g.desc).toLowerCase().includes(q)));
    const grid = $('grid'); grid.innerHTML = '';
    $('count').textContent = list.length ? `${list.length} ta o'yin` : 'Hech narsa topilmadi';
    for (const g of list) {
      grid.append(U.el('a', { class: 'card', href: '#/o/' + g.id }, [
        U.el('span', { class: 'num', text: '#' + g.n }),
        U.el('span', { class: 'ic', text: g.icon }),
        U.el('span', { class: 'nm', text: g.name }),
        U.el('span', { class: 'meta', text: (CATEGORIES[g.cat] || '') + (g.players ? ' · ' + g.players : '') }),
        U.el('span', { class: 'meta', text: g.desc }),
        favs.has(g.id) ? U.el('span', { class: 'fav', text: '★' }) : null,
      ]));
    }
  }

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
    const status = $('g-status'); status.textContent = '';
    const ctx = makeCtx(status, () => startGame(g));
    current = { g, ctx };
    try { current.cleanup = g.start(root, ctx); }
    catch (e) { console.error(e); status.textContent = 'Xatolik: ' + e.message; }
  }

  function openGame(id) {
    const g = GAMES.get(id);
    if (!g) { location.hash = '#/'; return; }
    $('home').hidden = true; $('play').hidden = false;
    $('g-title').textContent = g.icon + ' ' + g.name;
    $('g-rules').textContent = g.rules; $('g-rules').hidden = true;
    $('g-fav').textContent = favs.has(id) ? '★' : '☆';
    document.title = g.name + ' · 100 O\'yin';
    window.scrollTo(0, 0);
    startGame(g);
  }

  function route() {
    const m = location.hash.match(/^#\/o\/([\w-]+)/);
    if (m) return openGame(m[1]);
    stopGame();
    $('home').hidden = false; $('play').hidden = true;
    document.title = '100 O\'yin';
    renderCats(); renderGrid();
  }

  $('search').addEventListener('input', () => { if (location.hash.startsWith('#/o/')) location.hash = '#/'; renderGrid(); });
  $('random').onclick = () => { const g = U.pick(GAMES.list); location.hash = '#/o/' + g.id; };
  $('g-rules-btn').onclick = () => { $('g-rules').hidden = !$('g-rules').hidden; };
  $('g-restart').onclick = () => current && startGame(current.g);
  $('g-fav').onclick = () => {
    if (!current) return; const id = current.g.id;
    favs.has(id) ? favs.delete(id) : favs.add(id); saveFavs();
    $('g-fav').textContent = favs.has(id) ? '★' : '☆';
  };
  window.addEventListener('hashchange', route);
  loadAll().then(route);
})();
