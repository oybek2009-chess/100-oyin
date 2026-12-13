GAMES.register({
  n: 12,
  id: 'chess',
  name: 'Shaxmat',
  cat: 'stol',
  icon: '♞',
  players: '1–2 kishi',
  desc: 'To\'liq qoidali shaxmat: kompyuterga qarshi yoki ikki kishi.',
  rules: 'Klassik shaxmat qoidalari: barcha donalarning yurishlari, rokirovka, "o\'tib ketayotganda urish" (en passant), piyodaning aylanishi.\nShoh shax ostida qolib, undan chiqa olmasa — mat (yutqazish). Yurish imkoni bo\'lmasa-yu shax bo\'lmasa — pat (durang).\nDurang yana: uch marta takrorlangan pozitsiya, 50 yurish qoidasi, mat qilish uchun yetarli dona qolmasa.\nSoddalashtirish: piyoda oxirgi qatorga yetganda avtomatik farzinga (♛) aylanadi.\nBoshqaruv: donani bosing — mumkin bo\'lgan yurishlar nuqta bilan ko\'rsatiladi, so\'ng nishon katakni bosing.\nRejim: kompyuterga qarshi (oq yoki qora bo\'lib, oson / o\'rta) yoki ikki kishi.',
  start(root, ctx) {
    const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
    const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
    const isW = p => p && p === p.toUpperCase();
    const colorOf = p => !p ? null : isW(p) ? 'w' : 'b';
    const N8 = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    const K8 = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
    const RD = [[-1, 0], [1, 0], [0, -1], [0, 1]], BD = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    const inb = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
    let st, mode = 'w', depth = 2, sel = -1, over = false, busy = false, last = null, hist = [], capW = [], capB = [];

    const modeSel = U.el('select', { onchange: e => { mode = e.target.value; reset(); } }, [
      U.el('option', { value: 'w', text: 'Kompyuter (siz oq)' }), U.el('option', { value: 'b', text: 'Kompyuter (siz qora)' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    const lvlSel = U.el('select', { onchange: e => { depth = +e.target.value; } }, [
      U.el('option', { value: '2', text: 'Oson' }), U.el('option', { value: '3', text: 'O\'rta' })]);
    root.append(U.el('div', { class: 'row' }, [modeSel, lvlSel, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const CS = 'min(11vw,58px)';
    const boardEl = U.el('div', { style: `display:grid;grid-template-columns:repeat(8,${CS});grid-auto-rows:${CS};border:4px solid #4a3418;border-radius:6px;overflow:hidden` });
    const capEl = U.el('div', { style: 'font-size:22px;min-height:30px;text-align:center;line-height:1.2' });
    root.append(boardEl, capEl);

    function attacked(b, sq, byWhite) {
      const r = sq >> 3, c = sq & 7;
      const own = p => p && isW(p) === byWhite;
      // pawns
      const pr = byWhite ? r + 1 : r - 1;
      for (const dc of [-1, 1]) if (inb(pr, c + dc)) { const p = b[pr * 8 + c + dc]; if (own(p) && p.toLowerCase() === 'p') return true; }
      for (const [dr, dc] of N8) if (inb(r + dr, c + dc)) { const p = b[(r + dr) * 8 + c + dc]; if (own(p) && p.toLowerCase() === 'n') return true; }
      for (const [dr, dc] of K8) if (inb(r + dr, c + dc)) { const p = b[(r + dr) * 8 + c + dc]; if (own(p) && p.toLowerCase() === 'k') return true; }
      for (const [dirs, kinds] of [[RD, 'rq'], [BD, 'bq']]) for (const [dr, dc] of dirs) {
        let rr = r + dr, cc = c + dc;
        while (inb(rr, cc)) { const p = b[rr * 8 + cc]; if (p) { if (own(p) && kinds.includes(p.toLowerCase())) return true; break; } rr += dr; cc += dc; }
      }
      return false;
    }
    const kingSq = (b, w) => b.indexOf(w ? 'K' : 'k');
    const inCheck = (s, side) => attacked(s.b, kingSq(s.b, side === 'w'), side !== 'w');
    function pseudo(s) {
      const b = s.b, w = s.turn === 'w', out = [];
      const add = (f, t, extra) => out.push(Object.assign({ from: f, to: t, cap: b[t] }, extra));
      for (let i = 0; i < 64; i++) {
        const p = b[i]; if (!p || isW(p) !== w) continue;
        const r = i >> 3, c = i & 7, k = p.toLowerCase();
        if (k === 'p') {
          const d = w ? -1 : 1, start = w ? 6 : 1, promoR = w ? 0 : 7;
          const r1 = r + d;
          if (inb(r1, c) && !b[r1 * 8 + c]) {
            add(i, r1 * 8 + c, r1 === promoR ? { promo: true } : {});
            if (r === start && !b[(r + 2 * d) * 8 + c]) add(i, (r + 2 * d) * 8 + c, { dbl: true });
          }
          for (const dc of [-1, 1]) {
            if (!inb(r1, c + dc)) continue;
            const t = r1 * 8 + c + dc;
            if (b[t] && isW(b[t]) !== w) add(i, t, r1 === promoR ? { promo: true } : {});
            else if (t === s.ep) out.push({ from: i, to: t, cap: w ? 'p' : 'P', ep: true });
          }
        } else if (k === 'n' || k === 'k') {
          for (const [dr, dc] of (k === 'n' ? N8 : K8)) {
            const rr = r + dr, cc = c + dc; if (!inb(rr, cc)) continue;
            const t = rr * 8 + cc; if (!b[t] || isW(b[t]) !== w) add(i, t);
          }
          if (k === 'k') {
            const home = w ? 60 : 4, R = w ? 'R' : 'r', enemyW = !w;
            if (i === home && !attacked(b, home, enemyW)) {
              if (s.castle[w ? 'K' : 'k'] && b[home + 3] === R && !b[home + 1] && !b[home + 2] && !attacked(b, home + 1, enemyW) && !attacked(b, home + 2, enemyW)) add(i, home + 2, { castle: 'K' });
              if (s.castle[w ? 'Q' : 'q'] && b[home - 4] === R && !b[home - 1] && !b[home - 2] && !b[home - 3] && !attacked(b, home - 1, enemyW) && !attacked(b, home - 2, enemyW)) add(i, home - 2, { castle: 'Q' });
            }
          }
        } else {
          const dirs = k === 'r' ? RD : k === 'b' ? BD : RD.concat(BD);
          for (const [dr, dc] of dirs) {
            let rr = r + dr, cc = c + dc;
            while (inb(rr, cc)) { const t = rr * 8 + cc; if (b[t]) { if (isW(b[t]) !== w) add(i, t); break; } add(i, t); rr += dr; cc += dc; }
          }
        }
      }
      return out;
    }
    function make(s, m) {
      const b = s.b.slice(), p = b[m.from], w = isW(p);
      b[m.to] = m.promo ? (w ? 'Q' : 'q') : p; b[m.from] = '';
      if (m.ep) b[m.to + (w ? 8 : -8)] = '';
      if (m.castle === 'K') { b[m.to - 1] = b[m.to + 1]; b[m.to + 1] = ''; }
      if (m.castle === 'Q') { b[m.to + 1] = b[m.to - 2]; b[m.to - 2] = ''; }
      const cs = Object.assign({}, s.castle);
      if (p === 'K') cs.K = cs.Q = false; if (p === 'k') cs.k = cs.q = false;
      for (const sq of [m.from, m.to]) { if (sq === 63) cs.K = false; if (sq === 56) cs.Q = false; if (sq === 7) cs.k = false; if (sq === 0) cs.q = false; }
      return { b, turn: w ? 'b' : 'w', castle: cs, ep: m.dbl ? (m.from + m.to) / 2 : -1, half: (p.toLowerCase() === 'p' || m.cap) ? 0 : s.half + 1 };
    }
    function legal(s) { return pseudo(s).filter(m => { const n = make(s, m); return !attacked(n.b, kingSq(n.b, s.turn === 'w'), s.turn !== 'w'); }); }
    const posKey = s => s.b.map(x => x || '.').join('') + s.turn + (s.castle.K ? 'K' : '') + (s.castle.Q ? 'Q' : '') + (s.castle.k ? 'k' : '') + (s.castle.q ? 'q' : '') + s.ep;
    function insufficient(b) {
      const ps = b.filter(x => x && x.toLowerCase() !== 'k');
      if (!ps.length) return true;
      return ps.length === 1 && 'nb'.includes(ps[0].toLowerCase());
    }
    function evaluate(b) { // white's perspective
      let v = 0;
      for (let i = 0; i < 64; i++) {
        const p = b[i]; if (!p) continue;
        const k = p.toLowerCase(), w = isW(p), r = i >> 3, c = i & 7;
        let x = VAL[k];
        const center = 3.5 - Math.max(Math.abs(r - 3.5), Math.abs(c - 3.5));
        if (k === 'n' || k === 'b') x += center * 8;
        else if (k === 'p') { x += (w ? 6 - r : r - 1) * 6; if (c >= 2 && c <= 5) x += center * 4; }
        else if (k === 'q') x += center * 2;
        else if (k === 'k') x += (w ? r === 7 : r === 0) ? 10 : -10;
        v += w ? x : -x;
      }
      return v;
    }
    const MATE = 100000;
    const order = ms => ms.sort((a, z) => (z.cap ? VAL[z.cap.toLowerCase()] * 10 - 1 : 0) + (z.promo ? 800 : 0) - ((a.cap ? VAL[a.cap.toLowerCase()] * 10 - 1 : 0) + (a.promo ? 800 : 0)));
    function quiesce(s, alpha, beta, qd) {
      const stand = (s.turn === 'w' ? 1 : -1) * evaluate(s.b);
      if (stand >= beta) return beta; if (stand > alpha) alpha = stand;
      if (qd === 0) return alpha;
      for (const m of order(pseudo(s).filter(x => x.cap))) {
        const n = make(s, m);
        if (attacked(n.b, kingSq(n.b, s.turn === 'w'), s.turn !== 'w')) continue;
        const v = -quiesce(n, -beta, -alpha, qd - 1);
        if (v >= beta) return beta; if (v > alpha) alpha = v;
      }
      return alpha;
    }
    function negamax(s, d, alpha, beta, ply) {
      if (d === 0) return quiesce(s, alpha, beta, 4);
      let any = false, best = -Infinity;
      for (const m of order(pseudo(s))) {
        const n = make(s, m);
        if (attacked(n.b, kingSq(n.b, s.turn === 'w'), s.turn !== 'w')) continue;
        any = true;
        const v = -negamax(n, d - 1, -beta, -alpha, ply + 1);
        if (v > best) best = v; if (v > alpha) alpha = v; if (alpha >= beta) break;
      }
      if (!any) return inCheck(s, s.turn) ? -MATE + ply : 0;
      return best;
    }
    function aiPick() {
      const ms = order(legal(st));
      let best = -Infinity; const scored = [];
      for (const m of ms) {
        const n = make(st, m);
        const a = best - 12;
        let v = -negamax(n, depth - 1, -Infinity, -a, 1);
        if (hist.includes(posKey(n))) v -= 25; // avoid repetition
        scored.push([v, m]);
        if (v > best) best = v;
      }
      const good = scored.filter(([v]) => v >= best - 12).map(x => x[1]);
      return U.pick(good.length ? good : ms);
    }

    function reset() {
      const back = 'rnbqkbnr';
      const b = Array(64).fill('');
      for (let c = 0; c < 8; c++) { b[c] = back[c]; b[8 + c] = 'p'; b[48 + c] = 'P'; b[56 + c] = back[c].toUpperCase(); }
      st = { b, turn: 'w', castle: { K: true, Q: true, k: true, q: true }, ep: -1, half: 0 };
      sel = -1; over = false; busy = false; last = null; hist = [posKey(st)]; capW = []; capB = [];
      render(); status(); maybeAI();
    }
    const aiColor = () => mode === 'w' ? 'b' : mode === 'b' ? 'w' : null;
    const nm = c => c === 'w' ? 'Oqlar' : 'Qoralar';
    function status() {
      const ms = legal(st), chk = inCheck(st, st.turn);
      if (!ms.length) {
        over = true;
        if (chk) {
          const winner = st.turn === 'w' ? 'b' : 'w';
          ctx.status('Mat! ' + (aiColor() ? (winner === aiColor() ? 'Yutqazdingiz' : 'Siz yutdingiz! 🎉') : nm(winner) + ' yutdi! 🎉'));
        } else ctx.status('Pat — durang!');
        return;
      }
      if (st.half >= 100) { over = true; ctx.status('Durang! (50 yurish qoidasi)'); return; }
      if (insufficient(st.b)) { over = true; ctx.status('Durang! (mat qilish uchun dona yetarli emas)'); return; }
      if (hist.filter(k => k === hist[hist.length - 1]).length >= 3) { over = true; ctx.status('Durang! (pozitsiya uch marta takrorlandi)'); return; }
      const ch = chk ? 'Shax! ' : '';
      if (aiColor() === st.turn) ctx.status(ch + 'Kompyuter o\'ylayapti…');
      else ctx.status(ch + (aiColor() ? 'Sizning navbatingiz' : 'Navbat: ' + nm(st.turn)));
    }
    function doMove(m) {
      if (m.cap) (isW(m.cap) ? capW : capB).push(m.cap);
      st = make(st, m); last = m; sel = -1; hist.push(posKey(st));
      render(); status(); maybeAI();
    }
    function maybeAI() {
      if (over || aiColor() !== st.turn) return;
      busy = true;
      ctx.after(() => { const m = aiPick(); busy = false; doMove(m); }, 300);
    }
    function click(i) {
      if (over || busy || aiColor() === st.turn) return;
      const p = st.b[i];
      if (sel >= 0) {
        const m = legal(st).find(x => x.from === sel && x.to === i);
        if (m) return doMove(m);
      }
      if (p && colorOf(p) === st.turn && legal(st).some(x => x.from === i)) sel = i === sel ? -1 : i;
      else sel = -1;
      render();
    }
    function render() {
      boardEl.innerHTML = '';
      const flip = mode === 'b';
      const targets = sel >= 0 ? legal(st).filter(m => m.from === sel).map(m => m.to) : [];
      const chkSq = inCheck(st, st.turn) ? kingSq(st.b, st.turn === 'w') : -1;
      for (let k = 0; k < 64; k++) {
        const i = flip ? 63 - k : k, r = i >> 3, c = i & 7, p = st.b[i];
        const dark = (r + c) % 2 === 1;
        let bg = dark ? '#b07d4f' : '#ecd5b0';
        if (last && (i === last.from || i === last.to)) bg = dark ? '#c9a23a' : '#f2dc7a';
        if (i === sel) bg = '#7fc8a9';
        if (i === chkSq) bg = '#e0584f';
        const cell = U.el('div', { style: `position:relative;background:${bg};display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:min(8.4vw,44px);line-height:1`, onclick: () => click(i) });
        if (p) cell.append(U.el('span', { style: isW(p) ? 'color:#fff;text-shadow:0 0 2px #000,0 0 2px #000,0 1px 3px #000' : 'color:#151515;text-shadow:0 0 2px #fff8', text: GLYPH[p.toLowerCase()] + '︎' }));
        if (targets.includes(i)) cell.append(U.el('span', { style: p ? 'position:absolute;inset:3px;border:4px solid rgba(30,120,90,.75);border-radius:50%' : 'position:absolute;width:28%;height:28%;border-radius:50%;background:rgba(30,120,90,.7)' }));
        if (k % 8 === 0) cell.append(U.el('span', { style: `position:absolute;left:2px;top:1px;font-size:10px;color:${dark ? '#ecd5b0' : '#8a5f38'}`, text: 8 - r }));
        if (k >= 56) cell.append(U.el('span', { style: `position:absolute;right:3px;bottom:1px;font-size:10px;color:${dark ? '#ecd5b0' : '#8a5f38'}`, text: 'abcdefgh'[c] }));
        boardEl.append(cell);
      }
      const sum = a => a.reduce((x, p) => x + VAL[p.toLowerCase()], 0) / 100;
      capEl.innerHTML = '';
      capEl.append(U.el('div', { style: 'color:#111;text-shadow:0 0 2px #fff,0 0 1px #fff', text: capB.map(p => GLYPH[p] + '︎').join('') + (capB.length ? `  (+${sum(capB)})` : '') }),
        U.el('div', { style: 'color:#fff', text: capW.map(p => GLYPH[p.toLowerCase()] + '︎').join('') + (capW.length ? `  (+${sum(capW)})` : '') }));
    }
    reset();
  },
});
