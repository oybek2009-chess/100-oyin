(function () {
  const $ = id => document.getElementById(id);
  const store = {
    get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
  };
  const favs = new Set(store.get('favorites', []));
  const ratings = store.get('ratings', {});            // {id: 1..5}
  let recent = store.get('recent', []);            // [{id, t}] newest first
  const saveFavs = () => store.set('favorites', [...favs]);
  // per-game play stats: {id: {plays, ms, last}}
  const pstats = store.get('pstats', {});
  const pst = id => pstats[id] || (pstats[id] = { plays: 0, ms: 0, last: 0 });
  let sessionAt = 0;
  const bestOf = id => { const v = localStorage.getItem('best:' + id); return v == null ? null : +v; };
  const fmtDur = ms => { const m = Math.round(ms / 60000); return m < 1 ? '< 1 daq' : m < 60 ? m + ' daq' : Math.floor(m / 60) + ' soat ' + (m % 60) + ' daq'; };
  const fmtAgo = t => { if (!t) return '—'; const d = (Date.now() - t) / 1000; if (d < 90) return 'hozirgina'; if (d < 3600) return Math.round(d / 60) + ' daqiqa oldin'; if (d < 86400) return Math.round(d / 3600) + ' soat oldin'; const n = Math.round(d / 86400); return n === 1 ? 'kecha' : n + ' kun oldin'; };
  // per-day play log {YYYY-MM-DD: {ms, plays}} for the activity chart and streak
  const daylog = store.get('daylog', {});
  const dkey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const logDay = (ms, plays) => { const k = dkey(), e = daylog[k] || (daylog[k] = { ms: 0, plays: 0 }); e.ms += ms; e.plays += plays; store.set('daylog', daylog); };
  function closeSession() { if (current && sessionAt) { const ms = Date.now() - sessionAt; pst(current.g.id).ms += ms; store.set('pstats', pstats); logDay(ms, 0); } sessionAt = 0; }
  window.addEventListener('pagehide', closeSession);
  let cat = 'all', current = null;
  const catColor = k => `var(--c-${k})`;
  const gIcon = (g, o) => U.icon(g.icon, o);
  const hydrate = (el = document) => el.querySelectorAll('i[data-icon]').forEach(i => i.replaceWith(U.icon(i.dataset.icon)));

  function loadAll() {
    const files = window.GAME_FILES || []; let done = 0;
    const tick = () => { done++; const el = document.getElementById('ld-fill'); if (el) el.style.width = (done / files.length * 100) + '%'; const tx = document.getElementById('ld-text'); if (tx) tx.textContent = `O'yinlar yuklanmoqda… ${done} / ${files.length}`; };
    return Promise.all(files.map(f => new Promise(res => {
      const s = document.createElement('script');
      s.src = 'games/' + f; s.onload = () => { tick(); res(); };
      s.onerror = () => { console.error('Failed to load', f); tick(); res(); };
      document.body.append(s);
    })));
  }

  const pageIn = el => { if (U.calm) return; el.classList.remove('page-in'); void el.offsetWidth; el.classList.add('page-in'); };
  /* ---------------- home ---------------- */
  function renderGreet() {
    const hr = new Date().getHours();
    const [ic, hi] = hr < 5 ? ['lu:moon-star', 'Xayrli tun'] : hr < 11 ? ['lu:sunrise', 'Xayrli tong'] : hr < 17 ? ['lu:sun', 'Xayrli kun'] : hr < 22 ? ['lu:sunset', 'Xayrli kech'] : ['lu:moon-star', 'Xayrli tun'];
    const today = daylog[dkey()] || { ms: 0, plays: 0 };
    const tail = today.plays ? `Bugun ${today.plays} ta o'yin, ${fmtDur(today.ms)}.` : recent.length ? "Bugun hali o'ynamadingiz — davom etamizmi?" : "Birinchi o'yiningizni tanlang!";
    const box = $('greet'); box.innerHTML = '';
    box.append(U.icon(ic), U.el('b', { text: hi + '!' }), ' ' + tail);
  }
  function renderStats() {
    renderGreet();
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
    art.append(U.el('span', { class: 'playov', 'aria-hidden': 'true' }, U.icon('lu:play')), U.el('i', { class: 'shine', 'aria-hidden': 'true' }));
    return U.el('a', { class: 'card', href: '#/o/' + g.id, style: `--cc:${catColor(g.cat)};animation-delay:${Math.min(i, 24) * 18}ms` }, [
      art,
      U.el('div', { class: 'body' }, [
        U.el('span', { class: 'nm', text: g.name }),
        U.el('span', { class: 'ds', text: g.desc }),
        U.el('div', { class: 'meta' }, [
          U.el('span', { class: 'chip cat' }, [U.icon(CAT_ICONS[g.cat]), CATEGORIES[g.cat]]),
          g.players ? U.el('span', { class: 'chip' }, [U.icon('lu:users'), g.players]) : null,
          bestOf(g.id) != null ? U.el('span', { class: 'chip rec', title: 'Rekordingiz' }, [U.icon('lu:trophy'), String(bestOf(g.id))]) : null,
          ratings[g.id] ? U.el('span', { class: 'chip rate', title: 'Sizning bahoingiz' }, [U.icon('lu:star'), String(ratings[g.id])]) : null,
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
    if (sort === 'rating') list = list.slice().sort((a, b) => (ratings[b.id] || 0) - (ratings[a.id] || 0) || a.n - b.n);
    if (sort === 'recent') { const pos = id => { const i = recent.findIndex(r => r.id === id); return i < 0 ? 1e9 : i; }; list = list.slice().sort((a, b) => pos(a.id) - pos(b.id) || a.n - b.n); }
    const grid = $('grid'); grid.innerHTML = '';
    renderCatBanner(q);
    $('count').textContent = list.length ? `${list.length} ta o'yin` + (q ? ` · «${$('search').value.trim()}» bo'yicha` : '') : '';
    if (!list.length) {
      grid.append(U.el('div', { class: 'empty' }, [U.el('b', {}, U.icon(cat === 'fav' && !q ? 'lu:star' : 'lu:search-x')),
        cat === 'fav' && !q ? 'Hali sevimli o\'yin yo\'q. Kartochkadagi yulduzcha belgisini bosing.' : 'Hech narsa topilmadi. Boshqa so\'z bilan qidirib ko\'ring.']));
      return;
    }
    if (cat === 'all' && sort === 'n' && !q) {
      // grouped by category, each group with its own header
      let i = 0;
      for (const [k, v] of Object.entries(CATEGORIES)) {
        const part = list.filter(g => g.cat === k); if (!part.length) continue;
        const played = part.filter(g => pstats[g.id] && pstats[g.id].plays).length;
        grid.append(U.el('div', { class: 'gdiv', style: '--cc:' + catColor(k) }, [
          U.el('span', { class: 'pi' }, U.icon(CAT_ICONS[k])),
          U.el('div', { class: 'gd-t' }, [U.el('b', { text: v }), U.el('small', { text: `${part.length} ta o'yin · ${played} tasi o'ynalgan` })]),
          U.el('div', { class: 'gd-bar' }, U.el('i', { style: `width:${played / part.length * 100}%` })),
          U.el('button', { class: 'btn sm ghost', onclick: () => { cat = k; U.sound('click'); renderCats(); renderGrid(); scrollToId('all'); } }, ['Faqat shular', U.icon('lu:arrow-right')]),
        ]));
        part.forEach(g => grid.append(card(g, i++)));
      }
      return;
    }
    list.forEach((g, i) => grid.append(card(g, i)));
  }

  const CAT_DESC = {
    stol: "Klassik taxta o'yinlari: shaxmat, shashka, nardi, go va boshqalar. Kompyuterga qarshi yoki do'stingiz bilan bitta ekranda.",
    boshqotirma: "Mantiq va sabr talab qiladigan jumboqlar: sudoku, nonogram, quti itarish, Blok Pazl va boshqalar.",
    karta: "Kosinka, 21 ochko, poker va zar o'yinlari — omad va hisob uyg'unligi.",
    arkada: "Tez reaksiya va epchillik: ilon, g'isht sindirish, kosmik otishma va boshqalar.",
    aql: "So'z topish, hisob, xotira va bilim o'yinlari — miyani charxlash uchun.",
  };
  function renderCatBanner(q) {
    let box = $('cat-banner');
    if (!box) { box = U.el('div', { id: 'cat-banner', class: 'cat-banner' }); $('count').before(box); }
    if (!CATEGORIES[cat] || q) { box.hidden = true; return; }
    const list = GAMES.list.filter(g => g.cat === cat), played = list.filter(g => pstats[g.id] && pstats[g.id].plays).length;
    const recs = list.filter(g => bestOf(g.id) != null).length, ms = list.reduce((s, g) => s + ((pstats[g.id] || {}).ms || 0), 0);
    const fresh = list.filter(g => !(pstats[g.id] && pstats[g.id].plays));
    box.hidden = false; box.innerHTML = ''; box.style.setProperty('--cc', catColor(cat));
    box.append(
      U.el('span', { class: 'cb-ic' }, U.icon(CAT_ICONS[cat])),
      U.el('div', { class: 'cb-t' }, [U.el('h3', { text: CATEGORIES[cat] }), U.el('p', { text: CAT_DESC[cat] || '' }),
        U.el('div', { class: 'cb-stats' }, [
          U.el('span', {}, [U.icon('lu:gamepad-2'), ` ${list.length} ta o'yin`]), U.el('span', {}, [U.icon('lu:check'), ` ${played} tasi o'ynalgan`]),
          U.el('span', {}, [U.icon('lu:trophy'), ` ${recs} ta natija`]), U.el('span', {}, [U.icon('lu:clock'), ' ' + fmtDur(ms)]),
        ])]),
      U.el('button', { class: 'btn primary', onclick: () => { U.sound('click'); location.hash = '#/o/' + U.pick(fresh.length ? fresh : list).id; } }, [U.icon('lu:shuffle'), fresh.length ? " Yangi o'yinni sinash" : ' Tasodifiy']),
    );
  }
  function toggleFav(id) {
    const on = !favs.has(id); on ? favs.add(id) : favs.delete(id); saveFavs();
    U.toast(on ? 'Sevimlilarga qo\'shildi' : 'Sevimlilardan olib tashlandi', 1400, on ? 'lu:star' : 'lu:star-off');
    U.sound(on ? 'coin' : 'click');
    return on;
  }


  /* ---------------- daily game, profile, achievements ---------------- */
  const dayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);
  const dailyGame = () => GAMES.list[(dayNo() * 37 + 11) % GAMES.list.length];
  function totals() {
    const ids = Object.keys(pstats).filter(id => pstats[id].plays && GAMES.get(id));
    const plays = ids.reduce((s, id) => s + pstats[id].plays, 0);
    const ms = ids.reduce((s, id) => s + pstats[id].ms, 0) + (current && sessionAt ? Date.now() - sessionAt : 0);
    const recs = GAMES.list.filter(g => bestOf(g.id) != null).length;
    const byCat = {}; for (const k in CATEGORIES) byCat[k] = { n: 0, of: GAMES.list.filter(g => g.cat === k).length };
    ids.forEach(id => byCat[GAMES.get(id).cat].n++);
    const maxOne = ids.reduce((m, id) => Math.max(m, pstats[id].plays), 0);
    const xp = plays * 10 + Math.floor(ms / 60000) * 2 + recs * 25 + ids.length * 15;
    const lvl = Math.floor(Math.sqrt(xp / 60)) + 1, lo = (lvl - 1) ** 2 * 60, hi = lvl ** 2 * 60;
    return { distinct: ids.length, plays, ms, recs, byCat, maxOne, xp, lvl, lo, hi };
  }
  const RANKS = ['Yangi o\'yinchi', 'Havaskor', 'Ishqiboz', 'Tajribali', 'Usta', 'Ekspert', 'Grossmeyster', 'Afsona'];
  const ACH = [
    ['first', 'lu:footprints', 'Birinchi qadam', "Birinchi o'yinni oching", T => T.distinct, 1],
    ['exp10', 'lu:compass', 'Kashfiyotchi', "10 xil o'yin o'ynang", T => T.distinct, 10],
    ['exp25', 'lu:map', 'Sayyoh', "25 xil o'yin o'ynang", T => T.distinct, 25],
    ['exp50', 'lu:milestone', 'Yarim yo\'l', "50 xil o'yin o'ynang", T => T.distinct, 50],
    ['all', 'lu:crown', 'Hammasini ko\'rgan', "100 ta o'yinning barchasini oching", T => T.distinct, 100],
    ['cats', 'lu:shapes', 'Har tomonlama', "5 toifaning har biridan o'ynang", T => Object.values(T.byCat).filter(c => c.n).length, 5],
    ['plays50', 'lu:flame', 'Ishqiboz', "Jami 50 marta o'ynang", T => T.plays, 50],
    ['loyal', 'lu:heart', 'Sodiq', "Bitta o'yinni 10 marta o'ynang", T => T.maxOne, 10],
    ['hour', 'lu:hourglass', 'Bir soat', "Jami 60 daqiqa o'ynang", T => Math.floor(T.ms / 60000), 60],
    ['marathon', 'lu:timer', 'Marafon', "Jami 5 soat o'ynang", T => Math.floor(T.ms / 60000), 300],
    ['rec5', 'lu:trophy', 'Rekordchi', "5 ta o'yinda natija qo'ying", T => T.recs, 5],
    ['rec20', 'lu:medal', 'Chempion', "20 ta o'yinda natija qo'ying", T => T.recs, 20],
    ['fav5', 'lu:star', 'Kolleksioner', "5 ta o'yinni sevimlilarga qo'shing", () => favs.size, 5],
  ];
  const seenAch = new Set(store.get('ach', []));
  function checkAch(silent) {
    const T = totals(); let fresh = [];
    for (const [id, , name, , f, need] of ACH) if (f(T) >= need && !seenAch.has(id)) { seenAch.add(id); fresh.push(name); }
    if (fresh.length) { store.set('ach', [...seenAch]); if (!silent) { U.toast('Yangi yutuq: ' + fresh.join(', '), 2800, 'lu:award'); U.sound('coin'); } }
  }
  function renderDaily() {
    const g = dailyGame(), box = $('daily'); box.innerHTML = ''; box.style.setProperty('--cc', catColor(g.cat));
    const played = pstats[g.id] && pstats[g.id].last && dayNo() === Math.floor((pstats[g.id].last - new Date().getTimezoneOffset() * 60000) / 86400000);
    const art = U.el('a', { class: 'd-art', href: '#/o/' + g.id, 'aria-label': g.name }, g.cover ? U.el('div', { class: 'cover', html: g.cover }) : U.el('span', { class: 'ic' }, gIcon(g)));
    box.append(art, U.el('div', { class: 'd-body' }, [
      U.el('span', { class: 'd-tag' }, [U.icon('lu:calendar-days'), ' Bugungi o\'yin', played ? U.el('em', {}, [U.icon('lu:check'), ' o\'ynaldi']) : null]),
      U.el('h3', {}, [U.el('span', { class: 'pi' }, gIcon(g)), g.name]),
      U.el('p', { text: g.desc }),
      U.el('div', { class: 'meta' }, [U.el('span', { class: 'chip cat' }, [U.icon(CAT_ICONS[g.cat]), CATEGORIES[g.cat]]), g.players ? U.el('span', { class: 'chip' }, [U.icon('lu:users'), g.players]) : null,
        bestOf(g.id) != null ? U.el('span', { class: 'chip rec' }, [U.icon('lu:trophy'), String(bestOf(g.id))]) : null]),
      U.el('div', { class: 'd-foot' }, [U.el('a', { class: 'btn primary', href: '#/o/' + g.id }, [U.icon('lu:play'), ' O\'ynash']), U.el('small', { class: 'd-left', id: 'd-left' })]),
    ]));
    tickDaily();
  }
  function tickDaily() {
    const el = $('d-left'); if (!el) return;
    const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0);
    const s = Math.max(0, Math.floor((end - now) / 1000)), p = n => String(n).padStart(2, '0');
    el.textContent = 'Keyingisi ' + p(Math.floor(s / 3600)) + ':' + p(Math.floor(s / 60) % 60) + ':' + p(s % 60) + ' dan keyin';
  }
  function renderProfile() {
    const T = totals(), box = $('profile'); box.innerHTML = '';
    const pct = Math.round((T.xp - T.lo) / (T.hi - T.lo) * 100);
    box.append(
      U.el('div', { class: 'p-head' }, [
        U.el('div', { class: 'p-ring', style: '--p:' + pct }, [U.el('b', { text: T.lvl }), U.el('small', { text: 'daraja' })]),
        U.el('div', { class: 'p-who' }, [U.el('small', { text: 'Sizning profilingiz' }), U.el('b', { text: RANKS[Math.min(T.lvl - 1, RANKS.length - 1)] }),
          U.el('div', { class: 'p-xp' }, [U.el('i', { style: 'width:' + pct + '%' })]), U.el('small', { text: `${T.xp} / ${T.hi} tajriba ochkosi` })]),
      ]),
      U.el('div', { class: 'p-stats' }, [
        ['lu:gamepad-2', T.distinct + ' / ' + GAMES.list.length, 'xil o\'yin'], ['lu:play', T.plays, 'jami o\'yin'],
        ['lu:clock', fmtDur(T.ms), 'umumiy vaqt'], ['lu:trophy', T.recs, 'natija'],
      ].map(([ic, v, l]) => U.el('div', {}, [U.icon(ic), U.el('b', { text: v }), U.el('small', { text: l })]))),
      weekChart(),
      U.el('div', { class: 'p-cats' }, Object.entries(T.byCat).map(([k, c]) => U.el('div', { class: 'p-cat', style: '--cc:' + catColor(k), title: CATEGORIES[k] + `: ${c.n} / ${c.of}` }, [
        U.el('span', {}, [U.icon(CAT_ICONS[k]), CATEGORIES[k]]), U.el('div', { class: 'bar' }, [U.el('i', { style: `width:${c.of ? c.n / c.of * 100 : 0}%` })]), U.el('small', { text: c.n + '/' + c.of }),
      ]))),
    );
  }
  function weekChart() {
    const days = [], names = ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'];
    for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const e = daylog[dkey(d)] || { ms: 0, plays: 0 }; days.push({ d, ...e, today: i === 0 }); }
    if (current && sessionAt) days[6].ms += Date.now() - sessionAt;
    let streak = 0; for (let i = 0; ; i++) { const d = new Date(); d.setDate(d.getDate() - i); const e = daylog[dkey(d)]; if (e && e.plays) streak++; else if (i > 0) break; if (i > 400) break; }
    const max = Math.max(...days.map(x => x.ms), 60000), weekMs = days.reduce((s, x) => s + x.ms, 0), weekPlays = days.reduce((s, x) => s + x.plays, 0);
    return U.el('div', { class: 'p-week' }, [
      U.el('div', { class: 'pw-h' }, [U.el('b', {}, [U.icon('lu:calendar-days'), ' Shu hafta']), U.el('span', { text: `${weekPlays} o'yin · ${fmtDur(weekMs)}` }),
        U.el('span', { class: 'pw-streak' + (streak ? ' on' : ''), title: "Ketma-ket o'ynagan kunlaringiz" }, [U.icon('lu:flame'), ` ${streak} kun ketma-ket`])]),
      U.el('div', { class: 'pw-bars' }, days.map(x => U.el('div', { class: 'pw-d' + (x.today ? ' today' : ''), title: `${x.d.getDate()}.${String(x.d.getMonth() + 1).padStart(2, '0')}: ${x.plays} o'yin, ${fmtDur(x.ms)}` }, [
        U.el('div', { class: 'pw-col' }, U.el('i', { style: `height:${x.ms || x.plays ? Math.max(8, x.ms / max * 100) : 0}%` })),
        U.el('small', { text: x.today ? 'Bugun' : names[x.d.getDay()] }),
      ]))),
    ]);
  }
  function renderAch() {
    const T = totals(), box = $('ach'); box.innerHTML = ''; let got = 0;
    for (const [id, ic, name, how, f, need] of ACH) {
      const v = Math.min(need, f(T)), ok = v >= need; if (ok) got++;
      box.append(U.el('div', { class: 'ab' + (ok ? ' ok' : ''), title: how }, [
        U.el('span', { class: 'ab-ic' }, U.icon(ok ? ic : ic)),
        U.el('div', {}, [U.el('b', { text: name }), U.el('small', { text: how }),
          ok ? U.el('em', {}, [U.icon('lu:check'), ' Olindi']) : U.el('div', { class: 'bar' }, [U.el('i', { style: `width:${v / need * 100}%` })]),
          ok ? null : U.el('small', { class: 'ab-n', text: v + ' / ' + need })]),
      ]));
    }
    $('ach-count').textContent = got + ' / ' + ACH.length + ' ochildi';
  }
  setInterval(() => {
    if (!$('home').hidden) tickDaily();
    if (current && sessionAt) { const s = Math.floor((Date.now() - sessionAt) / 1000); $('g-time').lastChild.textContent = (s >= 3600 ? Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') : Math.floor(s / 60)) + ':' + String(s % 60).padStart(2, '0'); }
  }, 1000);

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
    $('home').hidden = true; $('play').hidden = false; pageIn($('play'));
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
    const s = pst(id), lastBefore = s.last; s.plays++; s.last = Date.now(); store.set('pstats', pstats); sessionAt = Date.now(); logDay(0, 1);
    $('g-time').lastChild.textContent = '0:00';
    document.querySelectorAll('.ptitle .gchip').forEach(x => x.remove());
    const bst = bestOf(id);
    $('g-time').after(...[U.el('span', { class: 'gchip', title: "Necha marta ochgansiz" }, [U.icon('lu:play'), U.el('b', { text: s.plays + '-marta' })]),
      bst != null ? U.el('span', { class: 'gchip rec', title: 'Rekordingiz' }, [U.icon('lu:trophy'), U.el('b', { text: String(bst) })]) : null].filter(Boolean));
    renderInfo(g, lastBefore);
    checkAch();
    closeMenus();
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
    const words = ['', "Yoqmadi", "O'rtacha", 'Yaxshi', 'Juda yaxshi', 'Ajoyib!'];
    const rateBox = U.el('div', { class: 'gi-rate' });
    const drawRate = () => {
      const r = ratings[g.id] || 0; rateBox.innerHTML = '';
      const stars = U.el('div', { class: 'stars', role: 'radiogroup', 'aria-label': 'Baho' });
      for (let i = 1; i <= 5; i++) stars.append(U.el('button', { class: 'st' + (i <= r ? ' on' : ''), role: 'radio', 'aria-checked': String(i === r), title: words[i], 'aria-label': i + ' yulduz',
        onmouseenter: () => { stars.querySelectorAll('.st').forEach((b, k) => b.classList.toggle('hov', k < i)); lab.textContent = words[i]; },
        onclick: () => { if (ratings[g.id] === i) delete ratings[g.id]; else ratings[g.id] = i; store.set('ratings', ratings); U.sound(ratings[g.id] ? 'coin' : 'click'); if (ratings[g.id]) U.toast(`Baho: ${i} yulduz — ${words[i]}`, 1400, 'lu:star'); drawRate(); } }, U.icon('lu:star')));
      stars.onmouseleave = () => { stars.querySelectorAll('.st').forEach(b => b.classList.remove('hov')); lab.textContent = r ? words[r] : 'Baho bering'; };
      const lab = U.el('span', { class: 'st-l', text: r ? words[r] : 'Baho bering' });
      rateBox.append(U.el('span', { class: 'gi-rate-t' }, [U.icon('lu:heart'), ' Sizga yoqdimi?']), stars, lab,
        U.el('small', { text: r ? 'Qayta bossangiz baho olib tashlanadi' : "Baholaringiz bo'yicha bosh sahifada saralash mumkin" }));
    };
    drawRate();
    box.append(tiles, rateBox, U.el('div', { class: 'gi-grid' }, [how, kb, sim]));
  }

  function route() {
    const m = location.hash.match(/^#\/o\/([\w-]+)/);
    if (m) return openGame(m[1]);
    exitFs();
    stopGame(); closeDrawer();
    const wasPlay = !$('play').hidden;
    $('home').hidden = false; $('play').hidden = true; if (wasPlay) pageIn($('home'));
    document.title = '100 O\'yin — brauzerda 100 ta o\'yin';
    checkAch(); renderStats(); renderDaily(); renderProfile(); renderRecent(); renderAch(); renderCats(); renderGrid();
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
  $('random').onclick = goRandom; $('hero-random').onclick = () => spinRing();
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
  /* ---------------- menu, mobile menu, footer ---------------- */
  const toHome = fn => { if ($('home').hidden) { location.hash = '#/'; setTimeout(fn, 150); } else fn(); };
  const scrollToId = id => { const el = $(id); if (!el) return; window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 76, behavior: 'smooth' }); };
  function goCat(k) { closeMenus(); toHome(() => { cat = k; renderCats(); renderGrid(); scrollToId('all'); }); }
  function goSection(id) { closeMenus(); if (id === 'fav') return goCat('fav'); toHome(() => scrollToId(id)); }
  const catCount = k => GAMES.list.filter(g => g.cat === k).length;
  function popular() {
    const def = ['chess', 'blocks', 'sudoku', 'klondike', 'snake', 'checkers', 'backgammon', 'minesweeper'];
    const mine = Object.keys(pstats).filter(id => GAMES.get(id) && pstats[id].plays).sort((x, y) => pstats[y].plays - pstats[x].plays);
    return [...new Set([...mine, ...def])].map(id => GAMES.get(id)).filter(Boolean).slice(0, 6);
  }
  const gameLink = (g, cls) => U.el('a', { class: cls, href: '#/o/' + g.id, style: '--cc:' + catColor(g.cat), onclick: closeMenus }, [U.el('span', { class: 'pi' }, gIcon(g)), U.el('span', { class: 'nm', text: g.name })]);
  function buildMenus() {
    // desktop mega menu: one column per category
    const mega = $('mega'); mega.innerHTML = '';
    const cols = Object.entries(CATEGORIES).map(([k, v]) => U.el('div', { class: 'mg-col', style: '--cc:' + catColor(k) }, [
      U.el('button', { class: 'mg-h', onclick: () => goCat(k) }, [U.el('span', { class: 'pi' }, U.icon(CAT_ICONS[k])), U.el('span', {}, [v, U.el('small', { text: catCount(k) + " ta o'yin" })])]),
      ...GAMES.list.filter(g => g.cat === k).slice(0, 5).map(g => gameLink(g, 'mg-g')),
      U.el('button', { class: 'mg-all', onclick: () => goCat(k) }, ['Hammasi', U.icon('lu:arrow-right')]),
    ]));
    const daily = dailyGame();
    mega.append(U.el('div', { class: 'mg-cols' }, cols), U.el('div', { class: 'mg-foot' }, [
      U.el('a', { class: 'mg-day', href: '#/o/' + daily.id, onclick: closeMenus, style: '--cc:' + catColor(daily.cat) }, [U.icon('lu:calendar-days'), U.el('span', {}, ['Bugungi o\'yin: ', U.el('b', { text: daily.name })])]),
      U.el('button', { class: 'btn sm', onclick: () => { closeMenus(); goRandom(); } }, [U.icon('lu:shuffle'), ' Tasodifiy']),
      U.el('button', { class: 'btn sm ghost', onclick: () => goCat('all') }, [U.icon('lu:layout-grid'), " Barcha 100 o'yin"]),
    ]));
    // mobile menu
    const mb = $('mn-body'); mb.innerHTML = '';
    mb.append(
      U.el('div', { class: 'mn-quick' }, [
        U.el('button', { class: 'btn primary', onclick: () => { closeMenus(); goRandom(); } }, [U.icon('lu:shuffle'), ' Tasodifiy']),
        U.el('a', { class: 'btn', href: '#/o/' + daily.id, onclick: closeMenus }, [U.icon('lu:calendar-days'), ' Bugungi']),
      ]),
      U.el('h4', { text: 'Bo\'limlar' }),
      ...[['lu:house', 'Bosh sahifa', () => { closeMenus(); location.hash = '#/'; window.scrollTo({ top: 0 }); }], ['lu:star', 'Sevimlilar', () => goSection('fav')], ['lu:history', 'Davom ettirish', () => goSection('recent-sec')], ['lu:award', 'Yutuqlar', () => goSection('ach-sec')], ['lu:user', 'Profil', () => goSection('profile')], ['lu:settings', 'Sozlamalar', () => { closeMenus(); openSettings(); }]]
        .map(([ic, t, fn]) => U.el('button', { class: 'mn-l', onclick: fn }, [U.icon(ic), t, U.icon('lu:chevron-right')])),
      U.el('h4', { text: 'Toifalar' }),
      ...Object.entries(CATEGORIES).map(([k, v]) => U.el('button', { class: 'mn-l cat', style: '--cc:' + catColor(k), onclick: () => goCat(k) }, [U.el('span', { class: 'pi' }, U.icon(CAT_ICONS[k])), v, U.el('small', { text: catCount(k) })])),
      U.el('h4', { text: 'Aloqa' }),
      U.el('div', { class: 'mn-contact' }, [
        U.el('a', { href: 'https://t.me/x3_stone', target: '_blank', rel: 'noopener', style: '--ic:#229ED9' }, [U.icon('si:telegram'), '@x3_stone']),
        U.el('a', { href: 'tel:+998932838133', style: '--ic:#2fa37d' }, [U.icon('lu:phone'), '+998 93 283 81 33']),
        U.el('a', { href: 'mailto:pb8074485@gmail.com', style: '--ic:#EA4335' }, [U.icon('si:gmail'), 'pb8074485@gmail.com']),
      ]),
    );
    // footer lists
    const fc = $('ft-cats'); fc.innerHTML = '';
    Object.entries(CATEGORIES).forEach(([k, v]) => fc.append(U.el('li', {}, U.el('button', { class: 'ft-l', style: '--cc:' + catColor(k), onclick: () => goCat(k) }, [U.icon(CAT_ICONS[k]), v, U.el('small', { text: catCount(k) })]))));
    const fp = $('ft-pop'); fp.innerHTML = '';
    popular().forEach(g => fp.append(U.el('li', {}, gameLink(g, 'ft-g'))));
    $('ft-daily').href = '#/o/' + daily.id; $('ft-daily').title = daily.name;
  }
  const megaOpen = () => !$('mega').hidden;
  function closeMenus() {
    $('mega').hidden = true; $('nav-games').setAttribute('aria-expanded', 'false'); $('nav-games').classList.remove('on');
    $('mnav').classList.remove('open'); $('mnav-bg').classList.remove('open'); document.documentElement.classList.remove('menu-open');
  }
  $('nav-games').onclick = e => { e.stopPropagation(); const o = !megaOpen(); closeMenus(); if (o) { buildMenus(); $('mega').hidden = false; $('nav-games').setAttribute('aria-expanded', 'true'); $('nav-games').classList.add('on'); } };
  document.querySelectorAll('.mainnav [data-go]').forEach(el => el.onclick = e => { e.preventDefault(); goSection(el.dataset.go); });
  document.addEventListener('click', e => { if (megaOpen() && !$('mega').contains(e.target)) closeMenus(); });
  $('menu-btn').onclick = () => { buildMenus(); $('mnav').classList.add('open'); $('mnav-bg').classList.add('open'); document.documentElement.classList.add('menu-open'); };
  $('mn-close').onclick = closeMenus; $('mnav-bg').onclick = closeMenus;
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && (megaOpen() || $('mnav').classList.contains('open'))) { e.stopImmediatePropagation(); closeMenus(); } }, true);
  $('ft-random').onclick = goRandom;
  $('to-top').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.querySelectorAll('.cp').forEach(b => b.onclick = () => {
    const txt = b.dataset.copy, done = () => { U.toast('Nusxa olindi: ' + txt, 1500, 'lu:copy-check'); U.sound('click'); b.classList.add('ok'); setTimeout(() => b.classList.remove('ok'), 1200); };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, () => U.toast(txt, 2500, 'lu:copy'));
    else U.toast(txt, 2500, 'lu:copy');
  });
  const onScroll = () => {
    const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    document.querySelector('.top').classList.toggle('scrolled', y > 8);
    $('scrollbar').style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  };
  window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', () => { if (window.innerWidth > 1000) closeMenus(); });

  /* ---------------- search suggestions ---------------- */
  const sugg = U.el('div', { class: 'sugg', role: 'listbox', hidden: true }); document.querySelector('.search').append(sugg);
  let sIdx = -1, sItems = [];
  const norm = s => s.toLowerCase().replace(/[ʻʼ‘’`]/g, "'");
  function hl(name, q) {
    const i = norm(name).indexOf(q); if (!q || i < 0) return [name];
    return [name.slice(0, i), U.el('mark', { text: name.slice(i, i + q.length) }), name.slice(i + q.length)];
  }
  function showSugg() {
    const raw = $('search').value.trim(), q = norm(raw); sugg.innerHTML = ''; sIdx = -1;
    let list, title;
    if (!q) { list = recent.map(r => GAMES.get(r.id)).filter(Boolean).slice(0, 5); title = list.length ? "Oxirgi o'ynaganlar" : "Mashhur o'yinlar"; if (!list.length) list = popular().slice(0, 5); }
    else {
      list = GAMES.list.map(g => { const n = norm(g.name); const sc = n.startsWith(q) ? 0 : n.includes(q) ? 1 : norm(CATEGORIES[g.cat]).includes(q) ? 2 : norm(g.desc).includes(q) || g.id.includes(q) ? 3 : 9; return [sc, g]; })
        .filter(x => x[0] < 9).sort((x, y) => x[0] - y[0] || x[1].n - y[1].n).slice(0, 7).map(x => x[1]);
      const total = GAMES.list.filter(g => norm(g.name + ' ' + g.desc + ' ' + CATEGORIES[g.cat] + ' ' + g.id).includes(q)).length;
      title = list.length ? `«${raw}» — ${total} ta natija` : '';
    }
    if (!list.length) { sugg.append(U.el('div', { class: 'sg-empty' }, [U.icon('lu:search-x'), `«${raw}» bo'yicha o'yin topilmadi`])); sugg.hidden = false; sItems = []; return; }
    sugg.append(U.el('div', { class: 'sg-t', text: title }));
    sItems = list.map((g, i) => {
      const best = bestOf(g.id);
      const it = U.el('a', { class: 'sg', role: 'option', href: '#/o/' + g.id, style: '--cc:' + catColor(g.cat), onmousedown: e => e.preventDefault(), onclick: () => { sugg.hidden = true; $('search').blur(); }, onmouseenter: () => selSugg(i) }, [
        U.el('span', { class: 'pi' }, gIcon(g)),
        U.el('span', { class: 'sg-b' }, [U.el('b', {}, hl(g.name, q)), U.el('small', { text: CATEGORIES[g.cat] + (g.players ? ' · ' + g.players : '') })]),
        best != null ? U.el('span', { class: 'sg-rec' }, [U.icon('lu:trophy'), String(best)]) : null,
        U.icon('lu:corner-down-left'),
      ]);
      sugg.append(it); return it;
    });
    sugg.append(U.el('div', { class: 'sg-f' }, [U.el('span', {}, [U.el('kbd', { text: '↑' }), U.el('kbd', { text: '↓' }), ' tanlash']), U.el('span', {}, [U.el('kbd', { text: 'Enter' }), ' ochish']), U.el('span', {}, [U.el('kbd', { text: 'Esc' }), ' yopish'])]));
    sugg.hidden = false;
  }
  function selSugg(i) { sIdx = i; sItems.forEach((el, k) => el.classList.toggle('sel', k === i)); }
  $('search').addEventListener('focus', showSugg);
  $('search').addEventListener('input', showSugg);
  $('search').addEventListener('blur', () => setTimeout(() => { sugg.hidden = true; }, 120));
  $('search').addEventListener('keydown', e => {
    if (sugg.hidden) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (sItems.length) selSugg((sIdx + (e.key === 'ArrowDown' ? 1 : -1) + sItems.length) % sItems.length); }
    else if (e.key === 'Enter' && sIdx >= 0 && sItems[sIdx]) { e.preventDefault(); e.stopImmediatePropagation(); location.hash = sItems[sIdx].getAttribute('href'); sugg.hidden = true; $('search').blur(); }
    else if (e.key === 'Escape') { sugg.hidden = true; }
  }, true);

  /* ---------------- card tilt + floating "to top" ---------------- */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    $('grid').addEventListener('pointermove', e => {
      const c = e.target.closest('.card'); if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.setProperty('--px', ((x - .5) * -10).toFixed(1) + 'px'); c.style.setProperty('--py', ((y - .5) * -6).toFixed(1) + 'px');
      c.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
    $('grid').addEventListener('pointerout', e => { const c = e.target.closest('.card'); if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty('--px'); c.style.removeProperty('--py'); } });
  }
  $('fab-top').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  window.addEventListener('scroll', () => {
    const y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    $('fab-top').classList.toggle('show', y > 700);
    $('fab-ring').style.strokeDashoffset = (119.4 * (1 - (max > 0 ? Math.min(1, y / max) : 0))).toFixed(1);
  }, { passive: true });

  /* ---------------- keyboard shortcuts dialog ---------------- */
  function openKeys() {
    const body = $('keys-body'); body.innerHTML = '';
    const row = (keys, txt) => U.el('div', { class: 'kr' }, [U.el('span', { class: 'kk' }, keys.map(k => U.el('kbd', { text: k }))), U.el('span', { text: txt })]);
    body.append(U.el('h3', { text: 'Butun sayt' }),
      row(['/'], 'Qidiruvga o\'tish'), row(['↑', '↓'], 'Qidiruv takliflari orasida yurish'), row(['Enter'], 'Tanlangan o\'yinni ochish'),
      row(['Esc'], 'Oynani yopish / bosh sahifaga qaytish'), row(['?'], 'Shu oynani ochish'));
    if (current) {
      const g = current.g, rules = String(g.rules).split('\n').map(x => x.trim()).filter(r => /klaviatura|tugma|enter|space|probel|strelka|←|→|↑|↓|\b[A-Z]\b —/i.test(r));
      body.append(U.el('h3', {}, [U.el('span', { class: 'pi', style: '--cc:' + catColor(g.cat) }, gIcon(g)), ' ' + g.name]));
      if (rules.length) rules.forEach(r => body.append(U.el('p', { class: 'kg', text: r })));
      else body.append(U.el('p', { class: 'kg muted', text: 'Bu o\'yin sichqoncha yoki barmoq bilan boshqariladi.' }));
      body.append(row(['F11'], 'Brauzer to\'liq ekrani (yoki «To\'liq ekran» tugmasi)'));
    }
    $('keys').hidden = false; $('keys-bg').classList.add('open'); $('keys-x').focus();
  }
  const closeKeys = () => { $('keys').hidden = true; $('keys-bg').classList.remove('open'); };
  $('keys-x').onclick = closeKeys; $('keys-bg').onclick = closeKeys;
  document.addEventListener('keydown', e => {
    if (!$('keys').hidden && e.key === 'Escape') { e.stopImmediatePropagation(); closeKeys(); return; }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);
    if (e.key === '?' && !typing) { e.preventDefault(); $('keys').hidden ? openKeys() : closeKeys(); }
  }, true);

  /* ---------------- settings ---------------- */
  const applyPrefs = () => {
    document.documentElement.classList.toggle('calm', U.calm);
    document.documentElement.dataset.cards = localStorage.getItem('cards') || 'normal';
  };
  applyPrefs();
  function openSettings() {
    const body = $('set-body'); body.innerHTML = '';
    const sec = (ic, t, d, ctrl) => U.el('div', { class: 'set-row' }, [U.el('span', { class: 'set-ic' }, U.icon(ic)), U.el('div', { class: 'set-t' }, [U.el('b', { text: t }), U.el('small', { text: d })]), ctrl]);
    const tgl = (on, fn) => { const b = U.el('button', { class: 'tgl' + (on ? ' on' : ''), role: 'switch', 'aria-checked': String(on), onclick: () => { on = !on; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); fn(on); } }, U.el('i')); return b; };
    const vol = U.el('input', { type: 'range', min: 0, max: 100, step: 5, value: Math.round(U.volume * 100), class: 'rng', 'aria-label': 'Ovoz balandligi' });
    const volTxt = U.el('span', { class: 'rng-v', text: Math.round(U.volume * 100) + '%' });
    vol.oninput = () => { U.volume = vol.value / 100; localStorage.setItem('volume', U.volume); volTxt.textContent = vol.value + '%'; vol.style.setProperty('--v', vol.value + '%'); };
    vol.onchange = () => U.sound('coin'); vol.style.setProperty('--v', vol.value + '%');
    const cards = U.seg([['small', 'Ixcham'], ['normal', 'Odatiy'], ['big', 'Katta']], localStorage.getItem('cards') || 'normal', v => { localStorage.setItem('cards', v); applyPrefs(); });
    const nRec = GAMES.list.filter(g => bestOf(g.id) != null).length, nPlay = Object.keys(pstats).length;
    const danger = (label, ic, fn) => { let armed = false, tm; const b = U.el('button', { class: 'btn sm danger-btn' }, [U.icon(ic), ' ' + label]); b.onclick = () => {
      if (!armed) { armed = true; b.classList.add('armed'); b.lastChild.textContent = ' Ishonchingiz komilmi? Yana bosing'; clearTimeout(tm); tm = setTimeout(() => { armed = false; b.classList.remove('armed'); b.lastChild.textContent = ' ' + label; }, 3000); return; }
      fn(); U.toast('Tozalandi', 1400, 'lu:trash-2'); U.sound('click'); openSettings(); route();
    }; return b; };
    body.append(
      U.el('h3', { text: 'Ovoz' }),
      sec('lu:volume-2', 'Ovoz effektlari', "O'yinlardagi tovushlar", tgl(!U.muted, on => { U.setMuted(!on); drawMute(); if (on) U.sound('click'); })),
      sec('lu:sliders-horizontal', 'Balandlik', 'Barcha tovushlar uchun', U.el('div', { class: 'rng-w' }, [vol, volTxt])),
      U.el('h3', { text: "Ko'rinish" }),
      sec('lu:sparkles', 'Animatsiyalar', "O'chirilsa — harakatlar va konfetti kamayadi", tgl(!U.calm, on => { U.calm = !on; localStorage.setItem('calm', U.calm ? '1' : '0'); applyPrefs(); })),
      sec('lu:layout-grid', 'Kartochkalar', "Bosh sahifadagi o'yin kartochkalari o'lchami", cards),
      U.el('h3', { text: "Ma'lumotlar" }),
      U.el('p', { class: 'set-note' }, [U.icon('lu:hard-drive'), ` Hammasi faqat shu brauzerda saqlanadi: ${nPlay} ta o'yin statistikasi, ${nRec} ta rekord, ${favs.size} ta sevimli.`]),
      U.el('div', { class: 'set-danger' }, [
        danger('Statistikani tozalash', 'lu:chart-no-axes-column', () => { for (const k in pstats) delete pstats[k]; store.set('pstats', pstats); recent = []; store.set('recent', recent); seenAch.clear(); store.set('ach', []); }),
        danger('Rekordlarni tozalash', 'lu:trophy', () => { Object.keys(localStorage).filter(k => k.startsWith('best:')).forEach(k => localStorage.removeItem(k)); }),
      ]),
    );
    $('settings').hidden = false; $('keys-bg').classList.add('open'); $('set-x').focus();
  }
  const closeSettings = () => { $('settings').hidden = true; $('keys-bg').classList.remove('open'); };
  $('settings-btn').onclick = () => { U.sound('click'); openSettings(); };
  $('set-x').onclick = closeSettings;
  $('keys-bg').addEventListener('click', closeSettings);
  document.addEventListener('keydown', e => { if (!$('settings').hidden && e.key === 'Escape') { e.stopImmediatePropagation(); closeSettings(); } }, true);

  /* ---------------- share ---------------- */
  $('g-share').onclick = async () => {
    if (!current) return;
    const url = location.href.split('#')[0].split('?')[0] + '#/o/' + current.g.id, title = current.g.name + " · 100 O'yin";
    if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ title, text: current.g.desc, url }); } catch (e) {} return; }
    try { await navigator.clipboard.writeText(url); U.toast('Havola nusxalandi — do\'stingizga yuboring', 1800, 'lu:link'); U.sound('coin'); }
    catch (e) { U.toast(url, 3000, 'lu:link'); }
  };

  /* ---------------- hero: 3D game carousel, spin to pick, rotating headline ---------------- */
  const RING_N = 10, STEP = 360 / RING_N;
  let ringGames = [], ringCards = [], ringAng = 0, ringSpeed = 14, ringHover = false, spin = null, ringR = 220, ringHold = 0;
  function buildRing() {
    const box = $('ring'); if (!box) return; box.innerHTML = '';
    const byCat = Object.keys(CATEGORIES).map(k => GAMES.list.filter(g => g.cat === k && g.cover));
    const pick = []; let r = dayNo() * 7;
    for (let i = 0; i < RING_N; i++) { const arr = byCat[i % byCat.length]; pick.push(arr[(r + i * 13) % arr.length]); r += 3; }
    ringGames = [...new Map(pick.map(g => [g.id, g])).values()];
    while (ringGames.length < RING_N) { const g = U.pick(GAMES.list.filter(x => x.cover && !ringGames.includes(x))); ringGames.push(g); }
    ringCards = ringGames.map((g, i) => {
      const c = U.el('a', { class: 'rc', href: '#/o/' + g.id, style: '--cc:' + catColor(g.cat), title: g.name }, [
        U.el('div', { class: 'rc-cover', html: g.cover }), U.el('span', { class: 'rc-n' }, [U.el('i', {}, gIcon(g)), g.name]),
      ]);
      box.append(c); return c;
    });
    box.onmouseenter = () => ringHover = true; box.onmouseleave = () => ringHover = false;
  }
  function layoutRing() {
    if (!$('ring') || !$('ring').offsetParent) return;
    const cw = ringCards[0] ? ringCards[0].offsetWidth : 130;
    ringR = Math.round(cw / (2 * Math.tan(Math.PI / RING_N)) + 8);
    ringCards.forEach((c, i) => {
      let d = ((i * STEP - ringAng) % 360 + 540) % 360 - 180;           // -180..180, 0 = front
      const f = Math.cos(d * Math.PI / 180);
      c.style.transform = `rotateY(${i * STEP}deg) translateZ(${ringR}px)`;
      c.style.opacity = (.25 + .75 * Math.max(0, f)).toFixed(3);
      c.style.filter = `brightness(${(.45 + .55 * Math.max(0, f)).toFixed(3)})`;
      c.style.zIndex = Math.round(50 + f * 50);
      c.classList.toggle('front', Math.abs(d) < STEP / 2);
    });
    $('ring').style.transform = `translateZ(${-ringR}px) rotateY(${-ringAng}deg)`;
  }
  let lastT = 0, lastTick = 0;
  function ringLoop(t) {
    const dt = Math.min(.05, (t - lastT) / 1000 || 0); lastT = t;
    if (!$('home').hidden && document.visibilityState === 'visible' && ringCards.length) {
      if (spin) {
        const q = Math.min(1, (t - spin.t0) / spin.dur), e = 1 - Math.pow(1 - q, 4);
        ringAng = spin.from + (spin.to - spin.from) * e;
        const idx = Math.round(ringAng / STEP); if (idx !== lastTick) { lastTick = idx; U.sound('tick'); }
        if (q >= 1) { const s = spin; spin = null; ringSpeed = 0; ringHold = t + 7000; landed(s.i); }
      } else if (!U.calm) {
        ringSpeed += ((ringHover || t < ringHold ? 0 : 14) - ringSpeed) * Math.min(1, dt * 4);
        ringAng += ringSpeed * dt;
      }
      layoutRing();
    }
    requestAnimationFrame(ringLoop);
  }
  function spinRing() {
    if (spin || !ringCards.length || !$('ring').offsetParent) return goRandom();
    $('ring-pick').innerHTML = ''; ringCards.forEach(c => c.classList.remove('won'));
    const i = U.rand(ringCards.length), base = Math.ceil(ringAng / 360) * 360;
    spin = { i, from: ringAng, to: base + 360 * 3 + i * STEP, t0: performance.now(), dur: 3200 };
    $('hero-random').disabled = true; U.sound('roll');
  }
  function landed(i) {
    const g = ringGames[i], c = ringCards[i]; c.classList.add('won'); U.sound('win'); U.confetti(50);
    $('hero-random').disabled = false;
    const box = $('ring-pick'); box.innerHTML = ''; box.style.setProperty('--cc', catColor(g.cat));
    box.append(U.el('span', { class: 'rp-t' }, [U.icon('lu:sparkles'), ' Baraban tanladi:']), U.el('b', { text: g.name }),
      U.el('a', { class: 'btn primary sm', href: '#/o/' + g.id }, [U.icon('lu:play'), " O'ynash"]),
      U.el('button', { class: 'btn sm ghost', onclick: () => spinRing() }, [U.icon('lu:rotate-ccw'), ' Yana']));
  }
  // rotating headline word (typewriter)
  (function heroWord() {
    const el = $('hero-word'); if (!el) return;
    const words = ['Bitta joyda.', 'Shaxmat.', 'Sudoku.', 'Nardi.', 'Kosinka.', 'Blok Pazl.', 'Ilon.', "So'z top."];
    let wi = 0, ch = words[0].length, dir = 0, wait = 2600;
    const step = () => {
      if (U.calm || $('home').hidden) return setTimeout(step, 800);
      const w = words[wi];
      if (dir === 0) { dir = -1; return setTimeout(step, wait); }
      if (dir < 0) { ch--; if (ch <= 0) { wi = (wi + 1) % words.length; dir = 1; } }
      else { ch++; if (ch >= words[wi].length) { dir = 0; wait = wi === 0 ? 3200 : 1700; } }
      el.textContent = words[wi].slice(0, Math.max(0, ch)) || '\u200b';
      setTimeout(step, dir < 0 ? 45 : 85);
    };
    setTimeout(step, 1200);
  })();
  // background icons follow the mouse a little
  document.querySelector('.hero').addEventListener('pointermove', e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--hx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
    e.currentTarget.style.setProperty('--hy', ((e.clientY - r.top) / r.height - .5).toFixed(3));
  });

  hydrate();
  $('year').textContent = Math.max(2026, new Date().getFullYear());
  window.addEventListener('hashchange', route);
  loadAll().then(() => {
    checkAch(true); buildMenus(); buildRing(); route(); onScroll(); requestAnimationFrame(ringLoop);
    const ld = $('loader'); if (ld) { ld.classList.add('done'); setTimeout(() => ld.remove(), 450); }
  });
})();
