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
  rules: "Pastda 3 ta blok beriladi — ularni sudrab 8×8 maydonga joylang. Blokni burish shart emas.\nQator yoki ustun to'liq to'lsa, u portlab yo'qoladi va ochko beradi.\nBir yurishda bir nechta qator portlasa — ko'paytma: 2 qator ×2, 3 qator ×3, 4 va undan ko'p ×5.\nKetma-ket portlatsangiz ochko ko'paytmasi oshadi: 1-portlashdan keyin ×2, 3-dan keyin ×3, 5-dan keyin ×5. 3 yurish portlatmasangiz ko'paytma ×1 ga qaytadi (yuqoridagi 3 nuqta). Kombo va ko'p qator ko'paytmalaridan kattasi olinadi.\nMaydon butunlay bo'shasa +300 bonus.\nMagnit: blokni taxminan qo'ysangiz ham, u eng yaqin bo'sh joyga o'zi tortiladi.\nHar 3 talik to'plam qandaydir tartibda albatta sig'adi. Maydon to'la boshlasa, o'yin yordam beradi: kichik, oddiy bloklar va qatorni darhol portlatadigan «yordamchi» bloklar chiqadi.\nJoy qolmasa — 2 marta «Yangi bloklar» bilan qutqarilish mumkin.\n«Bekor» — oxirgi yurishni qaytaradi (3 marta), «Maslahat» — eng yaxshi joyni ko'rsatadi.\n6 ta mavzu ochko oshgani sari navbat bilan ochiladi va o'yin davomida o'zi almashadi: Klassik (0), Yog'och (400), Konfet (1000), Neon (2000), Kristall (3500), Oltin (5500). Har yangi o'yin Klassikdan boshlanadi.\nKlaviatura: H — maslahat, Z — bekor, Enter — yangi o'yin.",
  start(root, ctx) {
    // ---------------- layout ----------------
    const N = 8, W = 480, H = 720, C = 52, X0 = (W - N * C) / 2, Y0 = 82, BOT = Y0 + N * C, TRAY_Y = BOT + 24, SLOT_W = W / 3, TS = 30, CS = C - 4;
    const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };

    // ---------------- themes ----------------
    // pal: 7 colours as [base, light, dark]
    const THEMES = [
      { id: 'classic', name: 'Klassik', style: 'bevel', bg: ['#1a1744', '#0c1d3a'], board: '#0b1030', frame: ['#3a4590', '#1b2150'], cell: ['#171e4a', '#151b44'], ink: '#eef1ff', sub: '#9aa3d6', accent: '#ffd166', amb: 'square', ambCol: '#a0b4ff', add: false,
        pal: [['#ff5c7a', '#ffc0cd', '#a3203e'], ['#ffb547', '#ffe2a8', '#b8700f'], ['#5ad1a6', '#c4f5e2', '#1f8a64'], ['#56b4f0', '#cbe8ff', '#2560a8'], ['#b07cff', '#e2d1ff', '#6a3cc0'], ['#ff8a3d', '#ffd1b0', '#b5551a'], ['#4fd1e8', '#c4f3fb', '#1d8aa0']] },
      { id: 'crystal', name: 'Kristall', style: 'gem', bg: ['#2a1450', '#07050f'], board: '#120a22', frame: ['#8a63d2', '#2a1748'], cell: ['#1e1336', '#1a1030'], ink: '#f6efff', sub: '#bba9dd', accent: '#ffd166', amb: 'star', ambCol: '#e7d6ff', add: true,
        pal: [['#e0115f', '#ff8ab4', '#6a0428'], ['#ffb300', '#ffe69a', '#7a4d00'], ['#10b981', '#8af5cc', '#04503a'], ['#2f6bff', '#a9c3ff', '#112a70'], ['#9b4dff', '#dbbcff', '#401383'], ['#ff6a1a', '#ffc39a', '#7a2c00'], ['#14c3d6', '#a2f4fb', '#065a64']] },
      { id: 'neon', name: 'Neon', style: 'neon', bg: ['#0b0424', '#020108'], board: '#05030d', frame: ['#ff2bd6', '#22d3ff'], cell: ['#0a0718', '#0a0718'], ink: '#ffffff', sub: '#a7a4e0', accent: '#22d3ff', amb: 'dot', ambCol: '#22d3ff', add: true,
        pal: [['#ff2bd6', '#ffc2f3', '#7a0066'], ['#ffe600', '#fff7a8', '#7a6e00'], ['#39ff88', '#c4ffdb', '#0a7a3a'], ['#22d3ff', '#bff3ff', '#006b85'], ['#a06bff', '#e0d0ff', '#40108f'], ['#ff7b2b', '#ffd0b0', '#7a3000'], ['#ff3b5c', '#ffc4cf', '#7a0018']] },
      { id: 'wood', name: "Yog'och", style: 'wood', bg: ['#3a2414', '#140b06'], board: '#5a3a22', frame: ['#b07a48', '#5e3a1e'], cell: ['#4a2f1b', '#472d1a'], ink: '#fff3e3', sub: '#dcc3a6', accent: '#ffcf7a', amb: 'dot', ambCol: '#ffd9a0', add: false,
        pal: [['#d9534f', '#f2a3a0', '#8a2522'], ['#f0ad4e', '#fbd9a6', '#9a6418'], ['#6bbf59', '#bfe6b5', '#33702a'], ['#4a90c2', '#a9cde8', '#1f4f75'], ['#9b6bc2', '#d4bde6', '#553173'], ['#e07b39', '#f5c09a', '#8a4214'], ['#3fb6a8', '#a6e3dc', '#1a6a61']] },
      { id: 'candy', name: 'Konfet', style: 'candy', bg: ['#ffd9ec', '#dcd6ff'], board: '#fff4fa', frame: ['#ff9ccb', '#b9a2ff'], cell: ['#f7e4f0', '#f3e0ee'], ink: '#5a2149', sub: '#9a5f86', accent: '#ff3f8e', amb: 'dot', ambCol: '#ffffff', add: false,
        pal: [['#ff5fa2', '#ffc6de', '#c21f63'], ['#ffaa33', '#ffe0a8', '#c26a00'], ['#55c96b', '#c2f0cb', '#1f8a35'], ['#4aa8ff', '#c1e1ff', '#1460b5'], ['#a77bff', '#e1d2ff', '#5a2fc2'], ['#ff7a5c', '#ffd0c4', '#c23a1c'], ['#2ccfbd', '#b8f3ec', '#0c8a7c']] },
      { id: 'gold', name: 'Oltin', style: 'gold', bg: ['#1c1914', '#040404'], board: '#0b0a09', frame: ['#f6d77a', '#7a5a14'], cell: ['#16130f', '#13110e'], ink: '#fbe7b0', sub: '#bfa76a', accent: '#f6d77a', amb: 'star', ambCol: '#f6d77a', add: true,
        pal: [['#c8102e', '#ff8a9c', '#5a0010'], ['#0f9d58', '#86e8b5', '#034a26'], ['#1e4fd8', '#a3bbff', '#0a2066'], ['#7b2cbf', '#d2adf2', '#36095e'], ['#e0a800', '#ffe58a', '#6a4d00'], ['#d9480f', '#ffb38f', '#661d00'], ['#0aa1a1', '#9cecec', '#034a4a']] },
    ];
    const STEPS = { classic: 0, wood: 400, candy: 1000, neon: 2000, crystal: 3500, gold: 5500 };
    THEMES.sort((a, b) => STEPS[a.id] - STEPS[b.id]);
    const auto = true; // the theme always follows the score
    let reach = Math.max(+localStorage.getItem('blocks:reach') || 0, U.best('blocks') || 0);
    const unlocked = th => STEPS[th.id] <= reach;
    const themeFor = sc => THEMES.filter(th => STEPS[th.id] <= sc).pop();
    let theme = THEMES[0];
    let fade = null;
    // multiplier coins: ×2 / ×3 / ×5
    const MC = { 2: ['#eaf4ff', '#7fb2ff', '#24509e'], 3: ['#fff6d0', '#ffc93a', '#a35f00'], 5: ['#ffe3f5', '#ff4fb0', '#7d0a50'] };
    // combo multiplier tiers: streak of clearing moves → ×1, ×2, ×3, ×5
    const tierOf = c => c >= 5 ? 5 : c >= 3 ? 3 : c >= 1 ? 2 : 1;

    // ---------------- shapes ----------------
    const DEFS = [
      ['#', 1.8], ['##', 2.4], ['#/#', 2.4], ['###', 2.4], ['#/#/#', 2.4], ['####', 1.5], ['#/#/#/#', 1.5], ['#####', .45], ['#/#/#/#/#', .45],
      ['##/##', 2.6], ['###/###/###', .3], ['###/###', 1], ['##/##/##', 1],
      ['##/#.', 1.7], ['##/.#', 1.7], ['#./##', 1.7], ['.#/##', 1.7],
      ['#./#./##', .9], ['.#/.#/##', .9], ['##/#./#.', .9], ['##/.#/.#', .9], ['###/#..', .9], ['###/..#', .9], ['#../###', .9], ['..#/###', .9],
      ['###/.#.', 1], ['.#./###', 1], ['#./##/#.', 1], ['.#/##/.#', 1],
      ['##./.##', .45], ['.##/##.', .45], ['#./##/.#', .45], ['.#/##/#.', .45],
      ['###/#../#..', .3], ['###/..#/..#', .3], ['#../#../###', .3], ['..#/..#/###', .3],
    ];
    const SHAPES = DEFS.map(([p, w]) => {
      const cells = []; p.split('/').forEach((row, r) => [...row].forEach((ch, c) => { if (ch === '#') cells.push([r, c]); }));
      return { cells, h: Math.max(...cells.map(x => x[0])) + 1, w: Math.max(...cells.map(x => x[1])) + 1, n: cells.length, wt: w };
    });

    // ---------------- board logic ----------------
    const canPlace = (b, sh, r, c) => {
      if (r < 0 || c < 0 || r + sh.h > N || c + sh.w > N) return false;
      for (const [dr, dc] of sh.cells) if (b[(r + dr) * N + c + dc] >= 0) return false;
      return true;
    };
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
    function bestMove(b, sh) {
      let best = null;
      for (let r = 0; r <= N - sh.h; r++) for (let c = 0; c <= N - sh.w; c++) {
        if (!canPlace(b, sh, r, c)) continue;
        const res = placeOn(b, sh, r, c, 0), lines = res.rows.length + res.cols.length, nb = res.board;
        let touch = 0, holes = 0;
        const solid = (a, d) => a < 0 || d < 0 || a >= N || d >= N || b[a * N + d] >= 0;
        for (const [dr, dc] of sh.cells) { const R = r + dr, Cc = c + dc; for (const [a, d] of [[R - 1, Cc], [R + 1, Cc], [R, Cc - 1], [R, Cc + 1]]) if (solid(a, d)) touch++; }
        for (let i = 0; i < N * N; i++) if (nb[i] < 0) {
          const R = i / N | 0, Cc = i % N;
          if ([[R - 1, Cc], [R + 1, Cc], [R, Cc - 1], [R, Cc + 1]].every(([a, d]) => a < 0 || d < 0 || a >= N || d >= N || nb[a * N + d] >= 0)) holes++;
        }
        const v = lines * 100 + touch * 2 - holes * 12;
        if (!best || v > best.v) best = { r, c, v, lines };
      }
      return best;
    }
    const fillOf = b => { let f = 0; for (let i = 0; i < N * N; i++) if (b[i] >= 0) f++; return f / (N * N); };
    function pickShape(fill) {
      const ws = SHAPES.map(s => s.wt * (fill > .45 ? (s.n <= 3 ? 2.4 : s.n >= 6 ? .3 : 1) : fill < .15 ? (s.n >= 4 ? 1.3 : .9) : 1));
      let x = Math.random() * ws.reduce((a, v) => a + v, 0);
      for (let i = 0; i < SHAPES.length; i++) { x -= ws[i]; if (x <= 0) return SHAPES[i]; }
      return SHAPES[0];
    }
    // "qulay bloklar": every set of 3 is placeable in some order; prefer sets that can clear a line
    // shapes that clear at least one line right now (best first, small first)
    function helpers(b) {
      return SHAPES.map(sh => ({ sh, m: bestMove(b, sh) })).filter(x => x.m && x.m.lines > 0)
        .sort((p, q) => q.m.lines - p.m.lines || p.sh.n - q.sh.n || q.m.v - p.m.v);
    }
    const smallShape = fill => { for (let i = 0; i < 30; i++) { const sh = pickShape(fill); if (sh.n <= (fill >= .45 ? 3 : 4)) return sh; } return SHAPES[1]; };
    function makeSet(b) {
      const fill = fillOf(b), cands = [];
      // the fuller the board, the more the game helps: line-clearing pieces + small simple ones
      if (fill >= .28) {
        const help = helpers(b), need = fill >= .5 ? 3 : fill >= .38 ? 2 : 1;
        for (let a = 0; a < 40; a++) {
          const set = [];
          for (let i = 0; i < 3; i++) set.push(i < need && help.length ? help[U.rand(Math.min(help.length, 3 + a % 3))].sh : smallShape(fill));
          for (let i = set.length - 1; i > 0; i--) { const j = U.rand(i + 1); [set[i], set[j]] = [set[j], set[i]]; }
          if (solvable(b, set, { n: 6000 })) return set;
        }
      }
      for (let a = 0; a < 70 && cands.length < 12; a++) {
        const set = [pickShape(fill), pickShape(fill), pickShape(fill)];
        if (!solvable(b, set, { n: 6000 })) continue;
        const help = Math.max(...set.map(s => { const m = bestMove(b, s); return m ? m.lines : 0; }));
        cands.push({ set, help: help + Math.random() * .5 });
      }
      if (cands.length) return Math.random() < .75 ? cands.sort((p, q) => q.help - p.help)[0].set : U.pick(cands).set;
      return rescueSet(b);
    }
    function rescueSet(b) {
      const help = helpers(b);
      if (help.length) return [0, 1, 2].map(i => help[Math.min(i, help.length - 1)].sh);
      const ok = SHAPES.filter(s => fits(b, s)).map(s => ({ s, m: bestMove(b, s) })).sort((p, q) => q.m.v - p.m.v + (Math.random() - .5) * 20);
      return ok.length ? [0, 1, 2].map(i => ok[Math.min(i, ok.length - 1)].s) : [SHAPES[0], SHAPES[0], SHAPES[0]];
    }
    const trayFrom = set => set.map((sh, i) => ({ sh, col: U.rand(7), used: false, pop: 0, delay: i * .08, mx: null }));

    // ---------------- state ----------------
    let mult = new Int8Array(N * N), board = new Int8Array(N * N).fill(-1), tray = [], score = 0, shown = 0, bump = 0, combo = 0, dry = 0, best = U.best('blocks'), recordBeaten = false;
    let state = 'idle', drag = null, hint = null, gameNo = 0, rescueLeft = 2, undoSnap = null, undoLeft = 3, t0 = 0, endT = 0;
    let stats = { pieces: 0, lines: 0, maxCombo: 0, clears: 0 };
    let clearing = [], parts = [], pops = [], placed = [], sweeps = [], banners = [], rings = [], shake = 0, flash = 0, t = 0;

    // ---------------- DOM ----------------
    root.append(U.el('style', { text: `
.bp-road{position:relative;display:grid;grid-template-columns:repeat(6,1fr);width:100%;max-width:480px;padding:4px 0 2px}
.bp-rl{position:absolute;left:8.33%;right:8.33%;top:17px;height:4px;border-radius:4px;background:var(--panel3);overflow:hidden}
.bp-rf{display:block;height:100%;width:0;border-radius:inherit;background:linear-gradient(90deg,var(--accent-2),var(--accent));box-shadow:0 0 10px rgba(255,181,71,.6);transition:width .6s cubic-bezier(.2,.8,.2,1)}
.bp-st{position:relative;display:flex;flex-direction:column;align-items:center;gap:7px;text-align:center;color:var(--muted)}
.bp-st .sw{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;box-shadow:0 0 0 3px var(--bg2),inset 0 0 0 2px rgba(255,255,255,.3),0 3px 8px rgba(0,0,0,.4);filter:grayscale(.9) brightness(.65);transition:filter .4s,transform .4s,box-shadow .4s}
.bp-st .sw svg{width:14px;height:14px;color:#fff;opacity:0;filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))}
.bp-st b{font-size:11.5px;font-weight:700;line-height:1.1}
.bp-st small{margin-top:-5px;font:600 10px var(--mono);opacity:.75}
.bp-st.seen .sw{filter:grayscale(.35) brightness(.85)}
.bp-st.done .sw{filter:none}.bp-st.done .sw svg{opacity:1}.bp-st.done{color:var(--text)}
.bp-st.cur{color:var(--text)}.bp-st.cur .sw{filter:none;transform:scale(1.12);box-shadow:0 0 0 3px var(--bg2),0 0 0 5px var(--accent),0 0 18px rgba(255,181,71,.55)}
.bp-st.cur b{color:var(--accent)}
.bp-st.next .sw{animation:bpNext 1.6s ease-in-out infinite}
@keyframes bpNext{50%{box-shadow:0 0 0 3px var(--bg2),0 0 0 5px rgba(255,255,255,.25),0 0 14px rgba(255,255,255,.25)}}
@media (max-width:640px){.bp-st b{font-size:10.5px}.bp-st .sw{width:26px;height:26px}.bp-rl{top:15px}}
.bp-tip{text-align:center;margin:0;font-size:13px;color:var(--muted)}
.bp-ov-extra{margin-top:2px}
.bp-tip{text-wrap:balance}` }));
    const hintBtn = U.el('button', { class: 'btn sm', onclick: () => showHint(), title: 'Eng yaxshi joy (H)' }, [U.icon('lu:lightbulb'), ' Maslahat']);
    const undoBtn = U.el('button', { class: 'btn sm', onclick: () => undo(), title: 'Oxirgi yurishni bekor qilish (Z)' }, [U.icon('lu:undo-2'), ' Bekor']);
    const newBtn = U.el('button', { class: 'btn sm primary', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), " Yangi o'yin"]);
    // theme road: shows the path of themes; it follows the score, it cannot be chosen
    const road = THEMES.map(th => U.el('div', { class: 'bp-st' }, [
      U.el('span', { class: 'sw', style: `background:conic-gradient(${th.pal[0][0]} 0 25%,${th.pal[1][0]} 0 50%,${th.pal[2][0]} 0 75%,${th.pal[3][0]} 0)` }, U.icon('lu:check')),
      U.el('b', { text: th.name }), U.el('small', { text: STEPS[th.id] ? STEPS[th.id].toLocaleString('ru-RU') : 'start' }),
    ]));
    const roadFill = U.el('i', { class: 'bp-rf' });
    root.append(U.el('div', { class: 'toolbar' }, [newBtn, undoBtn, hintBtn]), U.el('div', { class: 'bp-road', title: "Mavzu ochko oshgani sari o'zi almashadi" }, [U.el('div', { class: 'bp-rl' }, roadFill), ...road]));
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    root.append(U.el('p', { class: 'bp-tip', text: "Blokni pastdan sudrab maydonga qo'ying · magnit uni eng yaqin joyga tortadi" }));

    function ui() {
      undoBtn.disabled = !(state === 'play' && undoSnap && undoLeft > 0);
      undoBtn.lastChild.textContent = ' Bekor (' + undoLeft + ')';
      hintBtn.disabled = state !== 'play';
      const sc = state === 'play' || state === 'rescue' || state === 'over' ? score : 0;
      let fr = 0;
      road.forEach((el, i) => {
        const th = THEMES[i], nx = THEMES[i + 1];
        el.classList.toggle('done', STEPS[th.id] <= sc && th !== theme); el.classList.toggle('cur', th === theme); el.classList.toggle('next', !!(nx && theme === THEMES[i - 1]));
        el.classList.toggle('seen', STEPS[th.id] <= reach);
        if (th === theme) fr = i + (nx ? Math.min(1, (sc - STEPS[th.id]) / (STEPS[nx.id] - STEPS[th.id])) : 0);
      });
      roadFill.style.width = (fr / (THEMES.length - 1) * 100) + '%';
    }

    // ---------------- crisp rendering (follows the displayed size, incl. fullscreen) ----------------
    let k = 1, bgc = null, sprites = new Map();
    function rescale() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2), w = cv.canvas.clientWidth;
      if (!w) return;
      const want = Math.max(1, Math.min(3.2, w / W * dpr));
      if (bgc && Math.abs(want - k) / k < .08) return;
      k = want; cv.canvas.width = Math.round(W * k); cv.canvas.height = Math.round(H * k);
      g.setTransform(k, 0, 0, k, 0, 0); sprites.clear(); bgc = null;
    }

    // ---------------- block painters ----------------
    function rr(b, x, y, w, h, r) { U.roundRect(b, x, y, w, h, r); }
    function poly(b, pts, fill) { b.beginPath(); pts.forEach(([x, y], i) => i ? b.lineTo(x, y) : b.moveTo(x, y)); b.closePath(); b.fillStyle = fill; b.fill(); }
    function star(b, x, y, r, fill) { b.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, d = i % 2 ? r * .28 : r; b.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } b.closePath(); b.fillStyle = fill; b.fill(); }
    function gem(b, x, y, s, [base, lt, dk]) {
      const i = s * .2;
      b.fillStyle = base; b.fillRect(x, y, s, s);
      poly(b, [[x, y], [x + s, y], [x + s - i, y + i], [x + i, y + i]], lt);
      poly(b, [[x, y], [x + i, y + i], [x + i, y + s - i], [x, y + s]], rgba(lt, .55));
      poly(b, [[x + s, y], [x + s, y + s], [x + s - i, y + s - i], [x + s - i, y + i]], rgba(dk, .7));
      poly(b, [[x, y + s], [x + i, y + s - i], [x + s - i, y + s - i], [x + s, y + s]], dk);
      const tg = b.createLinearGradient(x + i, y + i, x + s - i, y + s - i); tg.addColorStop(0, lt); tg.addColorStop(.45, base); tg.addColorStop(1, rgba(dk, .9));
      b.fillStyle = tg; b.fillRect(x + i, y + i, s - 2 * i, s - 2 * i);
      b.fillStyle = 'rgba(255,255,255,.35)'; poly(b, [[x + i, y + i], [x + s * .55, y + i], [x + i, y + s * .55]], 'rgba(255,255,255,.28)');
      b.strokeStyle = 'rgba(255,255,255,.25)'; b.lineWidth = s * .015;
      b.beginPath(); b.moveTo(x, y); b.lineTo(x + i, y + i); b.moveTo(x + s, y); b.lineTo(x + s - i, y + i); b.moveTo(x, y + s); b.lineTo(x + i, y + s - i); b.moveTo(x + s, y + s); b.lineTo(x + s - i, y + s - i); b.stroke();
      star(b, x + s * .3, y + s * .3, s * .14, 'rgba(255,255,255,.9)');
    }
    function paintBlock(b, x, y, s, col, style) {
      const [base, lt, dk] = col;
      if (style === 'bevel') {
        const gr = b.createLinearGradient(x, y, x, y + s); gr.addColorStop(0, lt); gr.addColorStop(.18, base); gr.addColorStop(1, dk);
        b.fillStyle = gr; rr(b, x, y, s, s, s * .16); b.fill();
        b.fillStyle = 'rgba(255,255,255,.3)'; rr(b, x + s * .1, y + s * .08, s * .8, s * .22, s * .08); b.fill();
        b.fillStyle = 'rgba(0,0,0,.22)'; rr(b, x + s * .06, y + s * .82, s * .88, s * .12, s * .06); b.fill();
        b.strokeStyle = 'rgba(0,0,0,.3)'; b.lineWidth = 1; rr(b, x + .5, y + .5, s - 1, s - 1, s * .16); b.stroke();
      } else if (style === 'gem') {
        b.save(); rr(b, x, y, s, s, s * .1); b.clip(); gem(b, x, y, s, col); b.restore();
        b.strokeStyle = rgba(lt, .6); b.lineWidth = s * .02; rr(b, x, y, s, s, s * .1); b.stroke();
      } else if (style === 'neon') {
        const m = s * .1;
        b.fillStyle = rgba(base, .2); rr(b, x + m, y + m, s - 2 * m, s - 2 * m, s * .14); b.fill();
        const ig = b.createRadialGradient(x + s / 2, y + s / 2, 0, x + s / 2, y + s / 2, s * .6); ig.addColorStop(0, rgba(base, .05)); ig.addColorStop(1, rgba(base, .35));
        b.fillStyle = ig; b.fill();
        b.save(); b.shadowColor = base; b.shadowBlur = s * .4; b.strokeStyle = base; b.lineWidth = s * .075; rr(b, x + m, y + m, s - 2 * m, s - 2 * m, s * .14); b.stroke(); b.stroke(); b.restore();
        b.strokeStyle = lt; b.lineWidth = s * .025; rr(b, x + m, y + m, s - 2 * m, s - 2 * m, s * .14); b.stroke();
        b.fillStyle = rgba('#ffffff', .8); rr(b, x + s * .24, y + s * .2, s * .22, s * .045, s * .02); b.fill();
      } else if (style === 'wood') {
        const gr = b.createLinearGradient(x, y, x + s, y + s); gr.addColorStop(0, lt); gr.addColorStop(.35, base); gr.addColorStop(1, dk);
        b.fillStyle = gr; rr(b, x, y, s, s, s * .12); b.fill();
        b.save(); rr(b, x, y, s, s, s * .12); b.clip();
        const seed = parseInt(base.slice(1, 3), 16);
        b.lineWidth = s * .028;
        for (let i = 0; i < 7; i++) {
          const yy = y + s * (.08 + i * .14), a = Math.sin(seed + i * 2.3) * s * .07;
          b.strokeStyle = i % 2 ? 'rgba(0,0,0,.13)' : 'rgba(255,255,255,.08)';
          b.beginPath(); b.moveTo(x - 2, yy); b.bezierCurveTo(x + s * .3, yy + a, x + s * .65, yy - a, x + s + 2, yy + a * .4); b.stroke();
        }
        b.fillStyle = 'rgba(70,35,10,.35)'; b.beginPath(); b.ellipse(x + s * (.3 + (seed % 5) * .1), y + s * .62, s * .07, s * .035, .3, 0, 7); b.fill();
        b.restore();
        b.fillStyle = 'rgba(255,255,255,.3)'; rr(b, x + s * .06, y + s * .05, s * .88, s * .07, s * .03); b.fill();
        b.fillStyle = 'rgba(0,0,0,.28)'; rr(b, x + s * .04, y + s * .86, s * .92, s * .1, s * .04); b.fill();
        b.strokeStyle = 'rgba(40,20,5,.55)'; b.lineWidth = s * .025; rr(b, x, y, s, s, s * .12); b.stroke();
      } else if (style === 'candy') {
        const r = s * .3;
        const gr = b.createRadialGradient(x + s * .35, y + s * .3, s * .05, x + s * .5, y + s * .55, s * .75); gr.addColorStop(0, lt); gr.addColorStop(.5, base); gr.addColorStop(1, dk);
        b.fillStyle = gr; rr(b, x, y, s, s, r); b.fill();
        const gl = b.createLinearGradient(x, y + s * .1, x, y + s * .48); gl.addColorStop(0, 'rgba(255,255,255,.85)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
        b.fillStyle = gl; b.beginPath(); b.ellipse(x + s * .5, y + s * .3, s * .34, s * .19, 0, 0, 7); b.fill();
        b.strokeStyle = rgba(dk, .35); b.lineWidth = s * .03; rr(b, x + s * .02, y + s * .02, s * .96, s * .96, r); b.stroke();
        b.fillStyle = 'rgba(255,255,255,.7)'; b.beginPath(); b.arc(x + s * .76, y + s * .74, s * .055, 0, 7); b.fill();
      } else if (style === 'gold') {
        const fr = b.createLinearGradient(x, y, x + s, y + s); fr.addColorStop(0, '#fff3c4'); fr.addColorStop(.3, '#e6bf55'); fr.addColorStop(.6, '#a8801f'); fr.addColorStop(.8, '#f3d77d'); fr.addColorStop(1, '#6e500f');
        b.fillStyle = fr; rr(b, x, y, s, s, s * .14); b.fill();
        const m = s * .13;
        b.fillStyle = '#2a1e05'; rr(b, x + m - 1, y + m - 1, s - 2 * m + 2, s - 2 * m + 2, s * .06); b.fill();
        b.save(); rr(b, x + m, y + m, s - 2 * m, s - 2 * m, s * .06); b.clip(); gem(b, x + m, y + m, s - 2 * m, col); b.restore();
        b.fillStyle = 'rgba(255,255,255,.5)'; rr(b, x + s * .1, y + s * .035, s * .8, s * .035, s * .02); b.fill();
      }
    }
    function sprite(ci) {
      const key = theme.id + ci;
      let sp = sprites.get(key);
      if (sp) return sp;
      const px = CS * k, pad = Math.ceil(px * .35), c = document.createElement('canvas');
      c.width = c.height = Math.ceil(px + pad * 2);
      const b = c.getContext('2d'); b.translate(pad, pad); b.scale(k, k);
      paintBlock(b, 0, 0, CS, theme.pal[ci], theme.style);
      sp = { c, pad: pad / k }; sprites.set(key, sp); return sp;
    }
    function block(x, y, s, ci, alpha = 1) {
      const sp = sprite(ci), sc = s / CS, ext = sp.c.width / k * sc;
      g.globalAlpha = alpha; g.drawImage(sp.c, x - sp.pad * sc, y - sp.pad * sc, ext, ext); g.globalAlpha = 1;
    }
    function coin(x, y, s, v, alpha = 1) {
      const [lt, base, dk] = MC[v], cx = x + s / 2, cy = y + s / 2, r = s * .34, pulse = .5 + .5 * Math.sin(t * 5 + x * .1);
      g.save(); g.globalAlpha = alpha;
      g.shadowColor = base; g.shadowBlur = s * (.25 + .2 * pulse);
      const gr = g.createRadialGradient(cx - r * .35, cy - r * .4, r * .1, cx, cy, r * 1.05); gr.addColorStop(0, lt); gr.addColorStop(.55, base); gr.addColorStop(1, dk);
      g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.shadowBlur = 0;
      g.strokeStyle = rgba(lt, .9); g.lineWidth = Math.max(1, s * .035); g.beginPath(); g.arc(cx, cy, r * .82, 0, 7); g.stroke();
      g.strokeStyle = rgba(dk, .9); g.lineWidth = Math.max(1, s * .03); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
      g.font = `900 ${s * .3}px system-ui,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.lineWidth = Math.max(1.5, s * .06); g.lineJoin = 'round'; g.strokeStyle = dk; g.strokeText('×' + v, cx, cy + s * .015);
      g.fillStyle = '#fff'; g.fillText('×' + v, cx, cy + s * .015);
      g.fillStyle = `rgba(255,255,255,${.35 + .3 * pulse})`; g.beginPath(); g.ellipse(cx - r * .3, cy - r * .5, r * .32, r * .14, -.5, 0, 7); g.fill();
      g.restore();
    }
    function drawPiece(sh, ci, x, y, s, alpha = 1, mx = null) {
      sh.cells.forEach(([dr, dc], i) => { block(x + dc * s + 1, y + dr * s + 1, s - 2, ci, alpha); if (mx && mx.k === i) coin(x + dc * s + 1, y + dr * s + 1, s - 2, mx.v, alpha); });
    }

    // ---------------- background per theme ----------------
    function buildBg() {
      bgc = document.createElement('canvas'); bgc.width = Math.round(W * k); bgc.height = Math.round(H * k);
      const b = bgc.getContext('2d'); b.scale(k, k);
      const th = theme, rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
      const gr = b.createLinearGradient(0, 0, W * .4, H); gr.addColorStop(0, th.bg[0]); gr.addColorStop(1, th.bg[1]); b.fillStyle = gr; b.fillRect(0, 0, W, H);
      if (th.id === 'classic') for (let i = 0; i < 22; i++) { b.fillStyle = `rgba(160,180,255,${.02 + rnd() * .035})`; const s = 10 + rnd() * 44; b.save(); b.translate(rnd() * W, rnd() * H); b.rotate(rnd()); b.fillRect(-s / 2, -s / 2, s, s); b.restore(); }
      if (th.id === 'crystal') { for (let i = 0; i < 5; i++) { const x = rnd() * W, y = rnd() * H, r = 80 + rnd() * 160, rg = b.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, rgba(th.pal[i][0], .16)); rg.addColorStop(1, rgba(th.pal[i][0], 0)); b.fillStyle = rg; b.fillRect(0, 0, W, H); } }
      if (th.id === 'neon') {
        b.strokeStyle = 'rgba(34,211,255,.07)'; b.lineWidth = 1;
        for (let x = 0; x <= W; x += 24) { b.beginPath(); b.moveTo(x, 0); b.lineTo(x, H); b.stroke(); }
        for (let y = 0; y <= H; y += 24) { b.beginPath(); b.moveTo(0, y); b.lineTo(W, y); b.stroke(); }
        const rg = b.createRadialGradient(W / 2, BOT, 40, W / 2, BOT, 420); rg.addColorStop(0, 'rgba(255,43,214,.16)'); rg.addColorStop(1, 'rgba(255,43,214,0)'); b.fillStyle = rg; b.fillRect(0, 0, W, H);
      }
      if (th.id === 'wood') for (let y = 0; y < H; y += 44) { b.fillStyle = y / 44 % 2 ? 'rgba(0,0,0,.08)' : 'rgba(255,220,170,.03)'; b.fillRect(0, y, W, 44); b.fillStyle = 'rgba(0,0,0,.25)'; b.fillRect(0, y, W, 1.5); for (let i = 0; i < 4; i++) { b.strokeStyle = 'rgba(0,0,0,.06)'; b.beginPath(); const yy = y + 8 + i * 9; b.moveTo(0, yy); b.bezierCurveTo(W * .3, yy + rnd() * 8 - 4, W * .7, yy + rnd() * 8 - 4, W, yy); b.stroke(); } }
      if (th.id === 'candy') for (let i = 0; i < 40; i++) { b.fillStyle = `rgba(255,255,255,${.25 + rnd() * .35})`; b.beginPath(); b.arc(rnd() * W, rnd() * H, 3 + rnd() * 10, 0, 7); b.fill(); }
      if (th.id === 'gold') { b.lineWidth = 1; for (let i = 0; i < 16; i++) { b.strokeStyle = `rgba(255,240,200,${.03 + rnd() * .05})`; b.beginPath(); let x = rnd() * W, y = rnd() * H; b.moveTo(x, y); for (let j = 0; j < 4; j++) { const nx = x + rnd() * 160 - 60, ny = y + rnd() * 120 - 40; b.quadraticCurveTo((x + nx) / 2 + rnd() * 40 - 20, (y + ny) / 2 + rnd() * 40 - 20, nx, ny); x = nx; y = ny; } b.stroke(); } }
      const vg = b.createRadialGradient(W / 2, H * .45, H * .25, W / 2, H * .45, H * .8); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, th.id === 'candy' ? 'rgba(120,60,120,.12)' : 'rgba(0,0,0,.45)'); b.fillStyle = vg; b.fillRect(0, 0, W, H);
      // board frame
      b.save(); b.shadowColor = th.id === 'neon' ? 'rgba(255,43,214,.45)' : th.id === 'candy' ? 'rgba(150,80,150,.3)' : 'rgba(0,0,0,.6)'; b.shadowBlur = 30; b.shadowOffsetY = th.id === 'neon' ? 0 : 10;
      const fg = b.createLinearGradient(X0, Y0 - 14, X0 + N * C, BOT + 14); fg.addColorStop(0, th.frame[0]); fg.addColorStop(1, th.frame[1]);
      b.fillStyle = fg; rr(b, X0 - 14, Y0 - 14, N * C + 28, N * C + 28, 22); b.fill(); b.restore();
      if (th.id === 'gold') { b.strokeStyle = 'rgba(255,248,220,.7)'; b.lineWidth = 1; rr(b, X0 - 13.5, Y0 - 13.5, N * C + 27, N * C + 27, 21.5); b.stroke(); }
      if (th.id === 'wood') for (let i = 0; i < 4; i++) { const [x, y] = [[X0 - 7, Y0 - 7], [X0 + N * C + 7, Y0 - 7], [X0 - 7, BOT + 7], [X0 + N * C + 7, BOT + 7]][i]; b.fillStyle = '#3a2412'; b.beginPath(); b.arc(x, y, 3.2, 0, 7); b.fill(); b.fillStyle = 'rgba(255,230,190,.5)'; b.beginPath(); b.arc(x - .8, y - .8, 1.2, 0, 7); b.fill(); }
      b.fillStyle = th.board; rr(b, X0 - 6, Y0 - 6, N * C + 12, N * C + 12, 15); b.fill();
      const ig = b.createLinearGradient(0, Y0 - 6, 0, Y0 + 30); ig.addColorStop(0, 'rgba(0,0,0,.35)'); ig.addColorStop(1, 'rgba(0,0,0,0)'); b.fillStyle = ig; rr(b, X0 - 6, Y0 - 6, N * C + 12, 36, 15); b.fill();
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const x = X0 + c * C + 2, y = Y0 + r * C + 2;
        if (th.id === 'neon') { b.strokeStyle = 'rgba(34,211,255,.13)'; b.lineWidth = 1; rr(b, x + 3, y + 3, CS - 6, CS - 6, 7); b.stroke(); b.fillStyle = 'rgba(255,43,214,.05)'; b.fill(); continue; }
        b.fillStyle = (r + c) % 2 ? th.cell[0] : th.cell[1]; rr(b, x, y, CS, CS, th.id === 'candy' ? 14 : 8); b.fill();
        b.fillStyle = th.id === 'candy' ? 'rgba(160,90,140,.08)' : 'rgba(0,0,0,.25)'; rr(b, x, y, CS, 5, 4); b.fill();
        b.fillStyle = th.id === 'candy' ? 'rgba(255,255,255,.7)' : 'rgba(255,255,255,.03)'; rr(b, x, y + CS - 3, CS, 3, 2); b.fill();
        if (th.id === 'gold') { b.strokeStyle = 'rgba(246,215,122,.08)'; b.lineWidth = 1; rr(b, x + .5, y + .5, CS - 1, CS - 1, 8); b.stroke(); }
      }
      // tray
      b.fillStyle = th.id === 'candy' ? 'rgba(255,255,255,.45)' : 'rgba(255,255,255,.04)'; rr(b, 10, TRAY_Y - 8, W - 20, H - TRAY_Y, 20); b.fill();
      b.strokeStyle = th.id === 'candy' ? 'rgba(255,255,255,.8)' : th.id === 'gold' ? 'rgba(246,215,122,.25)' : th.id === 'neon' ? 'rgba(34,211,255,.25)' : 'rgba(255,255,255,.07)'; b.lineWidth = 1.2; b.stroke();
      for (let i = 1; i < 3; i++) { b.strokeStyle = th.id === 'candy' ? 'rgba(160,90,140,.12)' : 'rgba(255,255,255,.05)'; b.beginPath(); b.moveTo(SLOT_W * i, TRAY_Y + 14); b.lineTo(SLOT_W * i, H - 18); b.stroke(); }
    }

    // ---------------- ambient ----------------
    const amb = Array.from({ length: 26 }, () => ({ x: Math.random() * W, y: Math.random() * H, v: 6 + Math.random() * 14, ph: Math.random() * 6.28, s: .6 + Math.random() * 1.6 }));

    // ---------------- game flow ----------------
    function setTheme(th, viaAuto) {
      if (th === theme) return;
      if (cv.canvas.width) { const c = document.createElement('canvas'); c.width = cv.canvas.width; c.height = cv.canvas.height; c.getContext('2d').drawImage(cv.canvas, 0, 0); fade = { c, a: 1, hex: th.accent }; }
      theme = th; if (!viaAuto) localStorage.setItem('blocks:theme', th.id); sprites.clear(); bgc = null;
      ctx.sound('flip'); if (!viaAuto) ctx.status(`Mavzu: ${th.name}`); ui();
    }
    function newGame() {
      gameNo++; best = U.best('blocks');
      board = new Int8Array(N * N).fill(-1); mult = new Int8Array(N * N); score = 0;
      if (auto) setTheme(THEMES[0], true); shown = 0; combo = 0; dry = 0; recordBeaten = false; rescueLeft = 2;
      stats = { pieces: 0, lines: 0, maxCombo: 0, clears: 0 }; t0 = performance.now(); undoSnap = null; undoLeft = 3; shake = 0; flash = 0;
      clearing = []; parts = []; pops = []; placed = []; sweeps = []; banners = []; rings = []; drag = null; hint = null;
      tray = trayFrom(makeSet(board)); state = 'play'; wrap.querySelectorAll('.overlay').forEach(o => o.remove());
      ctx.status('Blokni maydonga sudrang'); ui();
    }
    function addScore(n) {
      score += n; bump = 1;
      if (score > reach) {
        const before = THEMES.filter(unlocked).length; reach = score; localStorage.setItem('blocks:reach', reach);
        const now = THEMES.filter(unlocked);
      }
      if (auto) {
        const th = themeFor(score);
        if (th !== theme && STEPS[th.id] > STEPS[theme.id]) {
          setTheme(th, true); U.confetti(40);
          banners.push({ txt: th.name, sub: 'Yangi mavzu', life: 2, max: 2, size: 46, gold: true });
          ctx.status(`${STEPS[th.id]} ochko! Mavzu: ${th.name}`);
        }
      }
      ui();
      if (best != null && score > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!', 1600, 'lu:trophy'); banners.push({ txt: 'Yangi rekord!', life: 1.6, max: 1.6, size: 34, gold: true }); }
    }
    function showHint() {
      if (state !== 'play') return;
      let bh = null;
      tray.forEach((p, i) => { if (p.used) return; const m = bestMove(board, p.sh); if (m && (!bh || m.v > bh.v)) bh = Object.assign({ i }, m); });
      if (!bh) return;
      hint = { i: bh.i, r: bh.r, c: bh.c, life: 2.4 }; ctx.sound('tick');
      ctx.status(bh.lines ? `Bu joy ${bh.lines} ta qatorni portlatadi` : 'Eng qulay joy belgilandi');
    }
    function undo() {
      if (state !== 'play' || !undoSnap || undoLeft <= 0) { ctx.sound('error'); return; }
      const u = undoSnap; undoSnap = null; undoLeft--;
      board = u.board; mult = u.mult; tray = u.tray; score = u.score; combo = u.combo; dry = u.dry; stats = u.stats; recordBeaten = u.recordBeaten;
      clearing = []; sweeps = []; placed = []; hint = null; drag = null;
      ctx.sound('move'); ctx.status(`Yurish bekor qilindi · yana ${undoLeft} marta mumkin`); ui();
    }
    const cellX = c => X0 + c * C + 2, cellY = r => Y0 + r * C + 2;
    function burst(x, y, ci, n, sp) {
      const [base, lt] = theme.pal[ci];
      for (let i = 0; i < n && parts.length < 500; i++) {
        const a = Math.random() * 6.28, v = sp * (.25 + Math.random());
        parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, life: .55 + Math.random() * .55, max: 1.1, c: Math.random() < .4 ? lt : base, s: 3 + Math.random() * 6, rot: Math.random() * 6, star: Math.random() < .25 });
      }
    }
    function commit(i, r, c) {
      undoSnap = { mult: Int8Array.from(mult), board: Int8Array.from(board), tray: tray.map(x => Object.assign({}, x, { pop: 1, delay: 0 })), score, combo, dry, stats: Object.assign({}, stats), recordBeaten };
      const p = tray[i], res = placeOn(board, p.sh, r, c, p.col), before = board;
      board = res.board; p.used = true; hint = null; stats.pieces++;
      if (p.mx) { const [dr, dc] = p.sh.cells[p.mx.k]; mult[(r + dr) * N + c + dc] = p.mx.v; }
      for (const [dr, dc] of p.sh.cells) placed.push({ r: r + dr, c: c + dc, life: .32 });
      rings.push({ x: X0 + (c + p.sh.w / 2) * C, y: Y0 + (r + p.sh.h / 2) * C, life: .4, col: p.col });
      let pts = p.sh.n;
      const lines = res.rows.length + res.cols.length;
      if (lines) {
        const merged = Int8Array.from(before); for (const [dr, dc] of p.sh.cells) merged[(r + dr) * N + c + dc] = p.col;
        const seen = new Set(); let m = 1; const coinsHit = [];
        const take = (R, Cc, d) => { const kk = R * N + Cc; if (seen.has(kk)) return; seen.add(kk); clearing.push({ r: R, c: Cc, col: merged[kk], life: .5, delay: d, mv: mult[kk] }); if (mult[kk]) { m *= mult[kk]; coinsHit.push([R, Cc, mult[kk]]); mult[kk] = 0; } };
        for (const R of res.rows) for (let j = 0; j < N; j++) take(R, j, j * .03);
        for (const Cc of res.cols) for (let j = 0; j < N; j++) take(j, Cc, j * .03);
        for (const q of clearing) burst(cellX(q.c) + CS / 2, cellY(q.r) + CS / 2, q.col, 5, 240);
        sweeps.push(...res.rows.map(x => ({ row: x, life: .45 })), ...res.cols.map(x => ({ col: x, life: .45 })));
        m = Math.min(m, 30);
        const lineTier = lines >= 4 ? 5 : lines >= 2 ? lines : 1, mt = Math.max(tierOf(combo), lineTier);
        const gained = 10 * lines * (lines + 1) / 2 * mt * m;
        stats.multi = Math.max(stats.multi || 0, mt);
        if (m > 1) {
          stats.multi = Math.max(stats.multi || 0, m);
          for (const [R, Cc, v] of coinsHit) { const x = cellX(Cc) + CS / 2, y = cellY(R) + CS / 2; rings.push({ x, y, life: .55, hex: MC[v][1] }); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28; parts.push({ x, y, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260 - 60, life: .8, max: .8, c: MC[v][0], s: 5, rot: 0, star: true }); } pops.push({ x, y: y - 6, txt: '×' + v, life: 1.1, size: 28, col: MC[v][1] }); }
          banners.push({ txt: '×' + m + ' ochko!', sub: m >= 5 ? 'Katta ko\'paytma' : 'Ko\'paytma', life: 1.6, max: 1.6, size: m >= 5 ? 54 : 46, gold: true });
          ctx.sound('win');
        }
        pts += gained; combo++;
        if (tierOf(combo) > tierOf(combo - 1)) { banners.push({ txt: '×' + tierOf(combo), sub: 'Keyingi portlash', life: 1.5, max: 1.5, size: 50, gold: true }); ctx.sound('win'); } dry = 0; stats.lines += lines; stats.maxCombo = Math.max(stats.maxCombo, combo);
        let cx = 0, cy = 0; for (const [dr, dc] of p.sh.cells) { cx += X0 + (c + dc + .5) * C; cy += Y0 + (r + dr + .5) * C; }
        pops.push({ x: cx / p.sh.n, y: cy / p.sh.n, txt: '+' + gained + (mt > 1 ? '  ×' + mt : ''), life: 1.3, size: 26 + Math.min(lines, 4) * 4 });
        const words = ['', '', 'Ajoyib!', 'Super!', 'Afsonaviy!', 'Afsonaviy!'];
        if (lines >= 2) banners.push({ txt: words[Math.min(lines, 5)], sub: `${lines} qator · ochko ×${mt}`, life: 1.4, max: 1.4, size: 44, gold: mt >= 3 });
        shake = Math.min(12, 3 + lines * 2.5); flash = Math.min(.5, .15 * lines);
        ctx.sound(lines >= 2 ? 'win' : 'coin');
        if (board.every(v => v < 0)) { pts += 300; stats.clears++; banners.push({ txt: 'Toza maydon! +300', life: 1.9, max: 1.9, size: 32, gold: true }); U.confetti(70); }
        ctx.status(lines === 1 ? (combo > 1 ? `Qator portladi! Keyingisi ×${tierOf(combo)}` : 'Qator portladi!') : `${lines} qator birdan portladi!`);
      } else {
        ctx.sound('place'); dry++;
        if (dry >= 3 && combo) { combo = 0; ctx.status('Kombo tugadi'); }
      }
      addScore(pts);
      if (tray.every(x => x.used)) tray = trayFrom(makeSet(board));
      ui(); checkOver();
    }
    function checkOver() {
      if (tray.some(p => !p.used && fits(board, p.sh))) return;
      if (rescueLeft > 0) {
        state = 'rescue'; drag = null; ui(); ctx.sound('error');
        const my = gameNo;
        ctx.after(() => {
          if (my !== gameNo || state !== 'rescue') return;
          const ov = U.overlay(wrap, { icon: 'lu:life-buoy', title: 'Joy qolmadi', text: `Qutqarilish mumkin (yana ${rescueLeft} marta): bloklar maydonga sig'adigan, qator portlatadigan yangilariga almashtiriladi.`, button: 'Yangi bloklar', onClick: () => rescue() });
          ov.append(U.el('button', { class: 'btn ghost sm bp-ov-extra', onclick: e => { e.stopPropagation(); finish(); } }, [U.icon('lu:flag'), " O'yinni yakunlash"]));
          ctx.status('Joy qolmadi — qutqaruvdan foydalaning');
        }, 500);
        return;
      }
      finish();
    }
    function rescue() {
      if (state !== 'rescue') return;
      rescueLeft--; wrap.querySelectorAll('.overlay').forEach(o => o.remove());
      tray = trayFrom(rescueSet(board)); state = 'play'; undoSnap = null; ctx.sound('coin');
      banners.push({ txt: 'Qutqaruv!', life: 1.2, max: 1.2, size: 38 }); ctx.status(rescueLeft ? `Yangi bloklar berildi — yana ${rescueLeft} marta qutqarilish mumkin` : 'Yangi bloklar berildi — qutqaruv endi tugadi'); ui();
    }
    function finish() {
      wrap.querySelectorAll('.overlay').forEach(o => o.remove());
      state = 'over'; endT = 0; ctx.sound('lose'); shake = 6; undoSnap = null; drag = null;
      const old = best; if (score > 0) best = U.best('blocks', score);
      const first = old == null && score > 0, rec = old != null && score > old; ui();
      const secs = (performance.now() - t0) / 1000, my = gameNo;
      const summary = `${stats.pieces} blok · ${stats.lines} qator · eng katta kombo ×${Math.max(1, stats.maxCombo)}` + (stats.clears ? ` · ${stats.clears} marta toza maydon` : '') + (stats.multi ? ` · eng katta ko'paytma ×${stats.multi}` : '') + ` · mavzu: ${theme.name}` + ` · ${U.fmtTime(secs)}`;
      ctx.after(() => {
        if (my !== gameNo) return;
        if (rec) ctx.win(`Yangi rekord: ${score} ochko! (oldingi: ${old})`);
        else ctx.done(first ? `O'yin tugadi: ${score} ochko — birinchi natija rekord sifatida saqlandi` : `O'yin tugadi: ${score} ochko · rekord: ${best}`, 'lu:flag');
        const ov = U.overlay(wrap, { icon: rec ? 'gi:trophy-cup' : 'gi:stone-block', title: rec ? 'Yangi rekord!' : "O'yin tugadi", big: score, text: `${summary}. Rekord: ${best ?? '—'}`, button: "Qayta o'ynash", onClick: () => newGame() });
        const ic = ov.querySelector('.ov-icon'); if (ic) ic.style.color = rec ? '#ffd166' : theme.accent;
      }, 1300);
    }

    // ---------------- input ----------------
    const slotOf = p => p.y > TRAY_Y - 14 ? Math.min(2, Math.max(0, Math.floor(p.x / SLOT_W))) : -1;
    // magnet: nearest legal cell within one cell of where the piece is held
    function snap(d) {
      const sh = tray[d.i].sh, lift = d.lift * d.grow;
      const fr = (d.y - lift - sh.h * C / 2 - Y0) / C, fc = (d.x - sh.w * C / 2 - X0) / C;
      if (fr > N - sh.h + 1.2 || fr < -1.2 || fc < -1.2 || fc > N - sh.w + 1.2) return null;
      let bestC = null;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const r = Math.round(fr) + dr, c = Math.round(fc) + dc;
        if (!canPlace(board, sh, r, c)) continue;
        const dist = Math.hypot(r - fr, c - fc);
        if (dist < 1.05 && (!bestC || dist < bestC.d)) bestC = { r, c, d: dist };
      }
      return bestC;
    }
    ctx.on(cv.canvas, 'pointerdown', e => {
      e.preventDefault(); if (state !== 'play') return;
      const p = U.pos(cv.canvas, e, W, H), i = slotOf(p);
      if (i < 0 || !tray[i] || tray[i].used) return;
      try { cv.canvas.setPointerCapture(e.pointerId); } catch (_) {}
      drag = { i, x: p.x, y: p.y, lift: e.pointerType === 'mouse' ? 0 : C * 1.7, grow: 0, ok: false };
      ctx.sound('click');
    });
    ctx.on(cv.canvas, 'pointermove', e => { if (!drag) return; const p = U.pos(cv.canvas, e, W, H); drag.x = p.x; drag.y = p.y; });
    ctx.on(cv.canvas, 'pointerup', e => {
      if (!drag) return;
      const d = drag; drag = null;
      const p = U.pos(cv.canvas, e, W, H); d.x = p.x; d.y = p.y; d.grow = 1;
      if (state !== 'play') return;
      const s = snap(d);
      if (s) commit(d.i, s.r, s.c);
      else { tray[d.i].pop = .5; if (d.y < TRAY_Y - 20) ctx.sound('error'); }
    });
    ctx.on(cv.canvas, 'pointercancel', () => { drag = null; });
    ctx.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if ((e.key === 'Enter' || e.key === ' ') && (state === 'idle' || state === 'over')) { e.preventDefault(); newGame(); }
      else if (e.key === 'h' || e.key === 'H') showHint();
      else if (e.key === 'z' || e.key === 'Z') undo();
    });

    // ---------------- drawing ----------------
    function hud() {
      const th = theme;
      // score
      const sc = 1 + bump * .18;
      g.save(); g.translate(W / 2, 30); g.scale(sc, sc);
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 40px system-ui,sans-serif';
      if (th.id !== 'candy') { g.shadowColor = th.id === 'neon' ? th.accent : 'rgba(0,0,0,.5)'; g.shadowBlur = th.id === 'neon' ? 18 : 8; }
      const sg = g.createLinearGradient(0, -20, 0, 20); sg.addColorStop(0, recordBeaten ? '#fff6d0' : th.ink); sg.addColorStop(1, recordBeaten ? '#ffc23a' : th.ink);
      g.fillStyle = sg; g.fillText(Math.round(shown).toLocaleString('ru-RU'), 0, 0); g.restore();
      // progress to the next theme
      const nx = THEMES.find(x => STEPS[x.id] > score), cur = themeFor(score);
      const bx = W / 2 - 74, bw = 96, by = 55;
      g.fillStyle = th.id === 'candy' ? 'rgba(90,33,73,.15)' : 'rgba(255,255,255,.1)'; rr(g, bx, by, bw, 5, 2.5); g.fill();
      const fr = nx ? (score - STEPS[cur.id]) / (STEPS[nx.id] - STEPS[cur.id]) : 1;
      const pg = g.createLinearGradient(bx, 0, bx + bw, 0); pg.addColorStop(0, th.accent); pg.addColorStop(1, nx ? nx.pal[0][0] : '#ffd166');
      g.fillStyle = pg; rr(g, bx, by, Math.max(5, bw * Math.min(1, fr)), 5, 2.5); g.fill();
      g.font = '700 10.5px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = th.sub;
      g.fillText(nx ? `${nx.name} · ${STEPS[nx.id]}` : 'Barcha mavzular', bx + bw + 7, by + 3);
      // record
      const tr = U.iconImage('lu:trophy', th.accent);
      g.font = '700 15px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = th.sub;
      if (tr.complete) g.drawImage(tr, 22, 27, 18, 18);
      g.fillText(best != null ? String(Math.max(best, recordBeaten ? score : 0)) : '—', 46, 36);
      g.font = '600 10.5px system-ui,sans-serif'; g.fillText('REKORD', 23, 56);
      // combo pill
      const fl = U.iconImage('lu:flame', combo ? '#fff' : th.sub);
      const pw = 100, px = W - 20 - pw, py = 20;
      g.fillStyle = combo ? (th.id === 'candy' ? th.accent : rgba('#ff8a3d', .9)) : (th.id === 'candy' ? 'rgba(255,255,255,.6)' : 'rgba(255,255,255,.06)');
      rr(g, px, py, pw, 30, 15); g.fill();
      if (combo) { g.save(); g.shadowColor = '#ff8a3d'; g.shadowBlur = 14 + 6 * Math.sin(t * 6); g.strokeStyle = 'rgba(255,220,180,.8)'; g.lineWidth = 1.5; rr(g, px, py, pw, 30, 15); g.stroke(); g.restore(); }
      if (fl.complete) g.drawImage(fl, px + 10, py + 6, 18, 18);
      g.fillStyle = combo ? '#fff' : th.sub; g.font = '800 14px system-ui,sans-serif'; g.fillText(combo ? 'Ochko ×' + tierOf(combo) : 'Ochko ×1', px + 32, py + 15.5);
      for (let i = 0; i < 3; i++) { g.fillStyle = combo && i < 3 - dry ? '#ff8a3d' : (th.id === 'candy' ? 'rgba(90,33,73,.18)' : 'rgba(255,255,255,.14)'); g.beginPath(); g.arc(px + pw / 2 - 12 + i * 12, py + 40, 3.2, 0, 7); g.fill(); }
    }
    function draw() {
      rescale();
      if (!bgc) buildBg();
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      g.drawImage(bgc, 0, 0, W, H);
      // ambient
      g.fillStyle = theme.ambCol;
      for (const a of amb) {
        const al = .08 + .25 * (.5 + .5 * Math.sin(t * 1.6 + a.ph));
        if (a.y < Y0 - 16 || a.y > BOT + 16 || a.x < X0 - 16 || a.x > X0 + N * C + 16) {
          g.globalAlpha = al;
          if (theme.amb === 'star') star(g, a.x, a.y, 3 * a.s, theme.ambCol);
          else if (theme.amb === 'square') { g.fillRect(a.x, a.y, 2 * a.s, 2 * a.s); }
          else { g.beginPath(); g.arc(a.x, a.y, 1.4 * a.s, 0, 7); g.fill(); }
        }
      }
      g.globalAlpha = 1;
      hud();
      // danger glow when the board is crowded
      const fill = fillOf(board);
      if (state === 'play' && fill > .66) { g.save(); g.strokeStyle = `rgba(255,80,100,${(.25 + .25 * Math.sin(t * 5)) * Math.min(1, (fill - .66) * 6)})`; g.lineWidth = 4; g.shadowColor = '#ff4d6d'; g.shadowBlur = 18; rr(g, X0 - 12, Y0 - 12, N * C + 24, N * C + 24, 20); g.stroke(); g.restore(); }
      // preview while dragging
      let prev = null;
      if (drag && state === 'play' && drag.grow > .5) {
        const s = snap(drag), sh = tray[drag.i].sh;
        if (s) { const res = placeOn(board, sh, s.r, s.c, 0); prev = { r: s.r, c: s.c, sh, col: tray[drag.i].col, rows: res.rows, cols: res.cols }; }
        drag.ok = !!prev;
      }
      const willClear = new Set();
      if (prev) { for (const R of prev.rows) for (let j = 0; j < N; j++) willClear.add(R * N + j); for (const Cc of prev.cols) for (let j = 0; j < N; j++) willClear.add(j * N + Cc); }
      if (prev && willClear.size) {
        g.save(); g.fillStyle = rgba(theme.pal[prev.col][0], .16 + .08 * Math.sin(t * 8));
        for (const R of prev.rows) { rr(g, X0 - 3, Y0 + R * C, N * C + 6, C, 10); g.fill(); }
        for (const Cc of prev.cols) { rr(g, X0 + Cc * C, Y0 - 3, C, N * C + 6, 10); g.fill(); }
        g.restore();
      }
      // board cells
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const v = board[r * N + c]; if (v < 0) continue;
        const pl = placed.find(p => p.r === r && p.c === c);
        let s = CS;
        if (pl) { const q = 1 - pl.life / .32; s = CS * (q < .5 ? .82 + q * .5 : 1.07 - (q - .5) * .14); }
        const off = (CS - s) / 2, wc = willClear.has(r * N + c);
        if (wc) { g.save(); g.shadowColor = theme.pal[prev.col][0]; g.shadowBlur = 16; }
        block(cellX(c) + off, cellY(r) + off, s, wc ? prev.col : v);
        if (wc) g.restore();
        if (mult[r * N + c]) coin(cellX(c) + off, cellY(r) + off, s, mult[r * N + c]);
        if (pl) { g.fillStyle = `rgba(255,255,255,${pl.life * 1.2})`; rr(g, cellX(c) + off, cellY(r) + off, s, s, 8); g.fill(); }
        if (state === 'over') { const rowT = Math.max(0, Math.min(1, endT * 2.2 - (N - 1 - r) * .12)); if (rowT > 0) { g.fillStyle = `rgba(20,22,35,${rowT * .62})`; rr(g, cellX(c), cellY(r), CS, CS, 8); g.fill(); } }
      }
      // glint: a soft light band sweeps over the blocks every few seconds
      const gp = (t % 5.5) / 1.4;
      if (gp < 1 && state === 'play') {
        const gx = X0 - 120 + gp * (N * C + 240), gl = g.createLinearGradient(gx - 60, Y0, gx + 60, Y0 + 120);
        gl.addColorStop(0, 'rgba(255,255,255,0)'); gl.addColorStop(.5, theme.id === 'candy' ? 'rgba(255,255,255,.45)' : 'rgba(255,255,255,.22)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
        g.save(); g.fillStyle = gl; if (theme.add) g.globalCompositeOperation = 'lighter';
        for (let i = 0; i < N * N; i++) if (board[i] >= 0) { rr(g, cellX(i % N), cellY(i / N | 0), CS, CS, 8); g.fill(); }
        g.restore();
      }
      if (prev) {
        const pmx = tray[drag.i].mx;
        prev.sh.cells.forEach(([dr, dc], i) => { block(cellX(prev.c + dc), cellY(prev.r + dr), CS, prev.col, .45); if (pmx && pmx.k === i) coin(cellX(prev.c + dc), cellY(prev.r + dr), CS, pmx.v, .6); });
        let pm = 1; for (const kk of willClear) { if (mult[kk]) pm *= mult[kk]; } if (pmx && willClear.size) { const [dr, dc] = prev.sh.cells[pmx.k]; if (willClear.has((prev.r + dr) * N + prev.c + dc)) pm *= pmx.v; }
        if (pm > 1) { const tx = X0 + (prev.c + prev.sh.w / 2) * C, ty = Y0 + prev.r * C - 14; g.save(); g.font = '900 22px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 5; g.strokeStyle = 'rgba(10,8,25,.85)'; g.strokeText('×' + Math.min(pm, 30), tx, ty); g.fillStyle = '#ffd166'; g.fillText('×' + Math.min(pm, 30), tx, ty); g.restore(); }
        g.strokeStyle = theme.id === 'candy' ? 'rgba(90,33,73,.45)' : 'rgba(255,255,255,.55)'; g.lineWidth = 2; g.setLineDash([6, 5]);
        rr(g, X0 + prev.c * C, Y0 + prev.r * C, prev.sh.w * C, prev.sh.h * C, 10); g.stroke(); g.setLineDash([]);
      }
      // hint
      if (hint && !drag) {
        const p = tray[hint.i], a = .35 + .3 * Math.sin(t * 7);
        if (p && !p.used) {
          for (const [dr, dc] of p.sh.cells) block(cellX(hint.c + dc), cellY(hint.r + dr), CS, p.col, a);
          g.save(); g.strokeStyle = theme.pal[p.col][0]; g.lineWidth = 3; g.globalAlpha = a + .3; rr(g, hint.i * SLOT_W + 14, TRAY_Y - 2, SLOT_W - 28, H - TRAY_Y - 14, 16); g.stroke(); g.restore();
        }
      }
      // clear sweeps
      for (const sw of sweeps) {
        const q = 1 - sw.life / .45;
        g.save(); g.globalCompositeOperation = theme.id === 'candy' ? 'source-over' : 'lighter';
        if (sw.row != null) { const x = X0 - 40 + q * (N * C + 80), gr = g.createLinearGradient(x - 90, 0, x + 30, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.8, 'rgba(255,255,255,.65)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(X0 - 4, Y0 + sw.row * C, N * C + 8, C); }
        else { const y = Y0 - 40 + q * (N * C + 80), gr = g.createLinearGradient(0, y - 90, 0, y + 30); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.8, 'rgba(255,255,255,.65)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(X0 + sw.col * C, Y0 - 4, C, N * C + 8); }
        g.restore();
      }
      // clearing pop
      for (const q of clearing) {
        if (q.delay > 0) { block(cellX(q.c), cellY(q.r), CS, q.col); if (q.mv) coin(cellX(q.c), cellY(q.r), CS, q.mv); continue; }
        const f = 1 - q.life / .5, s = CS * (f < .3 ? 1 + f * .5 : Math.max(0, 1.15 - (f - .3) * 1.6)), off = (CS - s) / 2;
        g.save(); g.translate(cellX(q.c) + CS / 2, cellY(q.r) + CS / 2); g.rotate(f * .6 * (q.c % 2 ? 1 : -1)); g.translate(-CS / 2, -CS / 2);
        block(off, off, s, q.col, Math.min(1, 1.4 - f));
        g.fillStyle = `rgba(255,255,255,${Math.max(0, .7 - f)})`; rr(g, off, off, s, s, 8); g.fill();
        g.restore();
      }
      // placement rings
      for (const rg of rings) { const f = 1 - rg.life / .4; g.strokeStyle = rgba(rg.hex || theme.pal[rg.col][1], (1 - f) * .7); g.lineWidth = 3 * (1 - f) + .5; g.beginPath(); g.arc(rg.x, rg.y, 20 + f * 60, 0, 7); g.stroke(); }
      // tray
      tray.forEach((p, i) => {
        if (p.used || (drag && drag.i === i)) return;
        const ok = state !== 'play' || fits(board, p.sh), pop = Math.max(0, Math.min(1, p.pop));
        const e = pop < 1 ? 1 - Math.pow(1 - pop, 3) * Math.cos(pop * 6) : 1;
        const s = TS * (.55 + .45 * e), bob = ok && state === 'play' ? Math.sin(t * 2.2 + i * 1.7) * 2.2 : 0;
        const x = i * SLOT_W + (SLOT_W - p.sh.w * s) / 2, y = TRAY_Y + (H - TRAY_Y - 18 - p.sh.h * s) / 2 + bob;
        if (ok && theme.id !== 'candy') { g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(i * SLOT_W + SLOT_W / 2, TRAY_Y + (H - TRAY_Y - 18 + p.sh.h * s) / 2 + 8, p.sh.w * s * .42, 5, 0, 0, 7); g.fill(); }
        drawPiece(p.sh, p.col, x, y, s, ok ? pop : .25 * pop, p.mx);
        if (!ok && state === 'play') { const lk = U.iconImage('lu:lock', theme.id === 'candy' ? '#9a5f86' : '#ff8a9c'); if (lk.complete) g.drawImage(lk, i * SLOT_W + SLOT_W / 2 - 10, y + p.sh.h * s / 2 - 10, 20, 20); }
      });
      // dragged piece
      if (drag) {
        const p = tray[drag.i], s = TS + (C - TS) * drag.grow;
        const x = drag.x - p.sh.w * s / 2, y = drag.y - drag.lift * drag.grow - p.sh.h * s / 2;
        g.save(); g.shadowColor = 'rgba(0,0,0,.55)'; g.shadowBlur = 22; g.shadowOffsetY = 12;
        drawPiece(p.sh, p.col, x, y, s, drag.ok || drag.grow < .9 ? 1 : .8, p.mx);
        g.restore();
      }
      // particles
      g.save(); if (theme.add) g.globalCompositeOperation = 'lighter';
      for (const q of parts) {
        g.globalAlpha = Math.max(0, q.life / q.max);
        if (q.star) star(g, q.x, q.y, q.s * .9, q.c);
        else { g.fillStyle = q.c; g.save(); g.translate(q.x, q.y); g.rotate(q.rot); g.fillRect(-q.s / 2, -q.s / 2, q.s, q.s); g.restore(); }
      }
      g.restore(); g.globalAlpha = 1;
      // floating points
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const q of pops) {
        g.globalAlpha = Math.min(1, q.life * 1.6); g.font = `900 ${q.size}px system-ui,sans-serif`; g.lineWidth = 5; g.lineJoin = 'round';
        g.strokeStyle = theme.id === 'candy' ? 'rgba(255,255,255,.9)' : 'rgba(10,12,30,.85)'; g.strokeText(q.txt, q.x, q.y);
        g.fillStyle = q.col || (theme.id === 'candy' ? theme.accent : '#ffd166'); g.fillText(q.txt, q.x, q.y);
      }
      g.globalAlpha = 1;
      // banners
      for (const bn of banners) {
        const age = bn.max - bn.life, inT = Math.min(1, age / .28), sc = inT < 1 ? .4 + .6 * (1 - Math.pow(1 - inT, 3)) + Math.sin(inT * Math.PI) * .18 : 1;
        g.save(); g.translate(W / 2, Y0 + N * C / 2 - 10 - age * 14); g.scale(sc, sc); g.globalAlpha = Math.min(1, bn.life * 2.2);
        g.font = `900 ${bn.size}px system-ui,sans-serif`; g.lineWidth = 8; g.lineJoin = 'round';
        g.strokeStyle = theme.id === 'candy' ? '#ffffff' : 'rgba(10,8,25,.9)'; g.strokeText(bn.txt, 0, 0);
        const gg = g.createLinearGradient(0, -bn.size / 2, 0, bn.size / 2);
        if (bn.gold) { gg.addColorStop(0, '#fff6d0'); gg.addColorStop(.5, '#ffcf4a'); gg.addColorStop(1, '#e08a00'); }
        else { gg.addColorStop(0, '#ffffff'); gg.addColorStop(1, theme.id === 'candy' ? theme.accent : theme.accent); }
        g.fillStyle = gg; if (theme.add) { g.shadowColor = theme.accent; g.shadowBlur = 20; } g.fillText(bn.txt, 0, 0);
        if (bn.sub) { g.shadowBlur = 0; g.font = '800 15px system-ui,sans-serif'; g.lineWidth = 5; g.strokeText(bn.sub.toUpperCase(), 0, -bn.size * .72); g.fillStyle = theme.id === 'candy' ? theme.ink : '#fff'; g.fillText(bn.sub.toUpperCase(), 0, -bn.size * .72); }
        g.restore();
      }
      if (flash > 0) { g.fillStyle = `rgba(255,255,255,${flash * .35})`; g.fillRect(0, 0, W, H); }
      g.restore();
      if (fade) {
        // the new theme opens as a growing circle from the board centre
        const q = 1 - Math.max(0, fade.a), e = 1 - Math.pow(1 - q, 3), cx = W / 2, cy = Y0 + N * C / 2, R = Math.hypot(W, H) * .62 * e;
        g.save(); g.beginPath(); g.rect(0, 0, W, H); g.arc(cx, cy, R, 0, Math.PI * 2, true); g.clip('evenodd');
        g.drawImage(fade.c, 0, 0, W, H); g.restore();
        g.save(); g.strokeStyle = rgba(fade.hex, .85 * (1 - q)); g.lineWidth = 10 * (1 - q) + 2; g.shadowColor = fade.hex; g.shadowBlur = 24;
        g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.stroke(); g.restore();
      }
    }
    function anim(dt) {
      t += dt; bump = Math.max(0, bump - dt * 4);
      if (fade) { fade.a -= dt * 1.1; if (fade.a <= 0) fade = null; }
      shown += (score - shown) * Math.min(1, dt * 9); if (Math.abs(score - shown) < .5) shown = score;
      if (drag) drag.grow = Math.min(1, drag.grow + dt * 9);
      for (const p of tray) { if (p.delay > 0) p.delay -= dt; else p.pop = Math.min(1, p.pop + dt * 3.2); }
      for (const q of clearing) { if (q.delay > 0) q.delay -= dt; else q.life -= dt; } clearing = clearing.filter(q => q.life > 0);
      for (const q of placed) q.life -= dt; placed = placed.filter(q => q.life > 0);
      for (const q of sweeps) q.life -= dt; sweeps = sweeps.filter(q => q.life > 0);
      for (const q of rings) q.life -= dt; rings = rings.filter(q => q.life > 0);
      for (const q of parts) { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 750 * dt; q.vx *= .97; q.rot += dt * 6; q.life -= dt; } parts = parts.filter(q => q.life > 0);
      for (const q of pops) { q.y -= 42 * dt; q.life -= dt; } pops = pops.filter(q => q.life > 0);
      for (const q of banners) q.life -= dt; banners = banners.filter(q => q.life > 0);
      for (const a of amb) { if (theme.amb === 'dot') { a.y -= a.v * dt; if (a.y < -5) { a.y = H + 5; a.x = Math.random() * W; } } }
      if (hint) { hint.life -= dt; if (hint.life <= 0) hint = null; }
      if (state === 'over') endT += dt;
      shake = Math.max(0, shake - dt * 36); flash = Math.max(0, flash - dt * 2.5);
    }

    tray = trayFrom(makeSet(board)); ui();
    U.overlay(wrap, { icon: 'gi:stone-block', title: 'Blok Pazl', text: "Bloklarni maydonga sudrang. To'lgan qator va ustunlar portlaydi. Ochko oshgani sari mavzu o'zi almashadi.", big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: () => newGame() });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => { anim(dt); draw(); });
  },
});
