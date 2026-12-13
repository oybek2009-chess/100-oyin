// Baliq ovi — Go Fish vs 1–2 computer players
GAMES.register({
  n: 51, id: 'go-fish', name: 'Baliq ovi', cat: 'karta', icon: '🎣', players: '2–3 kishi',
  desc: 'Raqiblardan kerakli kartani so\'rang va 4 talik to\'plamlar yig\'ing.',
  rules: 'Har kimga karta tarqatiladi (2 kishida 7 tadan, 3 kishida 5 tadan), qolgani — "ko\'l".\n' +
    'Navbatingizda qo\'lingizdagi biror qiymatni (masalan 7) tanlab, raqibdan so\'raysiz.\n' +
    'Raqibda shu qiymatdagi kartalar bo\'lsa, hammasini sizga beradi va siz yana so\'raysiz.\n' +
    'Bo\'lmasa — "Baliq ovi!": ko\'ldan bitta karta olasiz. Agar aynan so\'ragan qiymatingiz chiqsa, yana yurasiz, aks holda navbat keyingisiga o\'tadi.\n' +
    'Bir xil qiymatdagi 4 karta yig\'ilsa — "to\'plam" bo\'lib chetga qo\'yiladi.\n' +
    'Qo\'li bo\'sh qolgan o\'yinchi ko\'ldan karta oladi. Barcha 13 to\'plam yig\'ilgach, eng ko\'p to\'plam yiqqan yutadi.\n' +
    'Boshqaruv: kartani bosing (qiymat tanlanadi), so\'ng kimdan so\'rashni tanlang.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.gfish{--cw:min(60px,calc((100vw - 50px)/7));display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:600px}
.gfish .pcard{width:var(--cw);height:calc(var(--cw)*1.4375);font-size:calc(var(--cw)*.27);padding:calc(var(--cw)*.05) calc(var(--cw)*.08);transition:transform .15s}
.gfish .pcard span:nth-child(2){font-size:calc(var(--cw)*.42)!important}
.gfish .opp{display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 12px;border-radius:10px;background:var(--panel);min-width:140px}
.gfish .opp.turn{outline:2px solid var(--accent)}
.gfish .mini{display:flex;padding-left:14px}
.gfish .mini .pcard{--cw:24px;margin-left:-14px;cursor:default}
.gfish .books{font-size:13px;color:var(--accent2)}
.gfish .hand{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}
.gfish .log{font-size:13px;color:var(--muted);text-align:center;min-height:60px;max-width:460px}
.gfish .log div:first-child{color:var(--text)}
.gfish .pcard.deal{animation:gfd .35s ease-out}
@keyframes gfd{from{transform:translateY(-18px);opacity:0}}
` }));
    const wrap = U.el('div', { class: 'gfish' });
    const nSel = U.el('select', { onchange: newGame }, [U.el('option', { value: 1, text: '1 ta raqib' }), U.el('option', { value: 2, text: '2 ta raqib' })]);
    root.append(U.el('div', { class: 'row' }, [nSel, U.el('button', { class: 'btn primary', onclick: newGame }, 'Yangi o\'yin')]), wrap);
    const oppsEl = U.el('div', { class: 'row' }), poolEl = U.el('div', { class: 'muted' }), logEl = U.el('div', { class: 'log' });
    const askEl = U.el('div', { class: 'row' }), handEl = U.el('div', { class: 'hand' }), meEl = U.el('div', { class: 'books' });
    wrap.append(oppsEl, poolEl, logEl, askEl, handEl, meEl);
    const NAMES = ['Siz', 'Kompyuter 1', 'Kompyuter 2'];
    const R = r => U.RANKS[r];

    let N, hands, pool, books, turn, selRank, known, over, busy, logs, fresh, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    function newGame() {
      gen++;
      N = +nSel.value + 1;
      const d = U.shuffle(U.deck());
      const k = N === 2 ? 7 : 5;
      hands = Array.from({ length: N }, () => d.splice(0, k)); pool = d;
      books = hands.map(() => []); known = hands.map(() => new Set());
      turn = 0; selRank = null; over = false; busy = false; logs = []; fresh = null;
      for (let p = 0; p < N; p++) checkBooks(p);
      log('O\'yin boshlandi. Sizning navbatingiz.');
      startTurn();
    }
    function log(t) { logs.unshift(t); logs = logs.slice(0, 4); }
    function checkBooks(p) {
      const cnt = {}; hands[p].forEach(c => cnt[c.rank] = (cnt[c.rank] || 0) + 1);
      for (const r in cnt) if (cnt[r] === 4) {
        hands[p] = hands[p].filter(c => c.rank !== +r); books[p].push(+r);
        known.forEach(s => s.delete(+r));
        log(`${NAMES[p]} ${R(+r)} to'plamini yig'di! 📚`);
      }
    }
    const totalBooks = () => books.reduce((a, b) => a + b.length, 0);
    function startTurn() {
      if (totalBooks() === 13 || hands.every(h => !h.length) && !pool.length) return finish();
      // empty hand: draw one, or skip if pool empty
      let guard = 0;
      while (!hands[turn].length) {
        if (pool.length) { hands[turn].push(pool.pop()); if (turn === 0) fresh = hands[0][hands[0].length - 1]; log(`${NAMES[turn]} qo'li bo'sh — ko'ldan karta oldi.`); checkBooks(turn); }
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
        hands[p].push(...got); if (p === 0) fresh = got[0];
        log(`${NAMES[p]} → ${NAMES[t]}: "${R(rank)} bormi?" — ha, ${got.length} ta berdi.`);
        checkBooks(p);
        return again(p);
      }
      log(`${NAMES[p]} → ${NAMES[t]}: "${R(rank)} bormi?" — yo'q. Baliq ovi! 🎣`);
      if (pool.length) {
        const c = pool.pop(); hands[p].push(c); if (p === 0) fresh = c;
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
      const txt = sc.map((s, i) => `${NAMES[i]}: ${s}`).join(', ');
      if (ws.includes(0) && ws.length === 1) { const w = (U.best('go-fish') || 0) + 1; U.best('go-fish', w); ctx.status(`Siz yutdingiz! 🎉 (${txt})`); }
      else if (ws.includes(0)) ctx.status(`Durang! (${txt})`);
      else ctx.status(`Yutqazdingiz. ${NAMES[ws[0]]} yutdi (${txt})`);
    }
    function render() {
      oppsEl.innerHTML = '';
      for (let p = 1; p < N; p++) {
        const mini = U.el('div', { class: 'mini' });
        hands[p].forEach(() => mini.append(U.cardEl(null, false)));
        oppsEl.append(U.el('div', { class: 'opp' + (turn === p && !over ? ' turn' : '') }, [
          U.el('b', { text: NAMES[p] }), U.el('span', { class: 'muted', style: 'font-size:13px', text: `${hands[p].length} karta` }), mini,
          U.el('div', { class: 'books', text: books[p].length ? '📚 ' + books[p].map(R).join(' ') : '📚 —' })]));
      }
      poolEl.textContent = `🌊 Ko'lda: ${pool.length} karta`;
      logEl.innerHTML = ''; logs.forEach(t => logEl.append(U.el('div', { text: t })));
      askEl.innerHTML = '';
      if (!over && turn === 0 && !busy) {
        if (selRank == null) askEl.append(U.el('span', { class: 'muted', text: 'Qaysi qiymatni so\'raysiz? Kartani bosing.' }));
        else targets(0).forEach(t => askEl.append(U.el('button', { class: 'btn primary', onclick: () => { const r = selRank; selRank = null; busy = true; ask(0, t, r); } }, `${NAMES[t]}dan ${R(selRank)} so'rash`)));
      }
      handEl.innerHTML = '';
      hands[0].slice().sort((a, b) => a.rank - b.rank || a.suit - b.suit).forEach(c => {
        const e = U.cardEl(c, true, { onclick: () => { if (over || busy || turn !== 0) return; selRank = selRank === c.rank ? null : c.rank; render(); } });
        if (selRank === c.rank) e.classList.add('sel');
        if (c === fresh) e.classList.add('deal');
        handEl.append(e);
      });
      fresh = null;
      meEl.textContent = '📚 Sizning to\'plamlaringiz: ' + (books[0].length ? books[0].map(R).join(' ') : '—');
    }
    newGame();
  },
});
