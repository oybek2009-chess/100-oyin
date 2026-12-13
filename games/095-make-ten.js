GAMES.register({
  n: 95,
  id: 'make-ten',
  name: "10 ni yig'",
  cat: 'aql',
  icon: '🔟',
  players: '1 kishi',
  desc: "Qo'shni raqamlarni zanjir qilib tanlang — yig'indisi 10 bo'lsa, ular yo'qoladi.",
  rules: "Panjarada 1 dan 9 gacha raqamlar bor.\nRaqamlarni zanjir qilib tanlang: har bir keyingi katak oldingisiga yonma-yon (yuqori, past, chap yoki o'ng) bo'lishi kerak.\nYig'indi aynan 10 bo'lsa — kataklar yo'qoladi, yuqoridagilar pastga tushadi, bo'sh joylar yangi raqamlar bilan to'ladi.\nBall: har bir katak uchun 1 ball × zanjir uzunligi (uzun zanjirlar ko'proq ball beradi: 2 katak = 4, 3 katak = 9, 4 katak = 16 …).\nYig'indi 10 dan oshsa, tanlov bekor bo'ladi. Oxirgi tanlangan katakni yana bossangiz — u bekor qilinadi.\nVaqt: 90 soniya. Rekord — eng ko'p ball.",
  start(root, ctx) {
    const N = 6, TIME = 90;
    let grid, sel, score, left, running;
    const top = U.el('div', { class: 'row', style: 'gap:18px;font-size:17px' });
    const board = U.el('div', { class: 'board', style: `grid-template-columns:repeat(${N},minmax(0,62px));width:100%;max-width:${N * 66 + 8}px` });
    const sumEl = U.el('div', { style: 'font-size:20px;min-height:28px' });
    const startB = U.el('button', { class: 'btn primary', text: 'Boshlash', onclick: begin });
    const clrB = U.el('button', { class: 'btn', text: 'Tanlovni bekor qilish', onclick: () => { sel = []; draw(); } });
    root.append(top, sumEl, board, U.el('div', { class: 'row' }, [clrB, startB]));
    const tEl = U.el('span'), sEl = U.el('span', { style: 'color:#5ad1a6' }), bEl = U.el('span', { class: 'muted' });
    top.append(tEl, sEl, bEl);
    const COLORS = ['', '#ff9ec0', '#ffb547', '#ffe066', '#5ad1a6', '#6fd3ff', '#8fb3ff', '#c39bff', '#ff8a65', '#e8eaf6'];
    const rnd = () => U.randInt(1, 9);
    const adj = (a, b) => Math.abs(a.r - b.r) + Math.abs(a.c - b.c) === 1;
    function hasMove() {
      const seen = new Set();
      function dfs(r, c, s) {
        if (s === 10) return true;
        for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nr = r + dr, nc = c + dc;
          if (nr < 0 || nc < 0 || nr >= N || nc >= N) continue;
          const k = nr * N + nc; if (seen.has(k)) continue;
          if (s + grid[nr][nc] > 10) continue;
          seen.add(k); if (dfs(nr, nc, s + grid[nr][nc])) return true; seen.delete(k);
        }
        return false;
      }
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { seen.clear(); seen.add(r * N + c); if (dfs(r, c, grid[r][c])) return true; }
      return false;
    }
    function fill() { grid = Array.from({ length: N }, () => Array.from({ length: N }, rnd)); while (!hasMove()) grid = Array.from({ length: N }, () => Array.from({ length: N }, rnd)); }
    function drawTop() { tEl.textContent = `⏱ ${Math.ceil(left)}`; tEl.style.color = left <= 10 ? '#ff6b6b' : ''; sEl.textContent = `Ball: ${score}`; bEl.textContent = `Rekord: ${U.best('make-ten') ?? 0}`; }
    function draw() {
      board.innerHTML = '';
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const i = sel.findIndex(p => p.r === r && p.c === c);
        const v = grid[r][c];
        const cell = U.el('div', { class: 'cell', style: `aspect-ratio:1;font-size:28px;color:${i >= 0 ? '#1b1b1b' : COLORS[v]};background:${i >= 0 ? '#ffb547' : ''};opacity:${running ? 1 : 0.5}` }, String(v));
        cell.addEventListener('pointerdown', e => { e.preventDefault(); tap(r, c); });
        board.append(cell);
      }
      const s = sel.reduce((a, p) => a + grid[p.r][p.c], 0);
      sumEl.innerHTML = '';
      sumEl.append("Yig'indi: ", U.el('b', { style: `color:${s === 10 ? '#5ad1a6' : '#ffb547'}`, text: String(s) }), ' / 10');
      drawTop();
    }
    function tap(r, c) {
      if (!running) return;
      const i = sel.findIndex(p => p.r === r && p.c === c);
      if (i >= 0) { if (i === sel.length - 1) sel.pop(); else sel = sel.slice(0, i + 1); draw(); return; }
      const p = { r, c };
      if (sel.length && !adj(sel[sel.length - 1], p)) { sel = [p]; }
      else sel.push(p);
      const s = sel.reduce((a, q) => a + grid[q.r][q.c], 0);
      if (s === 10) {
        const n = sel.length;
        score += n * n;
        ctx.status(`+${n * n} ball! 🎉`);
        // remove & gravity
        const gone = new Set(sel.map(q => q.r * N + q.c));
        for (let col = 0; col < N; col++) {
          const keep = [];
          for (let row = N - 1; row >= 0; row--) if (!gone.has(row * N + col)) keep.push(grid[row][col]);
          for (let row = N - 1, k = 0; row >= 0; row--, k++) grid[row][col] = k < keep.length ? keep[k] : rnd();
        }
        sel = [];
        let guard = 0;
        while (!hasMove() && guard++ < 100) { const rr = U.rand(N), cc = U.rand(N); grid[rr][cc] = rnd(); }
        if (!hasMove()) fill();
      } else if (s > 10) {
        sel = [];
        ctx.status("10 dan oshib ketdi — qaytadan tanlang");
      } else ctx.status(`Yana ${10 - s} kerak`);
      draw();
    }
    function begin() { score = 0; left = TIME; running = true; sel = []; fill(); startB.textContent = 'Qaytadan'; draw(); ctx.status("Yig'indisi 10 bo'lgan zanjir tuzing"); }
    ctx.every(() => {
      if (!running) return;
      left -= 0.1;
      if (left <= 0) {
        left = 0; running = false; sel = [];
        const b = U.best('make-ten', score);
        draw();
        ctx.status(`Vaqt tugadi! Natija: ${score} ball. Rekord: ${b}`);
        return;
      }
      tEl.textContent = `⏱ ${Math.ceil(left)}`; tEl.style.color = left <= 10 ? '#ff6b6b' : '';
    }, 100);
    score = 0; left = TIME; running = false; sel = []; fill(); draw();
    ctx.status('"Boshlash" ni bosing');
  },
});
