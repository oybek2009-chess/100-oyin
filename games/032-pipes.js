GAMES.register({
  n: 32,
  id: 'pipes',
  name: 'Quvurlar',
  cat: 'boshqotirma',
  icon: '🚰',
  players: '1 kishi',
  desc: `Quvur bo'laklarini aylantirib, hammasini markaziy manbaga ulang.`,
  rules: `Markazdagi manbadan suv oqadi. Har bir quvur bo'lagini bosib 90° ga aylantiring (o'ng tugma — teskari tomonga).
Manbaga ulangan quvurlar yashil rangda yonadi.
Maqsad: barcha bo'laklarni manbaga ulash — shunda ochiq uchlar qolmaydi.
Har bir jumboq yechiladi. O'lcham: 5×5, 7×7 yoki 9×9.`,
  start(root, ctx) {
    let N = 5, tile, src, lit, moves, done;
    const nSel = U.el('select', { onchange: e => { N = +e.target.value; reset(); } },
      [5, 7, 9].map(n => U.el('option', { value: n, text: `${n}×${n}` })));
    const info = U.el('span', { class: 'muted' });
    root.append(U.el('div', { class: 'row' }, [nSel, U.el('button', { class: 'btn primary', onclick: reset }, 'Yangi'), info]));
    const S = 480;
    const cv = U.canvas(root, S, S); const g = cv.ctx;
    cv.canvas.style.width = Math.min(S, window.innerWidth - 24) + 'px';
    cv.canvas.addEventListener('contextmenu', e => e.preventDefault());
    // bits: 1 up, 2 right, 4 down, 8 left
    const DIRS = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]];
    const rotCW = m => ((m << 1) | (m >> 3)) & 15;
    const rotCCW = m => ((m >> 1) | (m << 3)) & 15;

    function reset() {
      tile = new Uint8Array(N * N);
      src = (N >> 1) * N + (N >> 1);
      // randomized Prim spanning tree
      const inT = new Uint8Array(N * N); inT[src] = 1;
      const frontier = [];
      const addF = i => { const x = i % N, y = i / N | 0; for (const [dx, dy, b, ob] of DIRS) { const nx = x + dx, ny = y + dy; if (nx >= 0 && nx < N && ny >= 0 && ny < N && !inT[ny * N + nx]) frontier.push([i, ny * N + nx, b, ob]); } };
      addF(src);
      while (frontier.length) {
        const k = U.rand(frontier.length), [a, b, bit, obit] = frontier[k];
        frontier[k] = frontier[frontier.length - 1]; frontier.pop();
        if (inT[b]) continue;
        // avoid making 4-way crosses too often
        if (tile[a] && popc(tile[a] | bit) === 4 && Math.random() < 0.85 && frontier.some(f => !inT[f[1]] && f[1] === b && f[0] !== a)) continue;
        tile[a] |= bit; tile[b] |= obit; inT[b] = 1; addF(b);
      }
      // scramble
      do {
        for (let i = 0; i < N * N; i++) { const r = U.rand(4); for (let k = 0; k < r; k++) tile[i] = rotCW(tile[i]); }
        computeLit();
      } while (lit.every(Boolean));
      moves = 0; done = false; draw(); status();
    }
    function popc(m) { let c = 0; while (m) { c += m & 1; m >>= 1; } return c; }
    function computeLit() {
      lit = Array(N * N).fill(false); lit[src] = true; const st = [src];
      while (st.length) {
        const i = st.pop(), x = i % N, y = i / N | 0;
        for (const [dx, dy, b, ob] of DIRS) {
          if (!(tile[i] & b)) continue;
          const nx = x + dx, ny = y + dy; if (nx < 0 || nx >= N || ny < 0 || ny >= N) continue;
          const j = ny * N + nx; if (!lit[j] && (tile[j] & ob)) { lit[j] = true; st.push(j); }
        }
      }
    }
    function status() {
      const n = lit.filter(Boolean).length, b = U.best('pipes-' + N);
      info.textContent = `Yurish: ${moves}` + (b != null ? ` · Rekord: ${b}` : '');
      if (!done) ctx.status(`Ulangan: ${n}/${N * N}`);
    }
    function draw() {
      const cs = S / N;
      g.fillStyle = '#0b0e1a'; g.fillRect(0, 0, S, S);
      for (let i = 0; i < N * N; i++) {
        const x = (i % N) * cs, y = (i / N | 0) * cs, cx = x + cs / 2, cy = y + cs / 2;
        g.fillStyle = (i % N + (i / N | 0)) % 2 ? '#181c2f' : '#1c2136';
        g.fillRect(x + 1, y + 1, cs - 2, cs - 2);
        const col = lit[i] ? (done ? '#7ff0c6' : '#5ad1a6') : '#59609a';
        g.strokeStyle = col; g.lineCap = 'round'; g.lineWidth = cs * 0.22;
        g.beginPath();
        for (const [dx, dy, b] of DIRS) if (tile[i] & b) { g.moveTo(cx, cy); g.lineTo(cx + dx * cs / 2, cy + dy * cs / 2); }
        g.stroke();
        if (i === src) {
          g.fillStyle = '#ffb547'; g.beginPath(); g.arc(cx, cy, cs * 0.28, 0, Math.PI * 2); g.fill();
          g.fillStyle = '#1b1b1b'; g.font = `${cs * 0.3}px system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('💧', cx, cy + 1);
        } else if (popc(tile[i]) === 1) {
          g.fillStyle = lit[i] ? '#5ad1a6' : '#2c335a'; g.strokeStyle = col; g.lineWidth = 3;
          g.beginPath(); g.arc(cx, cy, cs * 0.2, 0, Math.PI * 2); g.fill(); g.stroke();
        } else { g.fillStyle = col; g.beginPath(); g.arc(cx, cy, cs * 0.11, 0, Math.PI * 2); g.fill(); }
      }
    }
    function click(e, ccw) {
      if (done) return;
      const p = U.pos(cv.canvas, e, S, S), cs = S / N;
      const x = Math.floor(p.x / cs), y = Math.floor(p.y / cs);
      if (x < 0 || x >= N || y < 0 || y >= N) return;
      const i = y * N + x;
      tile[i] = ccw ? rotCCW(tile[i]) : rotCW(tile[i]);
      moves++; computeLit();
      if (lit.every(Boolean)) {
        done = true; draw(); status();
        const b = U.best('pipes-' + N, moves, false);
        ctx.status(`Siz yutdingiz! 🎉 Hamma quvurlar ulandi (${moves} yurish)` + (b === moves ? ' · Yangi rekord!' : ''));
      } else { draw(); status(); }
    }
    cv.canvas.addEventListener('click', e => click(e, false));
    cv.canvas.addEventListener('contextmenu', e => { e.preventDefault(); click(e, true); });
    reset();
  },
});
