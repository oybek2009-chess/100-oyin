GAMES.register({
  n: 29,
  id: 'queens',
  name: '8 farzin',
  cat: 'boshqotirma',
  icon: 'gi:chess-queen',
  players: '1 kishi',
  desc: `N ta farzinni bir-birini urmaydigan qilib taxtaga joylashtiring.`,
  rules: `N×N shaxmat taxtasiga N ta farzin qo'ying.
Hech bir farzin boshqasini urmasligi kerak: bir qator, ustun yoki diagonalda ikkita farzin bo'lmasin.
Katakni bosing — farzin qo'yiladi, farzinni bosing — olib tashlanadi.
Bir-birini urayotgan farzinlar qizil bo'ladi va ular orasidagi chiziq ko'rsatiladi.
«Hujum zonasi» yoqilsa, urilayotgan kataklar qizg'ish nuqtalar bilan belgilanadi.
Yordam joriy farzinlarga mos keladigan xavfsiz katakni ko'rsatadi (yoki qaysi farzinni olib tashlash kerakligini aytadi).
«Bekor» — oxirgi bosishni bekor qilish (Ctrl+Z ham). Klaviatura: H — yordam, A — hujum zonasi.
Taxta o'lchami: 5×5 dan 10×10 gacha. Rekord — eng tez vaqt (yordamsiz yechilganda).`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="queens-bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#3b2a1a"/><stop offset="1" stop-color="#0c0a14"/></radialGradient><linearGradient id="queens-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c4"/><stop offset=".5" stop-color="#ffc24d"/><stop offset="1" stop-color="#c47f12"/></linearGradient><g id="queens-q"><path d="M4 16l-1.6-9 4.2 4 1.6-6 1.8 5 1.8-5 1.6 6 4.2-4-1.6 9z" fill="url(#queens-g)" stroke="#6b3e06" stroke-width=".8" stroke-linejoin="round"/><rect x="3.5" y="15.5" width="13" height="2.6" rx="1" fill="url(#queens-g)" stroke="#6b3e06" stroke-width=".7"/><g fill="#fff6d8"><circle cx="2.4" cy="6.6" r="1.2"/><circle cx="8.2" cy="4.6" r="1.2"/><circle cx="11.8" cy="4.6" r="1.2"/><circle cx="17.6" cy="6.6" r="1.2"/></g></g></defs><rect width="320" height="200" fill="url(#queens-bg)"/><g transform="translate(160 104) scale(1.32,.8) rotate(45) translate(-80 -80)"><rect x="-8" y="-8" width="176" height="176" rx="6" fill="#5a3519"/><rect x="-8" y="-8" width="176" height="176" rx="6" fill="none" stroke="#c48a52" stroke-opacity=".4" stroke-width="2"/><rect width="160" height="160" fill="#ecd9b4"/><path d="M20 0h20v20h-20zM60 0h20v20h-20zM100 0h20v20h-20zM140 0h20v20h-20zM0 20h20v20h-20zM40 20h20v20h-20zM80 20h20v20h-20zM120 20h20v20h-20zM20 40h20v20h-20zM60 40h20v20h-20zM100 40h20v20h-20zM140 40h20v20h-20zM0 60h20v20h-20zM40 60h20v20h-20zM80 60h20v20h-20zM120 60h20v20h-20zM20 80h20v20h-20zM60 80h20v20h-20zM100 80h20v20h-20zM140 80h20v20h-20zM0 100h20v20h-20zM40 100h20v20h-20zM80 100h20v20h-20zM120 100h20v20h-20zM20 120h20v20h-20zM60 120h20v20h-20zM100 120h20v20h-20zM140 120h20v20h-20zM0 140h20v20h-20zM40 140h20v20h-20zM80 140h20v20h-20zM120 140h20v20h-20z" fill="#b58657"/><path d="M10 10L150 150M10 150L150 10M80 0V160M0 80H160" stroke="#5ad1a6" stroke-opacity="0" /></g><g transform="translate(145.0 -0.2) scale(1.5)"><ellipse cx="10" cy="17.5" rx="7" ry="2.2" fill="#000" opacity=".35"/><use href="#queens-q"/></g><g transform="translate(201.0 56.4) scale(1.5)"><ellipse cx="10" cy="17.5" rx="7" ry="2.2" fill="#000" opacity=".35"/><use href="#queens-q"/></g><g transform="translate(238.3 101.6) scale(1.5)"><ellipse cx="10" cy="17.5" rx="7" ry="2.2" fill="#000" opacity=".35"/><use href="#queens-q"/></g><g transform="translate(182.3 90.3) scale(1.5)"><ellipse cx="10" cy="17.5" rx="7" ry="2.2" fill="#000" opacity=".35"/><use href="#queens-q"/></g><g transform="translate(107.7 67.7) scale(1.5)"><ellipse cx="10" cy="17.5" rx="7" ry="2.2" fill="#000" opacity=".35"/><use href="#queens-q"/></g><g transform="translate(163.7 124.3) scale(1.5)"><ellipse cx="10" cy="17.5" rx="7" ry="2.2" fill="#000" opacity=".35"/><use href="#queens-q"/></g><g transform="translate(51.7 79.0) scale(1.5)"><ellipse cx="10" cy="17.5" rx="7" ry="2.2" fill="#000" opacity=".35"/><use href="#queens-q"/></g><g transform="translate(70.3 112.9) scale(1.5)"><ellipse cx="10" cy="17.5" rx="7" ry="2.2" fill="#000" opacity=".35"/><use href="#queens-q"/></g></svg>`,
  start(root, ctx) {
    let N = 8, q, done, showAtk = false, moves, secs, started, hints, tipCell = -1, gid = 0, order = [];
    const QUEEN = '<svg viewBox="0 0 40 40" width="78%" height="78%"><defs><linearGradient id="queens-qg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff1c4"/><stop offset=".5" stop-color="#ffc24d"/><stop offset="1" stop-color="#c47f12"/></linearGradient></defs><g fill="url(#queens-qg)" stroke="#6b3e06" stroke-width="1.4" stroke-linejoin="round"><path d="M8 30l-3-17 8 8 3-12 4 10 4-10 3 12 8-8-3 17z"/><rect x="7" y="30" width="26" height="5" rx="2"/></g><g fill="#fff6d8" stroke="#6b3e06" stroke-width="1"><circle cx="5" cy="12" r="2.4"/><circle cx="16" cy="8.5" r="2.4"/><circle cx="24" cy="8.5" r="2.4"/><circle cx="35" cy="12" r="2.4"/></g><path d="M11 27h18" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/></svg>';
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .qn-wrap{position:relative;padding:10px;border-radius:16px;background:linear-gradient(160deg,#6b4423,#3e2512);box-shadow:var(--sh-2),inset 0 2px 0 rgba(255,220,170,.25)}
      .qn{--cs:52px;position:relative;display:grid;border-radius:4px;overflow:hidden;box-shadow:0 0 0 2px #2a170a;touch-action:manipulation}
      .qn-c{position:relative;width:var(--cs);height:var(--cs);display:flex;align-items:center;justify-content:center;cursor:pointer;background:#ecd9b4;transition:background .15s}
      .qn-c.d{background:#b58657}
      .qn-c:hover{filter:brightness(1.07)}
      .qn-c.atk::after{content:"";width:20%;height:20%;border-radius:50%;background:rgba(220,50,50,.55)}
      .qn-c.bad{background:radial-gradient(circle,#ff8a8a,#e04848)}
      .qn-c.tip{box-shadow:inset 0 0 0 3px #3fb98d;animation:pulse 1s ease-in-out infinite}
      .qn-c.tipx{box-shadow:inset 0 0 0 3px #ff6b6b;animation:pulse 1s ease-in-out infinite}
      .qn-c svg{filter:drop-shadow(0 3px 2px rgba(0,0,0,.45));animation:pop .25s var(--ease)}
      .qn-c.bad svg{animation:shake .35s ease}
      .qn-c.win{animation:qnWin .8s ease both}
      @keyframes qnWin{40%{background:#8af0c8}100%{background:#5ad1a6}}
      .qn-ln{position:absolute;inset:0;pointer-events:none}
      .qn-lbl{position:absolute;font-size:10px;font-weight:800;color:#f0d3a8;opacity:.75}
      .qn-tb .btn.on{border-color:var(--bad);color:#ff9a9a}
      @media (max-width:520px){.qn-sb{gap:6px}.qn-sb .score{min-width:0;flex:1;padding:6px 8px}.qn-sb .score b{font-size:20px}.qn-tb .lbl{display:none}.qn-tb{gap:5px;padding:6px}.qn-tb .sep{display:none}.qn-tb .seg button{padding:6px 8px}.qn-wrap{padding:6px}}
    ` }));
    const seg = U.seg([5, 6, 7, 8, 9, 10].map(n => [n, String(n)]), N, v => { N = v; reset(); });
    const lbl = (i, t) => [i, U.el('span', { class: 'lbl', text: ' ' + t })];
    const atkBtn = U.el('button', { class: 'btn sm', onclick: () => { showAtk = !showAtk; ctx.sound('click'); draw(); }, title: 'Hujum zonasi' }, lbl(U.icon('lu:target'), 'Hujum zonasi'));
    root.append(U.el('div', { class: 'toolbar qn-tb' }, [U.el('span', { class: 'dim', style: 'font-size:13px;font-weight:600', text: 'N:' }), seg, U.el('span', { class: 'sep' }), atkBtn,
      U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish (Ctrl+Z)' }, lbl(U.icon('lu:undo-2'), 'Bekor')),
      U.el('button', { class: 'btn sm', onclick: hint, title: 'Yordam (H)' }, lbl(U.icon('lu:lightbulb'), 'Yordam')),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); }, title: 'Tozalash' }, lbl(U.icon('lu:refresh-cw'), 'Tozalash'))]));
    const sb = U.scoreboard(); sb.classList.add('qn-sb'); root.append(sb);
    const board = U.el('div', { class: 'qn' });
    root.append(U.el('div', { class: 'qn-wrap' }, [board]));
    ctx.every(() => { if (started && !done) { secs++; drawScore(); } }, 1000);
    let cells = [], svgLn;

    function reset() {
      q = Array.from({ length: N }, () => Array(N).fill(false)); done = false; moves = 0; secs = 0; started = false; hints = 0; tipCell = -1; gid++; order = [];
      const avail = Math.min((root.clientWidth || innerWidth - 30), 520) - 24;
      const cs = Math.min(60, Math.floor(avail / N));
      board.style.setProperty('--cs', cs + 'px');
      board.style.gridTemplateColumns = `repeat(${N},var(--cs))`;
      board.innerHTML = ''; cells = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const el = U.el('div', { class: 'qn-c' + ((r + c) % 2 ? ' d' : ''), onclick: () => toggle(r, c) });
        el.dataset.cls = el.className; cells.push(el); board.append(el);
      }
      svgLn = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svgLn.setAttribute('class', 'qn-ln'); svgLn.setAttribute('viewBox', `0 0 ${N} ${N}`); svgLn.setAttribute('preserveAspectRatio', 'none');
      board.append(svgLn);
      draw();
      ctx.status(`${N} ta farzinni xavfsiz joylashtiring`);
    }
    const attacks = (r1, c1, r2, c2) => r1 === r2 || c1 === c2 || Math.abs(r1 - r2) === Math.abs(c1 - c2);
    const queens = () => { const qs = []; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (q[r][c]) qs.push([r, c]); return qs; };
    function draw(added) {
      const qs = queens();
      const bad = new Set(), pairs = [];
      for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) if (attacks(...qs[i], ...qs[j])) { bad.add(i); bad.add(j); pairs.push([qs[i], qs[j]]); }
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const el = cells[r * N + c];
        const qi = qs.findIndex(([a, b]) => a === r && b === c);
        let cls = el.dataset.cls;
        if (qi >= 0 && bad.has(qi)) cls += ' bad';
        if (qi < 0 && showAtk && qs.some(([a, b]) => attacks(a, b, r, c))) cls += ' atk';
        if (r * N + c === tipCell) cls += qi >= 0 ? ' tipx' : ' tip';
        el.className = cls;
        const has = !!el.firstChild;
        if (qi >= 0 && !has) el.innerHTML = QUEEN; else if (qi < 0 && has) el.innerHTML = '';
        el.setAttribute('aria-label', qi >= 0 ? 'farzin' : 'bo\'sh');
      }
      svgLn.innerHTML = pairs.map(([[a, b], [c, d]]) => `<line x1="${b + .5}" y1="${a + .5}" x2="${d + .5}" y2="${c + .5}" stroke="#ff3b3b" stroke-width=".06" stroke-dasharray=".15 .1" stroke-linecap="round" vector-effect="none" opacity=".85"/>`).join('');
      atkBtn.classList.toggle('on', showAtk);
      drawScore(qs.length, bad.size);
      return { n: qs.length, bad: bad.size };
    }
    function drawScore(n = queens().length, bad = 0) {
      const b = U.best('queens-t-' + N);
      sb.set([
        { label: 'Farzin', value: `${n}/${N}`, cls: bad ? 'p4' : 'p1', active: !!bad },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:mouse-pointer-click'), ' Bosish']), value: moves },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? U.fmtTime(b) : '–', cls: 'best' },
      ]);
    }
    function toggle(r, c) {
      if (done) return;
      tipCell = -1;
      if (!q[r][c] && queens().length >= N) { ctx.sound('error'); ctx.status(`Ko'pi bilan ${N} ta farzin qo'yish mumkin`); return; }
      q[r][c] = !q[r][c]; moves++; started = true;
      order = order.filter(k => k !== r * N + c); if (q[r][c]) order.push(r * N + c);
      const st = draw();
      ctx.sound(q[r][c] ? (st.bad ? 'error' : 'place') : 'click');
      if (st.bad) ctx.status('To\'qnashuv! Qizil farzinlar bir-birini uradi');
      else ctx.status(`Farzinlar: ${st.n}/${N}`);
      if (st.n === N && !st.bad) win();
    }
    function undo() {
      if (done || !order.length && !queens().length) return;
      // undo = remove the most recently placed queen
      const k = order.pop(); if (k == null) return;
      q[k / N | 0][k % N] = false; moves++; tipCell = -1; ctx.sound('move');
      const st = draw(); ctx.status(st.bad ? 'To\'qnashuv! Qizil farzinlar bir-birini uradi' : `Farzinlar: ${st.n}/${N}`);
    }
    function win() {
      done = true;
      const my = gid;
      cells.forEach((el, i) => { if (q[i / N | 0][i % N]) { el.style.animationDelay = (i / N | 0) * 90 + 'ms'; el.classList.add('win'); } });
      const old = U.best('queens-t-' + N);
      const b = hints ? old : U.best('queens-t-' + N, secs, false);
      ctx.after(() => {
        if (my !== gid) return;
        drawScore();
        ctx.win(`${N} ta farzin xavfsiz joylashdi! ${U.fmtTime(secs)} · ${moves} bosish` + (hints ? ` · ${hints} ta yordam` : ''));
        if (!hints && b === secs && old !== secs) ctx.toast('Yangi rekord!');
      }, 300);
    }
    // backtracking: extend the current (conflict-free) queens to a full solution
    function solveFrom(fixed) {
      const cols = Array(N).fill(-1); for (const [r, c] of fixed) cols[r] = c;
      const ok = (r, c) => { for (let rr = 0; rr < N; rr++) if (rr !== r && cols[rr] >= 0 && attacks(rr, cols[rr], r, c)) return false; return true; };
      const rows = [...Array(N).keys()].filter(r => cols[r] < 0);
      let steps = 0;
      const rec = k => { if (k === rows.length) return true; if (++steps > 200000) return false; const r = rows[k];
        for (const c of U.shuffle([...Array(N).keys()])) if (ok(r, c)) { cols[r] = c; if (rec(k + 1)) return true; cols[r] = -1; } return false; };
      return rec(0) ? cols : null;
    }
    function hint() {
      if (done) return;
      const qs = queens();
      hints++;
      // rows with more than one queen or attacking queens → suggest removing
      for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) if (attacks(...qs[i], ...qs[j])) {
        const last = [...order].reverse().find(k => k === qs[i][0] * N + qs[i][1] || k === qs[j][0] * N + qs[j][1]);
        tipCell = last != null ? last : qs[j][0] * N + qs[j][1]; draw(); ctx.sound('error'); ctx.status('Yordam: qizil ramkali farzinni olib tashlang'); return;
      }
      const sol = solveFrom(qs);
      if (!sol) {
        tipCell = order.length ? order[order.length - 1] : qs.length ? qs[qs.length - 1][0] * N + qs[qs.length - 1][1] : -1;
        draw(); ctx.sound('error'); ctx.status('Bu joylashuvdan yechim yo\'q — belgilangan farzinni olib tashlang'); return;
      }
      const free = [...Array(N).keys()].filter(r => !qs.some(([a]) => a === r));
      const r = U.pick(free); tipCell = r * N + sol[r];
      draw(); ctx.sound('coin'); ctx.status('Yordam: yashil ramkali katakka farzin qo\'ying');
    }
    ctx.on(window, 'keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'h' || e.key === 'H') hint();
      else if (e.key === 'a' || e.key === 'A') { showAtk = !showAtk; ctx.sound('click'); draw(); }
    });
    reset();
  },
});
