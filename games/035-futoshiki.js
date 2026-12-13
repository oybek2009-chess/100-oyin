GAMES.register({
  n: 35,
  id: 'futoshiki',
  name: 'Tengsizlik',
  cat: 'boshqotirma',
  icon: '⚖️',
  players: '1 kishi',
  desc: `5×5 jadvalni 1–5 raqamlari bilan to'ldiring, tengsizlik belgilariga rioya qiling.`,
  rules: `Har bir qator va har bir ustunda 1 dan 5 gacha raqamlar bir martadan bo'lishi kerak.
Kataklar orasidagi belgilar bajarilishi shart: < va > gorizontal, ∧ (yuqoridagi kichik) va ∨ (yuqoridagi katta) vertikal.
Katakni tanlang va raqam tugmasini bosing (yoki klaviaturadan 1–5). 0 / Backspace — o'chirish, strelkalar — tanlash.
Takrorlangan raqamlar va buzilgan belgilar qizil rangda ko'rsatiladi. Har bir jumboqning yechimi yagona.`,
  start(root, ctx) {
    const N = 5;
    let hard = false, sol, val, given, hz, vt, sel, done, secs, started;
    // hz[r*N+c]: relation between (r,c) and (r,c+1): 0 none, 1 '<', 2 '>'; vt[r*N+c]: (r,c) vs (r+1,c)
    const dSel = U.el('select', { onchange: e => { hard = e.target.value === 'q'; newGame(); } }, [U.el('option', { value: 'o', text: 'Oson' }), U.el('option', { value: 'q', text: 'Qiyin' })]);
    root.append(U.el('div', { class: 'row' }, [dSel, U.el('button', { class: 'btn primary', onclick: newGame }, 'Yangi')]));
    const board = U.el('div', { style: 'display:grid;touch-action:manipulation' });
    const pad = U.el('div', { class: 'row' });
    root.append(board, pad);
    for (let d = 1; d <= N; d++) pad.append(U.el('button', { class: 'btn', style: 'width:48px;justify-content:center;font-size:18px', onclick: () => input(d) }, String(d)));
    pad.append(U.el('button', { class: 'btn', onclick: () => input(0) }, '⌫'));
    const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    ctx.every(() => { if (started && !done) secs++; }, 1000);

    function count(g, H, V, limit) {
      let cnt = 0;
      function ok(i, v) {
        const r = i / N | 0, c = i % N;
        for (let k = 0; k < N; k++) { if (k !== c && g[r * N + k] === v) return false; if (k !== r && g[k * N + c] === v) return false; }
        if (c > 0 && H[i - 1] && g[i - 1]) { if (H[i - 1] === 1 ? !(g[i - 1] < v) : !(g[i - 1] > v)) return false; }
        if (c < N - 1 && H[i] && g[i + 1]) { if (H[i] === 1 ? !(v < g[i + 1]) : !(v > g[i + 1])) return false; }
        if (r > 0 && V[i - N] && g[i - N]) { if (V[i - N] === 1 ? !(g[i - N] < v) : !(g[i - N] > v)) return false; }
        if (r < N - 1 && V[i] && g[i + N]) { if (V[i] === 1 ? !(v < g[i + N]) : !(v > g[i + N])) return false; }
        return true;
      }
      (function rec(i) {
        if (cnt >= limit) return;
        while (i < N * N && g[i]) i++;
        if (i === N * N) { cnt++; return; }
        for (let v = 1; v <= N; v++) if (ok(i, v)) { g[i] = v; rec(i + 1); g[i] = 0; if (cnt >= limit) return; }
      })(0);
      return cnt;
    }
    function latin() {
      const g = Array(N * N).fill(0);
      (function rec(i) {
        if (i === N * N) return true;
        const r = i / N | 0, c = i % N;
        for (const v of U.shuffle([1, 2, 3, 4, 5])) {
          let ok = true; for (let k = 0; k < c; k++) if (g[r * N + k] === v) ok = false; for (let k = 0; k < r; k++) if (g[k * N + c] === v) ok = false;
          if (!ok) continue; g[i] = v; if (rec(i + 1)) return true; g[i] = 0;
        }
        return false;
      })(0);
      return g;
    }
    function newGame() {
      sol = latin();
      hz = Array(N * N).fill(0); vt = Array(N * N).fill(0);
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const i = r * N + c;
        if (c < N - 1) hz[i] = sol[i] < sol[i + 1] ? 1 : 2;
        if (r < N - 1) vt[i] = sol[i] < sol[i + N] ? 1 : 2;
      }
      const g = Array(N * N).fill(0);
      const order = U.shuffle([...Array(N * N).keys()]);
      while (count(g.slice(), hz, vt, 2) !== 1) { const i = order.pop(); g[i] = sol[i]; }
      // remove clues while unique
      const items = U.shuffle([...[...Array(N * N).keys()].filter(i => g[i]).map(i => ['g', i]),
        ...[...Array(N * N).keys()].filter(i => hz[i]).map(i => ['h', i]), ...[...Array(N * N).keys()].filter(i => vt[i]).map(i => ['v', i])]);
      let total = items.length; const target = hard ? 0 : 24;
      for (const [t, i] of items) {
        if (total <= target) break;
        const arr = t === 'g' ? g : t === 'h' ? hz : vt, keep = arr[i];
        arr[i] = 0;
        if (count(g.slice(), hz, vt, 2) !== 1) arr[i] = keep; else total--;
      }
      val = g.slice(); given = g.map(Boolean);
      sel = given.indexOf(false); done = false; secs = 0; started = false;
      draw();
    }
    function draw() {
      const gap = 22, cs = Math.floor((Math.min(window.innerWidth - 30, 420) - gap * (N - 1)) / N);
      const tmpl = [...Array(2 * N - 1)].map((_, k) => k % 2 ? gap + 'px' : cs + 'px').join(' ');
      board.style.gridTemplateColumns = tmpl; board.style.gridTemplateRows = tmpl;
      board.innerHTML = '';
      const bad = new Set(), badSign = new Set();
      for (let i = 0; i < N * N; i++) if (val[i]) {
        const r = i / N | 0, c = i % N;
        for (let k = 0; k < N; k++) { if (k !== c && val[r * N + k] === val[i]) bad.add(i); if (k !== r && val[k * N + c] === val[i]) bad.add(i); }
        if (c < N - 1 && hz[i] && val[i + 1] && (hz[i] === 1) !== (val[i] < val[i + 1])) badSign.add('h' + i);
        if (r < N - 1 && vt[i] && val[i + N] && (vt[i] === 1) !== (val[i] < val[i + N])) badSign.add('v' + i);
      }
      for (let R = 0; R < 2 * N - 1; R++) for (let C = 0; C < 2 * N - 1; C++) {
        const r = R >> 1, c = C >> 1, i = r * N + c;
        if (R % 2 === 0 && C % 2 === 0) {
          const bg = done ? '#235c4a' : i === sel ? '#45508f' : given[i] ? '#22273f' : '#181c2f';
          board.append(U.el('div', { class: 'cell', style: `font-size:${cs * 0.5}px;background:${bg};border:2px solid ${i === sel ? '#ffb547' : '#2f3555'};color:${bad.has(i) ? '#ff6b6b' : given[i] ? '#e8eaf6' : '#ffb547'}`,
            onclick: () => { if (!given[i] && !done) { sel = i; draw(); } } }, val[i] ? String(val[i]) : ''));
        } else if (R % 2 === 0) { // horizontal sign between (r,c) and (r,c+1)
          const s = hz[i];
          board.append(U.el('div', { style: `display:flex;align-items:center;justify-content:center;font-weight:700;font-size:20px;color:${badSign.has('h' + i) ? '#ff6b6b' : '#9aa0c3'}` }, s === 1 ? '<' : s === 2 ? '>' : ''));
        } else if (C % 2 === 0) {
          const s = vt[i];
          board.append(U.el('div', { style: `display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px;color:${badSign.has('v' + i) ? '#ff6b6b' : '#9aa0c3'}` }, s === 1 ? '∧' : s === 2 ? '∨' : ''));
        } else board.append(U.el('div'));
      }
      if (!done) {
        const b = U.best('futoshiki-' + (hard ? 'q' : 'o'));
        ctx.status((bad.size || badSign.size ? 'Xatolar bor (qizil). ' : '') + `Bo'sh: ${val.filter(v => !v).length}` + (b != null ? ` · Rekord: ${fmt(b)}` : ''));
      }
    }
    function input(d) {
      if (done || sel < 0 || given[sel]) return;
      val[sel] = d; started = true;
      draw();
      if (val.every((v, i) => v === sol[i])) {
        done = true; draw();
        const k = 'futoshiki-' + (hard ? 'q' : 'o'), b = U.best(k, secs, false);
        ctx.status(`Siz yutdingiz! 🎉 Vaqt: ${fmt(secs)}` + (b === secs ? ' · Yangi rekord!' : ` · Rekord: ${fmt(b)}`));
      }
    }
    ctx.on(window, 'keydown', e => {
      if (done || !val) return;
      if (e.key >= '1' && e.key <= String(N)) input(+e.key);
      else if (e.key === '0' || e.key === 'Backspace' || e.key === 'Delete') input(0);
      else if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        let r = Math.max(0, sel) / N | 0, c = Math.max(0, sel) % N;
        for (let t = 0; t < N * N; t++) {
          if (e.key === 'ArrowUp') r = (r + N - 1) % N; if (e.key === 'ArrowDown') r = (r + 1) % N;
          if (e.key === 'ArrowLeft') c = (c + N - 1) % N; if (e.key === 'ArrowRight') c = (c + 1) % N;
          if (!given[r * N + c]) break;
        }
        sel = r * N + c; draw();
      }
    });
    newGame();
  },
});
