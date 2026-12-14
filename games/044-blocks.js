// Blok Pazl — 8×8 block-placing puzzle: drag pieces in, fill rows/columns to clear them.
// Piece generator ("qulay bloklar"): every set of 3 is checked to be placeable in some order,
// prefers sets that can complete a line, and gives smaller pieces when the board is crowded.
GAMES.register({
  n: 44, id: 'blocks', name: 'Blok Pazl', cat: 'boshqotirma', icon: 'gi:stone-block', players: '1 kishi',
  desc: "Bloklarni 8×8 maydonga joylang, to'lgan qator va ustunlarni portlating.",
  cover: (() => {
    const P = 'blocks-';
    const COL = ['#ff5c7a', '#ffb547', '#5ad1a6', '#56b4f0', '#b07cff', '#ff8a3d'];
    const cell = (x, y, c, s = 20) => `<g><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="4" fill="${c}"/><rect x="${x + 2}" y="${y + 2}" width="${s - 4}" height="${(s - 4) / 2.4}" rx="2" fill="#fff" opacity=".28"/><rect x="${x}" y="${y + s - 4}" width="${s}" height="4" rx="2" fill="#000" opacity=".22"/></g>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d1846"/><stop offset="1" stop-color="#0b2140"/></linearGradient><radialGradient id="${P}gl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd166" stop-opacity=".55"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient><filter id="${P}sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity=".5"/></filter></defs>`;
    s += `<rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += `<g fill="#fff" opacity=".05"><circle cx="290" cy="30" r="40"/><circle cx="20" cy="190" r="50"/></g>`;
    // board
    s += `<rect x="40" y="14" width="176" height="176" rx="12" fill="#0d1230" stroke="#2c3570" stroke-width="2" filter="url(#${P}sh)"/>`;
    const grid = ['..AA..B.', '.AAA..B.', 'CC....BD', 'C..EE..D', 'FFFF.FFF', '...EE..D', '.B....DD', '.BB.CCC.'];
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const ch = grid[r][c], x = 48 + c * 20.2, y = 22 + r * 20.2;
      if (ch === '.') s += `<rect x="${x}" y="${y}" width="18" height="18" rx="3" fill="#1a2150"/>`;
      else s += cell(x, y, ch === 'F' ? '#ffd166' : COL['ABCDE'.indexOf(ch)], 18);
    }
    // clearing row glow
    s += `<rect x="44" y="99" width="168" height="26" rx="8" fill="url(#${P}gl)"/>`;
    s += `<g fill="#fff"><circle cx="140" cy="112" r="2.5"/><circle cx="120" cy="104" r="1.8"/><circle cx="200" cy="118" r="2"/><circle cx="60" cy="106" r="1.6"/></g>`;
    // piece being dragged in
    s += `<g transform="rotate(-8 262 120)" filter="url(#${P}sh)">${cell(238, 84, '#b07cff', 24)}${cell(238, 110, '#b07cff', 24)}${cell(264, 110, '#b07cff', 24)}${cell(290, 110, '#b07cff', 24)}</g>`;
    s += `<g>${cell(246, 160, '#56b4f0', 16)}${cell(264, 160, '#56b4f0', 16)}${cell(282, 160, '#56b4f0', 16)}</g>`;
    s += `<path d="M300 150 l10 -6 l-2 11 z" fill="#ffd166"/>`;
    return s + '</svg>';
  })(),
  rules: "Pastda 3 ta blok beriladi — ularni sudrab 8×8 maydonga joylang.\nQator yoki ustun to'liq to'lsa, u portlab yo'qoladi va ochko beradi.\nBir yurishda bir nechta qator portlasa — ko'proq ochko (1 qator 10, 2 qator 30, 3 qator 60...).\nKetma-ket portlatsangiz kombo oshadi va ochko ko'payadi; 3 yurish portlatmasangiz kombo tugaydi.\nMaydon butunlay bo'shasa +300 bonus.\nUchala blok joylangach, yangi 3 ta beriladi. Har bir to'plamni qandaydir tartibda joylash mumkin bo'ladi — maydon to'lganda kichikroq bloklar ko'proq chiqadi.\nBlokni burish mumkin emas. Hech bir blok sig'masa — o'yin tugaydi.\n«Maslahat» tugmasi (H) eng yaxshi joyni ko'rsatadi. «Bekor» (Z) oxirgi yurishni qaytaradi — har o'yinda 3 marta.\nO'yin oxirida natija va statistika ko'rsatiladi; rekordni yangilasangiz — g'alaba.\nSichqoncha yoki barmoq bilan sudrang; telefonda blok barmoq ustida ko'rinadi.",
  start(root, ctx) {
    const OV = (p, o) => { const ic = o.icon; const ov = U.overlay(p, Object.assign({}, o, { icon: null })); if (ic) { const [n, c] = ic.split('|'); ov.prepend(U.el('div', { style: `line-height:0;filter:drop-shadow(0 0 16px ${c}99);animation:pop .35s var(--ease) both` }, [U.icon(n, { size: 60, color: c })])); } return ov; };
    const L = (n, txt) => U.el('span', { style: 'display:inline-flex;align-items:center;gap:4px' }, [U.icon(n), txt]);

    const N = 8, W = 480, H = 660, C = 52, X0 = (W - N * C) / 2, Y0 = 22, TRAY_Y = Y0 + N * C + 26, SLOT_W = W / 3, TS = 26;
    const PAL = ['#ff5c7a', '#ffb547', '#5ad1a6', '#56b4f0', '#b07cff', '#ff8a3d', '#4fd1e8'];
    const LIGHT = ['#ffc0cd', '#ffe2a8', '#c4f5e2', '#cbe8ff', '#e2d1ff', '#ffd1b0', '#c4f3fb'];
    const DARK = ['#a3203e', '#b8700f', '#1f8a64', '#2560a8', '#6a3cc0', '#b5551a', '#1d8aa0'];

    // ---- shapes: '#' = block, '/' = new row; [pattern, weight]
    const DEFS = [
      ['#', 1.6], ['##', 2.4], ['#/#', 2.4], ['###', 2.4], ['#/#/#', 2.4], ['####', 1.6], ['#/#/#/#', 1.6], ['#####', .8], ['#/#/#/#/#', .8],
      ['##/##', 2.6], ['###/###/###', .7], ['###/###', 1.1], ['##/##/##', 1.1],
      ['##/#.', 1.6], ['##/.#', 1.6], ['#./##', 1.6], ['.#/##', 1.6],
      ['#./#./##', .9], ['.#/.#/##', .9], ['##/#./#.', .9], ['##/.#/.#', .9], ['###/#..', .9], ['###/..#', .9], ['#../###', .9], ['..#/###', .9],
      ['###/.#.', 1], ['.#./###', 1], ['#./##/#.', 1], ['.#/##/.#', 1],
      ['##./.##', .8], ['.##/##.', .8], ['#./##/.#', .8], ['.#/##/#.', .8],
      ['###/#../#..', .6], ['###/..#/..#', .6], ['#../#../###', .6], ['..#/..#/###', .6],
    ];
    const SHAPES = DEFS.map(([p, w]) => {
      const cells = []; p.split('/').forEach((row, r) => [...row].forEach((ch, c) => { if (ch === '#') cells.push([r, c]); }));
      const h = Math.max(...cells.map(x => x[0])) + 1, wd = Math.max(...cells.map(x => x[1])) + 1;
      return { cells, h, w: wd, n: cells.length, wt: w };
    });

    // ---- board helpers (board = Int8Array(64), -1 = empty)
    const canPlace = (b, sh, r, c) => {
      if (r < 0 || c < 0 || r + sh.h > N || c + sh.w > N) return false;
      for (const [dr, dc] of sh.cells) if (b[(r + dr) * N + c + dc] >= 0) return false;
      return true;
    };
    // returns {board, rows:[], cols:[]} (new board, lines already cleared)
    function placeOn(b, sh, r, c, col) {
      const nb = Int8Array.from(b);
      for (const [dr, dc] of sh.cells) nb[(r + dr) * N + c + dc] = col;
      const rows = [], cols = [];
      for (let i = 0; i < N; i++) {
        let fr = true, fc = true;
        for (let j = 0; j < N; j++) { if (nb[i * N + j] < 0) fr = false; if (nb[j * N + i] < 0) fc = false; }
        if (fr) rows.push(i); if (fc) cols.push(i);
      }
      for (const i of rows) for (let j = 0; j < N; j++) nb[i * N + j] = -1;
      for (const i of cols) for (let j = 0; j < N; j++) nb[j * N + i] = -1;
      return { board: nb, rows, cols };
    }
    const fits = (b, sh) => { for (let r = 0; r <= N - sh.h; r++) for (let c = 0; c <= N - sh.w; c++) if (canPlace(b, sh, r, c)) return true; return false; };
    // can all pieces be placed in some order? (with clears between) — bounded search
    function solvable(b, list, budget) {
      if (!list.length) return true;
      for (let i = 0; i < list.length; i++) {
        const sh = list[i], rest = list.filter((_, k) => k !== i);
        for (let r = 0; r <= N - sh.h; r++) for (let c = 0; c <= N - sh.w; c++) {
          if (!canPlace(b, sh, r, c)) continue;
          if (--budget.n < 0) return false;
          if (solvable(placeOn(b, sh, r, c, 0).board, rest, budget)) return true;
        }
      }
      return false;
    }
    // best single placement value for a shape: lines cleared*10 + contact with walls/blocks
    function bestMove(b, sh) {
      let best = null;
      for (let r = 0; r <= N - sh.h; r++) for (let c = 0; c <= N - sh.w; c++) {
        if (!canPlace(b, sh, r, c)) continue;
        const res = placeOn(b, sh, r, c, 0), lines = res.rows.length + res.cols.length;
        let touch = 0;
        for (const [dr, dc] of sh.cells) {
          const R = r + dr, Cc = c + dc;
          for (const [a, d] of [[R - 1, Cc], [R + 1, Cc], [R, Cc - 1], [R, Cc + 1]]) if (a < 0 || d < 0 || a >= N || d >= N || b[a * N + d] >= 0) touch++;
        }
        let holes = 0; // isolated single empty cells left behind
        const nb = res.board;
        for (let i = 0; i < N * N; i++) if (nb[i] < 0) {
          const R = i / N | 0, Cc = i % N;
          if ([[R - 1, Cc], [R + 1, Cc], [R, Cc - 1], [R, Cc + 1]].every(([a, d]) => a < 0 || d < 0 || a >= N || d >= N || nb[a * N + d] >= 0)) holes++;
        }
        const v = lines * 100 + touch * 2 - holes * 12;
        if (!best || v > best.v) best = { r, c, v, lines };
      }
      return best;
    }
    function pickShape(fill) {
      const ws = SHAPES.map(s => s.wt * (fill > .45 ? (s.n <= 3 ? 2.2 : s.n >= 6 ? .35 : 1) : fill < .15 ? (s.n >= 4 ? 1.3 : .9) : 1));
      let t = Math.random() * ws.reduce((a, x) => a + x, 0);
      for (let i = 0; i < SHAPES.length; i++) { t -= ws[i]; if (t <= 0) return SHAPES[i]; }
      return SHAPES[0];
    }
    function deal() {
      let filled = 0; for (let i = 0; i < N * N; i++) if (board[i] >= 0) filled++;
      const fill = filled / (N * N), cands = [];
      for (let a = 0; a < 60 && cands.length < 10; a++) {
        const set = [pickShape(fill), pickShape(fill), pickShape(fill)];
        if (!solvable(board, set, { n: 6000 })) continue;
        const help = Math.max(...set.map(s => { const m = bestMove(board, s); return m ? m.lines : 0; }));
        cands.push({ set, help: help + Math.random() * .5 });
      }
      let set;
      if (cands.length) {
        const helpful = Math.random() < (fill > .35 ? .85 : .55);
        set = helpful ? cands.sort((p, q) => q.help - p.help)[0].set : U.pick(cands).set;
      } else {
        // crowded board: give pieces that each fit somewhere, clearing ones first
        const ok = SHAPES.filter(s => fits(board, s)).map(s => ({ s, m: bestMove(board, s) })).sort((p, q) => q.m.v - p.m.v + (Math.random() - .5) * 20);
        set = ok.length ? [0, 1, 2].map(i => ok[Math.min(i, ok.length - 1)].s) : [pickShape(1), pickShape(1), pickShape(1)];
      }
      tray = set.map(sh => ({ sh, col: U.rand(PAL.length), used: false, pop: 1 }));
    }

    // ---- state
    let board, tray, score, combo, dry, best = U.best('blocks'), recordBeaten, state = 'idle', drag = null, hint = null, gameNo = 0;
    let stats = { pieces: 0, lines: 0, maxCombo: 0, clears: 0 }, t0 = 0, undoSnap = null, undoLeft = 0;
    let clearing = [], parts = [], pops = [], placed = [], shake = 0, t = 0, flashLines = [];
    const sb = U.scoreboard(); sb.classList.add('bp-sb');
    root.append(U.el('style', { text: '@media (max-width:640px){.bp-sb{gap:6px;flex-wrap:nowrap;width:100%}.bp-sb .score{min-width:0;flex:1;padding:6px 4px}.bp-sb .score small{font-size:11px;white-space:nowrap}.bp-sb .score b{font-size:20px}}' }));
    const hintBtn = U.el('button', { class: 'btn sm', onclick: () => showHint() }, [U.icon('lu:lightbulb'), ' Maslahat']);
    const newBtn = U.el('button', { class: 'btn sm primary', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), " Yangi o'yin"]);
    const undoBtn = U.el('button', { class: 'btn sm', onclick: () => undo(), title: 'Oxirgi yurishni bekor qilish (Z)' }, [U.icon('lu:undo-2'), ' Bekor']);
    root.append(U.el('div', { class: 'toolbar' }, [newBtn, undoBtn, hintBtn]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    root.append(U.el('p', { class: 'muted', style: 'text-align:center;margin:0;font-size:13px', text: "Blokni pastdan sudrab maydonga qo'ying · qator yoki ustunni to'ldiring" }));

    function board_() {
      sb.set([
        { label: L('lu:star', 'Ochko'), value: score ?? 0, cls: 'p2', active: state === 'play' },
        { label: L('lu:flame', 'Kombo'), value: combo ? '×' + (combo + 1) : '—', cls: combo ? 'p1' : '' },
        { label: L('lu:layers', 'Qatorlar'), value: stats.lines },
        { label: L('lu:trophy', 'Rekord'), value: best ?? '—', cls: 'p3' },
      ]);
      undoBtn.disabled = !(state === 'play' && undoSnap && undoLeft > 0);
      undoBtn.lastChild.textContent = ' Bekor (' + undoLeft + ')';
      hintBtn.disabled = state !== 'play';
    }
    function newGame() {
      gameNo++; best = U.best('blocks');
      board = new Int8Array(N * N).fill(-1); score = 0; combo = 0; dry = 0; recordBeaten = false;
      stats = { pieces: 0, lines: 0, maxCombo: 0, clears: 0 }; t0 = performance.now(); undoSnap = null; undoLeft = 3; shake = 0;
      clearing = []; parts = []; pops = []; placed = []; drag = null; hint = null; flashLines = [];
      deal(); state = 'play'; wrap.querySelectorAll('.overlay').forEach(o => o.remove());
      ctx.status("Blokni maydonga sudrang"); board_();
    }
    function addScore(n) {
      score += n;
      if (best != null && score > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!', 1600, 'lu:trophy'); }
    }
    function showHint() {
      if (state !== 'play') return;
      let bestH = null;
      tray.forEach((p, i) => { if (p.used) return; const m = bestMove(board, p.sh); if (m && (!bestH || m.v > bestH.v)) bestH = Object.assign({ i }, m); });
      if (!bestH) return;
      hint = { i: bestH.i, r: bestH.r, c: bestH.c, life: 2.2 }; ctx.sound('tick');
      ctx.status(bestH.lines ? `Bu joy ${bestH.lines} ta qatorni portlatadi` : 'Eng qulay joy belgilandi');
    }
    // one-step undo (3 per game): restores board, tray, score and combo as before the last placement
    function undo() {
      if (state !== 'play' || !undoSnap || undoLeft <= 0) { ctx.sound('error'); return; }
      const u = undoSnap; undoSnap = null; undoLeft--;
      board = u.board; tray = u.tray; score = u.score; combo = u.combo; dry = u.dry; stats = u.stats; recordBeaten = u.recordBeaten;
      clearing = []; flashLines = []; placed = []; hint = null; drag = null;
      ctx.sound('move'); ctx.status(`Yurish bekor qilindi · yana ${undoLeft} marta mumkin`); board_();
    }
    function burst(x, y, col, n, sp) {
      for (let i = 0; i < n && parts.length < 400; i++) { const a = Math.random() * 6.28, v = sp * (.3 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, life: .5 + Math.random() * .5, max: 1, c: Math.random() < .35 ? LIGHT[col] : PAL[col], s: 3 + Math.random() * 5, rot: Math.random() * 6 }); }
    }
    function commit(i, r, c) {
      undoSnap = { board: Int8Array.from(board), tray: tray.map(x => Object.assign({}, x, { pop: 1 })), score, combo, dry, stats: Object.assign({}, stats), recordBeaten };
      const p = tray[i], res = placeOn(board, p.sh, r, c, p.col);
      stats.pieces++;
      const before = board; board = res.board; p.used = true; hint = null;
      for (const [dr, dc] of p.sh.cells) placed.push({ r: r + dr, c: c + dc, life: .25 });
      let pts = p.sh.n;
      const lines = res.rows.length + res.cols.length;
      if (lines) {
        const seen = new Set();
        // the just-placed cells count as part of the line too
        const merged = Int8Array.from(before); for (const [dr, dc] of p.sh.cells) merged[(r + dr) * N + c + dc] = p.col;
        for (const R of res.rows) for (let j = 0; j < N; j++) { const k = R * N + j; if (!seen.has(k)) { seen.add(k); clearing.push({ r: R, c: j, col: merged[k], life: .45, delay: j * .025 }); burst(X0 + j * C + C / 2, Y0 + R * C + C / 2, merged[k], 4, 220); } }
        for (const Cc of res.cols) for (let j = 0; j < N; j++) { const k = j * N + Cc; if (!seen.has(k)) { seen.add(k); clearing.push({ r: j, c: Cc, col: merged[k], life: .45, delay: j * .025 }); burst(X0 + Cc * C + C / 2, Y0 + j * C + C / 2, merged[k], 4, 220); } }
        flashLines = [...res.rows.map(x => ({ row: x, life: .5 })), ...res.cols.map(x => ({ col: x, life: .5 }))];
        const base = 10 * lines * (lines + 1) / 2;
        const gained = base * (combo + 1);
        pts += gained; combo++; dry = 0; stats.lines += lines; stats.maxCombo = Math.max(stats.maxCombo, combo);
        let cx = 0, cy = 0; for (const [dr, dc] of p.sh.cells) { cx += X0 + (c + dc + .5) * C; cy += Y0 + (r + dr + .5) * C; }
        cx /= p.sh.n; cy /= p.sh.n;
        pops.push({ x: cx, y: cy, txt: '+' + gained, col: '#ffd166', life: 1.3, size: 26 + Math.min(lines, 4) * 4 });
        if (combo > 1) pops.push({ x: cx, y: cy - 34, txt: 'Kombo ×' + combo, col: '#ff8a3d', life: 1.3, size: 20 });
        const words = ['', 'Zo\'r!', 'Ajoyib!', 'Super!', 'Afsonaviy!'];
        if (lines >= 2) pops.push({ x: W / 2, y: Y0 + N * C / 2, txt: words[Math.min(lines, 4)], col: '#fff', life: 1.2, size: 40 });
        shake = Math.min(14, 3 + lines * 3);
        ctx.sound(lines >= 2 ? 'win' : 'coin');
        if (board.every(v => v < 0)) { pts += 300; stats.clears++; pops.push({ x: W / 2, y: Y0 + N * C / 2 + 44, txt: "Toza maydon! +300", col: '#5ad1a6', life: 1.8, size: 24 }); U.confetti(60); }
        ctx.status(lines === 1 ? '1 qator portladi!' : `${lines} qator portladi!`);
      } else {
        ctx.sound('place'); dry++;
        if (dry >= 3 && combo) { combo = 0; ctx.status('Kombo tugadi'); }
      }
      addScore(pts); board_();
      if (tray.every(x => x.used)) deal();
      checkOver();
    }
    function checkOver() {
      if (tray.some(p => !p.used && fits(board, p.sh))) return;
      state = 'over'; ctx.sound('error'); shake = 8; undoSnap = null;
      const old = best; if (score > 0) best = U.best('blocks', score);
      const first = old == null && score > 0, rec = old != null && score > old; board_();
      const secs = (performance.now() - t0) / 1000, my = gameNo;
      const summary = `${stats.pieces} blok · ${stats.lines} qator · eng katta kombo ×${Math.max(1, stats.maxCombo)} · ${U.fmtTime(secs)}`;
      ctx.after(() => {
        if (my !== gameNo) return;
        if (rec) ctx.win(`Yangi rekord: ${score} ochko! (oldingi: ${old})`);
        else ctx.done(first ? `Joy qolmadi. Ochko: ${score} — birinchi natija rekord sifatida saqlandi` : `Joy qolmadi. Ochko: ${score} · rekord: ${best}`);
        OV(wrap, { icon: rec ? 'gi:trophy-cup|#ffd166' : 'gi:stone-block|#b07cff', title: rec ? 'Yangi rekord!' : 'Joy qolmadi', big: score, text: `${summary}. Rekord: ${best ?? '—'}`, button: "Qayta o'ynash", onClick: () => newGame() });
      }, 900);
    }

    // ---- input
    const slotOf = (p) => p.y > TRAY_Y - 10 ? Math.min(2, Math.max(0, Math.floor(p.x / SLOT_W))) : -1;
    function dropCell(d) {
      const sh = tray[d.i].sh;
      const x = d.x - sh.w * C / 2, y = d.y - d.lift - sh.h * C / 2;
      return [Math.round((y - Y0) / C), Math.round((x - X0) / C)];
    }
    ctx.on(cv.canvas, 'pointerdown', e => {
      e.preventDefault(); if (state !== 'play') return;
      const p = U.pos(cv.canvas, e, W, H), i = slotOf(p);
      if (i < 0 || !tray[i] || tray[i].used) return;
      try { cv.canvas.setPointerCapture(e.pointerId); } catch (_) {}
      drag = { i, x: p.x, y: p.y, lift: e.pointerType === 'mouse' ? 0 : C * 1.5, grow: 0 };
      ctx.sound('click');
    });
    ctx.on(cv.canvas, 'pointermove', e => { if (!drag) return; const p = U.pos(cv.canvas, e, W, H); drag.x = p.x; drag.y = p.y; });
    const endDrag = e => {
      if (!drag) return;
      const d = drag; drag = null;
      if (e && e.type === 'pointerup') { const p = U.pos(cv.canvas, e, W, H); d.x = p.x; d.y = p.y; }
      if (state !== 'play') return;
      const [r, c] = dropCell(d);
      if (canPlace(board, tray[d.i].sh, r, c)) commit(d.i, r, c);
      else { tray[d.i].pop = .6; if (d.y < TRAY_Y - 20) ctx.sound('error'); }
    };
    ctx.on(cv.canvas, 'pointerup', endDrag);
    ctx.on(cv.canvas, 'pointercancel', () => { drag = null; });
    ctx.on(window, 'keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && (state === 'idle' || state === 'over')) { e.preventDefault(); newGame(); } if (e.key === 'h' || e.key === 'H') showHint(); if ((e.key === 'z' || e.key === 'Z') && !e.ctrlKey && !e.metaKey) undo(); });

    // ---- drawing
    const bgc = document.createElement('canvas'); bgc.width = W; bgc.height = H;
    (() => {
      const b = bgc.getContext('2d');
      const gr = b.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#1a1744'); gr.addColorStop(1, '#0c1d3a'); b.fillStyle = gr; b.fillRect(0, 0, W, H);
      for (let i = 0; i < 18; i++) { b.fillStyle = `rgba(160,180,255,${.02 + Math.random() * .03})`; const s = 10 + Math.random() * 40; b.save(); b.translate(Math.random() * W, Math.random() * H); b.rotate(Math.random()); b.fillRect(-s / 2, -s / 2, s, s); b.restore(); }
      // board frame
      b.shadowColor = 'rgba(0,0,0,.55)'; b.shadowBlur = 24; b.shadowOffsetY = 8;
      b.fillStyle = '#0b1030'; U.roundRect(b, X0 - 10, Y0 - 10, N * C + 20, N * C + 20, 18); b.fill();
      b.shadowColor = 'transparent';
      b.strokeStyle = '#2c3570'; b.lineWidth = 2; b.stroke();
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        b.fillStyle = (r + c) % 2 ? '#171e4a' : '#151b44'; U.roundRect(b, X0 + c * C + 2, Y0 + r * C + 2, C - 4, C - 4, 7); b.fill();
        b.fillStyle = 'rgba(0,0,0,.22)'; U.roundRect(b, X0 + c * C + 2, Y0 + r * C + 2, C - 4, 4, 3); b.fill();
      }
      // tray
      b.fillStyle = 'rgba(255,255,255,.035)'; U.roundRect(b, 10, TRAY_Y - 8, W - 20, H - TRAY_Y - 4, 18); b.fill();
      b.strokeStyle = 'rgba(255,255,255,.06)'; b.lineWidth = 1; b.stroke();
      b.strokeStyle = 'rgba(255,255,255,.05)'; b.beginPath(); b.moveTo(SLOT_W, TRAY_Y + 10); b.lineTo(SLOT_W, H - 22); b.moveTo(SLOT_W * 2, TRAY_Y + 10); b.lineTo(SLOT_W * 2, H - 22); b.stroke();
    })();
    function block(x, y, s, col, alpha = 1) {
      g.globalAlpha = alpha;
      const gr = g.createLinearGradient(x, y, x, y + s); gr.addColorStop(0, LIGHT[col]); gr.addColorStop(.18, PAL[col]); gr.addColorStop(1, DARK[col]);
      g.fillStyle = gr; U.roundRect(g, x, y, s, s, s * .16); g.fill();
      g.fillStyle = 'rgba(255,255,255,.3)'; U.roundRect(g, x + s * .1, y + s * .08, s * .8, s * .22, s * .08); g.fill();
      g.fillStyle = 'rgba(0,0,0,.22)'; U.roundRect(g, x + s * .06, y + s * .82, s * .88, s * .12, s * .06); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 1; U.roundRect(g, x + .5, y + .5, s - 1, s - 1, s * .16); g.stroke();
      g.globalAlpha = 1;
    }
    function drawPiece(sh, col, x, y, s, alpha = 1) { for (const [dr, dc] of sh.cells) block(x + dc * s, y + dr * s, s - 2, col, alpha); }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      g.drawImage(bgc, 0, 0, W, H);
      if (!board) { g.restore(); return; }
      // preview while dragging
      let prev = null;
      if (drag && state === 'play') {
        const [r, c] = dropCell(drag), sh = tray[drag.i].sh;
        if (canPlace(board, sh, r, c)) { const res = placeOn(board, sh, r, c, 0); prev = { r, c, sh, col: tray[drag.i].col, rows: res.rows, cols: res.cols }; }
      }
      const willClear = new Set();
      if (prev) { for (const R of prev.rows) for (let j = 0; j < N; j++) willClear.add(R * N + j); for (const Cc of prev.cols) for (let j = 0; j < N; j++) willClear.add(j * N + Cc); }
      // line flash
      for (const f of flashLines) {
        g.fillStyle = `rgba(255,220,140,${f.life * .5})`;
        if (f.row != null) { U.roundRect(g, X0 - 6, Y0 + f.row * C - 2, N * C + 12, C + 4, 10); g.fill(); }
        else { U.roundRect(g, X0 + f.col * C - 2, Y0 - 6, C + 4, N * C + 12, 10); g.fill(); }
      }
      // board cells
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const v = board[r * N + c]; if (v < 0) continue;
        const pl = placed.find(p => p.r === r && p.c === c);
        const s = (C - 4) * (pl ? 1 - pl.life * .6 : 1), off = (C - 4 - s) / 2;
        if (willClear.has(r * N + c)) { g.shadowColor = PAL[prev.col]; g.shadowBlur = 14; block(X0 + c * C + 2 + off, Y0 + r * C + 2 + off, s, prev.col); g.shadowBlur = 0; }
        else block(X0 + c * C + 2 + off, Y0 + r * C + 2 + off, s, v);
      }
      if (prev) {
        for (const [dr, dc] of prev.sh.cells) { const k = (prev.r + dr) * N + prev.c + dc; block(X0 + (prev.c + dc) * C + 2, Y0 + (prev.r + dr) * C + 2, C - 4, prev.col, willClear.has(k) ? .9 : .4); }
        g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2; g.setLineDash([6, 5]);
        U.roundRect(g, X0 + prev.c * C, Y0 + prev.r * C, prev.sh.w * C, prev.sh.h * C, 9); g.stroke(); g.setLineDash([]);
      }
      // hint
      if (hint && !drag) {
        const p = tray[hint.i]; const a = .35 + .3 * Math.sin(t * 7);
        if (p && !p.used) {
          for (const [dr, dc] of p.sh.cells) block(X0 + (hint.c + dc) * C + 2, Y0 + (hint.r + dr) * C + 2, C - 4, p.col, a);
          g.strokeStyle = PAL[p.col]; g.lineWidth = 3; U.roundRect(g, (hint.i) * SLOT_W + 12, TRAY_Y - 2, SLOT_W - 24, H - TRAY_Y - 18, 14); g.globalAlpha = a + .3; g.stroke(); g.globalAlpha = 1;
        }
      }
      // clearing animation
      for (const q of clearing) {
        if (q.delay > 0) { block(X0 + q.c * C + 2, Y0 + q.r * C + 2, C - 4, q.col); continue; }
        const k = q.life / .45, s = (C - 4) * (.3 + .7 * k), off = (C - 4 - s) / 2;
        g.save(); g.globalAlpha = k; g.shadowColor = '#fff'; g.shadowBlur = 20 * k;
        block(X0 + q.c * C + 2 + off, Y0 + q.r * C + 2 + off, s, q.col, k);
        g.fillStyle = `rgba(255,255,255,${k * .5})`; U.roundRect(g, X0 + q.c * C + 2 + off, Y0 + q.r * C + 2 + off, s, s, 6); g.fill();
        g.restore();
      }
      // tray
      tray.forEach((p, i) => {
        if (p.used || (drag && drag.i === i)) return;
        const s = TS * (1 - (1 - p.pop) * .3), ok = state !== 'play' || fits(board, p.sh);
        const x = i * SLOT_W + (SLOT_W - p.sh.w * s) / 2, y = TRAY_Y + (H - TRAY_Y - 22 - p.sh.h * s) / 2 + 4;
        drawPiece(p.sh, p.col, x, y, s, ok ? 1 : .28);
        if (!ok) { g.fillStyle = 'rgba(255,107,107,.85)'; g.font = '700 11px system-ui,sans-serif'; g.textAlign = 'center'; g.fillText("sig'maydi", i * SLOT_W + SLOT_W / 2, H - 20); }
      });
      // dragged piece
      if (drag) {
        const p = tray[drag.i], s = TS + (C - TS) * drag.grow;
        const x = drag.x - p.sh.w * s / 2, y = drag.y - drag.lift * drag.grow - p.sh.h * s / 2;
        g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 18; g.shadowOffsetY = 8;
        drawPiece(p.sh, p.col, x, y, s);
        g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0;
      }
      // particles & pops
      for (const q of parts) { g.globalAlpha = Math.max(0, q.life / q.max); g.fillStyle = q.c; g.save(); g.translate(q.x, q.y); g.rotate(q.rot); g.fillRect(-q.s / 2, -q.s / 2, q.s, q.s); g.restore(); }
      g.globalAlpha = 1; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const q of pops) { g.globalAlpha = Math.min(1, q.life * 1.6); g.font = `900 ${q.size}px system-ui,sans-serif`; g.lineWidth = 5; g.strokeStyle = 'rgba(10,12,30,.8)'; g.strokeText(q.txt, q.x, q.y); g.fillStyle = q.col; g.fillText(q.txt, q.x, q.y); }
      g.globalAlpha = 1;
      g.restore();
    }
    function anim(dt) {
      t += dt;
      if (drag) drag.grow = Math.min(1, drag.grow + dt * 9);
      if (tray) for (const p of tray) p.pop = Math.min(1, p.pop + dt * 3);
      for (const q of clearing) { if (q.delay > 0) q.delay -= dt; else q.life -= dt; } clearing = clearing.filter(q => q.life > 0);
      for (const q of placed) q.life -= dt; placed = placed.filter(q => q.life > 0);
      for (const f of flashLines) f.life -= dt; flashLines = flashLines.filter(f => f.life > 0);
      for (const q of parts) { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 700 * dt; q.vx *= .97; q.rot += dt * 5; q.life -= dt; } parts = parts.filter(q => q.life > 0);
      for (const q of pops) { q.y -= 40 * dt; q.life -= dt; } pops = pops.filter(q => q.life > 0);
      if (hint) { hint.life -= dt; if (hint.life <= 0) hint = null; }
      shake = Math.max(0, shake - dt * 40);
    }

    board = new Int8Array(N * N).fill(-1); score = 0; combo = 0; deal(); board_();
    OV(wrap, { icon: 'gi:stone-block|#b07cff', title: 'Blok Pazl', text: "Bloklarni maydonga sudrang. To'lgan qator va ustunlar portlaydi.", big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: () => newGame() });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => { anim(dt); draw(); });
  },
});
