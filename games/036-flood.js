GAMES.register({
  n: 36,
  id: 'flood',
  name: `Rang to'ldirish`,
  cat: 'boshqotirma',
  icon: '🌈',
  players: '1 kishi',
  desc: `Yuqori chap burchakdan boshlab butun maydonni bitta rangga bo'yang.`,
  rules: `Maydon 14×14, 6 xil rang. Siz yuqori chap burchakdagi hududni boshqarasiz.
Rang tanlasangiz, hududingiz shu rangga bo'yaladi va shu rangdagi qo'shni kataklar unga qo'shiladi.
Maqsad: cheklangan yurishlar ichida (odatda 25) butun maydonni bitta rangga keltirish. Murakkab maydonlarda chegara biroz ko'proq bo'ladi — u har doim yechiladigan qilib hisoblanadi.
Rangni pastdagi tugmalardan yoki maydondagi istalgan katakni bosib tanlang. Klaviatura: 1–6.`,
  start(root, ctx) {
    const N = 14, K = 6;
    const COLORS = ['#ff6b6b', '#ffb547', '#ffe066', '#5ad1a6', '#5aa9ff', '#b48cff'];
    let grid, moves, over, LIMIT = 25;
    const info = U.el('span', { class: 'muted' });
    root.append(U.el('div', { class: 'row' }, [U.el('button', { class: 'btn primary', onclick: reset }, 'Yangi o\'yin'), info]));
    const cs = Math.floor(Math.min(window.innerWidth - 30, 448) / N);
    const board = U.el('div', { style: `display:grid;grid-template-columns:repeat(${N},${cs}px);grid-template-rows:repeat(${N},${cs}px);border-radius:8px;overflow:hidden;border:2px solid #2f3555;touch-action:manipulation;cursor:pointer` });
    const pad = U.el('div', { class: 'row' });
    root.append(board, pad);
    const cells = [];
    for (let i = 0; i < N * N; i++) { const e = U.el('div', { style: 'transition:background .2s', onclick: () => pick(grid[i]) }); cells.push(e); board.append(e); }
    const padBtns = COLORS.map((col, k) => { const b = U.el('button', { style: `width:48px;height:48px;border-radius:50%;border:3px solid #0f1220;background:${col};cursor:pointer`, onclick: () => pick(k) }); pad.append(b); return b; });

    function region(gr = grid) {
      const seen = new Uint8Array(N * N), st = [0], c0 = gr[0], out = []; seen[0] = 1;
      while (st.length) {
        const i = st.pop(); out.push(i); const r = i / N | 0, c = i % N;
        for (const j of [r > 0 ? i - N : -1, r < N - 1 ? i + N : -1, c > 0 ? i - 1 : -1, c < N - 1 ? i + 1 : -1])
          if (j >= 0 && !seen[j] && gr[j] === c0) { seen[j] = 1; st.push(j); }
      }
      return out;
    }
    // greedy solver (optionally 2-step lookahead) to make sure the move limit is achievable
    function applyC(gr, k) { const g = gr.slice(); for (const i of region(g)) g[i] = k; return g; }
    function heur(gr, depth) {
      let m = 0;
      while (m < 60) {
        const s0 = region(gr).length; if (s0 === N * N) break;
        let best = -1, bk = -1;
        for (let k = 0; k < K; k++) {
          if (k === gr[0]) continue;
          const g1 = applyC(gr, k), s1 = region(g1).length; if (s1 === s0) continue;
          let v = s1;
          if (depth > 1 && s1 < N * N) for (let k2 = 0; k2 < K; k2++) if (k2 !== k) v = Math.max(v, region(applyC(g1, k2)).length + s1 / 1000);
          if (v > best) { best = v; bk = k; }
        }
        gr = applyC(gr, bk); m++;
      }
      return m;
    }
    function reset() {
      grid = Array.from({ length: N * N }, () => U.rand(K));
      LIMIT = Math.max(25, Math.min(heur(grid, 1), heur(grid, 2)));
      moves = 0; over = false; draw();
    }
    function draw() {
      const reg = new Set(region());
      for (let i = 0; i < N * N; i++) {
        cells[i].style.background = COLORS[grid[i]];
        cells[i].style.boxShadow = reg.has(i) && !over ? 'inset 0 0 0 1px rgba(255,255,255,.25)' : 'none';
      }
      padBtns.forEach((b, k) => { b.style.opacity = k === grid[0] || over ? '0.35' : '1'; b.style.transform = k === grid[0] ? 'scale(.85)' : ''; });
      const b = U.best('flood');
      info.textContent = `Yurish: ${moves}/${LIMIT}` + (b != null ? ` · Rekord: ${b}` : '');
      if (!over) ctx.status(`Egallangan: ${reg.size}/${N * N} kataklar`);
    }
    function pick(k) {
      if (over || k === grid[0]) return;
      for (const i of region()) grid[i] = k;
      moves++;
      const done = grid.every(v => v === grid[0]);
      if (done) {
        over = true; draw();
        const b = U.best('flood', moves, false);
        ctx.status(`Siz yutdingiz! 🎉 ${moves} yurishda` + (b === moves ? ' · Yangi rekord!' : ` · Rekord: ${b}`));
      } else if (moves >= LIMIT) {
        over = true; draw();
        ctx.status(`Yurishlar tugadi. Yutqazdingiz — ${region().length}/${N * N} katak egallandi.`);
      } else draw();
    }
    ctx.on(window, 'keydown', e => { if (e.key >= '1' && e.key <= String(K)) pick(+e.key - 1); });
    reset();
  },
});
