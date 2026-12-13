GAMES.register({
  n: 38,
  id: 'same-blocks',
  name: 'Bir xil bloklar',
  cat: 'boshqotirma',
  icon: '🟪',
  players: '1 kishi',
  desc: `Bir xil rangli blok guruhlarini olib tashlab, maksimal ochko to'plang.`,
  rules: `Kamida 2 ta bir xil rangli qo'shni bloklardan iborat guruhni bosing — guruh yo'qoladi.
Yuqoridagi bloklar pastga tushadi, bo'sh ustunlar chapga suriladi.
Ochko: (n − 2)² — n ta blokli guruh uchun. Katta guruhlar ko'proq ochko beradi!
Maydonni butunlay tozalasangiz +1000 bonus. Guruh qolmasa, o'yin tugaydi.
Sichqoncha bilan guruh ustiga borsangiz u ajratib ko'rsatiladi. ↶ — oxirgi yurishni bekor qilish (bir marta).`,
  start(root, ctx) {
    const C = 15, R = 10;
    const COLORS = ['#ff6b6b', '#ffb547', '#5ad1a6', '#5aa9ff', '#b48cff'];
    let K = 4, g, score, over, prev, hover = null;
    const kSel = U.el('select', { onchange: e => { K = +e.target.value; reset(); } }, [U.el('option', { value: 4, text: '4 rang' }), U.el('option', { value: 5, text: '5 rang' })]);
    const undoBtn = U.el('button', { class: 'btn', onclick: undo }, '↶ Orqaga');
    const info = U.el('span', { class: 'muted' });
    root.append(U.el('div', { class: 'row' }, [kSel, U.el('button', { class: 'btn primary', onclick: reset }, 'Yangi o\'yin'), undoBtn, info]));
    const cs = Math.floor(Math.min(window.innerWidth - 24, 540) / C);
    const board = U.el('div', { style: `display:grid;grid-template-columns:repeat(${C},${cs}px);grid-template-rows:repeat(${R},${cs}px);background:#0b0e1a;border:2px solid #2f3555;border-radius:8px;padding:2px;touch-action:manipulation` });
    root.append(board);
    const els = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const e = U.el('div', { style: `margin:1px;border-radius:${cs * 0.22}px;cursor:pointer;transition:background .12s`,
        onclick: () => clickAt(r, c), onpointerenter: ev => { if (ev.pointerType === 'mouse') { hover = [r, c]; paint(); } } });
      els.push(e); board.append(e);
    }
    board.addEventListener('pointerleave', () => { hover = null; paint(); });
    // g[c][r]: column-major, r=0 bottom
    const at = (r, c) => (g[c] && g[c][R - 1 - r] != null ? g[c][R - 1 - r] : -1);
    function group(r, c) {
      const col = at(r, c); if (col < 0) return [];
      const seen = new Set([r * C + c]), st = [[r, c]], out = [];
      while (st.length) {
        const [y, x] = st.pop(); out.push([y, x]);
        for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const ny = y + dy, nx = x + dx;
          if (ny < 0 || ny >= R || nx < 0 || nx >= C || seen.has(ny * C + nx) || at(ny, nx) !== col) continue;
          seen.add(ny * C + nx); st.push([ny, nx]);
        }
      }
      return out;
    }
    function anyGroup() { for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const v = at(r, c); if (v < 0) continue; if ((c + 1 < C && at(r, c + 1) === v) || (r + 1 < R && at(r + 1, c) === v)) return true; } return false; }
    function reset() {
      g = Array.from({ length: C }, () => Array.from({ length: R }, () => U.rand(K)));
      score = 0; over = false; prev = null; hover = null; paint();
    }
    function paint() {
      const hg = hover && !over ? group(hover[0], hover[1]) : [];
      const hs = new Set(hg.length >= 2 ? hg.map(([r, c]) => r * C + c) : []);
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const v = at(r, c), e = els[r * C + c];
        e.style.background = v < 0 ? 'transparent' : COLORS[v];
        e.style.boxShadow = v < 0 ? 'none' : hs.has(r * C + c) ? '0 0 0 2px #fff inset' : 'inset 0 -3px 0 rgba(0,0,0,.25)';
        e.style.filter = hs.size && !hs.has(r * C + c) && v >= 0 ? 'brightness(.75)' : '';
      }
      undoBtn.style.opacity = prev && !over ? '1' : '0.4';
      const b = U.best('same-blocks-' + K);
      info.textContent = `Ochko: ${score}` + (b != null ? ` · Rekord: ${b}` : '');
      if (!over) ctx.status(hs.size ? `Guruh: ${hs.size} ta blok → +${(hs.size - 2) ** 2}` : 'Guruhni bosing');
    }
    function clickAt(r, c) {
      if (over) return;
      const grp = group(r, c);
      if (grp.length < 2) return;
      prev = { g: g.map(col => col.slice()), score };
      const kill = new Set(grp.map(([y, x]) => x * R + (R - 1 - y)));
      g = g.map((col, x) => col.filter((_, k) => !kill.has(x * R + k))).filter(col => col.length);
      score += (grp.length - 2) ** 2;
      if (!anyGroup()) {
        over = true;
        const left = g.reduce((a, col) => a + col.length, 0);
        if (!left) score += 1000;
        hover = null; paint();
        const b = U.best('same-blocks-' + K, score, true);
        ctx.status((left ? `O'yin tugadi! Qolgan bloklar: ${left}. ` : 'Maydon tozalandi! +1000 bonus! 🎉 ') + `Ochko: ${score}` + (b === score ? ' · Yangi rekord!' : ` · Rekord: ${b}`));
      } else { if (hover) hover = [r, c]; paint(); }
    }
    function undo() { if (!prev || over) return; g = prev.g; score = prev.score; prev = null; paint(); }
    reset();
  },
});
