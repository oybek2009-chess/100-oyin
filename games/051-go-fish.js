// Baliq ovi — Go Fish vs 1–2 computer players
GAMES.register({
  n: 51, id: 'go-fish', name: 'Baliq ovi', cat: 'karta', icon: 'gi:fishing-pole', players: '2–3 kishi',
  desc: 'Raqiblardan kerakli kartani so\'rang va 4 talik to\'plamlar yig\'ing.',
  cover: (() => {
    const P = 'go-fish-';
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14204a"/><stop offset="1" stop-color="#2a5a8a"/></linearGradient><linearGradient id="${P}wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d8fc9"/><stop offset="1" stop-color="#0c2f5c"/></linearGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e2e5ef"/></linearGradient><linearGradient id="${P}f" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb547"/><stop offset="1" stop-color="#ff6b3d"/></linearGradient><filter id="${P}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy="3" stdDeviation="2.5" flood-opacity=".5"/></filter></defs><rect width="320" height="200" fill="url(#${P}sky)"/>`;
    s += `<circle cx="58" cy="38" r="16" fill="#f4f1d0"/><circle cx="64" cy="33" r="14" fill="#14204a" opacity=".9"/>`;
    s += `<rect y="104" width="320" height="96" fill="url(#${P}wa)"/><g stroke="#9fd8ff" stroke-opacity=".35" stroke-width="2" fill="none"><path d="M20 122 q12 -6 24 0 t24 0"/><path d="M230 140 q12 -6 24 0 t24 0"/><path d="M90 170 q12 -6 24 0 t24 0"/></g>`;
    s += `<path d="M300 0 Q260 30 212 58" stroke="#5a3a1a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M212 58 L192 76" stroke="#ddd" stroke-width="1.2"/>`;
    s += `<g transform="rotate(-14 192 100)" fill="#d42a3c" font-family="Arial" font-weight="800" filter="url(#${P}s)"><rect x="170" y="76" width="44" height="62" rx="5" fill="url(#${P}w)"/><text x="175" y="90" font-size="12">7♥</text><text x="192" y="118" font-size="22" text-anchor="middle">♥</text></g>`;
    s += `<path d="M192 76 q-4 6 2 8" stroke="#ccc" stroke-width="1.5" fill="none"/>`;
    s += `<g filter="url(#${P}s)"><path d="M60 150 q22 -16 44 0 q-22 16 -44 0z" fill="url(#${P}f)"/><path d="M104 150 l12 -9 v18z" fill="#ff6b3d"/><circle cx="70" cy="147" r="2.5" fill="#1a1d29"/></g>`;
    s += `<g opacity=".7"><path d="M248 172 q14 -10 28 0 q-14 10 -28 0z" fill="#5ad1a6"/><path d="M276 172 l8 -6 v12z" fill="#5ad1a6"/></g>`;
    s += `<g fill="#bfe6ff" opacity=".7"><circle cx="150" cy="160" r="3"/><circle cx="156" cy="150" r="2"/><circle cx="152" cy="142" r="1.5"/></g>`;
    return s + `</svg>`;
  })(),
  rules: 'Har kimga karta tarqatiladi (2 kishida 7 tadan, 3 kishida 5 tadan), qolgani — «ko\'l».\n' +
    'Navbatingizda qo\'lingizdagi biror qiymatni (masalan 7) tanlab, raqibdan so\'raysiz.\n' +
    'Raqibda shu qiymatdagi kartalar bo\'lsa, hammasini sizga beradi va siz yana so\'raysiz.\n' +
    'Bo\'lmasa — "Baliq ovi!": ko\'ldan bitta karta olasiz. Agar aynan so\'ragan qiymatingiz chiqsa, yana yurasiz, aks holda navbat keyingisiga o\'tadi.\n' +
    'Bir xil qiymatdagi 4 karta yig\'ilsa — "to\'plam" bo\'lib chetga qo\'yiladi.\n' +
    'Qo\'li bo\'sh qolgan o\'yinchi ko\'ldan karta oladi. Barcha 13 to\'plam yig\'ilgach, eng ko\'p to\'plam yiqqan yutadi.\n' +
    'Boshqaruv: kartani bosing (qiymat tanlanadi), so\'ng «… so\'rash» tugmasi bilan raqibni tanlang. Pastdagi jurnalda barcha yurishlar ko\'rinadi.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.gfish{--cw:min(64px,14.5vw);display:flex;flex-direction:column;gap:10px;align-items:center;width:100%;max-width:640px;box-sizing:border-box;padding:12px 10px 14px}
.gfish .opps{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;width:100%}
.gfish .opp{display:flex;flex-direction:column;align-items:center;gap:5px;padding:6px 10px 8px;border-radius:14px;background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.08);min-width:130px;transition:all .2s}
.gfish .opp.turn{border-color:var(--p2);box-shadow:0 0 0 3px rgba(90,209,166,.25);background:rgba(90,209,166,.1)}
.gfish .opp.asked{animation:shake .4s ease}
.gfish .zl{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.72);white-space:nowrap}
.gfish .zl .n{padding:1px 7px;border-radius:999px;background:rgba(0,0,0,.4);color:#fff;letter-spacing:0}
.gfish .mini{display:flex;padding-left:calc(var(--cw)*.68);--cw:min(28px,6.5vw);min-height:calc(var(--cw)*1.42)}
.gfish .mini .pcard{margin-left:calc(var(--cw)*-.68);cursor:default}
.gfish .books{display:flex;gap:4px;flex-wrap:wrap;justify-content:center;min-height:22px}
.gfish .bk{display:inline-flex;align-items:center;justify-content:center;min-width:22px;height:22px;padding:0 5px;border-radius:6px;background:linear-gradient(180deg,#ffffff,#e4e6ef);color:#1a1d29;font-size:12px;font-weight:900;box-shadow:2px 2px 0 #b9bdd0,4px 4px 0 #8f94ab}
.gfish .bk.new{animation:pop .4s var(--ease) both;box-shadow:0 0 0 2px var(--accent),2px 2px 0 #b9bdd0}
.gfish .bk0{color:rgba(255,255,255,.4);font-size:12px}
.gfish .lake{position:relative;width:min(220px,60vw);height:86px;border-radius:50%;background:radial-gradient(ellipse at 40% 35%,#4fb3e8,#1f6fa8 55%,#134a78);box-shadow:inset 0 6px 18px rgba(0,0,0,.4),0 0 0 4px rgba(255,255,255,.06);display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:default}
.gfish .lake::before{content:"";position:absolute;inset:14px 30px;border-radius:50%;border:2px solid rgba(255,255,255,.15)}
.gfish .lake .pcard{position:absolute;--cw:26px;cursor:default;opacity:.85}
.gfish .lake b{position:relative;z-index:2;padding:3px 12px;border-radius:999px;background:rgba(6,24,48,.7);color:#fff;font-size:13px;border:1px solid rgba(255,255,255,.25)}
.gfish .lake.fish{animation:gfw .6s ease}
@keyframes gfw{40%{transform:scale(1.06);filter:brightness(1.3)}}
.gfish .me{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;padding-top:8px;border-top:1px dashed rgba(255,255,255,.15)}
.gfish .hand{display:flex;justify-content:center;padding:10px 0 2px;padding-left:calc(var(--cw)*var(--ov,0));min-height:calc(var(--cw)*1.42 + 12px)}
.gfish .hand .pcard{margin-left:calc(var(--cw)*var(--ov,0)*-1)}
.gfish .hand .pcard.sel{transform:translateY(-12px)}
.gfish .hand .pcard.new{animation:gfn .45s var(--ease) both}
@keyframes gfn{from{transform:translateY(-70px) scale(.8);opacity:0}}
.gf-ask{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;min-height:42px;align-items:center}
.gf-ask .muted{font-size:14px}
.gf-log{max-height:118px}
.gf-log div:first-child{color:var(--text)}
@media (max-width:640px){.gfs-sb{gap:5px;flex-wrap:nowrap;width:100%}.gfs-sb .score{min-width:0;flex:1;padding:6px 4px}.gfs-sb .score small{font-size:11px;white-space:nowrap}.gfs-sb .score b{font-size:20px}.gfish{padding:10px 5px 12px}.gfish .opp{min-width:0;padding:5px 7px}}
` }));
    let nOpp = 1;
    const sb = U.scoreboard(); sb.classList.add('gfs-sb');
    const wrap = U.el('div', { class: 'gfish felt' });
    root.append(U.el('div', { class: 'toolbar' }, [
      U.seg([[1, '1 raqib'], [2, '2 raqib']], 1, v => { nOpp = v; newGame(); }),
      U.el('button', { class: 'btn sm primary', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, wrap);
    const oppsEl = U.el('div', { class: 'opps' }), poolEl = U.el('div', { class: 'lake' }), logEl = U.el('div', { class: 'log gf-log' });
    const askEl = U.el('div', { class: 'gf-ask' }), handEl = U.el('div', { class: 'hand' }), meEl = U.el('div', { class: 'zl' }), meBooks = U.el('div', { class: 'books' });
    wrap.append(oppsEl, U.el('div', { class: 'zl' }, [U.icon('lu:waves', { size: 14 }), ' Ko\'l']), poolEl, U.el('div', { class: 'me' }, [handEl, meEl, meBooks]));
    root.append(askEl, logEl);
    const NAMES = ['Siz', 'Kompyuter 1', 'Kompyuter 2'];
    const R = r => U.RANKS[r];
    let lastBooks = 0, askedT = -1, fished = false;
    let N, hands, pool, books, turn, selRank, known, over, busy, logs, fresh, gen = 0, freshSet = new Set(), justBooked = null;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    function newGame() {
      gen++;
      N = nOpp + 1; lastBooks = 0; freshSet = new Set(); ctx.sound('flip');
      const d = U.shuffle(U.deck());
      const k = N === 2 ? 7 : 5;
      hands = Array.from({ length: N }, () => d.splice(0, k)); pool = d;
      books = hands.map(() => []); known = hands.map(() => new Set());
      turn = 0; selRank = null; over = false; busy = false; logs = []; fresh = null;
      for (let p = 0; p < N; p++) checkBooks(p);
      log('O\'yin boshlandi. Sizning navbatingiz.');
      startTurn();
    }
    function log(t) { logs.unshift(t); logs = logs.slice(0, 6); }
    function checkBooks(p) {
      const cnt = {}; hands[p].forEach(c => cnt[c.rank] = (cnt[c.rank] || 0) + 1);
      for (const r in cnt) if (cnt[r] === 4) {
        hands[p] = hands[p].filter(c => c.rank !== +r); books[p].push(+r); justBooked = +r; if (p === 0) ctx.toast(R(+r) + ' to\'plami yig\'ildi!');
        known.forEach(s => s.delete(+r));
        log(`${NAMES[p]} ${R(+r)} to'plamini yig'di!`);
      }
    }
    const totalBooks = () => books.reduce((a, b) => a + b.length, 0);
    function startTurn() {
      if (totalBooks() === 13 || hands.every(h => !h.length) && !pool.length) return finish();
      // empty hand: draw one, or skip if pool empty
      let guard = 0;
      while (!hands[turn].length) {
        if (pool.length) { hands[turn].push(pool.pop()); if (turn === 0) freshSet.add(hands[0][hands[0].length - 1]); log(`${NAMES[turn]} qo'li bo'sh — ko'ldan karta oldi.`); checkBooks(turn); }
        else { turn = (turn + 1) % N; if (++guard > N) return finish(); }
      }
      if (totalBooks() === 13) return finish();
      if (!targets(turn).length) {
        // nobody to ask: take from the lake (if possible) and pass
        if (!pool.length) return finish();
        hands[turn].push(pool.pop()); log(`${NAMES[turn]} so'rashga hech kim yo'q — ko'ldan oldi.`); checkBooks(turn);
        turn = (turn + 1) % N; return startTurn();
      }
      if (turn === 0) { busy = false; render(); ctx.status('Sizning navbatingiz: karta tanlang.'); }
      else { busy = true; render(); ctx.status(`${NAMES[turn]} o'ylayapti...`); later(aiTurn, 1000); }
    }
    function targets(p) { const t = []; for (let i = 0; i < N; i++) if (i !== p && hands[i].length) t.push(i); return t; }
    function ask(p, t, rank) {
      known[p].add(rank);
      const got = hands[t].filter(c => c.rank === rank);
      if (got.length) {
        hands[t] = hands[t].filter(c => c.rank !== rank); known[t].delete(rank);
        hands[p].push(...got); if (p === 0) got.forEach(g => freshSet.add(g)); ctx.sound('capture');
        log(`${NAMES[p]} → ${NAMES[t]}: "${R(rank)} bormi?" — ha, ${got.length} ta berdi.`);
        checkBooks(p);
        return again(p);
      }
      log(`${NAMES[p]} → ${NAMES[t]}: "${R(rank)} bormi?" — yo'q. Baliq ovi!`);
      if (pool.length) {
        const c = pool.pop(); hands[p].push(c); if (p === 0) freshSet.add(c); fished = true; ctx.sound('flip');
        if (c.rank === rank) { log(`${NAMES[p]} ko'ldan aynan ${R(rank)} oldi — yana yuradi!`); checkBooks(p); return again(p); }
        if (p === 0) log(`Siz ko'ldan ${U.cardLabel(c)} oldingiz.`);
        checkBooks(p);
      }
      turn = (p + 1) % N; startTurn();
    }
    function again(p) { turn = p; startTurn(); }
    function aiTurn() {
      if (over) return;
      const p = turn, h = hands[p];
      const tg = targets(p);
      if (!tg.length) { turn = (p + 1) % N; return startTurn(); }
      const cnt = {}; h.forEach(c => cnt[c.rank] = (cnt[c.rank] || 0) + 1);
      let choice = null;
      for (const r of Object.keys(cnt).map(Number)) for (const t of tg) if (known[t].has(r)) choice = choice || [t, r];
      if (!choice) {
        const ranks = Object.keys(cnt).map(Number).sort((a, b) => cnt[b] - cnt[a] || Math.random() - .5);
        choice = [U.pick(tg), Math.random() < .7 ? ranks[0] : U.pick(ranks)];
      }
      ask(p, choice[0], choice[1]);
    }
    function finish() {
      over = true; busy = true; render();
      const sc = books.map(b => b.length), m = Math.max(...sc);
      const ws = sc.map((s, i) => s === m ? i : -1).filter(i => i >= 0);
      const txt = sc.map((s, i) => `${i ? 'Komp. ' + i : 'Siz'}: ${s}`).join(', ');
      if (ws.includes(0) && ws.length === 1) { const w = (U.best('go-fish') || 0) + 1; U.best('go-fish', w); render(); ctx.toast('G\'alabalar: ' + w + ''); ctx.win(`Siz yutdingiz! (${txt})`); }
      else if (ws.includes(0)) ctx.draw(`Durang! (${txt})`);
      else ctx.lose(`${NAMES[ws[0]]} yutdi. (${txt})`);
    }
    function render() {
      const tb = totalBooks();
      if (tb > lastBooks) ctx.sound('coin'); lastBooks = tb;
      const bw = U.best('go-fish');
      sb.set(books.map((b, p) => ({ label: p ? 'Komp. ' + p : 'Siz', value: b.length, cls: ['p1', 'p2', 'p3'][p], active: !over && turn === p }))
        .concat([{ label: 'Ko\'l', value: pool.length }, { label: 'G\'alaba', value: bw || 0, cls: 'best' }]));
      const bookEls = (el, list) => { el.innerHTML = ''; if (!list.length) el.append(U.el('span', { class: 'bk0' }, 'to\'plam yo\'q')); list.forEach((r, i) => el.append(U.el('span', { class: 'bk' + (i === list.length - 1 && justBooked === r ? ' new' : '') }, R(r)))); };
      oppsEl.innerHTML = '';
      for (let p = 1; p < N; p++) {
        const mini = U.el('div', { class: 'mini' });
        if (over) hands[p].forEach(c => mini.append(U.cardEl(c, true)));
        else hands[p].slice(0, 12).forEach(() => mini.append(U.cardEl(null, false)));
        const bEl = U.el('div', { class: 'books' }); bookEls(bEl, books[p]);
        const think = turn === p && !over ? '' : '';
        oppsEl.append(U.el('div', { class: 'opp' + (turn === p && !over ? ' turn' : '') + (askedT === p ? ' asked' : '') }, [
          U.el('div', { class: 'zl' }, [U.icon('lu:bot', { size: 14 }), ' Komp. ' + p + think, U.el('span', { class: 'n' }, hands[p].length)]), mini, bEl]));
      }
      askedT = -1;
      poolEl.innerHTML = '';
      for (let i = 0; i < Math.min(7, Math.ceil(pool.length / 4)); i++) poolEl.append(U.cardEl(null, false, { style: `left:${18 + (i * 37) % 70}%;top:${12 + (i * 23) % 50}%;transform:rotate(${(i * 47) % 70 - 35}deg)` }));
      poolEl.append(U.el('b', {}, pool.length ? pool.length + ' karta' : 'bo\'sh'));
      poolEl.classList.remove('fish'); if (fished) { void poolEl.offsetWidth; poolEl.classList.add('fish'); fished = false; }
      logEl.innerHTML = ''; logs.forEach(t => logEl.append(U.el('div', { text: t })));
      askEl.innerHTML = '';
      if (over) askEl.append(U.el('button', { class: 'btn primary', onclick: newGame }, [U.icon('lu:rotate-ccw'), ' Yana o\'ynash']));
      else if (turn === 0 && !busy) {
        if (selRank == null) askEl.append(U.el('span', { class: 'muted' }, ' Qaysi qiymatni so\'raysiz? Kartani bosing.'));
        else targets(0).forEach(t => askEl.append(U.el('button', { class: 'btn primary', onclick: () => { const r = selRank; selRank = null; busy = true; askedT = t; ctx.sound('click'); ask(0, t, r); } }, [U.icon('gi:fishing-hook'), ` Komp. ${t} dan «${R(selRank)}» so'rash`])));
      } else askEl.append(U.el('span', { class: 'muted' }, 'Raqib navbati…'));
      handEl.innerHTML = '';
      const hs = hands[0].slice().sort((a, b) => a.rank - b.rank || a.suit - b.suit), n = hs.length;
      handEl.style.setProperty('--ov', n > 6 ? Math.min(.74, (n - 6.2) / (n - 1)).toFixed(3) : '-0.06');
      hs.forEach(c => {
        const e = U.cardEl(c, true, { onclick: () => { if (over || busy || turn !== 0) return; selRank = selRank === c.rank ? null : c.rank; ctx.sound('click'); render(); } });
        if (selRank === c.rank) e.classList.add('sel');
        if (freshSet.has(c)) e.classList.add('new');
        handEl.append(e);
      });
      freshSet = new Set(); justBooked = null;
      meEl.innerHTML = ''; meEl.append(U.icon('lu:user', { size: 14 }), ' Siz', U.el('span', { class: 'n' }, hands[0].length), turn === 0 && !over ? ' · navbatingiz' : '');
      bookEls(meBooks, books[0]);
    }
    newGame();
  },
});
