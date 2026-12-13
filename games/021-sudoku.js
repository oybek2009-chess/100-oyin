GAMES.register({
  n: 21,
  id: 'sudoku',
  name: 'Sudoku',
  cat: 'boshqotirma',
  icon: '🔢',
  players: '1 kishi',
  desc: `9×9 jadvalni 1 dan 9 gacha raqamlar bilan to'ldiring.`,
  rules: `Har bir qator, har bir ustun va har bir 3×3 kvadratda 1 dan 9 gacha raqamlar bir martadan uchrashi kerak.
Katakni tanlang, so'ng pastdagi raqam tugmasini bosing (yoki klaviaturada 1–9 ni bosing).
✏️ Qoralama rejimida katakka kichik eslatma raqamlar yoziladi.
Bir-biriga zid raqamlar qizil rangda ko'rsatiladi. ↶ — oxirgi yurishni bekor qilish.
Klaviatura: strelkalar — tanlash, 1–9 — raqam, Backspace/0 — o'chirish, N — qoralama rejimi.
Har bir jumboqning yechimi yagona.`,
  start(root, ctx) {
    const DIFF = [['oson', 'Oson', 40], ['orta', `O'rta`, 32], ['qiyin', 'Qiyin', 25]];
    let diff = 'oson', sol, given, val, notes, sel, notesMode = false, hist, secs, done, started;

    // ---- solver (bitmask, MRV) ----
    const BOX = i => Math.floor(Math.floor(i / 9) / 3) * 3 + Math.floor((i % 9) / 3);
    function solve(g, limit, randomize) {
      const R = Array(9).fill(0), C = Array(9).fill(0), B = Array(9).fill(0);
      for (let i = 0; i < 81; i++) if (g[i]) { const m = 1 << g[i]; R[(i / 9) | 0] |= m; C[i % 9] |= m; B[BOX(i)] |= m; }
      let count = 0, first = null;
      (function rec() {
        if (count >= limit) return;
        let best = -1, bestMask = 0, bestN = 10;
        for (let i = 0; i < 81; i++) if (!g[i]) {
          const used = R[(i / 9) | 0] | C[i % 9] | B[BOX(i)];
          let n = 0; for (let d = 1; d <= 9; d++) if (!(used & (1 << d))) n++;
          if (n < bestN) { bestN = n; best = i; bestMask = used; if (n <= 1) break; }
        }
        if (best < 0) { count++; if (!first) first = g.slice(); return; }
        if (bestN === 0) return;
        let ds = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(d => !(bestMask & (1 << d)));
        if (randomize) U.shuffle(ds);
        const r = (best / 9) | 0, c = best % 9, b = BOX(best);
        for (const d of ds) {
          const m = 1 << d; g[best] = d; R[r] |= m; C[c] |= m; B[b] |= m;
          rec();
          g[best] = 0; R[r] &= ~m; C[c] &= ~m; B[b] &= ~m;
          if (count >= limit) return;
        }
      })();
      return { count, first };
    }
    function generate(target) {
      const full = solve(Array(81).fill(0), 1, true).first;
      const g = full.slice(); let givens = 81;
      for (const i of U.shuffle([...Array(81).keys()])) {
        if (givens <= target) break;
        const keep = g[i]; g[i] = 0;
        if (solve(g.slice(), 2, false).count !== 1) g[i] = keep; else givens--;
      }
      return { full, puzzle: g };
    }

    // ---- UI ----
    const W = Math.min(window.innerWidth - 24, 450);
    const cs = Math.floor(W / 9);
    const diffSel = U.el('select', { onchange: e => { diff = e.target.value; newGame(); } },
      DIFF.map(([v, t]) => U.el('option', { value: v, text: t })));
    const timeEl = U.el('span', { class: 'muted', style: 'min-width:60px;text-align:center' }, '0:00');
    const noteBtn = U.el('button', { class: 'btn', onclick: () => { notesMode = !notesMode; draw(); } }, '✏️ Qoralama');
    root.append(U.el('div', { class: 'row' }, [diffSel, U.el('button', { class: 'btn primary', onclick: newGame }, 'Yangi'), timeEl]));
    const board = U.el('div', { style: `display:grid;grid-template-columns:repeat(9,${cs}px);grid-template-rows:repeat(9,${cs}px);border:2px solid #8890c0;border-radius:6px;overflow:hidden;background:#181c2f;touch-action:manipulation` });
    root.append(board);
    const pad = U.el('div', { class: 'row', style: `max-width:${W}px` });
    const padBtns = [];
    for (let d = 1; d <= 9; d++) { const b = U.el('button', { class: 'btn', style: `width:${Math.max(34, Math.floor(W / 9) - 8)}px;justify-content:center;font-size:18px;padding:8px 0`, onclick: () => input(d) }, String(d)); padBtns.push(b); pad.append(b); }
    root.append(pad, U.el('div', { class: 'row' }, [
      noteBtn,
      U.el('button', { class: 'btn', onclick: () => input(0) }, '⌫ O\'chirish'),
      U.el('button', { class: 'btn', onclick: undo }, '↶ Orqaga'),
    ]));

    const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    ctx.every(() => { if (started && !done) { secs++; timeEl.textContent = fmt(secs); } }, 1000);

    function newGame() {
      ctx.status('Jumboq tayyorlanmoqda...');
      ctx.after(() => {
        const target = DIFF.find(d => d[0] === diff)[2];
        const { full, puzzle } = generate(target);
        sol = full; given = puzzle.map(Boolean); val = puzzle.slice();
        notes = Array.from({ length: 81 }, () => new Set());
        sel = given.indexOf(false); hist = []; secs = 0; done = false; started = true;
        timeEl.textContent = '0:00';
        draw(); statusMsg();
      }, 20);
    }
    function statusMsg() {
      if (done) return;
      const b = U.best('sudoku-' + diff);
      const left = val.filter(v => !v).length;
      ctx.status(`Bo'sh kataklar: ${left}` + (b != null ? ` · Rekord: ${fmt(b)}` : ''));
    }
    function conflicts() {
      const bad = new Set();
      for (let i = 0; i < 81; i++) if (val[i]) for (let j = i + 1; j < 81; j++) if (val[j] === val[i]) {
        if ((i / 9 | 0) === (j / 9 | 0) || i % 9 === j % 9 || BOX(i) === BOX(j)) { bad.add(i); bad.add(j); }
      }
      return bad;
    }
    function draw() {
      if (!val) return;
      noteBtn.style.borderColor = notesMode ? '#ffb547' : '';
      noteBtn.style.color = notesMode ? '#ffb547' : '';
      const bad = conflicts();
      const sv = sel >= 0 ? val[sel] : 0;
      board.innerHTML = '';
      for (let i = 0; i < 81; i++) {
        const r = i / 9 | 0, c = i % 9;
        const peer = sel >= 0 && (r === (sel / 9 | 0) || c === sel % 9 || BOX(i) === BOX(sel));
        let bg = '#181c2f';
        if (peer) bg = '#20253f';
        if (sv && val[i] === sv) bg = '#2d3766';
        if (i === sel) bg = '#45508f';
        const color = bad.has(i) ? '#ff6b6b' : given[i] ? '#e8eaf6' : '#ffb547';
        const st = `background:${bg};color:${color};font-size:${Math.floor(cs * 0.55)}px;font-weight:${given[i] ? 700 : 600};display:flex;align-items:center;justify-content:center;cursor:pointer;` +
          `border-right:${c === 8 ? 0 : (c % 3 === 2 ? 2 : 1)}px solid ${c % 3 === 2 ? '#8890c0' : '#2f3555'};` +
          `border-bottom:${r === 8 ? 0 : (r % 3 === 2 ? 2 : 1)}px solid ${r % 3 === 2 ? '#8890c0' : '#2f3555'};`;
        let content = val[i] ? String(val[i]) : '';
        const cell = U.el('div', { style: st, onclick: () => { sel = i; draw(); } });
        if (!val[i] && notes[i].size) {
          const ng = U.el('div', { style: `display:grid;grid-template-columns:repeat(3,1fr);width:100%;height:100%;font-size:${Math.max(8, Math.floor(cs * 0.24))}px;color:#9aa0c3;font-weight:400;line-height:1` });
          for (let d = 1; d <= 9; d++) ng.append(U.el('span', { style: 'display:flex;align-items:center;justify-content:center' }, notes[i].has(d) ? String(d) : ''));
          cell.append(ng);
        } else cell.textContent = content;
        board.append(cell);
      }
      // remaining counts on pad
      for (let d = 1; d <= 9; d++) padBtns[d - 1].style.opacity = val.filter(v => v === d).length >= 9 ? '0.35' : '1';
    }
    function input(d) {
      if (done || !val || sel < 0 || given[sel]) return;
      const prev = { i: sel, v: val[sel], n: new Set(notes[sel]) };
      if (notesMode && d) {
        if (val[sel]) return;
        notes[sel].has(d) ? notes[sel].delete(d) : notes[sel].add(d);
      } else {
        if (val[sel] === d && d) d = 0;
        val[sel] = d; if (d) notes[sel].clear();
        if (d) { // clear this digit from notes of peers
          for (let j = 0; j < 81; j++) if ((j / 9 | 0) === (sel / 9 | 0) || j % 9 === sel % 9 || BOX(j) === BOX(sel)) notes[j].delete(d);
        }
      }
      hist.push(prev);
      draw(); check();
    }
    function undo() {
      if (done || !hist || !hist.length) return;
      const h = hist.pop(); val[h.i] = h.v; notes[h.i] = h.n; sel = h.i; draw(); statusMsg();
    }
    function check() {
      if (val.every((v, i) => v === sol[i])) {
        done = true;
        const b = U.best('sudoku-' + diff, secs, false);
        ctx.status(`Siz yutdingiz! 🎉 Vaqt: ${fmt(secs)}` + (b === secs ? ' · Yangi rekord!' : ` · Rekord: ${fmt(b)}`));
      } else if (val.every(Boolean)) ctx.status('Jadval to\'ldi, lekin xatolar bor. Qizil kataklarni tekshiring.');
      else statusMsg();
    }
    ctx.on(window, 'keydown', e => {
      if (!val || done) return;
      const k = e.key;
      if (k >= '1' && k <= '9') { input(+k); e.preventDefault(); }
      else if (k === '0' || k === 'Backspace' || k === 'Delete') { input(0); e.preventDefault(); }
      else if (k === 'n' || k === 'N') { notesMode = !notesMode; draw(); }
      else if (k.startsWith('Arrow')) {
        e.preventDefault(); if (sel < 0) sel = 0;
        let r = sel / 9 | 0, c = sel % 9;
        if (k === 'ArrowUp') r = (r + 8) % 9; if (k === 'ArrowDown') r = (r + 1) % 9;
        if (k === 'ArrowLeft') c = (c + 8) % 9; if (k === 'ArrowRight') c = (c + 1) % 9;
        sel = r * 9 + c; draw();
      }
    });
    newGame();
  },
});
