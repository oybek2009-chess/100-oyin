GAMES.register({
  n: 5,
  id: 'reversi',
  name: 'Reversi',
  cat: 'stol',
  icon: '⚪',
  players: '1–2 kishi',
  desc: 'Raqib toshlarini o\'rab, o\'z rangingizga aylantiring.',
  rules: '8×8 taxta, markazda 4 ta tosh. Qoralar birinchi yuradi.\nTosh shunday qo\'yiladiki, u bilan sizning boshqa toshingiz orasida (gorizontal, vertikal yoki diagonal) raqib toshlari qatori qolsin — ular sizning rangingizga aylanadi.\nFaqat kamida bitta toshni aylantiradigan yurish mumkin (ular nuqta bilan ko\'rsatiladi). Yurish imkoni bo\'lmasa, navbat raqibga o\'tadi (pas). Ikkalasi ham yura olmasa o\'yin tugaydi.\nOxirida ko\'proq toshi bor tomon yutadi.\nBoshqaruv: nuqtali katakni bosing.',
  start(root, ctx) {
    const S = 60, W = S * 8;
    const WEIGHT = [
      100, -20, 10, 5, 5, 10, -20, 100,
      -20, -50, -2, -2, -2, -2, -50, -20,
      10, -2, 1, 1, 1, 1, -2, 10,
      5, -2, 1, 0, 0, 1, -2, 5,
      5, -2, 1, 0, 0, 1, -2, 5,
      10, -2, 1, 1, 1, 1, -2, 10,
      -20, -50, -2, -2, -2, -2, -50, -20,
      100, -20, 10, 5, 5, 10, -20, 100];
    const DIRS = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
    let b, turn, over, vsAI = true, last = -1, busy = false, note = '';

    const mode = U.el('select', { onchange: e => { vsAI = e.target.value === 'ai'; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    root.append(U.el('div', { class: 'row' }, [mode, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const { canvas, ctx: g } = U.canvas(root, W, W);

    function flips(s, i, p) {
      if (s[i]) return [];
      const r = i >> 3, c = i & 7, out = [];
      for (const [dr, dc] of DIRS) {
        const line = []; let rr = r + dr, cc = c + dc;
        while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && s[rr * 8 + cc] === -p) { line.push(rr * 8 + cc); rr += dr; cc += dc; }
        if (line.length && rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && s[rr * 8 + cc] === p) out.push(...line);
      }
      return out;
    }
    const movesOf = (s, p) => { const m = []; for (let i = 0; i < 64; i++) if (!s[i] && flips(s, i, p).length) m.push(i); return m; };
    function play(s, i, p) { const n = s.slice(); n[i] = p; for (const f of flips(s, i, p)) n[f] = p; return n; }
    function score(s, p) {
      let v = 0; for (let i = 0; i < 64; i++) if (s[i]) v += s[i] === p ? WEIGHT[i] : -WEIGHT[i];
      return v + (movesOf(s, p).length - movesOf(s, -p).length) * 4;
    }
    function aiMove(p) {
      const ms = movesOf(b, p); let best = -Infinity, pick = ms[0];
      for (const m of ms) {
        const n = play(b, m, p);
        const rep = movesOf(n, -p);
        let worst = Infinity;
        if (!rep.length) worst = score(n, p) + 30;
        for (const r of rep) worst = Math.min(worst, score(play(n, r, -p), p));
        const v = worst + Math.random();
        if (v > best) { best = v; pick = m; }
      }
      return pick;
    }
    const count = p => b.filter(v => v === p).length;
    function reset() {
      b = new Array(64).fill(0); b[27] = b[36] = -1; b[28] = b[35] = 1;
      turn = 1; over = false; last = -1; busy = false; note = ''; draw(); upd();
    }
    const nm = p => vsAI ? (p === 1 ? 'Siz' : 'Kompyuter') : (p === 1 ? 'Qora' : 'Oq');
    function upd() {
      const sc = `⚫ ${count(1)} : ${count(-1)} ⚪`;
      if (over) {
        const a = count(1), z = count(-1);
        const res = a === z ? 'Durang!' : vsAI ? (a > z ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz') : (a > z ? 'Qora yutdi! 🎉' : 'Oq yutdi! 🎉');
        ctx.status(res + '  ' + sc);
      } else ctx.status((note ? note + ' · ' : '') + (vsAI ? (turn === 1 ? 'Sizning navbatingiz (qora)' : 'Kompyuter o\'ylayapti…') : 'Navbat: ' + nm(turn)) + '  ' + sc);
    }
    function after() {
      note = '';
      if (!movesOf(b, turn).length) {
        if (!movesOf(b, -turn).length) { over = true; draw(); upd(); return; }
        note = nm(turn) + ' yura olmaydi — pas';
        turn = -turn;
      }
      draw(); upd();
      if (vsAI && turn === -1) { busy = true; ctx.after(() => { busy = false; move(aiMove(-1)); }, 500); }
    }
    function move(i) { b = play(b, i, turn); last = i; turn = -turn; after(); }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || (vsAI && turn === -1)) return;
      const p = U.pos(canvas, e, W, W); const r = Math.floor(p.y / S), c = Math.floor(p.x / S);
      if (r < 0 || r > 7 || c < 0 || c > 7) return;
      const i = r * 8 + c;
      if (flips(b, i, turn).length) move(i);
    });
    function draw() {
      g.fillStyle = '#1f7a4d'; g.fillRect(0, 0, W, W);
      g.strokeStyle = '#0d4a2c'; g.lineWidth = 2;
      for (let k = 0; k <= 8; k++) { g.beginPath(); g.moveTo(k * S, 0); g.lineTo(k * S, W); g.stroke(); g.beginPath(); g.moveTo(0, k * S); g.lineTo(W, k * S); g.stroke(); }
      g.fillStyle = '#0d4a2c';
      for (const [x, y] of [[2, 2], [6, 2], [2, 6], [6, 6]]) { g.beginPath(); g.arc(x * S, y * S, 4, 0, 7); g.fill(); }
      for (let i = 0; i < 64; i++) if (b[i]) {
        const x = (i & 7) * S + S / 2, y = (i >> 3) * S + S / 2;
        g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.arc(x + 2, y + 3, S * 0.4, 0, 7); g.fill();
        g.fillStyle = b[i] === 1 ? '#151515' : '#f2f2f2'; g.beginPath(); g.arc(x, y, S * 0.4, 0, 7); g.fill();
        if (i === last) { g.fillStyle = '#ff6b6b'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
      }
      if (!over && !(vsAI && turn === -1)) {
        g.fillStyle = turn === 1 ? 'rgba(0,0,0,.45)' : 'rgba(255,255,255,.5)';
        for (const m of movesOf(b, turn)) { g.beginPath(); g.arc((m & 7) * S + S / 2, (m >> 3) * S + S / 2, 8, 0, 7); g.fill(); }
      }
    }
    reset();
  },
});
