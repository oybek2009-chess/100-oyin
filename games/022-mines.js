GAMES.register({
  n: 22,
  id: 'mines',
  name: 'Minalar',
  cat: 'boshqotirma',
  icon: '💣',
  players: '1 kishi',
  desc: `Minalarni bosib olmasdan barcha xavfsiz kataklarni oching.`,
  rules: `Katakni bosib oching. Raqam atrofdagi 8 ta katakda nechta mina borligini ko'rsatadi.
Birinchi bosish har doim xavfsiz.
Bayroq qo'yish: sichqonchaning o'ng tugmasi yoki "🚩 Bayroq" rejimini yoqib bosish (telefon uchun).
Ochilgan raqamni bossangiz va atrofida yetarli bayroq bo'lsa, qolgan qo'shni kataklar ochiladi.
Barcha minasiz kataklarni ochsangiz — yutasiz. Minani ochsangiz — yutqazasiz.`,
  start(root, ctx) {
    const SIZES = { kichik: [9, 9, 10, 'Kichik 9×9'], orta: [12, 12, 24, `O'rta 12×12`], katta: [16, 16, 40, 'Katta 16×16'] };
    const NUMC = ['', '#5aa9ff', '#5ad1a6', '#ff6b6b', '#b48cff', '#ffb547', '#4fd6e0', '#e8eaf6', '#9aa0c3'];
    let size = 'kichik', R, C, M, mine, open, flag, cnt, first, over, secs, flagMode = false, cells;

    const sizeSel = U.el('select', { onchange: e => { size = e.target.value; reset(); } },
      Object.entries(SIZES).map(([k, v]) => U.el('option', { value: k, text: v[3] })));
    const flagBtn = U.el('button', { class: 'btn', onclick: () => { flagMode = !flagMode; paintFlagBtn(); } }, '🚩 Bayroq: o\'chiq');
    const info = U.el('span', { class: 'muted' });
    root.append(U.el('div', { class: 'row' }, [sizeSel, U.el('button', { class: 'btn primary', onclick: reset }, 'Yangi'), flagBtn]), info);
    const board = U.el('div', { style: 'display:grid;gap:2px;background:#2f3555;padding:3px;border-radius:8px;touch-action:manipulation' });
    root.append(board);
    board.addEventListener('contextmenu', e => e.preventDefault());

    function paintFlagBtn() {
      flagBtn.textContent = '🚩 Bayroq: ' + (flagMode ? 'yoqiq' : 'o\'chiq');
      flagBtn.style.background = flagMode ? '#ffb547' : '';
      flagBtn.style.color = flagMode ? '#1b1b1b' : '';
    }
    const nb = i => { const r = i / C | 0, c = i % C, out = [];
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { if (!dr && !dc) continue; const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < R && cc >= 0 && cc < C) out.push(rr * C + cc); }
      return out; };
    const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    ctx.every(() => { if (!first && !over) { secs++; updInfo(); } }, 1000);

    function reset() {
      [R, C, M] = SIZES[size];
      mine = Array(R * C).fill(false); open = Array(R * C).fill(false); flag = Array(R * C).fill(false); cnt = Array(R * C).fill(0);
      first = true; over = false; secs = 0;
      const cs = Math.max(17, Math.min(40, Math.floor((Math.min(window.innerWidth - 24, 560) - 6 - 2 * (C - 1)) / C)));
      board.style.gridTemplateColumns = `repeat(${C},${cs}px)`;
      board.innerHTML = ''; cells = [];
      for (let i = 0; i < R * C; i++) {
        const el = U.el('div', { style: `width:${cs}px;height:${cs}px;display:flex;align-items:center;justify-content:center;border-radius:4px;font-weight:700;font-size:${Math.floor(cs * 0.55)}px;cursor:pointer;user-select:none`,
          onclick: () => act(i, flagMode), oncontextmenu: e => { e.preventDefault(); act(i, true); } });
        cells.push(el); board.append(el);
      }
      paintFlagBtn(); drawAll();
      const b = U.best('mines-' + size);
      ctx.status('Istalgan katakni bosing' + (b != null ? ` · Rekord: ${fmt(b)}` : ''));
    }
    function updInfo() { info.textContent = `💣 ${M - flag.filter(Boolean).length}   ⏱ ${fmt(secs)}`; }
    function drawCell(i) {
      const el = cells[i];
      if (open[i]) {
        el.style.background = mine[i] ? '#7a2335' : '#0f1220';
        el.style.color = NUMC[cnt[i]] || '#fff';
        el.textContent = mine[i] ? '💣' : (cnt[i] || '');
      } else {
        el.style.background = '#2c335a';
        el.style.color = '#fff';
        el.textContent = flag[i] ? '🚩' : (over && mine[i] ? '💣' : '');
        if (over && flag[i] && !mine[i]) el.textContent = '❌';
      }
    }
    function drawAll() { for (let i = 0; i < R * C; i++) drawCell(i); updInfo(); }
    function place(safe) {
      const banned = new Set([safe, ...nb(safe)]);
      const pool = U.shuffle([...Array(R * C).keys()].filter(i => !banned.has(i)));
      for (let k = 0; k < M; k++) mine[pool[k]] = true;
      for (let i = 0; i < R * C; i++) cnt[i] = nb(i).filter(j => mine[j]).length;
    }
    function reveal(i) {
      const stack = [i];
      while (stack.length) {
        const j = stack.pop();
        if (open[j] || flag[j]) continue;
        open[j] = true; drawCell(j);
        if (!mine[j] && cnt[j] === 0) for (const k of nb(j)) if (!open[k]) stack.push(k);
      }
    }
    function act(i, asFlag) {
      if (over) return;
      if (asFlag) {
        if (open[i]) { if (!flagMode) return; } else { flag[i] = !flag[i]; drawCell(i); updInfo(); return; }
      }
      if (flag[i]) return;
      if (first) { place(i); first = false; ctx.status('O\'yin davom etmoqda...'); }
      const boom = [];
      if (open[i]) { // chord
        if (!cnt[i]) return;
        const ns = nb(i);
        if (ns.filter(j => flag[j]).length !== cnt[i]) return;
        for (const j of ns) if (!open[j] && !flag[j]) { if (mine[j]) boom.push(j); reveal(j); }
      } else { if (mine[i]) boom.push(i); reveal(i); }
      if (boom.length) {
        over = true; for (const j of boom) { open[j] = true; }
        drawAll(); ctx.status('Mina portladi! 💥 Yutqazdingiz. "Yangi" tugmasini bosing.');
        return;
      }
      let left = 0; for (let j = 0; j < R * C; j++) if (!open[j] && !mine[j]) left++;
      if (!left) {
        over = true;
        for (let j = 0; j < R * C; j++) if (mine[j]) flag[j] = true;
        drawAll();
        const b = U.best('mines-' + size, secs, false);
        ctx.status(`Siz yutdingiz! 🎉 Vaqt: ${fmt(secs)}` + (b === secs ? ' · Yangi rekord!' : ` · Rekord: ${fmt(b)}`));
      }
    }
    reset();
  },
});
