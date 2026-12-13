GAMES.register({
  n: 26,
  id: 'nonogram',
  name: 'Nonogram',
  cat: 'boshqotirma',
  icon: '🖼️',
  players: '1 kishi',
  desc: `Raqamli ko'rsatmalar bo'yicha kataklarni bo'yab, yashirin rasmni toping.`,
  rules: `Har bir qator chap tomonidagi va har bir ustun tepasidagi raqamlar shu chiziqda ketma-ket bo'yalgan kataklar guruhlari uzunligini tartib bilan bildiradi.
Guruhlar orasida kamida bitta bo'sh katak bo'ladi.
"■ Bo'yash" rejimida katak bo'yaladi, "✕ Belgi" rejimida bo'sh deb belgilanadi (o'ng tugma ham ✕ qo'yadi).
Barmoq yoki sichqonchani sudrab bir nechta katakni birdan belgilash mumkin.
Bajarilgan ko'rsatmalar xiralashadi. "Tekshirish" xato chiziqlarni qizil bilan ko'rsatadi.
Har bir jumboq mantiqan yagona yechimga ega.`,
  start(root, ctx) {
    let N = 5, sol, st, rowClues, colClues, mode = 1, done, secs, started, showErr = false;
    const sizeSel = U.el('select', { onchange: e => { N = +e.target.value; newGame(); } },
      [5, 10].map(n => U.el('option', { value: n, text: `${n}×${n}` })));
    const fillBtn = U.el('button', { class: 'btn', onclick: () => { mode = 1; paintModes(); } }, '■ Bo\'yash');
    const crossBtn = U.el('button', { class: 'btn', onclick: () => { mode = 2; paintModes(); } }, '✕ Belgi');
    root.append(U.el('div', { class: 'row' }, [sizeSel, U.el('button', { class: 'btn primary', onclick: newGame }, 'Yangi'),
      U.el('button', { class: 'btn', onclick: () => { showErr = true; draw(); } }, 'Tekshirish')]),
      U.el('div', { class: 'row' }, [fillBtn, crossBtn]));
    const wrap = U.el('div', { style: 'display:grid;gap:4px;touch-action:none' });
    root.append(wrap);
    function paintModes() {
      for (const [b, m] of [[fillBtn, 1], [crossBtn, 2]]) { b.style.background = mode === m ? '#ffb547' : ''; b.style.color = mode === m ? '#1b1b1b' : ''; }
    }
    const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    ctx.every(() => { if (started && !done) secs++; }, 1000);

    const runs = line => { const out = []; let k = 0; for (const v of line) { if (v === 1) k++; else if (k) { out.push(k); k = 0; } } if (k) out.push(k); return out; };
    // line solver: known: -1 unknown, 0 empty, 1 filled. Returns new line or null if contradiction.
    function solveLine(known, clue) {
      const len = known.length, canF = Array(len).fill(false), canE = Array(len).fill(false);
      const memo = new Map();
      function ok(pos, k) { // can place clues k.. starting at pos; marks possibilities
        const key = pos * 64 + k; if (memo.has(key)) return memo.get(key);
        let res = false;
        if (k === clue.length) {
          res = true; for (let i = pos; i < len; i++) if (known[i] === 1) { res = false; break; }
          if (res) for (let i = pos; i < len; i++) canE[i] = true;
          memo.set(key, res); return res;
        }
        const L = clue[k];
        for (let s = pos; s + L <= len; s++) {
          // cells pos..s-1 empty
          let bad = false; for (let i = pos; i < s; i++) if (known[i] === 1) { bad = true; break; }
          if (bad) break;
          let fits = true; for (let i = s; i < s + L; i++) if (known[i] === 0) { fits = false; break; }
          if (!fits) continue;
          const end = s + L;
          if (end < len && known[end] === 1) continue;
          const nxt = end < len ? end + 1 : end;
          if (ok(nxt, k + 1)) {
            res = true;
            for (let i = pos; i < s; i++) canE[i] = true;
            for (let i = s; i < end; i++) canF[i] = true;
            if (end < len) canE[end] = true;
          }
        }
        memo.set(key, res); return res;
      }
      if (!ok(0, 0)) return null;
      return known.map((v, i) => canF[i] && canE[i] ? -1 : canF[i] ? 1 : 0);
    }
    function logicSolvable(rc, cc) {
      const g = Array.from({ length: N }, () => Array(N).fill(-1));
      let changed = true;
      while (changed) {
        changed = false;
        for (let r = 0; r < N; r++) { const nl = solveLine(g[r], rc[r]); if (!nl) return false; for (let c = 0; c < N; c++) if (nl[c] !== g[r][c]) { g[r][c] = nl[c]; changed = true; } }
        for (let c = 0; c < N; c++) { const col = g.map(row => row[c]); const nl = solveLine(col, cc[c]); if (!nl) return false; for (let r = 0; r < N; r++) if (nl[r] !== g[r][c]) { g[r][c] = nl[r]; changed = true; } }
      }
      return g.every(row => row.every(v => v !== -1));
    }
    function randomPic() {
      let g = Array.from({ length: N }, () => Array.from({ length: N }, () => Math.random() < (N === 5 ? 0.6 : 0.5) ? 1 : 0));
      if (N > 5) { // smooth so it looks more like a picture
        g = g.map((row, r) => row.map((v, c) => { let s = 0, t = 0; for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < N && cc >= 0 && cc < N) { s += g[rr][cc]; t++; } } return s * 2 > t || (s * 2 === t && v) ? 1 : 0; }));
      }
      return g;
    }
    function newGame() {
      let tries = 0;
      do {
        sol = randomPic(); tries++;
        rowClues = sol.map(runs); colClues = sol[0].map((_, c) => runs(sol.map(r => r[c])));
        const filled = sol.flat().filter(Boolean).length;
        if (filled < N * N * 0.35 || filled > N * N * 0.7) continue;
        if (logicSolvable(rowClues, colClues)) break;
      } while (tries < 400);
      st = Array.from({ length: N }, () => Array(N).fill(0)); // 0 empty, 1 filled, 2 cross
      done = false; secs = 0; started = false; showErr = false;
      build(); paintModes();
    }
    let cs, cellsEl, cellEls, rowEls, colEls;
    function build() {
      const avail = Math.min(window.innerWidth - 24, 520);
      const lw = N === 5 ? 64 : 84;
      cs = Math.max(22, Math.floor((avail - lw - 8) / N));
      const th = N === 5 ? 64 : 96;
      wrap.innerHTML = '';
      wrap.style.gridTemplateColumns = `${lw}px ${cs * N}px`;
      const top = U.el('div', { style: `display:grid;grid-template-columns:repeat(${N},${cs}px);height:${th}px` });
      colEls = colClues.map(cl => { const e = U.el('div', { style: `display:flex;flex-direction:column;justify-content:flex-end;align-items:center;font-size:${Math.min(15, cs * 0.5)}px;font-weight:700;line-height:1.15;padding-bottom:3px` },
        (cl.length ? cl : [0]).map(n => U.el('span', {}, String(n)))); top.append(e); return e; });
      const left = U.el('div', { style: `display:grid;grid-template-rows:repeat(${N},${cs}px)` });
      rowEls = rowClues.map(cl => { const e = U.el('div', { style: `display:flex;justify-content:flex-end;align-items:center;gap:6px;padding-right:6px;font-size:${Math.min(15, cs * 0.5)}px;font-weight:700` },
        (cl.length ? cl : [0]).map(n => U.el('span', {}, String(n)))); left.append(e); return e; });
      cellsEl = U.el('div', { style: `display:grid;grid-template-columns:repeat(${N},${cs}px);grid-template-rows:repeat(${N},${cs}px);border:2px solid #8890c0;border-radius:4px;touch-action:none;cursor:pointer` });
      cellEls = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const e = U.el('div', { style: `display:flex;align-items:center;justify-content:center;font-size:${cs * 0.55}px;color:#9aa0c3;box-sizing:border-box;` +
          `border-right:${c === N - 1 ? 0 : 1}px solid ${c % 5 === 4 ? '#8890c0' : '#2f3555'};border-bottom:${r === N - 1 ? 0 : 1}px solid ${r % 5 === 4 ? '#8890c0' : '#2f3555'}` });
        cellEls.push(e); cellsEl.append(e);
      }
      wrap.append(U.el('div'), top, left, cellsEl);
      cellsEl.addEventListener('contextmenu', e => e.preventDefault());
      cellsEl.addEventListener('pointerdown', down);
      cellsEl.addEventListener('pointermove', moveP);
      cellsEl.addEventListener('pointerup', () => { drag = null; });
      cellsEl.addEventListener('pointercancel', () => { drag = null; });
      draw();
    }
    let drag = null;
    function cellAt(e) {
      const rc = cellsEl.getBoundingClientRect();
      const c = Math.floor((e.clientX - rc.left) / (rc.width / N)), r = Math.floor((e.clientY - rc.top) / (rc.height / N));
      return r >= 0 && r < N && c >= 0 && c < N ? [r, c] : null;
    }
    function down(e) {
      if (done) return;
      e.preventDefault();
      const p = cellAt(e); if (!p) return;
      try { cellsEl.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      const m = e.button === 2 ? 2 : mode;
      const cur = st[p[0]][p[1]];
      drag = { to: cur === m ? 0 : m, from: cur };
      apply(p);
    }
    function moveP(e) { if (!drag) return; const p = cellAt(e); if (p) apply(p); }
    function apply([r, c]) {
      const cur = st[r][c];
      if (cur === drag.to) return;
      if (drag.to !== 0 && cur !== 0 && cur !== drag.from) return; // don't overwrite other marks while dragging
      if (drag.to === 0 && cur !== drag.from) return;
      st[r][c] = drag.to; started = true; showErr = false; draw(); check();
    }
    function lineOK(line, clue) { const a = runs(line.map(v => v === 1 ? 1 : 0)); return a.length === clue.length && a.every((x, i) => x === clue[i]); }
    function draw() {
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const e = cellEls[r * N + c], v = st[r][c];
        e.style.background = v === 1 ? (done ? '#5ad1a6' : '#ffb547') : '#1a1f36';
        e.textContent = v === 2 ? '✕' : '';
      }
      let bad = 0;
      for (let r = 0; r < N; r++) { const ok = lineOK(st[r], rowClues[r]); rowEls[r].style.color = ok ? '#5ad1a6' : '#e8eaf6'; rowEls[r].style.opacity = ok ? '0.5' : '1';
        if (showErr && !ok && st[r].some(v => v === 1)) { rowEls[r].style.color = '#ff6b6b'; bad++; } }
      for (let c = 0; c < N; c++) { const col = st.map(row => row[c]); const ok = lineOK(col, colClues[c]); colEls[c].style.color = ok ? '#5ad1a6' : '#e8eaf6'; colEls[c].style.opacity = ok ? '0.5' : '1';
        if (showErr && !ok && col.some(v => v === 1)) { colEls[c].style.color = '#ff6b6b'; bad++; } }
      if (!done) {
        if (showErr) ctx.status(bad ? `Mos kelmaydigan chiziqlar: ${bad} (qizil)` : 'Hozircha xato yo\'q, davom eting!');
        else { const b = U.best('nonogram-' + N); ctx.status('Rasmni toping' + (b != null ? ` · Rekord: ${fmt(b)}` : '')); }
      }
    }
    function check() {
      for (let r = 0; r < N; r++) if (!lineOK(st[r], rowClues[r])) return;
      for (let c = 0; c < N; c++) if (!lineOK(st.map(row => row[c]), colClues[c])) return;
      done = true; drag = null; draw();
      const b = U.best('nonogram-' + N, secs, false);
      ctx.status(`Siz yutdingiz! 🎉 Rasm topildi. Vaqt: ${fmt(secs)}` + (b === secs ? ' · Yangi rekord!' : ` · Rekord: ${fmt(b)}`));
    }
    newGame();
  },
});
