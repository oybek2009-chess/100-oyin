GAMES.register({
  n: 10,
  id: 'hex',
  name: 'Olti burchak',
  cat: 'stol',
  icon: '⬡',
  players: '1–2 kishi',
  desc: '11×11 olti burchakli taxtada o\'z tomonlaringizni tutashtiring.',
  rules: 'Romb shaklidagi 11×11 olti burchakli kataklar taxtasi.\nQizil o\'yinchi yuqori va pastki qizil chetlarni, ko\'k o\'yinchi chap va o\'ng ko\'k chetlarni uzluksiz zanjir bilan tutashtirishga harakat qiladi.\nNavbat bilan istalgan bo\'sh katakka tosh qo\'yiladi, toshlar surilmaydi va olinmaydi. Qizil birinchi yuradi.\nBu o\'yinda durang bo\'lmaydi — kimdir albatta yutadi.\nSoddalashtirish: "almashtirish" (swap) qoidasi yo\'q.\nBoshqaruv: katakni bosing yoki teging.\nRejim: kompyuterga qarshi (siz qizil yoki ko\'k) yoki ikki kishi.',
  start(root, ctx) {
    const N = 11, R = 19, SQ = Math.sqrt(3), X0 = 40, Y0 = 40;
    const W = Math.ceil(X0 * 2 + SQ * R * (N - 1) * 1.5), H = Math.ceil(Y0 * 2 + 1.5 * R * (N - 1));
    const COL = ['', '#ff6b6b', '#4da3ff'];
    let b, turn, over, mode = 'ai1', busy = false, last = -1, winPath = null, hover = -1;
    const modeSel = U.el('select', { onchange: e => { mode = e.target.value; reset(); } }, [
      U.el('option', { value: 'ai1', text: 'Kompyuter (siz qizil)' }), U.el('option', { value: 'ai2', text: 'Kompyuter (siz ko\'k)' }),
      U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    root.append(U.el('div', { class: 'row' }, [modeSel, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const { canvas, ctx: g } = U.canvas(root, W, H);
    const aiSide = () => mode === 'ai1' ? 2 : mode === 'ai2' ? 1 : 0;

    const cx = i => X0 + SQ * R * ((i % N) + Math.floor(i / N) / 2);
    const cy = i => Y0 + 1.5 * R * Math.floor(i / N);
    const NB = [];
    for (let i = 0; i < N * N; i++) {
      const r = Math.floor(i / N), c = i % N, out = [];
      for (const [dr, dc] of [[0, -1], [0, 1], [-1, 0], [-1, 1], [1, 0], [1, -1]]) { const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < N && cc >= 0 && cc < N) out.push(rr * N + cc); }
      NB.push(out);
    }
    const isStart = (p, i) => p === 1 ? i < N : i % N === 0;
    const isEnd = (p, i) => p === 1 ? i >= N * (N - 1) : i % N === N - 1;
    // 0-1 BFS shortest number of empty cells needed for p to connect
    function dist(s, p) {
      const d = new Array(N * N).fill(Infinity), dq = [];
      for (let i = 0; i < N * N; i++) if (isStart(p, i) && s[i] !== 3 - p) { d[i] = s[i] === p ? 0 : 1; dq.push(i); }
      dq.sort((a, z) => d[a] - d[z]);
      let best = Infinity;
      while (dq.length) {
        const i = dq.shift();
        if (isEnd(p, i)) best = Math.min(best, d[i]);
        for (const n of NB[i]) {
          if (s[n] === 3 - p) continue;
          const w = s[n] === p ? 0 : 1, nd = d[i] + w;
          if (nd < d[n]) { d[n] = nd; if (w === 0) dq.unshift(n); else dq.push(n); }
        }
      }
      return best;
    }
    function winner(s, p) {
      const seen = new Map(), q = [];
      for (let i = 0; i < N * N; i++) if (isStart(p, i) && s[i] === p) { seen.set(i, -1); q.push(i); }
      while (q.length) {
        const i = q.shift();
        if (isEnd(p, i)) { const path = []; let k = i; while (k !== -1) { path.push(k); k = seen.get(k); } return path; }
        for (const n of NB[i]) if (s[n] === p && !seen.has(n)) { seen.set(n, i); q.push(n); }
      }
      return null;
    }
    function aiMove(p) {
      const empties = []; for (let i = 0; i < N * N; i++) if (!b[i]) empties.push(i);
      if (empties.length >= N * N - 1) { const c = 60; return b[c] ? 61 : c; }
      let best = -Infinity, pick = empties[0];
      for (const i of empties) {
        b[i] = p;
        const v = (dist(b, 3 - p) - dist(b, p)) * 10 - Math.hypot(cx(i) - cx(60), cy(i) - cy(60)) / 60 + Math.random() * 2;
        b[i] = 0;
        // prefer cells adjacent to existing stones
        const adj = NB[i].some(n => b[n]) ? 1.5 : 0;
        if (v + adj > best) { best = v + adj; pick = i; }
      }
      return pick;
    }
    function reset() { b = new Array(N * N).fill(0); turn = 1; over = false; busy = false; last = -1; winPath = null; draw(); upd(); maybeAI(); }
    const nm = p => p === 1 ? 'Qizil' : 'Ko\'k';
    function upd() {
      if (over) {
        const w = 3 - turn;
        ctx.status(aiSide() ? (w === aiSide() ? 'Yutqazdingiz — kompyuter tutashtirdi' : 'Siz yutdingiz! 🎉') : nm(w) + ' yutdi! 🎉');
      } else if (aiSide() === turn) ctx.status('Kompyuter o\'ylayapti…');
      else ctx.status((aiSide() ? 'Sizning navbatingiz' : 'Navbat') + ': ' + nm(turn) + (turn === 1 ? ' (yuqori ↔ pastki)' : ' (chap ↔ o\'ng)'));
    }
    function place(i) {
      b[i] = turn; last = i;
      const w = winner(b, turn);
      turn = 3 - turn;
      if (w) { winPath = w; over = true; }
      draw(); upd(); maybeAI();
    }
    function maybeAI() {
      if (!over && aiSide() === turn) { busy = true; ctx.after(() => { busy = false; place(aiMove(turn)); }, 350); }
    }
    function cellAt(e) {
      const p = U.pos(canvas, e, W, H); let best = R, pick = -1;
      for (let i = 0; i < N * N; i++) { const d = Math.hypot(p.x - cx(i), p.y - cy(i)); if (d < best) { best = d; pick = i; } }
      return pick;
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || aiSide() === turn) return;
      const i = cellAt(e); if (i >= 0 && !b[i]) place(i);
    });
    canvas.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { const h = cellAt(e); if (h !== hover) { hover = h; draw(); } } });
    canvas.addEventListener('pointerleave', () => { hover = -1; draw(); });

    const vx = (i, k) => cx(i) + R * Math.cos((60 * k - 30) * Math.PI / 180);
    const vy = (i, k) => cy(i) + R * Math.sin((60 * k - 30) * Math.PI / 180);
    function hexPath(i, rad) {
      g.beginPath();
      for (let k = 0; k < 6; k++) { const a = (60 * k - 30) * Math.PI / 180; const x = cx(i) + rad * Math.cos(a), y = cy(i) + rad * Math.sin(a); k ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.closePath();
    }
    function edge(i, k1, k2, col) { g.strokeStyle = col; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(vx(i, k1), vy(i, k1)); g.lineTo(vx(i, k2), vy(i, k2)); g.stroke(); }
    function draw() {
      g.fillStyle = '#0b0e1a'; g.fillRect(0, 0, W, H);
      for (let c = 0; c < N; c++) { edge(c, 4, 5, COL[1]); edge(c, 5, 0, COL[1]); const j = (N - 1) * N + c; edge(j, 1, 2, COL[1]); edge(j, 2, 3, COL[1]); }
      for (let r = 0; r < N; r++) { const i = r * N; edge(i, 3, 4, COL[2]); edge(i, 2, 3, COL[2]); const j = r * N + N - 1; edge(j, 0, 1, COL[2]); edge(j, 5, 0, COL[2]); }
      for (let i = 0; i < N * N; i++) {
        hexPath(i, R - 1);
        g.fillStyle = b[i] ? COL[b[i]] : (i === hover && !over ? '#3a4170' : '#262b46'); g.fill();
        g.strokeStyle = '#0f1220'; g.lineWidth = 2; g.stroke();
        if (i === last) { g.fillStyle = '#fff'; g.beginPath(); g.arc(cx(i), cy(i), 4, 0, 7); g.fill(); }
      }
      if (winPath) {
        g.strokeStyle = '#ffb547'; g.lineWidth = 4; g.beginPath();
        winPath.forEach((i, k) => k ? g.lineTo(cx(i), cy(i)) : g.moveTo(cx(i), cy(i))); g.stroke();
      }
    }
    reset();
  },
});
