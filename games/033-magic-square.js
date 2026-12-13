GAMES.register({
  n: 33,
  id: 'magic-square',
  name: 'Sehrli kvadrat',
  cat: 'boshqotirma',
  icon: '✨',
  players: '1 kishi',
  desc: `Raqamlarni shunday joylashtiringki, barcha qator, ustun va diagonallar yig'indisi teng bo'lsin.`,
  rules: `3×3 rejim: 1 dan 9 gacha raqamlarni har biri bir marta ishlatib joylashtiring — har bir qator, ustun va ikkala diagonal yig'indisi 15 bo'lsin.
4×4 rejim: ba'zi raqamlar berilgan (qulflangan). Qolgan kataklarga 1–16 dan qolgan raqamlarni qo'ying — har bir chiziq yig'indisi 34 bo'lsin.
Katakni tanlang va pastdagi raqamni bosing (yoki klaviaturadan kiriting). Ishlatilgan raqam boshqa katakdan ko'chiriladi.
Chiziq yonidagi yig'indi to'g'ri bo'lsa yashil, oshib ketsa qizil bo'ladi. Har qanday to'g'ri yechim qabul qilinadi.`,
  start(root, ctx) {
    let mode = '3', N, T, val, given, sel, done, moves;
    const modeSel = U.el('select', { onchange: e => { mode = e.target.value; reset(); } }, [
      U.el('option', { value: '3', text: '3×3 (15)' }), U.el('option', { value: '4e', text: '4×4 oson' }), U.el('option', { value: '4h', text: '4×4 qiyin' })]);
    root.append(U.el('div', { class: 'row' }, [modeSel, U.el('button', { class: 'btn primary', onclick: reset }, 'Yangi'),
      U.el('button', { class: 'btn', onclick: () => { if (done) return; val = val.map((v, i) => given[i] ? v : 0); draw(); } }, 'Tozalash')]));
    const wrap = U.el('div', { style: 'display:grid;gap:4px;touch-action:manipulation' });
    const pad = U.el('div', { class: 'row', style: 'max-width:420px' });
    root.append(wrap, pad);

    // 4×4: 40 distinct base magic squares (hex digits = value-1), randomized by magic-preserving transforms:
    // same row/column permutation commuting with reflection (8), 8 symmetries of the square, complement 17-x.
    const BASE4 = ["07e93d4ac2b5f816","5a0f693cb4e187d2","9c36478b21edfa50","783c92d6e5a10f4b","fd0281e73a5c46b9","20fdec139b64578a","970e6da1b25c48f3","5a78b1e4c6932d0f","5f280a7db1c6e493","825f7cb0e3491da6","4cb3f7802a5d916e","56b81fc2e03da947","c0f37b482e1d95a6","78d21eb4a50fc369","e709a34d1cb658f2","d21eb47869a50fc3","32dce96154ba8f07","0d3e6b58f2c194a7","27d89c63eb1450af","a965738c04fbde12","df2031ec469ba857","61cbad079e3452f8","ce1320fd95a67b48","ea1503cf74b89d62","01fecd32b6857a49","74a9fc210b5e83d6","d42ba35c7e8109f6","fd2043cb187ea695","40bf7d2893c6ae51","8e173bc4d52a60f9","ea1573c89d2604fb","52cbf861ad34079e","6d3894a7eb5012cf","1d2e7b48a0f5c693","28d75fa0e41b936c","a2d54c3b9f0671e8","f4a1368d097ecb52","1f684a3db5c2e097","f1c206bd794a8e35","4c3b7f80916ea2d5"];
    const PERMS = [[0, 1, 2, 3], [0, 2, 1, 3], [1, 0, 3, 2], [1, 3, 0, 2], [2, 0, 3, 1], [2, 3, 0, 1], [3, 1, 2, 0], [3, 2, 1, 0]];
    function gen4() {
      const base = U.pick(BASE4).split('').map(h => parseInt(h, 16) + 1);
      const p = U.pick(PERMS), s = U.rand(8), cmp = Math.random() < 0.5, out = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
        let R = p[r], C = p[c];
        if (s & 1) C = 3 - C; if (s & 2) R = 3 - R; if (s & 4) [R, C] = [C, R];
        out[r * 4 + c] = cmp ? 17 - base[R * 4 + C] : base[R * 4 + C];
      }
      return out;
    }
    function reset() {
      N = mode === '3' ? 3 : 4; T = N === 3 ? 15 : 34;
      val = Array(N * N).fill(0); given = Array(N * N).fill(false);
      if (N === 4) {
        const sol = gen4();
        const k = mode === '4e' ? 8 : 5;
        for (const i of U.shuffle([...Array(16).keys()]).slice(0, k)) { val[i] = sol[i]; given[i] = true; }
      }
      sel = given.indexOf(false); done = false; moves = 0;
      draw();
    }
    function lines() {
      const L = [];
      for (let r = 0; r < N; r++) L.push({ k: 'r' + r, cells: [...Array(N).keys()].map(c => r * N + c) });
      for (let c = 0; c < N; c++) L.push({ k: 'c' + c, cells: [...Array(N).keys()].map(r => r * N + c) });
      L.push({ k: 'd0', cells: [...Array(N).keys()].map(i => i * N + i) });
      L.push({ k: 'd1', cells: [...Array(N).keys()].map(i => i * N + N - 1 - i) });
      return L;
    }
    function sumInfo(cells) {
      const s = cells.reduce((a, i) => a + val[i], 0), full = cells.every(i => val[i]);
      const color = full ? (s === T ? '#5ad1a6' : '#ff6b6b') : s > T ? '#ff6b6b' : '#9aa0c3';
      return { s, color };
    }
    function draw() {
      const cs = Math.floor(Math.min(window.innerWidth - 100, N === 3 ? 270 : 320) / N);
      wrap.innerHTML = '';
      wrap.style.gridTemplateColumns = `40px repeat(${N},${cs}px) 40px`;
      const L = lines(), by = Object.fromEntries(L.map(l => [l.k, sumInfo(l.cells)]));
      const lab = (info, extra = '') => U.el('div', { style: `display:flex;align-items:center;justify-content:center;color:${info.color};font-weight:700;font-size:15px;${extra}` }, String(info.s));
      // top row: anti-diagonal sum at top-right corner
      wrap.append(U.el('div'));
      for (let c = 0; c < N; c++) wrap.append(U.el('div'));
      wrap.append(lab(by.d1, 'height:30px'));
      for (let r = 0; r < N; r++) {
        wrap.append(U.el('div'));
        for (let c = 0; c < N; c++) {
          const i = r * N + c;
          const bg = i === sel ? '#45508f' : given[i] ? '#22273f' : '#181c2f';
          wrap.append(U.el('div', { class: 'cell', style: `height:${cs}px;font-size:${cs * 0.45}px;background:${done ? '#235c4a' : bg};color:${given[i] ? '#e8eaf6' : '#ffb547'};border:2px solid ${i === sel ? '#ffb547' : '#2f3555'}`,
            onclick: () => { if (!given[i] && !done) { sel = i; draw(); } } }, val[i] ? String(val[i]) : ''));
        }
        wrap.append(lab(by['r' + r]));
      }
      wrap.append(U.el('div'));
      for (let c = 0; c < N; c++) wrap.append(lab(by['c' + c], 'height:30px'));
      wrap.append(lab(by.d0, 'height:30px'));
      // pad
      pad.innerHTML = '';
      const usedSet = new Set(val.filter(Boolean));
      for (let d = 1; d <= N * N; d++) {
        const lockedHere = given.some((g, i) => g && val[i] === d);
        if (lockedHere) continue;
        pad.append(U.el('button', { class: 'btn', style: `width:44px;justify-content:center;font-size:17px;${usedSet.has(d) ? 'opacity:.4' : ''}`, onclick: () => input(d) }, String(d)));
      }
      pad.append(U.el('button', { class: 'btn', onclick: () => input(0) }, '⌫'));
      if (!done) {
        const b = U.best('magic-' + mode);
        ctx.status(`Maqsad: har bir chiziq yig'indisi ${T}` + (b != null ? ` · Rekord: ${b} yurish` : ''));
      }
    }
    function input(d) {
      if (done || sel < 0 || given[sel]) return;
      if (d) { const j = val.indexOf(d); if (j >= 0 && j !== sel) { if (given[j]) return; val[j] = 0; } }
      val[sel] = d; moves++;
      if (d) { // jump to next empty
        let k = sel; for (let t = 1; t <= N * N; t++) { const j = (sel + t) % (N * N); if (!given[j] && !val[j]) { k = j; break; } } sel = k;
      }
      draw(); check();
    }
    function check() {
      if (!val.every(Boolean)) return;
      if (lines().every(l => sumInfo(l.cells).s === T)) {
        done = true; draw();
        const b = U.best('magic-' + mode, moves, false);
        ctx.status(`Siz yutdingiz! 🎉 Sehrli kvadrat tayyor (${moves} yurish)` + (b === moves ? ' · Yangi rekord!' : ''));
      } else ctx.status('Hamma kataklar to\'ldi, lekin ba\'zi yig\'indilar noto\'g\'ri (qizil).');
    }
    let typed = '';
    ctx.on(window, 'keydown', e => {
      if (done) return;
      if (e.key >= '0' && e.key <= '9') {
        if (N === 3) { input(+e.key); return; }
        typed += e.key; const v = +typed;
        if (typed === '0') { typed = ''; input(0); return; }
        if (typed.length === 2 || v > 1) { typed = ''; if (v >= 1 && v <= 16) input(v); }
        else ctx.after(() => { if (typed === '1') { typed = ''; input(1); } }, 700);
      } else if (e.key === 'Backspace' || e.key === 'Delete') input(0);
    });
    reset();
  },
});
