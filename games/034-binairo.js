GAMES.register({
  n: 34,
  id: 'binairo',
  name: 'Ikkilik jumboq',
  cat: 'boshqotirma',
  icon: 'gi:checkered-diamond',
  players: '1 kishi',
  desc: `Jadvalni 0 va 1 bilan to'ldiring: uchtasi ketma-ket bo'lmasin, sonlari teng bo'lsin.`,
  rules: `Har bir katakka 0 (ko'k) yoki 1 (sariq) qo'ying.
Gorizontal yoki vertikal bo'yicha uchta bir xil belgi ketma-ket turmasin.
Har bir qator va ustunda 0 lar va 1 lar soni teng bo'lsin (chetdagi hisoblagichlar yordam beradi).
Ikki bir xil qator yoki ikki bir xil ustun bo'lmasin.
Bo'sh katakni bosing: bo'sh → 0 → 1 → bo'sh. O'ng tugma teskari tartibda almashtiradi. Qulflangan (berilgan) kataklarni o'zgartirib bo'lmaydi.
Qoidaga zid kataklar qizil bilan belgilanadi. «Yordam» bitta katakni to'g'ri to'ldiradi (yoki xatoni tuzatadi). «Bekor» (Ctrl+Z) — bekor qilish.
Har bir jumboqning yechimi yagona. Rekord — eng tez vaqt (yordamsiz).`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="binairo-bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#2a3466"/><stop offset="1" stop-color="#090b1c"/></radialGradient><radialGradient id="binairo-0" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#d6e6ff"/><stop offset="1" stop-color="#2f62b8"/></radialGradient><radialGradient id="binairo-1" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff3c4"/><stop offset="1" stop-color="#c97a12"/></radialGradient><filter id="binairo-s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity=".5"/></filter></defs><rect width="320" height="200" fill="url(#binairo-bg)"/> <rect x="78" y="14" width="164" height="164" rx="14" fill="#232a58" stroke="#3d4790" filter="url(#binairo-s)"/><rect x="86" y="22" width="34" height="34" rx="8" fill="#141936"/><circle cx="103" cy="39" r="14" fill="url(#binairo-0)"/><text x="103" y="44" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#0c2457">0</text><rect x="124" y="22" width="34" height="34" rx="8" fill="#141936"/><circle cx="141" cy="39" r="14" fill="url(#binairo-1)"/><text x="141" y="44" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#4a2a00">1</text><rect x="162" y="22" width="34" height="34" rx="8" fill="#141936"/><circle cx="179" cy="39" r="14" fill="url(#binairo-1)"/><text x="179" y="44" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#4a2a00">1</text><rect x="200" y="22" width="34" height="34" rx="8" fill="#141936"/><circle cx="217" cy="39" r="14" fill="url(#binairo-0)"/><text x="217" y="44" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#0c2457">0</text><rect x="86" y="60" width="34" height="34" rx="8" fill="#141936"/><circle cx="103" cy="77" r="14" fill="url(#binairo-1)"/><text x="103" y="82" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#4a2a00">1</text><rect x="124" y="60" width="34" height="34" rx="8" fill="#141936"/><circle cx="141" cy="77" r="14" fill="url(#binairo-0)"/><text x="141" y="82" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#0c2457">0</text><rect x="162" y="60" width="34" height="34" rx="8" fill="#141936"/><circle cx="179" cy="77" r="14" fill="url(#binairo-0)"/><text x="179" y="82" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#0c2457">0</text><rect x="200" y="60" width="34" height="34" rx="8" fill="#141936"/><circle cx="217" cy="77" r="14" fill="url(#binairo-1)"/><text x="217" y="82" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#4a2a00">1</text><rect x="86" y="98" width="34" height="34" rx="8" fill="#141936"/><circle cx="103" cy="115" r="14" fill="url(#binairo-0)"/><text x="103" y="120" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#0c2457">0</text><rect x="124" y="98" width="34" height="34" rx="8" fill="#141936"/><circle cx="141" cy="115" r="14" fill="url(#binairo-1)"/><text x="141" y="120" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#4a2a00">1</text><rect x="162" y="98" width="34" height="34" rx="8" fill="#141936"/><circle cx="179" cy="115" r="14" fill="url(#binairo-0)"/><text x="179" y="120" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#0c2457">0</text><rect x="200" y="98" width="34" height="34" rx="8" fill="#141936"/><circle cx="217" cy="115" r="14" fill="url(#binairo-1)"/><text x="217" y="120" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#4a2a00">1</text><rect x="86" y="136" width="34" height="34" rx="8" fill="#141936"/><circle cx="103" cy="153" r="14" fill="url(#binairo-1)"/><text x="103" y="158" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#4a2a00">1</text><rect x="124" y="136" width="34" height="34" rx="8" fill="#141936"/><circle cx="141" cy="153" r="14" fill="url(#binairo-0)"/><text x="141" y="158" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#0c2457">0</text><rect x="162" y="136" width="34" height="34" rx="8" fill="#141936"/><circle cx="179" cy="153" r="14" fill="url(#binairo-1)"/><text x="179" y="158" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#4a2a00">1</text><rect x="200" y="136" width="34" height="34" rx="8" fill="#141936"/><circle cx="217" cy="153" r="14" fill="url(#binairo-0)"/><text x="217" y="158" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="14" fill="#0c2457">0</text> <circle cx="40" cy="60" r="22" fill="url(#binairo-0)" opacity=".5"/><circle cx="282" cy="150" r="24" fill="url(#binairo-1)" opacity=".5"/><circle cx="290" cy="50" r="12" fill="url(#binairo-0)" opacity=".35"/><circle cx="30" cy="160" r="12" fill="url(#binairo-1)" opacity=".35"/></svg>`,
  start(root, ctx) {
    let N = 6, hard = false, sol, val, given, done = true, secs, started, hist = [], hints = 0, moves = 0, gid = 0;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .bn{--cs:56px;display:grid;gap:5px;padding:8px;border-radius:16px;background:linear-gradient(160deg,#2a3160,#181c3a);border:1px solid var(--line2);box-shadow:var(--sh-2);touch-action:manipulation}
      .bn-c{width:var(--cs);height:var(--cs);display:flex;align-items:center;justify-content:center;border-radius:12px;cursor:pointer;background:#141936;box-shadow:inset 0 2px 5px rgba(0,0,0,.5);position:relative;transition:background .15s}
      .bn-c:hover{background:#1c2246}
      .bn-c i{width:78%;height:78%;border-radius:50%;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:900;font-size:calc(var(--cs)*.34);animation:pop .22s var(--ease)}
      .bn-c.v0 i{background:radial-gradient(circle at 35% 30%,#d6e6ff,#6ea8ff 55%,#2f62b8);color:#0c2457;box-shadow:0 3px 6px rgba(0,0,0,.45)}
      .bn-c.v1 i{background:radial-gradient(circle at 35% 30%,#fff3c4,#ffb547 55%,#c97a12);color:#4a2a00;box-shadow:0 3px 6px rgba(0,0,0,.45)}
      .bn-c.g{cursor:default}
      .bn-c.g i{animation:none;box-shadow:0 0 0 3px rgba(255,255,255,.18),0 3px 6px rgba(0,0,0,.45)}
      .bn-c.g::after{content:"";position:absolute;right:5px;bottom:5px;width:5px;height:5px;border-radius:50%;background:#c9cff5;opacity:.6}
      .bn-c.bad{background:rgba(255,107,107,.3);box-shadow:inset 0 0 0 2px #ff6b6b}
      .bn-c.tip{box-shadow:inset 0 0 0 3px #5ad1a6}
      .bn-c.win i{animation:bnWin .7s ease both}
      @keyframes bnWin{40%{transform:scale(1.18);filter:brightness(1.4)}}
      .bn-ct{display:flex;align-items:center;justify-content:center;gap:3px;font-size:11px;font-weight:800;color:var(--dim)}
      .bn-ct b{display:inline-flex;align-items:center;justify-content:center;min-width:16px;height:16px;padding:0 3px;border-radius:8px}
      .bn-ct .z{background:rgba(110,168,255,.18);color:#9cc2ff}.bn-ct .o{background:rgba(255,181,71,.18);color:#ffcf85}
      .bn-ct b.full{opacity:.35}.bn-ct b.over{background:#d65454;color:#fff}
      .bn-ct.col{flex-direction:column}
      @media (max-width:520px){.bn-sb{gap:6px}.bn-sb .score{min-width:0;flex:1;padding:6px 8px}.bn-sb .score b{font-size:20px}.bn-tb .lbl{display:none}.bn-tb{gap:5px;padding:6px}.bn-tb .sep{display:none}.bn-tb .seg button{padding:6px 9px}.bn{gap:4px;padding:6px}}
    ` }));
    const lbl = (i, t) => [i, U.el('span', { class: 'lbl', text: ' ' + t })];
    const sizeSeg = U.seg([[6, '6×6'], [8, '8×8']], N, v => { N = v; newGame(); });
    const diffSeg = U.seg([['o', 'Oson'], ['q', 'Qiyin']], 'o', v => { hard = v === 'q'; newGame(); });
    root.append(U.el('div', { class: 'toolbar bn-tb' }, [sizeSeg, diffSeg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish' }, lbl(U.icon('lu:undo-2'), 'Bekor')),
      U.el('button', { class: 'btn sm', onclick: hint, title: 'Yordam' }, lbl(U.icon('lu:lightbulb'), 'Yordam')),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); }, title: 'Yangi' }, lbl(U.icon('lu:refresh-cw'), 'Yangi'))]));
    const sb = U.scoreboard(); sb.classList.add('bn-sb'); root.append(sb);
    const board = U.el('div', { class: 'bn' });
    root.append(board, U.el('div', { class: 'hint-text', text: 'Bosish: bo\'sh → 0 → 1 · o\'ng tugma — teskari' }));
    board.addEventListener('contextmenu', e => e.preventDefault());
    ctx.every(() => { if (started && !done) { secs++; drawScore(); } }, 1000);

    // ---- solver: g is array with -1 empty; counts solutions up to limit ----
    function okAt(g, i) {
      const r = i / N | 0, c = i % N, v = g[i];
      // triples in row
      for (let s = Math.max(0, c - 2); s <= Math.min(N - 3, c); s++) { const a = r * N + s; if (g[a] === v && g[a + 1] === v && g[a + 2] === v) return false; }
      for (let s = Math.max(0, r - 2); s <= Math.min(N - 3, r); s++) { const a = s * N + c; if (g[a] === v && g[a + N] === v && g[a + 2 * N] === v) return false; }
      let rc = 0, cc = 0, rf = 0, cf = 0;
      for (let k = 0; k < N; k++) { const x = g[r * N + k], y = g[k * N + c]; if (x === v) rc++; if (y === v) cc++; if (x >= 0) rf++; if (y >= 0) cf++; }
      if (rc > N / 2 || cc > N / 2) return false;
      if (rf === N) for (let r2 = 0; r2 < N; r2++) if (r2 !== r) { let same = true; for (let k = 0; k < N; k++) if (g[r2 * N + k] !== g[r * N + k]) { same = false; break; } if (same) return false; }
      if (cf === N) for (let c2 = 0; c2 < N; c2++) if (c2 !== c) { let same = true; for (let k = 0; k < N; k++) if (g[k * N + c2] !== g[k * N + c]) { same = false; break; } if (same) return false; }
      return true;
    }
    function solve(g, limit, randomize) {
      let count = 0, first = null;
      const empties = []; for (let i = 0; i < N * N; i++) if (g[i] < 0) empties.push(i);
      (function rec(k) {
        if (count >= limit) return;
        if (k === empties.length) { count++; if (!first) first = g.slice(); return; }
        const i = empties[k];
        const order = randomize && Math.random() < 0.5 ? [1, 0] : [0, 1];
        for (const v of order) { g[i] = v; if (okAt(g, i)) rec(k + 1); g[i] = -1; if (count >= limit) return; }
      })(0);
      return { count, first };
    }
    function errors() {
      const bad = new Set();
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const i = r * N + c, v = val[i]; if (v < 0) continue;
        if (c <= N - 3 && val[i + 1] === v && val[i + 2] === v) [i, i + 1, i + 2].forEach(x => bad.add(x));
        if (r <= N - 3 && val[i + N] === v && val[i + 2 * N] === v) [i, i + N, i + 2 * N].forEach(x => bad.add(x));
      }
      for (let r = 0; r < N; r++) for (const v of [0, 1]) { const cells = [...Array(N).keys()].map(c => r * N + c); if (cells.filter(i => val[i] === v).length > N / 2) cells.forEach(i => val[i] === v && bad.add(i)); }
      for (let c = 0; c < N; c++) for (const v of [0, 1]) { const cells = [...Array(N).keys()].map(r => r * N + c); if (cells.filter(i => val[i] === v).length > N / 2) cells.forEach(i => val[i] === v && bad.add(i)); }
      const rowStr = r => [...Array(N).keys()].map(c => val[r * N + c]).join(','), colStr = c => [...Array(N).keys()].map(r => val[r * N + c]).join(',');
      for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) {
        if (!rowStr(a).includes('-1') && rowStr(a) === rowStr(b)) for (let k = 0; k < N; k++) { bad.add(a * N + k); bad.add(b * N + k); }
        if (!colStr(a).includes('-1') && colStr(a) === colStr(b)) for (let k = 0; k < N; k++) { bad.add(k * N + a); bad.add(k * N + b); }
      }
      return bad;
    }
    let tip = -1;
    function newGame() {
      done = true; const my = ++gid; board.style.opacity = '.4';
      ctx.status('Jumboq tayyorlanmoqda…');
      ctx.after(() => {
        if (my !== gid) return;
        const full = solve(Array(N * N).fill(-1), 1, true).first;
        const g = full.slice();
        let givens = N * N; const target = hard ? 0 : Math.round(N * N * 0.42);
        for (const i of U.shuffle([...Array(N * N).keys()])) {
          if (givens <= target) break;
          const keep = g[i]; g[i] = -1;
          if (solve(g.slice(), 2, false).count !== 1) g[i] = keep; else givens--;
        }
        sol = full; val = g.slice(); given = g.map(v => v >= 0);
        done = false; secs = 0; started = false; hist = []; hints = 0; tip = -1; moves = 0;
        board.style.opacity = '';
        draw();
        ctx.status('0 va 1 teng, uchtasi ketma-ket emas');
      }, 30);
    }
    function drawScore() {
      const key = 'binairo-' + N + (hard ? 'q' : ''), b = U.best(key);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: 'Bo\'sh', value: val ? val.filter(v => v < 0).length : '–', cls: 'p3' },
        { label: 'Yurish', value: moves },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:lightbulb'), ' Yordam']), value: hints },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? U.fmtTime(b) : '–', cls: 'best' },
      ]);
    }
    function counter(cells, col) {
      const z = cells.filter(i => val[i] === 0).length, o = cells.filter(i => val[i] === 1).length, h = N / 2;
      const b = (n, c) => `<b class="${c}${n > h ? ' over' : n === h ? ' full' : ''}">${h - n}</b>`;
      return U.el('div', { class: 'bn-ct' + (col ? ' col' : ''), html: b(z, 'z') + b(o, 'o'), title: 'Qolgan 0 / 1 soni' });
    }
    function draw(popAt = -1) {
      const avail = Math.min((root.clientWidth || innerWidth - 30), 520) - 16 - 40;
      const cs = Math.min(60, Math.floor((avail - 5 * N) / N));
      board.style.setProperty('--cs', cs + 'px');
      board.style.gridTemplateColumns = `repeat(${N},var(--cs)) 30px`;
      board.innerHTML = '';
      const bad = errors();
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          const i = r * N + c, v = val[i];
          const el = U.el('div', { class: 'bn-c' + (v === 0 ? ' v0' : v === 1 ? ' v1' : '') + (given[i] ? ' g' : '') + (bad.has(i) ? ' bad' : '') + (i === tip ? ' tip' : ''),
            onclick: () => cycle(i, 1), oncontextmenu: e => { e.preventDefault(); cycle(i, -1); } });
          if (v >= 0) { const d = U.el('i', { text: v }); if (given[i] || i === popAt || v >= 0) { if (!(i === popAt)) d.style.animation = 'none'; } el.append(d); }
          if (done) { el.classList.add('win'); el.firstChild && (el.firstChild.style.animation = ''); el.firstChild && (el.firstChild.style.animationDelay = (r + c) * 50 + 'ms'); }
          board.append(el);
        }
        board.append(counter([...Array(N).keys()].map(c => r * N + c), false));
      }
      for (let c = 0; c < N; c++) board.append(counter([...Array(N).keys()].map(r => r * N + c), true));
      drawScore();
      return bad;
    }
    function cycle(i, dir) {
      if (done || given[i] || !val) return;
      started = true; tip = -1;
      hist.push(val.slice()); moves++;
      const seq = [-1, 0, 1];
      val[i] = seq[(seq.indexOf(val[i]) + (dir > 0 ? 1 : 2)) % 3];
      const bad = draw(i);
      ctx.sound(bad.has(i) ? 'error' : val[i] < 0 ? 'click' : 'tick');
      check(bad);
    }
    function check(bad) {
      if (val.every(v => v >= 0) && !bad.size) {
        done = true; draw();
        const key = 'binairo-' + N + (hard ? 'q' : ''), old = U.best(key);
        const b = hints ? old : U.best(key, secs, false), my = gid;
        ctx.after(() => {
          if (my !== gid) return;
          drawScore();
          ctx.win(`Jumboq yechildi! Vaqt: ${U.fmtTime(secs)}, ${moves} yurish` + (hints ? ` · ${hints} ta yordam (rekord hisoblanmaydi)` : ''));
          if (!hints && b === secs && old !== secs) ctx.toast('Yangi rekord!');
        }, 600);
      } else if (bad.size) ctx.status('Qoida buzilgan joylar bor (qizil)');
      else ctx.status(`Bo'sh kataklar: ${val.filter(v => v < 0).length}`);
    }
    function undo() {
      if (done || !hist.length) return;
      val = hist.pop(); tip = -1; ctx.sound('move'); check(draw());
    }
    function hint() {
      if (done || !val) return;
      const wrong = []; for (let i = 0; i < N * N; i++) if (val[i] >= 0 && val[i] !== sol[i]) wrong.push(i);
      const empty = []; for (let i = 0; i < N * N; i++) if (val[i] < 0) empty.push(i);
      const pool = wrong.length ? wrong : empty; if (!pool.length) return;
      const i = U.pick(pool);
      hist.push(val.slice());
      val[i] = sol[i]; hints++; tip = i; started = true;
      ctx.sound('coin'); check(draw(i));
    }
    ctx.on(window, 'keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); } });
    newGame();
  },
});
