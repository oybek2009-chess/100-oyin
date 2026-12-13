GAMES.register({
  n: 13,
  id: 'ludo',
  name: 'Ludo',
  cat: 'stol',
  icon: '🎲',
  players: '1–4 kishi',
  desc: 'To\'rt rang, zar va poyga: hamma toshlarni uyga birinchi olib keling.',
  rules: 'Har bir rangda 4 ta tosh. Navbat bilan zar tashlanadi.\nToshni bazadan chiqarish uchun 6 tushishi kerak — tosh o\'z boshlang\'ich katagiga chiqadi.\nToshlar soat yo\'nalishida aylana bo\'ylab yuradi, to\'liq aylanib o\'z rangidagi uy yo\'lagiga kiradi va markazga yetadi (markazga aniq son bilan kirish kerak).\nRaqib toshi turgan katakka tushsangiz, uni bazaga qaytarasiz. Yulduzcha ★ va boshlang\'ich kataklar xavfsiz — u yerda urilmaydi. Uy yo\'lagi ham xavfsiz.\n6 tushsa — yana bir marta zar tashlaysiz.\nBarcha 4 toshini markazga birinchi olib kelgan yutadi.\nSoddalashtirish: "to\'siq" (ikki tosh bilan yo\'l to\'sish) qoidasi yo\'q, ketma-ket uchta 6 cheklovi yo\'q.\nBoshqaruv: "Zar tashlash" tugmasini yoki zarni bosing, so\'ng yoritilgan toshni bosing. Siz — qizil.',
  start(root, ctx) {
    const CELL = 32, W = CELL * 15;
    const COLORS = ['#ff5a5a', '#38c172', '#ffd23f', '#4da3ff'];
    const NAMES = ['Qizil', 'Yashil', 'Sariq', 'Ko\'k'];
    const PATH = [];
    for (let c = 1; c <= 5; c++) PATH.push([6, c]);
    for (let r = 5; r >= 0; r--) PATH.push([r, 6]);
    PATH.push([0, 7]);
    for (let r = 0; r <= 5; r++) PATH.push([r, 8]);
    for (let c = 9; c <= 14; c++) PATH.push([6, c]);
    PATH.push([7, 14]);
    for (let c = 14; c >= 9; c--) PATH.push([8, c]);
    for (let r = 9; r <= 14; r++) PATH.push([r, 8]);
    PATH.push([14, 7]);
    for (let r = 14; r >= 9; r--) PATH.push([r, 6]);
    for (let c = 5; c >= 0; c--) PATH.push([8, c]);
    PATH.push([7, 0]); PATH.push([6, 0]);
    const START = [0, 13, 26, 39];
    const SAFE = new Set([0, 13, 26, 39, 8, 21, 34, 47]);
    const HOME = [
      [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5]],
      [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7]],
      [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9]],
      [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7]]];
    const BASE = [[0, 0], [0, 9], [9, 9], [9, 0]];
    const FIN = 56;
    let tok, players, human, turn, roll, phase, over, busy, msg, anim = null, winner = -1;

    const modeSel = U.el('select', { onchange: () => reset() }, [
      U.el('option', { value: 'ai3', text: 'Siz + 3 kompyuter' }), U.el('option', { value: 'ai1', text: 'Siz + 1 kompyuter' }),
      U.el('option', { value: 'p2', text: '2 kishi' }), U.el('option', { value: 'p4', text: '4 kishi' })]);
    const dieBox = U.el('div', { class: 'die', style: 'cursor:pointer', onclick: () => humanRoll() }, '🎲');
    const rollBtn = U.el('button', { class: 'btn primary', onclick: () => humanRoll() }, 'Zar tashlash');
    root.append(U.el('div', { class: 'row' }, [modeSel, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    root.append(U.el('div', { class: 'row' }, [dieBox, rollBtn]));
    const { canvas, ctx: g } = U.canvas(root, W, W);

    const absOf = (c, p) => (START[c] + p) % 52;
    function cellOf(c, k) {
      const p = tok[c][k];
      if (p < 0) { const [br, bc] = BASE[c]; return [br + 2 + (k >> 1) * 2, bc + 2 + (k & 1) * 2]; }
      if (p >= FIN) return null;
      if (p > 50) { const [r, cc] = HOME[c][p - 51]; return [r + 0.5, cc + 0.5]; }
      const [r, cc] = PATH[absOf(c, p)]; return [r + 0.5, cc + 0.5];
    }
    function movable(c, d) {
      const out = [];
      for (let k = 0; k < 4; k++) {
        const p = tok[c][k];
        if (p < 0) { if (d === 6) out.push(k); }
        else if (p < FIN && p + d <= FIN) out.push(k);
      }
      return out;
    }
    function threatened(c, p) {
      if (p < 0 || p > 50) return false;
      const a = absOf(c, p); if (SAFE.has(a)) return false;
      for (const o of players) if (o !== c) for (const q of tok[o]) {
        if (q < 0 || q > 50) continue;
        const d = (a - absOf(o, q) + 52) % 52;
        if (d >= 1 && d <= 6 && q + d <= 50) return true;
      }
      return false;
    }
    function captureAt(c, p) {
      if (p < 0 || p > 50) return [];
      const a = absOf(c, p); if (SAFE.has(a)) return [];
      const out = [];
      for (const o of players) if (o !== c) tok[o].forEach((q, k) => { if (q >= 0 && q <= 50 && absOf(o, q) === a) out.push([o, k]); });
      return out;
    }
    function aiChoose(c, d, ms) {
      let best = -Infinity, pick = ms[0];
      for (const k of ms) {
        const p = tok[c][k], np = p < 0 ? 0 : p + d;
        let v = Math.random() * 2 + np / 10;
        if (p < 0) v += 35;
        if (captureAt(c, np).length) v += 60;
        if (np === FIN) v += 40;
        if (p <= 50 && np > 50) v += 22;
        if (np <= 50 && SAFE.has(absOf(c, np))) v += 12;
        const was = threatened(c, p);
        const saved = tok[c][k]; tok[c][k] = np; const now = threatened(c, np); tok[c][k] = saved;
        if (was && !now) v += 25;
        if (now) v -= 30;
        if (v > best) { best = v; pick = k; }
      }
      return pick;
    }
    function reset() {
      const m = modeSel.value;
      players = m === 'ai1' || m === 'p2' ? [0, 2] : [0, 1, 2, 3];
      human = m === 'ai3' || m === 'ai1' ? [0] : players.slice();
      tok = [0, 1, 2, 3].map(() => [-1, -1, -1, -1]);
      turn = 0; roll = 0; phase = 'roll'; over = false; busy = false; msg = ''; anim = null; winner = -1;
      dieBox.textContent = '🎲';
      draw(); upd(); maybeAI();
    }
    const isHuman = c => human.includes(c);
    const who = c => human.length === 1 ? (c === 0 ? 'Siz' : NAMES[c] + ' (kompyuter)') : NAMES[c];
    function upd() {
      rollBtn.disabled = over || busy || phase !== 'roll' || !isHuman(turn);
      rollBtn.style.opacity = rollBtn.disabled ? '.5' : '1';
      dieBox.style.outline = `3px solid ${COLORS[turn]}`;
      if (over) {
        ctx.status(human.length === 1 ? (winner === 0 ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz — ' + NAMES[winner] + ' birinchi bo\'ldi') : NAMES[winner] + ' yutdi! 🎉');
        return;
      }
      const t = isHuman(turn) ? (phase === 'roll' ? 'zar tashlang' : 'toshni tanlang') : 'o\'ynayapti…';
      ctx.status((msg ? msg + ' · ' : '') + (human.length === 1 && turn === 0 ? 'Sizning navbatingiz — ' + t : NAMES[turn] + ': ' + t));
    }
    function doRoll() {
      roll = U.randInt(1, 6);
      dieBox.textContent = U.DIE[roll];
      const ms = movable(turn, roll);
      if (!ms.length) {
        msg = who(turn) + ': ' + roll + ' — yurish yo\'q';
        phase = 'wait'; busy = true; draw(); upd();
        ctx.after(() => { busy = false; nextTurn(false); }, 800);
        return;
      }
      phase = 'move'; msg = '';
      if (!isHuman(turn)) { busy = true; draw(); upd(); ctx.after(() => { busy = false; moveTok(aiChoose(turn, roll, ms)); }, 600); return; }
      draw(); upd();
    }
    function humanRoll() { if (over || busy || phase !== 'roll' || !isHuman(turn)) return; doRoll(); }
    function moveTok(k) {
      const c = turn, p = tok[c][k];
      phase = 'anim'; busy = true; upd();
      if (p < 0) { tok[c][k] = 0; return land(c, k); }
      let steps = roll;
      const step = () => {
        tok[c][k]++; steps--; draw();
        if (steps > 0) ctx.after(step, 140); else land(c, k);
      };
      ctx.after(step, 60);
    }
    function land(c, k) {
      const caps = captureAt(c, tok[c][k]);
      for (const [o, q] of caps) tok[o][q] = -1;
      msg = caps.length ? who(c) + ' ' + caps.map(([o]) => NAMES[o].toLowerCase()).join(', ') + ' toshini urdi!' : '';
      busy = false;
      if (tok[c].every(p => p === FIN)) { over = true; winner = c; draw(); upd(); return; }
      nextTurn(roll === 6);
    }
    function nextTurn(again) {
      if (!again) { const i = players.indexOf(turn); turn = players[(i + 1) % players.length]; }
      else msg = (msg ? msg + ' ' : '') + who(turn) + ' yana tashlaydi (6)';
      phase = 'roll'; draw(); upd(); maybeAI();
    }
    function maybeAI() {
      if (over || isHuman(turn)) return;
      busy = true; upd();
      ctx.after(() => { busy = false; doRoll(); }, 650);
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || !isHuman(turn)) return;
      if (phase === 'roll') return humanRoll();
      if (phase !== 'move') return;
      const pt = U.pos(canvas, e, W, W);
      const ms = movable(turn, roll);
      let best = 0.7, pick = -1;
      for (const k of ms) { const cc = cellOf(turn, k); if (!cc) continue; const d = Math.hypot(pt.x / CELL - cc[1], pt.y / CELL - cc[0]); if (d < best) { best = d; pick = k; } }
      if (pick >= 0) moveTok(pick);
    });

    function rect(r, c, col) { g.fillStyle = col; g.fillRect(c * CELL + 1, r * CELL + 1, CELL - 2, CELL - 2); }
    function draw() {
      g.fillStyle = '#121528'; g.fillRect(0, 0, W, W);
      BASE.forEach(([br, bc], c) => {
        g.fillStyle = COLORS[c]; g.globalAlpha = players.includes(c) ? 0.85 : 0.25; g.fillRect(bc * CELL + 2, br * CELL + 2, CELL * 6 - 4, CELL * 6 - 4); g.globalAlpha = 1;
        g.fillStyle = '#181c2f'; g.fillRect(bc * CELL + CELL * 0.8, br * CELL + CELL * 0.8, CELL * 4.4, CELL * 4.4);
        for (let k = 0; k < 4; k++) { g.strokeStyle = COLORS[c]; g.lineWidth = 2; g.beginPath(); g.arc((bc + 2 + (k & 1) * 2) * CELL, (br + 2 + (k >> 1) * 2) * CELL, CELL * 0.45, 0, 7); g.stroke(); }
      });
      PATH.forEach(([r, c], i) => {
        const si = START.indexOf(i);
        rect(r, c, si >= 0 ? COLORS[si] : '#e9ebf5');
        if (SAFE.has(i)) { g.fillStyle = si >= 0 ? '#fff' : '#9aa0c3'; g.font = '18px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('★', c * CELL + CELL / 2, r * CELL + CELL / 2 + 1); }
      });
      HOME.forEach((h, c) => h.forEach(([r, cc]) => rect(r, cc, COLORS[c])));
      // center
      const m = 7.5 * CELL, a = 6 * CELL, z = 9 * CELL;
      const tri = (pts, col) => { g.fillStyle = col; g.beginPath(); g.moveTo(pts[0], pts[1]); g.lineTo(pts[2], pts[3]); g.lineTo(m, m); g.fill(); };
      tri([a, a, a, z], COLORS[0]); tri([a, a, z, a], COLORS[1]); tri([z, a, z, z], COLORS[2]); tri([a, z, z, z], COLORS[3]);
      // finished counts
      g.font = 'bold 14px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
      [[6.6, 7.5], [7.5, 6.6], [8.4, 7.5], [7.5, 8.4]].forEach(([x, y], c) => { const f = tok[c].filter(p => p === FIN).length; if (f) { g.fillStyle = '#111'; g.fillText(f, x * CELL, y * CELL); } });
      // tokens
      const ms = phase === 'move' && isHuman(turn) && !busy ? movable(turn, roll) : [];
      const groups = {};
      players.forEach(c => tok[c].forEach((p, k) => { const cc = cellOf(c, k); if (!cc) return; const key = cc.join(','); (groups[key] = groups[key] || []).push([c, k, cc]); }));
      for (const list of Object.values(groups)) list.forEach(([c, k, cc], j) => {
        const off = list.length > 1 ? (j - (list.length - 1) / 2) * 7 : 0;
        const x = cc[1] * CELL + off, y = cc[0] * CELL + off * 0.4;
        g.fillStyle = 'rgba(0,0,0,.4)'; g.beginPath(); g.arc(x + 1.5, y + 2.5, CELL * 0.36, 0, 7); g.fill();
        g.fillStyle = COLORS[c]; g.beginPath(); g.arc(x, y, CELL * 0.36, 0, 7); g.fill();
        g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.stroke();
        g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(x, y, CELL * 0.14, 0, 7); g.fill();
        if (c === turn && ms.includes(k)) { g.strokeStyle = '#111'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, CELL * 0.5, 0, 7); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, CELL * 0.56, 0, 7); g.stroke(); }
      });
    }
    reset();
  },
});
