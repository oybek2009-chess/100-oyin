GAMES.register({
  n: 9,
  id: 'mill',
  name: 'Tegirmon',
  cat: 'stol',
  icon: '⭕',
  players: '1–2 kishi',
  desc: 'To\'qqiz tosh: tegirmon yasab, raqib toshlarini oling.',
  rules: 'Har bir o\'yinchida 9 ta tosh. Oqlar birinchi yuradi.\n1) Qo\'yish: navbat bilan toshlarni bo\'sh nuqtalarga qo\'yasiz.\n2) Yurish: barcha toshlar qo\'yilgach, o\'z toshingizni chiziq bo\'ylab qo\'shni bo\'sh nuqtaga surasiz.\n3) Uchish: faqat 3 ta toshingiz qolsa, istalgan bo\'sh nuqtaga o\'tkaza olasiz.\nBir chiziqda 3 ta o\'z toshingizni tizsangiz (tegirmon) — raqibning bitta toshini olasiz (iloji bo\'lsa, tegirmonda turmagan toshni).\nRaqibda 2 ta tosh qolsa yoki u yura olmasa — siz yutasiz. 200 yurishdan keyin — durang.\nBoshqaruv: nuqtani bosing; surishda avval toshni, keyin yashil nuqtani tanlang; olishda qizil halqali toshni bosing.',
  start(root, ctx) {
    const PTS = [[0, 0], [3, 0], [6, 0], [1, 1], [3, 1], [5, 1], [2, 2], [3, 2], [4, 2], [0, 3], [1, 3], [2, 3], [4, 3], [5, 3], [6, 3], [2, 4], [3, 4], [4, 4], [1, 5], [3, 5], [5, 5], [0, 6], [3, 6], [6, 6]];
    const MILLS = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9, 10, 11], [12, 13, 14], [15, 16, 17], [18, 19, 20], [21, 22, 23], [0, 9, 21], [3, 10, 18], [6, 11, 15], [1, 4, 7], [16, 19, 22], [8, 12, 17], [5, 13, 20], [2, 14, 23]];
    const ADJ = PTS.map(() => []);
    for (const [a, b, c] of MILLS) { ADJ[a].push(b); ADJ[b].push(a, c); ADJ[c].push(b); }
    const U0 = 60, M = 30, W = M * 2 + U0 * 6;
    let lastFrom = -1, removedAt = -1, pos, hand, turn, over, vsAI = true, sel = -1, removing = false, plies = 0, busy = false, last = [];

    const mode = U.el('select', { onchange: e => { vsAI = e.target.value === 'ai'; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    root.append(U.el('div', { class: 'row' }, [mode, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const { canvas, ctx: g } = U.canvas(root, W, W);
    const info = U.el('div', { class: 'muted', style: 'font-size:14px' }); root.append(info);

    const onBoard = (s, p) => s.filter(v => v === p).length;
    const inMill = (s, i) => MILLS.some(m => m.includes(i) && m.every(k => s[k] === s[i]));
    const formsMill = (s, i, p) => MILLS.some(m => m.includes(i) && m.every(k => k === i || s[k] === p));
    function removable(s, p) { // pieces of p that may be removed
      const all = []; for (let i = 0; i < 24; i++) if (s[i] === p) all.push(i);
      const free = all.filter(i => !inMill(s, i));
      return free.length ? free : all;
    }
    const phase = (s, h, p) => h[p] > 0 ? 'place' : onBoard(s, p) <= 3 ? 'fly' : 'move';
    function moves(s, h, p) { // [{f,t}] f=-1 for placement
      const ph = phase(s, h, p), out = [];
      if (ph === 'place') { for (let i = 0; i < 24; i++) if (!s[i]) out.push({ f: -1, t: i }); return out; }
      for (let i = 0; i < 24; i++) if (s[i] === p) {
        const ts = ph === 'fly' ? PTS.map((_, k) => k).filter(k => !s[k]) : ADJ[i].filter(k => !s[k]);
        for (const t of ts) out.push({ f: i, t });
      }
      return out;
    }
    function apply(s, m, p) { const n = s.slice(); if (m.f >= 0) n[m.f] = 0; n[m.t] = p; return n; }
    const lifted = (s, f) => { if (f < 0) return s; const q = s.slice(); q[f] = 0; return q; };
    function threats(s, h, p) { let c = 0; for (const m of moves(s, h, p)) if (formsMill(lifted(s, m.f), m.t, p)) c++; return c; }
    function aiChoose(p) {
      const o = 3 - p, ms = moves(pos, hand, p);
      const h2 = hand.slice(); if (h2[p] > 0) h2[p]--;
      let best = -Infinity, pick = ms[0];
      for (const m of ms) {
        const n = apply(pos, m, p);
        let v = Math.random() * 3;
        if (formsMill(lifted(pos, m.f), m.t, p)) v += 100;
        // block: opponent could have completed a mill on this point
        if (formsMill(pos, m.t, o)) v += 45;
        v -= threats(n, h2, o) * 35;
        for (const ml of MILLS) { const own = ml.filter(k => n[k] === p).length, emp = ml.filter(k => !n[k]).length; if (own === 2 && emp === 1) v += 8; }
        v += ADJ[m.t].filter(k => !n[k]).length * 1.5;
        if (moves(n, h2, o).length === 0 && h2[o] === 0) v += 500;
        if (v > best) { best = v; pick = m; }
      }
      return pick;
    }
    function aiRemove(p) {
      const o = 3 - p; let best = -Infinity, pick = -1;
      for (const i of removable(pos, o)) {
        let v = Math.random() * 2;
        for (const ml of MILLS) if (ml.includes(i)) { const c = ml.filter(k => pos[k] === o).length, e = ml.filter(k => !pos[k]).length; if (c === 2 && e === 1) v += 30; }
        v += ADJ[i].filter(k => !pos[k]).length * 2;
        if (v > best) { best = v; pick = i; }
      }
      return pick;
    }

    function reset() { pos = Array(24).fill(0); hand = [0, 9, 9]; turn = 1; over = false; sel = -1; removing = false; plies = 0; busy = false; last = []; lastFrom = -1; removedAt = -1; draw(); upd(); }
    const nm = p => vsAI ? (p === 1 ? 'Siz' : 'Kompyuter') : (p === 1 ? 'Oqlar' : 'Qoralar');
    function upd() {
      info.textContent = `Qo'lda: oq ${hand[1]}, qora ${hand[2]} · Taxtada: oq ${onBoard(pos, 1)}, qora ${onBoard(pos, 2)}`;
      if (over) return;
      const ph = phase(pos, hand, turn);
      const what = removing ? 'raqib toshini oling' : ph === 'place' ? 'tosh qo\'ying' : ph === 'fly' ? 'uching (istalgan joyga)' : 'tosh suring';
      if (vsAI && turn === 2) ctx.status('Kompyuter o\'ylayapti…');
      else ctx.status((vsAI ? 'Sizning navbatingiz' : 'Navbat: ' + nm(turn)) + ' — ' + what);
    }
    function endWith(winner, why) {
      over = true; draw(); upd();
      ctx.status((vsAI ? (winner === 1 ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz') : nm(winner) + ' yutdi! 🎉') + ' ' + why);
    }
    function doMove(m) {
      const mill = formsMill(lifted(pos, m.f), m.t, turn);
      if (m.f < 0) hand[turn]--;
      pos = apply(pos, m, turn); last = [m.t]; lastFrom = m.f; removedAt = -1; sel = -1; plies++;
      if (mill && onBoard(pos, 3 - turn) > 0) {
        removing = true; draw(); upd();
        if (vsAI && turn === 2) { busy = true; ctx.after(() => { busy = false; doRemove(aiRemove(2)); }, 600); }
        return;
      }
      nextTurn();
    }
    function doRemove(i) {
      pos[i] = 0; removing = false; removedAt = i;
      nextTurn();
    }
    function nextTurn() {
      const o = 3 - turn;
      if (hand[o] === 0 && onBoard(pos, o) < 3) return endWith(turn, '(raqibda 2 ta tosh qoldi)');
      turn = o;
      if (!moves(pos, hand, turn).length) return endWith(3 - turn, '(raqib yura olmaydi)');
      if (plies >= 200) { over = true; draw(); ctx.status('Durang! (200 yurish)'); return; }
      draw(); upd();
      if (vsAI && turn === 2) { busy = true; ctx.after(() => { busy = false; doMove(aiChoose(2)); }, 550); }
    }
    function hit(e) {
      const p = U.pos(canvas, e, W, W);
      for (let i = 0; i < 24; i++) { const [x, y] = PTS[i]; if (Math.hypot(p.x - (M + x * U0), p.y - (M + y * U0)) < 26) return i; }
      return -1;
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || (vsAI && turn === 2)) return;
      const i = hit(e); if (i < 0) return;
      if (removing) { if (removable(pos, 3 - turn).includes(i)) doRemove(i); return; }
      const ms = moves(pos, hand, turn);
      if (phase(pos, hand, turn) === 'place') { if (!pos[i]) doMove({ f: -1, t: i }); return; }
      if (pos[i] === turn) { sel = ms.some(m => m.f === i) ? i : -1; draw(); return; }
      if (sel >= 0 && ms.some(m => m.f === sel && m.t === i)) doMove({ f: sel, t: i });
    });
    function draw() {
      g.fillStyle = '#d9b77e'; g.fillRect(0, 0, W, W);
      g.strokeStyle = '#4a3418'; g.lineWidth = 4;
      for (const [a, , c] of MILLS) { g.beginPath(); g.moveTo(M + PTS[a][0] * U0, M + PTS[a][1] * U0); g.lineTo(M + PTS[c][0] * U0, M + PTS[c][1] * U0); g.stroke(); }
      const ms = sel >= 0 ? moves(pos, hand, turn).filter(m => m.f === sel).map(m => m.t) : [];
      const rem = removing && !(vsAI && turn === 2) ? removable(pos, 3 - turn) : [];
      for (let i = 0; i < 24; i++) {
        const x = M + PTS[i][0] * U0, y = M + PTS[i][1] * U0;
        if (!pos[i]) {
          g.fillStyle = '#4a3418'; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
          if (ms.includes(i)) { g.fillStyle = '#5ad1a6'; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); }
          continue;
        }
        if (last.includes(i)) { g.fillStyle = 'rgba(255,181,71,.6)'; g.beginPath(); g.arc(x, y, 26, 0, 7); g.fill(); }
        g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.arc(x + 2, y + 3, 21, 0, 7); g.fill();
        g.fillStyle = pos[i] === 1 ? '#f5f1e6' : '#222'; g.beginPath(); g.arc(x, y, 21, 0, 7); g.fill();
        g.strokeStyle = pos[i] === 1 ? '#a99c80' : '#555'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 14, 0, 7); g.stroke();
        if (i === sel) { g.strokeStyle = '#ffb547'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 24, 0, 7); g.stroke(); }
        if (rem.includes(i)) { g.strokeStyle = '#ff6b6b'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 24, 0, 7); g.stroke(); }
      }
      // last removed marker
      for (const [i, col] of [[lastFrom, 'rgba(255,181,71,.8)'], [removedAt, 'rgba(255,107,107,.9)']]) if (i >= 0 && !pos[i] && !ms.includes(i)) { const x = M + PTS[i][0] * U0, y = M + PTS[i][1] * U0; g.strokeStyle = col; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 13, 0, 7); g.stroke(); }
    }
    reset();
  },
});
