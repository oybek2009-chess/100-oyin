GAMES.register({
  n: 36,
  id: 'flood',
  name: `Rang to'ldirish`,
  cat: 'boshqotirma',
  icon: 'gi:paint-bucket',
  players: '1 kishi',
  desc: `Yuqori chap burchakdan boshlab butun maydonni bitta rangga bo'yang.`,
  rules: `Siz yuqori chap burchakdagi hududni boshqarasiz (oq ramka bilan belgilangan).
Rang tanlasangiz, hududingiz shu rangga bo'yaladi va shu rangdagi qo'shni kataklar unga qo'shiladi.
Maqsad: cheklangan yurishlar ichida butun maydonni bitta rangga keltirish. Chegara har doim yechiladigan qilib hisoblanadi.
Rang tugmasidagi «+N» — shu rangni tanlasangiz nechta katak qo'shilishini ko'rsatadi.
Rangni pastdagi tugmalardan yoki maydondagi istalgan katakni bosib tanlang. Klaviatura: 1–6.
«Qayta» — xuddi shu maydonni boshidan o'ynash, «Yangi o'yin» — yangi maydon.
O'lcham: 10×10, 14×14 yoki 18×18. Rekord — eng kam yurish.`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="flood-sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><radialGradient id="flood-v" cx="10%" cy="10%" r="100%"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#000"/></radialGradient></defs><rect x="0" y="0" width="40" height="40" fill="#9ec4ff"/><rect x="40" y="0" width="40" height="40" fill="#9ec4ff"/><rect x="80" y="0" width="40" height="40" fill="#9ec4ff"/><rect x="120" y="0" width="40" height="40" fill="#8ef0c0"/><rect x="160" y="0" width="40" height="40" fill="#ff8a8a"/><rect x="200" y="0" width="40" height="40" fill="#cfb2ff"/><rect x="240" y="0" width="40" height="40" fill="#ffcf7a"/><rect x="280" y="0" width="40" height="40" fill="#ffcf7a"/><rect x="0" y="40" width="40" height="40" fill="#9ec4ff"/><rect x="40" y="40" width="40" height="40" fill="#9ec4ff"/><rect x="80" y="40" width="40" height="40" fill="#8ef0c0"/><rect x="120" y="40" width="40" height="40" fill="#fff09a"/><rect x="160" y="40" width="40" height="40" fill="#fff09a"/><rect x="200" y="40" width="40" height="40" fill="#8ef0c0"/><rect x="240" y="40" width="40" height="40" fill="#ffcf7a"/><rect x="280" y="40" width="40" height="40" fill="#8ef0c0"/><rect x="0" y="80" width="40" height="40" fill="#9ec4ff"/><rect x="40" y="80" width="40" height="40" fill="#fff09a"/><rect x="80" y="80" width="40" height="40" fill="#fff09a"/><rect x="120" y="80" width="40" height="40" fill="#ffcf7a"/><rect x="160" y="80" width="40" height="40" fill="#fff09a"/><rect x="200" y="80" width="40" height="40" fill="#fff09a"/><rect x="240" y="80" width="40" height="40" fill="#ffcf7a"/><rect x="280" y="80" width="40" height="40" fill="#9ec4ff"/><rect x="0" y="120" width="40" height="40" fill="#ffcf7a"/><rect x="40" y="120" width="40" height="40" fill="#ffcf7a"/><rect x="80" y="120" width="40" height="40" fill="#ff8a8a"/><rect x="120" y="120" width="40" height="40" fill="#fff09a"/><rect x="160" y="120" width="40" height="40" fill="#9ec4ff"/><rect x="200" y="120" width="40" height="40" fill="#fff09a"/><rect x="240" y="120" width="40" height="40" fill="#ffcf7a"/><rect x="280" y="120" width="40" height="40" fill="#9ec4ff"/><rect x="0" y="160" width="40" height="40" fill="#ff8a8a"/><rect x="40" y="160" width="40" height="40" fill="#9ec4ff"/><rect x="80" y="160" width="40" height="40" fill="#ffcf7a"/><rect x="120" y="160" width="40" height="40" fill="#8ef0c0"/><rect x="160" y="160" width="40" height="40" fill="#ffcf7a"/><rect x="200" y="160" width="40" height="40" fill="#cfb2ff"/><rect x="240" y="160" width="40" height="40" fill="#8ef0c0"/><rect x="280" y="160" width="40" height="40" fill="#cfb2ff"/><rect width="320" height="200" fill="url(#flood-sh)" opacity=".12"/> <path d="M0 0h120L0 120z" fill="#3f7be0" opacity=".55"/><path d="M0 0h120L0 120z" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="5 4" opacity=".8"/> <rect width="320" height="200" fill="#0b0e1a" opacity=".25"/><g transform="translate(210 70)"><path d="M10 20l40-20 40 20-10 60H20z" fill="#5a6290" stroke="#c8d0ff" stroke-width="2"/><ellipse cx="50" cy="20" rx="40" ry="12" fill="#3f7be0" stroke="#c8d0ff" stroke-width="2"/><path d="M84 22c14 10 10 40 -6 54" stroke="#3f7be0" stroke-width="10" stroke-linecap="round" fill="none"/></g></svg>`,
  start(root, ctx) {
    const K = 6;
    const COLORS = [['#ff8a8a', '#e04848'], ['#ffd08a', '#f0962e'], ['#fff09a', '#e0b820'], ['#9af0c8', '#2fae7e'], ['#a8ccff', '#3f7be0'], ['#d4b8ff', '#8a5ae0']];
    let N = 14, grid, startGrid, moves, over, LIMIT = 25, gid = 0, tries = 1;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .fl{--cs:30px;display:grid;padding:6px;border-radius:16px;background:linear-gradient(160deg,#2a3160,#171b38);border:1px solid var(--line2);box-shadow:var(--sh-2);touch-action:manipulation;cursor:pointer}
      .fl-c{width:var(--cs);height:var(--cs);transition:background .25s ease,box-shadow .25s;box-shadow:inset 0 1px 0 rgba(255,255,255,.25),inset 0 -2px 0 rgba(0,0,0,.18)}
      .fl-c.own{box-shadow:inset 0 0 0 1px rgba(255,255,255,.55)}
      .fl-c.tl{border-top-left-radius:10px}.fl-c.tr{border-top-right-radius:10px}.fl-c.bl{border-bottom-left-radius:10px}.fl-c.br{border-bottom-right-radius:10px}
      .fl-c.wave{animation:flWave .5s ease both}
      @keyframes flWave{50%{filter:brightness(1.5);transform:scale(1.12)}}
      .fl-pad{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
      .fl-k{position:relative;width:52px;height:52px;border-radius:50%;border:3px solid rgba(255,255,255,.12);cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,.45),inset 0 -4px 6px rgba(0,0,0,.25),inset 0 3px 4px rgba(255,255,255,.4);transition:transform .15s var(--ease),opacity .2s}
      .fl-k:hover{transform:translateY(-3px) scale(1.05)}
      .fl-k:active{transform:scale(.92)}
      .fl-k.cur{opacity:.3;transform:scale(.82);cursor:default}
      .fl-k span{position:absolute;top:-8px;right:-10px;min-width:24px;padding:1px 5px;border-radius:999px;background:var(--panel);border:1px solid var(--line2);font-size:11px;font-weight:800;color:var(--text)}
      .fl-k span.z{opacity:.0}
      .fl-k b{position:absolute;bottom:-18px;left:0;right:0;text-align:center;font-size:11px;color:var(--dim);font-weight:700}
      .fl-bar{width:min(100%,460px)}
      .fl-main{display:flex;gap:18px;align-items:center;justify-content:center;flex-wrap:wrap}
      @media (min-width:760px){.fl-pad{flex-direction:column;gap:22px;padding:6px 10px}}
      @media (max-width:520px){.fl-sb{gap:6px}.fl-sb .score{min-width:0;flex:1;padding:6px 8px}.fl-sb .score b{font-size:20px}.fl-k{width:44px;height:44px}.fl-pad{gap:8px}}
    ` }));
    const seg = U.seg([[10, '10×10'], [14, '14×14'], [18, '18×18']], N, v => { N = v; reset(); });
    root.append(U.el('div', { class: 'toolbar' }, [seg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(true); }, title: 'Shu maydonni boshidan' }, [U.icon('lu:rotate-ccw'), ' Qayta']),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:refresh-cw'), ' Yangi o\'yin'])]));
    const sb = U.scoreboard(); sb.classList.add('fl-sb'); root.append(sb);
    const bar = U.el('div', { class: 'bar fl-bar' }, [U.el('i')]);
    const board = U.el('div', { class: 'fl' });
    const pad = U.el('div', { class: 'fl-pad' });
    root.append(bar, U.el('div', { class: 'fl-main' }, [board, pad]), U.el('div', { class: 'hint-text', style: 'margin-top:8px', text: 'Rang tugmasini yoki maydondagi katakni bosing · klaviatura 1–6' }));
    const padBtns = COLORS.map((col, k) => {
      const b = U.el('button', { class: 'fl-k', style: `background:radial-gradient(circle at 35% 30%,${col[0]},${col[1]} 70%)`, onclick: () => pick(k), 'aria-label': 'Rang ' + (k + 1) }, [U.el('span'), U.el('b', { text: k + 1 })]);
      pad.append(b); return b;
    });
    let cells = [];

    function region(gr = grid) {
      const seen = new Uint8Array(N * N), st = [0], c0 = gr[0], out = []; seen[0] = 1;
      while (st.length) {
        const i = st.pop(); out.push(i); const r = i / N | 0, c = i % N;
        for (const j of [r > 0 ? i - N : -1, r < N - 1 ? i + N : -1, c > 0 ? i - 1 : -1, c < N - 1 ? i + 1 : -1])
          if (j >= 0 && !seen[j] && gr[j] === c0) { seen[j] = 1; st.push(j); }
      }
      return out;
    }
    function applyC(gr, k) { const g = gr.slice(); for (const i of region(g)) g[i] = k; return g; }
    function heur(gr, depth) {
      let m = 0;
      while (m < 80) {
        const s0 = region(gr).length; if (s0 === N * N) break;
        let best = -1, bk = -1;
        for (let k = 0; k < K; k++) {
          if (k === gr[0]) continue;
          const g1 = applyC(gr, k), s1 = region(g1).length; if (s1 === s0) continue;
          let v = s1;
          if (depth > 1 && s1 < N * N) for (let k2 = 0; k2 < K; k2++) if (k2 !== k) v = Math.max(v, region(applyC(g1, k2)).length + s1 / 1000);
          if (v > best) { best = v; bk = k; }
        }
        gr = applyC(gr, bk); m++;
      }
      return m;
    }
    function reset(same) {
      if (same === true && startGrid && startGrid.length === N * N) { grid = startGrid.slice(); tries++; }
      else {
        grid = Array.from({ length: N * N }, () => U.rand(K)); startGrid = grid.slice(); tries = 1;
        const base = { 10: 17, 14: 25, 18: 32 }[N];
        LIMIT = Math.max(base, Math.min(heur(grid, 1), N > 14 ? 999 : heur(grid, 2)));
      }
      moves = 0; over = false; gid++;
      const avail = Math.min((root.clientWidth || innerWidth - 30), 500) - 14;
      const cs = Math.min(34, Math.floor(Math.min(avail, innerWidth >= 760 ? 430 : 9999) / N));
      board.style.setProperty('--cs', cs + 'px');
      board.style.gridTemplateColumns = `repeat(${N},var(--cs))`;
      board.innerHTML = '';
      cells = [];
      for (let i = 0; i < N * N; i++) {
        let cls = 'fl-c'; if (i === 0) cls += ' tl'; if (i === N - 1) cls += ' tr'; if (i === N * (N - 1)) cls += ' bl'; if (i === N * N - 1) cls += ' br';
        const e = U.el('div', { class: cls, onclick: () => pick(grid[i]) }); e.dataset.cls = cls; cells.push(e); board.append(e);
      }
      draw();
      ctx.status(tries > 1 ? `${tries}-urinish: ${LIMIT} yurishda bir rangga bo'yang` : `Butun maydonni ${LIMIT} yurishda bir rangga bo'yang`);
    }
    function gains() {
      const s0 = region().length;
      return COLORS.map((_, k) => k === grid[0] ? 0 : region(applyC(grid, k)).length - s0);
    }
    function draw(order) {
      const reg = new Set(region());
      for (let i = 0; i < N * N; i++) {
        const [a, b] = COLORS[grid[i]];
        const delay = order && order.has(i) ? order.get(i) : 0;
        cells[i].style.transitionDelay = delay + 'ms';
        cells[i].style.background = `linear-gradient(150deg,${a},${b})`;
        cells[i].className = cells[i].dataset.cls + (reg.has(i) && !over ? ' own' : '');
      }
      const gn = over ? COLORS.map(() => 0) : gains();
      padBtns.forEach((b, k) => { b.classList.toggle('cur', k === grid[0] || over); const s = b.firstChild; s.textContent = '+' + gn[k]; s.className = gn[k] ? '' : 'z'; });
      const best = U.best('flood-' + N);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:footprints'), ' Yurish']), value: `${moves}/${LIMIT}`, cls: LIMIT - moves <= 3 ? 'p4' : 'p1', active: !over && LIMIT - moves <= 3 },
        { label: 'Egallangan', value: Math.round(reg.size * 100 / (N * N)) + '%', cls: 'p2' },
        { label: 'Urinish', value: tries },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: best != null ? best : '–', cls: 'best' },
      ]);
      bar.classList.toggle('warn', LIMIT - moves <= 3);
      bar.firstChild.style.width = (100 - moves * 100 / LIMIT) + '%';
    }
    function pick(k) {
      if (over || k === grid[0]) return;
      // BFS distances from the corner for a ripple effect
      const reg = region(), set = new Set(reg), order = new Map();
      const q = [0], dist = new Map([[0, 0]]);
      while (q.length) { const i = q.shift(); const r = i / N | 0, c = i % N; for (const j of [r > 0 ? i - N : -1, r < N - 1 ? i + N : -1, c > 0 ? i - 1 : -1, c < N - 1 ? i + 1 : -1]) if (j >= 0 && set.has(j) && !dist.has(j)) { dist.set(j, dist.get(i) + 1); q.push(j); } }
      for (const [i, d] of dist) order.set(i, Math.min(d * 12, 500));
      for (const i of reg) grid[i] = k;
      moves++;
      ctx.sound('pop');
      draw(order);
      const done = grid.every(v => v === grid[0]);
      if (done) {
        const old = U.best('flood-' + N), b = U.best('flood-' + N, moves, false), my = gid;
        over = true; draw();
        cells.forEach((e, i) => { e.style.animationDelay = ((i / N | 0) + i % N) * 25 + 'ms'; e.classList.add('wave'); });
        ctx.after(() => {
          if (my !== gid) return; // a new board was started in the meantime
          ctx.win(`Maydon bir rangda! ${moves} yurishda (chegara ${LIMIT}, ${LIMIT - moves} ta zaxira)`);
          if (b === moves && old !== moves) ctx.toast('Yangi rekord!');
        }, 500);
      } else if (moves >= LIMIT) {
        over = true; draw();
        ctx.lose(`Yurishlar tugadi — ${Math.round(region().length * 100 / (N * N))}% egallandi. «Qayta» bilan yana urinib ko'ring!`);
      } else ctx.status(`Qolgan yurishlar: ${LIMIT - moves}`);
    }
    ctx.on(window, 'keydown', e => { if (e.key >= '1' && e.key <= String(K)) pick(+e.key - 1); });
    reset();
  },
});
