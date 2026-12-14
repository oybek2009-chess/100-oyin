GAMES.register({
  n: 26,
  id: 'nonogram',
  name: 'Nonogram',
  cat: 'boshqotirma',
  icon: 'gi:large-paint-brush',
  players: '1 kishi',
  desc: `Raqamli ko'rsatmalar bo'yicha kataklarni bo'yab, yashirin rasmni toping.`,
  rules: `Har bir qator chap tomonidagi va har bir ustun tepasidagi raqamlar shu chiziqda ketma-ket bo'yalgan kataklar guruhlari uzunligini tartib bilan bildiradi.
Guruhlar orasida kamida bitta bo'sh katak bo'ladi.
«■ Bo'yash» rejimida katak bo'yaladi, «✕ Belgi» rejimida bo'sh deb belgilanadi. Sichqonchaning o'ng tugmasi doim ✕ qo'yadi.
Barmoq yoki sichqonchani sudrab bir nechta katakni birdan belgilash mumkin. Qayta bosish — o'chirish.
Bajarilgan ko'rsatmalar yashil bo'lib xiralashadi. «Tekshirish» xato chiziqlarni qizil bilan ko'rsatadi.
Yordam bitta katakni to'g'ri ochib beradi (rekordga hisoblanmaydi). «Bekor» — bekor qilish.
Klaviatura: X — rejimni almashtirish, Ctrl+Z — bekor qilish.
Har bir jumboq mantiqan yagona yechimga ega — taxmin qilish shart emas.`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"> <defs><linearGradient id="nonogram-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16314a"/><stop offset="1" stop-color="#0b0f22"/></linearGradient> <linearGradient id="nonogram-f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd58a"/><stop offset="1" stop-color="#e98c2e"/></linearGradient> <linearGradient id="nonogram-h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8aa8"/><stop offset="1" stop-color="#d83a66"/></linearGradient></defs> <rect width="320" height="200" fill="url(#nonogram-bg)"/> <g transform="translate(96 30)"> <rect x="-2" y="-2" width="164" height="164" rx="6" fill="#151a33" stroke="#8a95d8" stroke-width="2.5"/> <g fill="url(#nonogram-h)"> <rect x="20" y="20" width="20" height="20"/><rect x="40" y="20" width="20" height="20"/><rect x="100" y="20" width="20" height="20"/><rect x="120" y="20" width="20" height="20"/> <rect x="0" y="40" width="80" height="20"/><rect x="80" y="40" width="80" height="20"/> <rect x="0" y="60" width="160" height="20"/> <rect x="20" y="80" width="120" height="20"/> <rect x="40" y="100" width="80" height="20"/> <rect x="60" y="120" width="40" height="20"/> </g> <g stroke="#7a83b8" stroke-width="2" stroke-linecap="round"><path d="M5 5l10 10M15 5L5 15M65 145l10 10M75 145l-10 10M145 145l10 10M155 145l-10 10M5 145l10 10M15 145L5 155"/></g> <g stroke="#0b0f22" stroke-opacity=".5" stroke-width="1"><path d="M20 0v160M40 0v160M60 0v160M100 0v160M120 0v160M140 0v160M0 20h160M0 40h160M0 60h160M0 100h160M0 120h160M0 140h160"/></g> <path d="M80 0v160M0 80h160" stroke="#8a95d8" stroke-width="2"/> </g> <g font-family="Segoe UI,Arial,sans-serif" font-weight="800" font-size="12" fill="#e9ecff" text-anchor="end"><text x="88" y="44" fill="#5ad1a6" opacity=".6">0</text><text x="88" y="64">2 2</text><text x="88" y="84">8</text><text x="88" y="104">8</text><text x="88" y="124">6</text><text x="88" y="144">4</text><text x="88" y="164">2</text><text x="88" y="184" fill="#5ad1a6" opacity=".6">0</text></g> <g font-family="Segoe UI,Arial,sans-serif" font-weight="800" font-size="12" fill="#e9ecff" text-anchor="middle"><text x="106" y="22">2</text><text x="126" y="22">4</text><text x="146" y="22">5</text><text x="166" y="22">5</text><text x="186" y="22">5</text><text x="206" y="22">5</text><text x="226" y="22">4</text><text x="246" y="22">2</text></g> </svg>`,
  start(root, ctx) {
    let N = 5, sol, st, rowClues, colClues, mode = 1, done, secs, started, showErr = false, hist = [], hints = 0, gid = 0;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}@media (max-width:520px){.sbl .icon{display:none}}
      .ng{--cs:40px;display:grid;gap:6px;padding:10px;border-radius:18px;background:linear-gradient(160deg,#1d2240,#121528);border:1px solid var(--line2);box-shadow:var(--sh-2);touch-action:none}
      .ng-top,.ng-left{display:grid;gap:0}
      .ng-cc{display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:1px;padding:4px 0;margin:0 1px;border-radius:8px 8px 0 0;background:rgba(255,255,255,.03);font-weight:800;font-size:min(15px,calc(var(--cs)*.46));line-height:1.15;color:#e9ecff;transition:background .15s,color .2s,opacity .2s}
      .ng-rc{display:flex;justify-content:flex-end;align-items:center;gap:calc(var(--cs)*.2);padding:0 8px;margin:1px 0;border-radius:8px 0 0 8px;background:rgba(255,255,255,.03);font-weight:800;font-size:min(15px,calc(var(--cs)*.46));color:#e9ecff;transition:background .15s,color .2s,opacity .2s}
      .ng-cc.ok,.ng-rc.ok{color:#5ad1a6;opacity:.45}
      .ng-cc.err,.ng-rc.err{color:#ff7b7b;background:rgba(255,107,107,.14);opacity:1}
      .ng-cc.hov,.ng-rc.hov{background:rgba(255,181,71,.16)}
      .ng-g{display:grid;grid-template-columns:repeat(var(--n),var(--cs));grid-template-rows:repeat(var(--n),var(--cs));border:2px solid #8a95d8;border-radius:6px;overflow:hidden;cursor:pointer;background:#151a33}
      .ng-c{position:relative;display:flex;align-items:center;justify-content:center;background:#1b2140;border-right:1px solid #2d3563;border-bottom:1px solid #2d3563;transition:background .12s}
      .ng-c.r5{border-right:2px solid #8a95d8}.ng-c.b5{border-bottom:2px solid #8a95d8}.ng-c.lc{border-right:0}.ng-c.lr{border-bottom:0}
      .ng-c.hov{background:#232a52}
      .ng-c.f{background:linear-gradient(150deg,#ffcf7a,#f0a038);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -2px 0 rgba(0,0,0,.2)}
      .ng-c.f.pop{animation:ngPop .18s ease}
      @keyframes ngPop{from{transform:scale(.6)}}
      .ng-c.x::before,.ng-c.x::after{content:"";position:absolute;width:46%;height:2px;border-radius:2px;background:#7a83b8;transform:rotate(45deg)}
      .ng-c.x::after{transform:rotate(-45deg)}
      .ng-c.hint{animation:ngHint 1s ease 2}
      @keyframes ngHint{50%{box-shadow:inset 0 0 0 3px #5ad1a6}}
      .ng.done .ng-c.x::before,.ng.done .ng-c.x::after{opacity:0;transition:opacity .4s}
      .ng.done .ng-c.f{animation:ngWin .6s ease both}
      @keyframes ngWin{0%{filter:brightness(1)}40%{filter:brightness(1.6);transform:scale(1.1)}100%{background:linear-gradient(150deg,#8af0c8,#3fb98d)}}
      .ng.done .ng-c{border-color:transparent}
      .ng-tb .seg.mode button.on{background:linear-gradient(180deg,#ffcf7a,#ffb547);color:#241800}
      @media (max-width:520px){.ng-sb{gap:6px}.ng-sb .score{min-width:0;flex:1;padding:6px 8px}.ng-sb .score b{font-size:20px}.ng-tb .lbl{display:none}.ng-tb{gap:5px;padding:6px}.ng-tb .sep{display:none}.ng-tb .seg button{padding:6px 9px}.ng{padding:6px;gap:4px}}
    ` }));
    const sizeSeg = U.seg([[5, '5×5'], [10, '10×10'], [15, '15×15']], N, v => { N = v; newGame(); });
    const modeSeg = U.seg([[1, '■'], [2, '✕']], mode, v => { mode = v; });
    modeSeg.classList.add('mode'); modeSeg.title = 'Rejim: bo\'yash / belgi (X)';
    const lbl = (i, t) => [i, U.el('span', { class: 'lbl', text: ' ' + t })];
    root.append(U.el('div', { class: 'toolbar ng-tb' }, [sizeSeg, modeSeg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish' }, lbl(U.icon('lu:undo-2'), 'Bekor')),
      U.el('button', { class: 'btn sm', onclick: hint, title: 'Yordam' }, lbl(U.icon('lu:lightbulb'), 'Yordam')),
      U.el('button', { class: 'btn sm', onclick: () => { showErr = true; ctx.sound('click'); draw(); }, title: 'Tekshirish' }, lbl(U.icon('lu:square-check'), 'Tekshirish')),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); }, title: 'Yangi' }, lbl(U.icon('lu:refresh-cw'), 'Yangi'))]));
    const sb = U.scoreboard(); sb.classList.add('ng-sb'); root.append(sb);
    const wrap = U.el('div', { class: 'ng' });
    root.append(wrap, U.el('div', { class: 'hint-text', text: matchMedia('(pointer: coarse)').matches ? 'Sudrab bir nechta katakni bo\'yang · ■ / ✕ — rejim' : 'Sudrab bir nechta katakni bo\'yang · o\'ng tugma — ✕ · X — rejim · Ctrl+Z — bekor' }));
    ctx.every(() => { if (started && !done) { secs++; drawScore(); } }, 1000);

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
      } while (tries < 600);
      st = Array.from({ length: N }, () => Array(N).fill(0)); // 0 empty, 1 filled, 2 cross
      done = false; secs = 0; started = false; showErr = false; hist = []; hints = 0; gid++;
      build();
      ctx.status('Ko\'rsatmalar bo\'yicha rasmni toping');
    }
    let cs, grid, cellEls, rowEls, colEls;
    function build() {
      const avail = Math.min((root.clientWidth || innerWidth - 30), 600) - 24;
      const maxRow = Math.max(1, ...rowClues.map(c => c.length)), maxCol = Math.max(1, ...colClues.map(c => c.length));
      // clue column needs roughly 0.62*cs per number; solve for cs
      cs = Math.floor((avail - 10) / (N + maxRow * 0.62 + 0.6));
      cs = Math.max(18, Math.min(N === 5 ? 54 : 38, cs));
      const lw = Math.ceil(maxRow * cs * 0.62 + cs * 0.5), th = Math.ceil(maxCol * Math.min(15, cs * .46) * 1.2 + 10);
      wrap.className = 'ng'; wrap.innerHTML = '';
      wrap.style.setProperty('--cs', cs + 'px'); wrap.style.setProperty('--n', N);
      wrap.style.gridTemplateColumns = `${lw}px auto`;
      const top = U.el('div', { class: 'ng-top', style: `grid-template-columns:repeat(${N},var(--cs));height:${th}px;padding-left:2px` });
      colEls = colClues.map(cl => { const e = U.el('div', { class: 'ng-cc' }, (cl.length ? cl : [0]).map(n => U.el('span', {}, String(n)))); top.append(e); return e; });
      const left = U.el('div', { class: 'ng-left', style: `grid-template-rows:repeat(${N},var(--cs));padding-top:2px` });
      rowEls = rowClues.map(cl => { const e = U.el('div', { class: 'ng-rc' }, (cl.length ? cl : [0]).map(n => U.el('span', {}, String(n)))); left.append(e); return e; });
      grid = U.el('div', { class: 'ng-g' });
      cellEls = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        let cls = 'ng-c';
        if (c % 5 === 4 && c < N - 1) cls += ' r5'; if (r % 5 === 4 && r < N - 1) cls += ' b5';
        if (c === N - 1) cls += ' lc'; if (r === N - 1) cls += ' lr';
        const e = U.el('div', { class: cls }); e.dataset.cls = cls;
        cellEls.push(e); grid.append(e);
      }
      wrap.append(U.el('div'), top, left, grid);
      grid.addEventListener('contextmenu', e => e.preventDefault());
      grid.addEventListener('pointerdown', down);
      grid.addEventListener('pointermove', moveP);
      grid.addEventListener('pointerup', endDrag);
      grid.addEventListener('pointercancel', endDrag);
      grid.addEventListener('pointerleave', () => hover(null));
      draw(); drawScore();
    }
    let drag = null, hov = null;
    function cellAt(e) {
      const rc = grid.getBoundingClientRect();
      const c = Math.floor((e.clientX - rc.left) / (rc.width / N)), r = Math.floor((e.clientY - rc.top) / (rc.height / N));
      return r >= 0 && r < N && c >= 0 && c < N ? [r, c] : null;
    }
    function hover(p) {
      const k = p ? p[0] * N + p[1] : -1; if (k === hov) return; hov = k;
      rowEls.forEach((e, r) => e.classList.toggle('hov', !!p && r === p[0]));
      colEls.forEach((e, c) => e.classList.toggle('hov', !!p && c === p[1]));
      cellEls.forEach((e, i) => e.classList.toggle('hov', !!p && ((i / N | 0) === p[0] || i % N === p[1])));
    }
    function down(e) {
      if (done) return;
      e.preventDefault();
      const p = cellAt(e); if (!p) return;
      try { grid.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
      const m = e.button === 2 ? 2 : mode;
      const cur = st[p[0]][p[1]];
      drag = { to: cur === m ? 0 : m, from: cur, snap: st.map(r => r.slice()), changed: false };
      apply(p);
    }
    function moveP(e) { const p = cellAt(e); if (e.pointerType === 'mouse') hover(p); if (!drag) return; if (p) apply(p); }
    function endDrag() { if (drag && drag.changed) { hist.push(drag.snap); check(); } drag = null; }
    function apply([r, c]) {
      const cur = st[r][c];
      if (cur === drag.to) return;
      if (drag.to !== 0 && cur !== 0 && cur !== drag.from) return;
      if (drag.to === 0 && cur !== drag.from) return;
      st[r][c] = drag.to; drag.changed = true; started = true; showErr = false;
      ctx.sound(drag.to === 1 ? 'tick' : 'click');
      draw(r * N + c);
    }
    function lineOK(line, clue) { const a = runs(line.map(v => v === 1 ? 1 : 0)); return a.length === clue.length && a.every((x, i) => x === clue[i]); }
    function draw(popAt = -1) {
      for (let i = 0; i < N * N; i++) {
        const e = cellEls[i], v = st[i / N | 0][i % N];
        e.className = e.dataset.cls + (v === 1 ? ' f' : v === 2 ? ' x' : '') + (i === popAt && v === 1 ? ' pop' : '') + (hov != null && hov >= 0 && ((i / N | 0) === (hov / N | 0) || i % N === hov % N) ? ' hov' : '');
      }
      let bad = 0;
      for (let r = 0; r < N; r++) { const ok = lineOK(st[r], rowClues[r]); const err = showErr && !ok && st[r].some(v => v === 1);
        rowEls[r].classList.toggle('ok', ok); rowEls[r].classList.toggle('err', err); if (err) bad++; }
      for (let c = 0; c < N; c++) { const col = st.map(row => row[c]); const ok = lineOK(col, colClues[c]); const err = showErr && !ok && col.some(v => v === 1);
        colEls[c].classList.toggle('ok', ok); colEls[c].classList.toggle('err', err); if (err) bad++; }
      if (!done && showErr) { ctx.status(bad ? `Mos kelmaydigan chiziqlar: ${bad} (qizil)` : 'Hozircha xato yo\'q, davom eting!'); if (bad) ctx.sound('error'); }
      drawScore();
    }
    function drawScore() {
      const b = U.best('nonogram-' + N);
      const filled = st ? st.flat().filter(v => v === 1).length : 0, need = sol ? sol.flat().filter(Boolean).length : 0;
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: 'Bo\'yalgan', value: `${filled}/${need}`, cls: 'p1' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:lightbulb'), ' Yordam']), value: hints },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? U.fmtTime(b) : '–', cls: 'best' },
      ]);
    }
    function undo() {
      if (done || !hist.length) return;
      st = hist.pop(); ctx.sound('move'); draw();
    }
    function hint() {
      if (done) return;
      const wrong = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { const want = sol[r][c] ? 1 : 2; if ((st[r][c] === 1) !== (want === 1) || (st[r][c] === 0 && want === 1)) wrong.push([r, c, want]); }
      // prefer fixing wrong fills, then revealing filled cells
      const bads = wrong.filter(([r, c]) => st[r][c] === 1);
      const pickFrom = bads.length ? bads : wrong.filter(([, , w]) => w === 1);
      if (!pickFrom.length) return;
      const [r, c, w] = U.pick(pickFrom);
      hist.push(st.map(x => x.slice()));
      st[r][c] = w; hints++; started = true;
      ctx.sound('coin'); draw(r * N + c);
      const el = cellEls[r * N + c]; el.classList.add('hint');
      check();
    }
    function check() {
      for (let r = 0; r < N; r++) if (!lineOK(st[r], rowClues[r])) return;
      for (let c = 0; c < N; c++) if (!lineOK(st.map(row => row[c]), colClues[c])) return;
      done = true; drag = null; hover(null);
      wrap.classList.add('done');
      cellEls.forEach((e, i) => { e.style.animationDelay = ((i / N | 0) + i % N) * 30 + 'ms'; });
      const old = U.best('nonogram-' + N);
      const b = hints ? old : U.best('nonogram-' + N, secs, false);
      const my = gid;
      ctx.after(() => {
        if (!done || my !== gid) return; // a new puzzle was started in the meantime
        drawScore();
        ctx.win(`Rasm topildi! Vaqt: ${U.fmtTime(secs)}` + (hints ? ` · ${hints} ta yordam (rekordga hisoblanmadi)` : ''));
        if (!hints && b === secs && old !== secs) ctx.toast('Yangi rekord!');
      }, 600);
    }
    ctx.on(window, 'keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'x' || e.key === 'X') { mode = mode === 1 ? 2 : 1; modeSeg.value = mode; ctx.sound('click'); }
    });
    newGame();
  },
});
