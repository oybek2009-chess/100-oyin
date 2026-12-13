GAMES.register({
  n: 34,
  id: 'binairo',
  name: 'Ikkilik jumboq',
  cat: 'boshqotirma',
  icon: '⚪',
  players: '1 kishi',
  desc: `Jadvalni 0 va 1 bilan to'ldiring: uchtasi ketma-ket bo'lmasin, sonlari teng bo'lsin.`,
  rules: `Har bir katakka 0 yoki 1 qo'ying.
1) Gorizontal yoki vertikal bo'yicha uchta bir xil raqam ketma-ket turmasin.
2) Har bir qator va ustunda 0 lar va 1 lar soni teng bo'lsin.
3) Ikki bir xil qator yoki ikki bir xil ustun bo'lmasin.
Bo'sh katakni bosing: bo'sh → 0 → 1 → bo'sh. O'ng tugma teskari tartibda almashtiradi. Berilgan raqamlarni o'zgartirib bo'lmaydi.
Qoidaga zid kataklar qizil bilan belgilanadi. Har bir jumboqning yechimi yagona.`,
  start(root, ctx) {
    let N = 6, hard = false, sol, val, given, done, secs, started;
    const nSel = U.el('select', { onchange: e => { N = +e.target.value; newGame(); } },
      [6, 8].map(n => U.el('option', { value: n, text: `${n}×${n}` })));
    const dSel = U.el('select', { onchange: e => { hard = e.target.value === 'q'; newGame(); } }, [U.el('option', { value: 'o', text: 'Oson' }), U.el('option', { value: 'q', text: 'Qiyin' })]);
    root.append(U.el('div', { class: 'row' }, [nSel, dSel, U.el('button', { class: 'btn primary', onclick: newGame }, 'Yangi'),
      U.el('button', { class: 'btn', onclick: () => { if (done) return; val = val.map((v, i) => given[i] ? v : -1); draw(); } }, 'Tozalash')]));
    const board = U.el('div', { style: 'display:grid;gap:4px;background:#2f3555;padding:4px;border-radius:10px;touch-action:manipulation' });
    root.append(board);
    board.addEventListener('contextmenu', e => e.preventDefault());
    const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    ctx.every(() => { if (started && !done) secs++; }, 1000);

    // ---- solver: g is array with -1 empty; counts solutions up to limit ----
    function okAt(g, i) {
      const r = i / N | 0, c = i % N, v = g[i];
      // triples in row
      for (let s = Math.max(0, c - 2); s <= Math.min(N - 3, c); s++) { const a = r * N + s; if (g[a] === v && g[a + 1] === v && g[a + 2] === v) return false; }
      for (let s = Math.max(0, r - 2); s <= Math.min(N - 3, r); s++) { const a = s * N + c; if (g[a] === v && g[a + N] === v && g[a + 2 * N] === v) return false; }
      let rc = 0, cc = 0, rf = 0, cf = 0;
      for (let k = 0; k < N; k++) { const x = g[r * N + k], y = g[k * N + c]; if (x === v) rc++; if (y === v) cc++; if (x >= 0) rf++; if (y >= 0) cf++; }
      if (rc > N / 2 || cc > N / 2) return false;
      if (rf === N) for (let r2 = 0; r2 < N; r2++) if (r2 !== r) { let same = true; for (let k = 0; k < N; k++) if (g[r2 * N + k] !== g[r * N + k]) { same = false; break; } if (same) return false; }
      if (cf === N) for (let c2 = 0; c2 < N; c2++) if (c2 !== c) { let same = true; for (let k = 0; k < N; k++) if (g[k * N + c2] !== g[k * N + c]) { same = false; break; } if (same) return false; }
      return true;
    }
    function solve(g, limit, randomize) {
      let count = 0, first = null;
      const empties = []; for (let i = 0; i < N * N; i++) if (g[i] < 0) empties.push(i);
      (function rec(k) {
        if (count >= limit) return;
        if (k === empties.length) { count++; if (!first) first = g.slice(); return; }
        const i = empties[k];
        const order = randomize && Math.random() < 0.5 ? [1, 0] : [0, 1];
        for (const v of order) { g[i] = v; if (okAt(g, i)) rec(k + 1); g[i] = -1; if (count >= limit) return; }
      })(0);
      return { count, first };
    }
    function newGame() {
      const full = solve(Array(N * N).fill(-1), 1, true).first;
      const g = full.slice();
      let givens = N * N; const target = hard ? 0 : Math.round(N * N * 0.42);
      for (const i of U.shuffle([...Array(N * N).keys()])) {
        if (givens <= target) break;
        const keep = g[i]; g[i] = -1;
        if (solve(g.slice(), 2, false).count !== 1) g[i] = keep; else givens--;
      }
      sol = full; val = g.slice(); given = g.map(v => v >= 0);
      done = false; secs = 0; started = false;
      draw();
    }
    function errors() {
      const bad = new Set();
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const i = r * N + c, v = val[i]; if (v < 0) continue;
        if (c <= N - 3 && val[i + 1] === v && val[i + 2] === v) [i, i + 1, i + 2].forEach(x => bad.add(x));
        if (r <= N - 3 && val[i + N] === v && val[i + 2 * N] === v) [i, i + N, i + 2 * N].forEach(x => bad.add(x));
      }
      for (let r = 0; r < N; r++) for (const v of [0, 1]) { const cells = [...Array(N).keys()].map(c => r * N + c); if (cells.filter(i => val[i] === v).length > N / 2) cells.forEach(i => val[i] === v && bad.add(i)); }
      for (let c = 0; c < N; c++) for (const v of [0, 1]) { const cells = [...Array(N).keys()].map(r => r * N + c); if (cells.filter(i => val[i] === v).length > N / 2) cells.forEach(i => val[i] === v && bad.add(i)); }
      const rowStr = r => [...Array(N).keys()].map(c => val[r * N + c]).join(','), colStr = c => [...Array(N).keys()].map(r => val[r * N + c]).join(',');
      for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) {
        if (!rowStr(a).includes('-1') && rowStr(a) === rowStr(b)) for (let k = 0; k < N; k++) { bad.add(a * N + k); bad.add(b * N + k); }
        if (!colStr(a).includes('-1') && colStr(a) === colStr(b)) for (let k = 0; k < N; k++) { bad.add(k * N + a); bad.add(k * N + b); }
      }
      return bad;
    }
    function draw() {
      const cs = Math.floor((Math.min(window.innerWidth - 30, 440) - 4 * N) / N);
      board.style.gridTemplateColumns = `repeat(${N},${cs}px)`;
      board.innerHTML = '';
      const bad = errors();
      for (let i = 0; i < N * N; i++) {
        const v = val[i];
        const bg = v === 1 ? '#ffb547' : v === 0 ? '#5ad1a6' : '#181c2f';
        const st = `height:${cs}px;font-size:${cs * 0.5}px;background:${bg};color:#1b1b1b;${given[i] ? 'box-shadow:inset 0 0 0 3px rgba(0,0,0,.35);' : 'opacity:.92;font-weight:500;'}${bad.has(i) ? 'outline:3px solid #ff3b3b;outline-offset:-3px;color:#8b0000;' : ''}${done ? 'filter:brightness(1.15);' : ''}`;
        board.append(U.el('div', { class: 'cell', style: st, onclick: () => cycle(i, 1), oncontextmenu: e => { e.preventDefault(); cycle(i, -1); } },
          v < 0 ? '' : (given[i] ? String(v) : U.el('span', { style: 'font-weight:500' }, String(v)))));
      }
      if (!done) {
        const left = val.filter(v => v < 0).length, b = U.best('binairo-' + N + (hard ? 'q' : ''));
        ctx.status((bad.size ? 'Qoida buzilgan joylar bor! ' : '') + `Bo'sh kataklar: ${left}` + (b != null ? ` · Rekord: ${fmt(b)}` : ''));
      }
    }
    function cycle(i, dir) {
      if (done || given[i]) return;
      started = true;
      const seq = [-1, 0, 1];
      val[i] = seq[(seq.indexOf(val[i]) + (dir > 0 ? 1 : 2)) % 3];
      draw();
      if (val.every(v => v >= 0) && !errors().size) {
        done = true; draw();
        const b = U.best('binairo-' + N + (hard ? 'q' : ''), secs, false);
        ctx.status(`Siz yutdingiz! 🎉 Vaqt: ${fmt(secs)}` + (b === secs ? ' · Yangi rekord!' : ` · Rekord: ${fmt(b)}`));
      }
    }
    newGame();
  },
});
