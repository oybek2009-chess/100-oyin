GAMES.register({
  n: 40,
  id: 'skyscrapers',
  name: `Osmono'parlar`,
  cat: 'boshqotirma',
  icon: '🏙️',
  players: '1 kishi',
  desc: `Har bir katakka bino balandligini qo'ying — chetdagi raqamlar nechta bino ko'rinishini aytadi.`,
  rules: `N×N jadvalning har bir katagida 1 dan N gacha balandlikdagi bino bor. Har bir qator va ustunda balandliklar takrorlanmaydi.
Chetdagi raqam shu tomondan qaraganda nechta bino ko'rinishini bildiradi: baland bino o'zidan keyingi pastroq binolarni to'sadi.
Katakni tanlang va raqam tugmasini bosing (yoki klaviaturadan kiriting). 0 / Backspace — o'chirish, strelkalar — tanlash.
To'ldirilgan chiziq ko'rsatmaga mos bo'lsa yashil, mos bo'lmasa qizil bo'ladi. Har bir jumboqning yechimi yagona.`,
  start(root, ctx) {
    let N = 4, hard = false, sol, val, given, clues, sel, done, secs, started;
    // clues: top[c], bottom[c], left[r], right[r]; 0 = hidden
    const nSel = U.el('select', { onchange: e => { N = +e.target.value; newGame(); } }, [4, 5].map(n => U.el('option', { value: n, text: `${n}×${n}` })));
    const dSel = U.el('select', { onchange: e => { hard = e.target.value === 'q'; newGame(); } }, [U.el('option', { value: 'o', text: 'Oson' }), U.el('option', { value: 'q', text: 'Qiyin' })]);
    root.append(U.el('div', { class: 'row' }, [nSel, dSel, U.el('button', { class: 'btn primary', onclick: newGame }, 'Yangi')]));
    const board = U.el('div', { style: 'display:grid;gap:4px;touch-action:manipulation' });
    const pad = U.el('div', { class: 'row' });
    root.append(board, pad);
    const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    ctx.every(() => { if (started && !done) secs++; }, 1000);

    const vis = line => { let m = 0, k = 0; for (const v of line) if (v > m) { m = v; k++; } return k; };
    const rowOf = (g, r) => g.slice(r * N, r * N + N), colOf = (g, c) => [...Array(N).keys()].map(r => g[r * N + c]);
    function lineOk(line, a, b) { // a: clue from start, b: clue from end
      return (!a || vis(line) === a) && (!b || vis(line.slice().reverse()) === b);
    }
    // a prefix can't show more than the clue; once the tallest (N) is placed the count is final
    function prefixBad(pre, clue) { const v = vis(pre); return v > clue || (pre.includes(N) && v !== clue); }
    function count(g, cl, limit) {
      let cnt = 0;
      (function rec(i) {
        if (cnt >= limit) return;
        while (i < N * N && g[i]) i++;
        if (i === N * N) {
          for (let k = 0; k < N; k++) if (!lineOk(rowOf(g, k), cl.left[k], cl.right[k]) || !lineOk(colOf(g, k), cl.top[k], cl.bottom[k])) return;
          cnt++; return;
        }
        const r = i / N | 0, c = i % N;
        for (let v = 1; v <= N; v++) {
          let ok = true;
          for (let k = 0; k < N; k++) if ((k !== c && g[r * N + k] === v) || (k !== r && g[k * N + c] === v)) { ok = false; break; }
          if (!ok) continue;
          g[i] = v;
          // prune: completed row / column must match its clues; partial visibility from start can't exceed clue
          const row = rowOf(g, r), col = colOf(g, c);
          if (row.every(Boolean) && !lineOk(row, cl.left[r], cl.right[r])) ok = false;
          else if (col.every(Boolean) && !lineOk(col, cl.top[c], cl.bottom[c])) ok = false;
          else if (cl.left[r] && prefixBad(row.slice(0, c + 1), cl.left[r])) ok = false;
          else if (cl.top[c] && prefixBad(col.slice(0, r + 1), cl.top[c])) ok = false;
          if (ok) rec(i + 1);
          g[i] = 0; if (cnt >= limit) return;
        }
      })(0);
      return cnt;
    }
    function latin() {
      const g = Array(N * N).fill(0);
      (function rec(i) {
        if (i === N * N) return true;
        const r = i / N | 0, c = i % N;
        for (const v of U.shuffle([...Array(N).keys()].map(x => x + 1))) {
          let ok = true; for (let k = 0; k < c; k++) if (g[r * N + k] === v) ok = false; for (let k = 0; k < r; k++) if (g[k * N + c] === v) ok = false;
          if (!ok) continue; g[i] = v; if (rec(i + 1)) return true; g[i] = 0;
        }
        return false;
      })(0);
      return g;
    }
    function newGame() {
      sol = latin();
      clues = { top: [], bottom: [], left: [], right: [] };
      for (let k = 0; k < N; k++) {
        clues.left[k] = vis(rowOf(sol, k)); clues.right[k] = vis(rowOf(sol, k).reverse());
        clues.top[k] = vis(colOf(sol, k)); clues.bottom[k] = vis(colOf(sol, k).reverse());
      }
      const g = Array(N * N).fill(0);
      const order = U.shuffle([...Array(N * N).keys()]);
      while (count(g.slice(), clues, 2) !== 1) { const i = order.pop(); g[i] = sol[i]; }
      // first drop unnecessary givens, then clues
      for (const i of U.shuffle([...Array(N * N).keys()].filter(i => g[i]))) { g[i] = 0; if (count(g.slice(), clues, 2) !== 1) g[i] = sol[i]; }
      const items = U.shuffle([].concat(...['top', 'bottom', 'left', 'right'].map(s => [...Array(N).keys()].map(k => [s, k]))));
      let total = 4 * N; const target = hard ? 0 : Math.ceil(4 * N * 0.7);
      for (const [s, k] of items) {
        if (total <= target) break;
        const keep = clues[s][k]; clues[s][k] = 0;
        if (count(g.slice(), clues, 2) !== 1) clues[s][k] = keep; else total--;
      }
      val = g.slice(); given = g.map(Boolean);
      sel = given.indexOf(false); done = false; secs = 0; started = false;
      pad.innerHTML = '';
      for (let d = 1; d <= N; d++) pad.append(U.el('button', { class: 'btn', style: 'width:48px;justify-content:center;font-size:18px', onclick: () => input(d) }, String(d)));
      pad.append(U.el('button', { class: 'btn', onclick: () => input(0) }, '⌫'));
      draw();
    }
    function clueEl(v, line, fromEnd, cs) {
      let color = '#e8eaf6';
      if (v && line.every(Boolean)) color = vis(fromEnd ? line.slice().reverse() : line) === v ? '#5ad1a6' : '#ff6b6b';
      return U.el('div', { style: `display:flex;align-items:center;justify-content:center;font-weight:700;font-size:${Math.min(22, cs * 0.45)}px;color:${color}` }, v ? String(v) : '');
    }
    function draw() {
      const cs = Math.floor((Math.min(window.innerWidth - 30, 420) - 4 * (N + 1)) / (N + 2));
      board.style.gridTemplateColumns = `${cs * 0.7}px repeat(${N},${cs}px) ${cs * 0.7}px`;
      board.style.gridTemplateRows = `${cs * 0.7}px repeat(${N},${cs}px) ${cs * 0.7}px`;
      board.innerHTML = '';
      const bad = new Set();
      for (let i = 0; i < N * N; i++) if (val[i]) { const r = i / N | 0, c = i % N; for (let k = 0; k < N; k++) if ((k !== c && val[r * N + k] === val[i]) || (k !== r && val[k * N + c] === val[i])) bad.add(i); }
      board.append(U.el('div'));
      for (let c = 0; c < N; c++) board.append(clueEl(clues.top[c], colOf(val, c), false, cs));
      board.append(U.el('div'));
      for (let r = 0; r < N; r++) {
        board.append(clueEl(clues.left[r], rowOf(val, r), false, cs));
        for (let c = 0; c < N; c++) {
          const i = r * N + c;
          const bg = done ? '#235c4a' : i === sel ? '#45508f' : given[i] ? '#22273f' : '#181c2f';
          board.append(U.el('div', { class: 'cell', style: `font-size:${cs * 0.5}px;background:${bg};border:2px solid ${i === sel ? '#ffb547' : '#2f3555'};color:${bad.has(i) ? '#ff6b6b' : given[i] ? '#e8eaf6' : '#ffb547'}`,
            onclick: () => { if (!given[i] && !done) { sel = i; draw(); } } }, val[i] ? String(val[i]) : ''));
        }
        board.append(clueEl(clues.right[r], rowOf(val, r), true, cs));
      }
      board.append(U.el('div'));
      for (let c = 0; c < N; c++) board.append(clueEl(clues.bottom[c], colOf(val, c), true, cs));
      board.append(U.el('div'));
      if (!done) {
        const b = U.best(`sky-${N}${hard ? 'q' : 'o'}`);
        ctx.status((bad.size ? 'Takrorlangan raqamlar bor! ' : '') + `Bo'sh: ${val.filter(v => !v).length}` + (b != null ? ` · Rekord: ${fmt(b)}` : ''));
      }
    }
    function input(d) {
      if (done || sel < 0 || given[sel]) return;
      val[sel] = d; started = true; draw();
      if (val.every((v, i) => v === sol[i])) {
        done = true; draw();
        const k = `sky-${N}${hard ? 'q' : 'o'}`, b = U.best(k, secs, false);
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
