GAMES.register({
  n: 35,
  id: 'futoshiki',
  name: 'Tengsizlik',
  cat: 'boshqotirma',
  icon: 'gi:scales',
  players: '1 kishi',
  desc: `Jadvalni raqamlar bilan to'ldiring, tengsizlik belgilariga rioya qiling.`,
  rules: `Har bir qator va har bir ustunda 1 dan N gacha raqamlar bir martadan bo'lishi kerak (N — jadval o'lchami).
Kataklar orasidagi belgilar bajarilishi shart: belgining o'tkir uchi har doim kichik raqamga qaraydi (< , > , ∧ , ∨).
Katakni tanlang va raqam tugmasini bosing (yoki klaviaturadan kiriting). 0 / Backspace — o'chirish, strelkalar — tanlash.
Takrorlangan raqamlar va buzilgan belgilar qizil rangda ko'rsatiladi.
«Yordam» tanlangan (yoki tasodifiy) katakka to'g'ri raqamni qo'yadi. «Bekor» (Ctrl+Z) — bekor qilish.
O'lcham: 4×4, 5×5 yoki 6×6. Har bir jumboqning yechimi yagona. Rekord — eng tez vaqt (yordamsiz).`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="futoshiki-bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#2a3160"/><stop offset="1" stop-color="#0a0c1d"/></radialGradient><linearGradient id="futoshiki-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4380"/><stop offset="1" stop-color="#262d5a"/></linearGradient><linearGradient id="futoshiki-sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd28a"/><stop offset="1" stop-color="#c98a2a"/></linearGradient><filter id="futoshiki-s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity=".5"/></filter></defs><rect width="320" height="200" fill="url(#futoshiki-bg)"/> <g filter="url(#futoshiki-s)"><rect x="66" y="20" width="33" height="33" rx="8" fill="url(#futoshiki-c)" stroke="#3a4380"/><text x="82.5" y="43.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#fff">1</text><path d="M107 31.5l-5 5 5 5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="110" y="20" width="33" height="33" rx="8" fill="#161b3a" stroke="#3a4380"/><path d="M121.5 57l5 5 5-5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="154" y="20" width="33" height="33" rx="8" fill="#161b3a" stroke="#3a4380"/><text x="170.5" y="43.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#ffc56b">2</text><path d="M195 31.5l-5 5 5 5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="198" y="20" width="33" height="33" rx="8" fill="url(#futoshiki-c)" stroke="#3a4380"/><text x="214.5" y="43.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#fff">4</text><path d="M209.5 57l5 5 5-5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="66" y="64" width="33" height="33" rx="8" fill="#161b3a" stroke="#3a4380"/><text x="82.5" y="87.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#ffc56b">4</text><path d="M77.5 101l5 5 5-5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="110" y="64" width="33" height="33" rx="8" fill="#161b3a" stroke="#3a4380"/><path d="M151 75.5l-5 5 5 5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="154" y="64" width="33" height="33" rx="8" fill="url(#futoshiki-c)" stroke="#3a4380"/><text x="170.5" y="87.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#fff">3</text><path d="M165.5 101l5 5 5-5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="198" y="64" width="33" height="33" rx="8" fill="#161b3a" stroke="#3a4380"/><text x="214.5" y="87.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#ffc56b">1</text><rect x="66" y="108" width="33" height="33" rx="8" fill="#161b3a" stroke="#3a4380"/><text x="82.5" y="131.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#ffc56b">2</text><path d="M107 119.5l-5 5 5 5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="110" y="108" width="33" height="33" rx="8" fill="url(#futoshiki-c)" stroke="#3a4380"/><path d="M121.5 145l5 5 5-5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="154" y="108" width="33" height="33" rx="8" fill="#161b3a" stroke="#3a4380"/><text x="170.5" y="131.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#ffc56b">1</text><path d="M195 119.5l-5 5 5 5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="198" y="108" width="33" height="33" rx="8" fill="#161b3a" stroke="#3a4380"/><text x="214.5" y="131.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#ffc56b">3</text><path d="M209.5 145l5 5 5-5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="66" y="152" width="33" height="33" rx="8" fill="url(#futoshiki-c)" stroke="#3a4380"/><text x="82.5" y="175.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#fff">3</text><rect x="110" y="152" width="33" height="33" rx="8" fill="#161b3a" stroke="#3a4380"/><path d="M151 163.5l-5 5 5 5" stroke="#8a95d8" stroke-width="2.6" fill="none" stroke-linecap="round"/><rect x="154" y="152" width="33" height="33" rx="8" fill="#161b3a" stroke="#3a4380"/><text x="170.5" y="175.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#ffc56b">4</text><rect x="198" y="152" width="33" height="33" rx="8" fill="url(#futoshiki-c)" stroke="#3a4380"/><text x="214.5" y="175.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="19" fill="#fff">2</text></g><g opacity=".55" transform="translate(272 48)"><path d="M0 0v90M-28 18h56" stroke="url(#futoshiki-sc)" stroke-width="4" stroke-linecap="round"/><path d="M-28 18l-12 30h24zM28 18l-12 30h24z" fill="none" stroke="url(#futoshiki-sc)" stroke-width="2"/><path d="M-42 48a14 6 0 0 0 28 0zM14 48a14 6 0 0 0 28 0z" fill="url(#futoshiki-sc)"/><rect x="-14" y="88" width="28" height="6" rx="3" fill="url(#futoshiki-sc)"/></g></svg>`,
  start(root, ctx) {
    let N = 5, hard = false, sol, val, given, hz, vt, sel, done = true, secs, started, hist = [], hints = 0, gid = 0;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .fu{--cs:56px;--gp:22px;display:grid;padding:10px;border-radius:18px;background:linear-gradient(160deg,#2a3160,#171b38);border:1px solid var(--line2);box-shadow:var(--sh-2);touch-action:manipulation}
      .fu-c{width:var(--cs);height:var(--cs);display:flex;align-items:center;justify-content:center;border-radius:12px;cursor:pointer;font-weight:850;font-size:calc(var(--cs)*.5);color:#ffc56b;background:#151a38;box-shadow:inset 0 2px 5px rgba(0,0,0,.5);transition:background .15s,box-shadow .15s;font-variant-numeric:tabular-nums}
      .fu-c:hover{background:#1d2348}
      .fu-c.g{color:#e9ecff;background:linear-gradient(160deg,#343c70,#272e5a);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 2px 4px rgba(0,0,0,.3);cursor:default}
      .fu-c.same{background:#2a3470}
      .fu-c.sel{box-shadow:0 0 0 3px var(--accent),0 0 14px rgba(255,181,71,.35);background:linear-gradient(160deg,#4a3d24,#2f2818)}
      .fu-c.bad{color:#ff7b7b;background:rgba(255,107,107,.22)}
      .fu-c.hinted{color:#7fe0bb}
      .fu-c span.pop{animation:pop .25s var(--ease)}
      .fu-c.win{animation:fuWin .7s ease both}
      @keyframes fuWin{40%{transform:scale(1.1);background:#5ad1a6;color:#0b3326}100%{background:linear-gradient(160deg,#2f8a6c,#236a52);color:#e8fff6}}
      .fu-s{display:flex;align-items:center;justify-content:center;color:#8a95d8}
      .fu-s svg{width:70%;height:70%;max-width:18px;max-height:18px}
      .fu-s.bad{color:#ff6b6b}
      .fu-s.ok{color:#5ad1a6}
      .fu-pad{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}
      .fu-k{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;width:50px;height:54px;border-radius:12px;border:1px solid var(--line2);border-bottom-width:3px;background:linear-gradient(180deg,var(--panel3),var(--panel2));color:var(--text);cursor:pointer;padding:0;transition:opacity .2s,transform .06s}
      .fu-k b{font-size:21px;line-height:1}
      .fu-k small{font-size:10px;color:var(--muted);font-weight:700}
      .fu-k:active{transform:translateY(2px);border-bottom-width:1px}
      .fu-k.full{opacity:.32}
      @media (max-width:520px){.fu-sb{gap:6px}.fu-sb .score{min-width:0;flex:1;padding:6px 8px}.fu-sb .score b{font-size:20px}.fu-tb .lbl{display:none}.fu-tb{gap:5px;padding:6px}.fu-tb .sep{display:none}.fu-tb .seg button{padding:6px 9px}.fu-k{width:44px}.fu{padding:6px}}
    ` }));
    const lbl = (i, t) => [i, U.el('span', { class: 'lbl', text: ' ' + t })];
    const sizeSeg = U.seg([[4, '4×4'], [5, '5×5'], [6, '6×6']], N, v => { N = v; newGame(); });
    const diffSeg = U.seg([['o', 'Oson'], ['q', 'Qiyin']], 'o', v => { hard = v === 'q'; newGame(); });
    root.append(U.el('div', { class: 'toolbar fu-tb' }, [sizeSeg, diffSeg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish' }, lbl(U.icon('lu:undo-2'), 'Bekor')),
      U.el('button', { class: 'btn sm', onclick: hint, title: 'Yordam' }, lbl(U.icon('lu:lightbulb'), 'Yordam')),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); }, title: 'Yangi' }, lbl(U.icon('lu:refresh-cw'), 'Yangi'))]));
    const sb = U.scoreboard(); sb.classList.add('fu-sb'); root.append(sb);
    const board = U.el('div', { class: 'fu' });
    const pad = U.el('div', { class: 'fu-pad' });
    root.append(board, pad, U.el('div', { class: 'hint-text', text: 'Belgining o\'tkir uchi kichik raqamga qaraydi' }));
    ctx.every(() => { if (started && !done) { secs++; drawScore(); } }, 1000);
    const CHEV = { l: '<svg viewBox="0 0 20 20"><path d="M14 3L5 10l9 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>' };
    CHEV.r = CHEV.l.replace('M14 3L5 10l9 7', 'M6 3l9 7-9 7'); CHEV.u = CHEV.l.replace('M14 3L5 10l9 7', 'M3 14l7-9 7 9'); CHEV.d = CHEV.l.replace('M14 3L5 10l9 7', 'M3 6l7 9 7-9');

    function count(g, H, V, limit) {
      let cnt = 0, steps = 0;
      function ok(i, v) {
        const r = i / N | 0, c = i % N;
        for (let k = 0; k < N; k++) { if (k !== c && g[r * N + k] === v) return false; if (k !== r && g[k * N + c] === v) return false; }
        if (c > 0 && H[i - 1] && g[i - 1]) { if (H[i - 1] === 1 ? !(g[i - 1] < v) : !(g[i - 1] > v)) return false; }
        if (c < N - 1 && H[i] && g[i + 1]) { if (H[i] === 1 ? !(v < g[i + 1]) : !(v > g[i + 1])) return false; }
        if (r > 0 && V[i - N] && g[i - N]) { if (V[i - N] === 1 ? !(g[i - N] < v) : !(g[i - N] > v)) return false; }
        if (r < N - 1 && V[i] && g[i + N]) { if (V[i] === 1 ? !(v < g[i + N]) : !(v > g[i + N])) return false; }
        return true;
      }
      (function rec(i) {
        if (cnt >= limit) return;
        if (++steps > 30000) { cnt = limit; return; }
        while (i < N * N && g[i]) i++;
        if (i === N * N) { cnt++; return; }
        for (let v = 1; v <= N; v++) if (ok(i, v)) { g[i] = v; rec(i + 1); g[i] = 0; if (cnt >= limit) return; }
      })(0);
      return cnt;
    }
    function latin() {
      const g = Array(N * N).fill(0);
      (function rec(i) {
        if (i === N * N) return true;
        const r = i / N | 0, c = i % N;
        for (const v of U.shuffle([...Array(N).keys()].map(x => x + 1))) {
          let ok = true; for (let k = 0; k < c; k++) if (g[r * N + k] === v) ok = false; for (let k = 0; k < r; k++) if (g[k * N + c] === v) ok = false;
          if (!ok) continue; g[i] = v; if (rec(i + 1)) return true; g[i] = 0;
        }
        return false;
      })(0);
      return g;
    }
    function makePuzzle() {
      const sol = latin();
      const hz = Array(N * N).fill(0), vt = Array(N * N).fill(0);
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const i = r * N + c;
        if (c < N - 1) hz[i] = sol[i] < sol[i + 1] ? 1 : 2;
        if (r < N - 1) vt[i] = sol[i] < sol[i + N] ? 1 : 2;
      }
      const g = Array(N * N).fill(0);
      const order = U.shuffle([...Array(N * N).keys()]);
      while (count(g.slice(), hz, vt, 2) !== 1) { const i = order.pop(); g[i] = sol[i]; }
      const minG = hard ? 0 : Math.round(N * N * 0.3);
      while (g.filter(Boolean).length < minG && order.length) { const i = order.pop(); g[i] = sol[i]; }
      const items = U.shuffle([...[...Array(N * N).keys()].filter(i => g[i]).map(i => ['g', i]),
        ...[...Array(N * N).keys()].filter(i => hz[i]).map(i => ['h', i]), ...[...Array(N * N).keys()].filter(i => vt[i]).map(i => ['v', i])]);
      let total = items.length; const target = hard ? 0 : Math.round(N * N * 0.96);
      for (const [t, i] of items) {
        if (total <= target) break;
        if (!hard && t === 'g') continue;
        const arr = t === 'g' ? g : t === 'h' ? hz : vt, keep = arr[i];
        arr[i] = 0;
        if (count(g.slice(), hz, vt, 2) !== 1) arr[i] = keep; else total--;
      }
      return { sol, hz, vt, g };
    }
    let hinted = new Set();
    function newGame() {
      done = true; const my = ++gid; board.style.opacity = '.4';
      ctx.status('Jumboq tayyorlanmoqda…');
      ctx.after(() => {
        if (my !== gid) return;
        const p = makePuzzle();
        sol = p.sol; hz = p.hz; vt = p.vt; val = p.g.slice(); given = p.g.map(Boolean);
        sel = given.indexOf(false); done = false; secs = 0; started = false; hist = []; hints = 0; hinted = new Set();
        board.style.opacity = '';
        const avail = Math.min((root.clientWidth || innerWidth - 30), 480) - 20;
        const gp = N >= 6 ? 16 : 22;
        const cs = Math.min(58, Math.floor((avail - gp * (N - 1)) / N));
        board.style.setProperty('--cs', cs + 'px'); board.style.setProperty('--gp', gp + 'px');
        const tmpl = [...Array(2 * N - 1)].map((_, k) => k % 2 ? 'var(--gp)' : 'var(--cs)').join(' ');
        board.style.gridTemplateColumns = tmpl; board.style.gridTemplateRows = tmpl;
        draw();
        ctx.status(`1 dan ${N} gacha raqamlar, belgilarga rioya qiling`);
      }, 30);
    }
    function drawScore() {
      const k = 'futoshiki-' + N + (hard ? 'q' : 'o'), b = U.best(k);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: 'Bo\'sh', value: val ? val.filter(v => !v).length : '–', cls: 'p3' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:lightbulb'), ' Yordam']), value: hints },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? U.fmtTime(b) : '–', cls: 'best' },
      ]);
    }
    function problems() {
      const bad = new Set(), badSign = new Set();
      for (let i = 0; i < N * N; i++) if (val[i]) {
        const r = i / N | 0, c = i % N;
        for (let k = 0; k < N; k++) { if (k !== c && val[r * N + k] === val[i]) bad.add(i); if (k !== r && val[k * N + c] === val[i]) bad.add(i); }
        if (c < N - 1 && hz[i] && val[i + 1] && (hz[i] === 1) !== (val[i] < val[i + 1])) badSign.add('h' + i);
        if (r < N - 1 && vt[i] && val[i + N] && (vt[i] === 1) !== (val[i] < val[i + N])) badSign.add('v' + i);
      }
      return { bad, badSign };
    }
    function draw(popAt = -1) {
      board.innerHTML = '';
      const { bad, badSign } = problems();
      const sv = sel >= 0 ? val[sel] : 0;
      for (let R = 0; R < 2 * N - 1; R++) for (let C = 0; C < 2 * N - 1; C++) {
        const r = R >> 1, c = C >> 1, i = r * N + c;
        if (R % 2 === 0 && C % 2 === 0) {
          let cls = 'fu-c' + (given[i] ? ' g' : '') + (hinted.has(i) ? ' hinted' : '');
          if (sv && val[i] === sv && i !== sel) cls += ' same';
          if (i === sel && !done) cls += ' sel';
          if (bad.has(i)) cls += ' bad';
          const el = U.el('div', { class: cls, onclick: () => { if (!given[i] && !done) { sel = i; ctx.sound('tick'); draw(); } } },
            val[i] ? U.el('span', { class: i === popAt ? 'pop' : '', text: val[i] }) : '');
          if (done) { el.classList.add('win'); el.style.animationDelay = (r + c) * 60 + 'ms'; }
          board.append(el);
        } else if (R % 2 === 0) {
          const s = hz[i], k = 'h' + i, full = val[i] && val[i + 1];
          board.append(U.el('div', { class: 'fu-s' + (badSign.has(k) ? ' bad' : full && s ? ' ok' : ''), html: s === 1 ? CHEV.l : s === 2 ? CHEV.r : '' }));
        } else if (C % 2 === 0) {
          const s = vt[i], k = 'v' + i, full = val[i] && val[i + N];
          board.append(U.el('div', { class: 'fu-s' + (badSign.has(k) ? ' bad' : full && s ? ' ok' : ''), html: s === 1 ? CHEV.u : s === 2 ? CHEV.d : '' }));
        } else board.append(U.el('div'));
      }
      pad.innerHTML = '';
      for (let d = 1; d <= N; d++) {
        const left = N - val.filter(v => v === d).length;
        pad.append(U.el('button', { class: 'fu-k' + (left <= 0 ? ' full' : ''), onclick: () => input(d) }, [U.el('b', { text: d }), U.el('small', { text: left > 0 ? left : '✓' })]));
      }
      pad.append(U.el('button', { class: 'fu-k', onclick: () => input(0), 'aria-label': 'O\'chirish' }, [U.icon('lu:delete', { size: 20 }), U.el('small', { text: ' ' })]));
      drawScore();
      return bad.size + badSign.size;
    }
    function input(d) {
      if (done || sel < 0 || given[sel]) return;
      if (val[sel] === d) return;
      hist.push({ i: sel, v: val[sel] });
      val[sel] = d; started = true; hinted.delete(sel);
      const errs = draw(d ? sel : -1);
      ctx.sound(!d ? 'click' : errs ? 'error' : 'place');
      check(errs);
    }
    function check(errs) {
      if (val.every((v, i) => v === sol[i])) {
        done = true; draw();
        const k = 'futoshiki-' + N + (hard ? 'q' : 'o'), old = U.best(k);
        const b = hints ? old : U.best(k, secs, false), my = gid;
        ctx.after(() => {
          if (my !== gid) return;
          drawScore();
          ctx.win(`Jumboq yechildi! Vaqt: ${U.fmtTime(secs)}` + (hints ? ` · ${hints} ta yordam (rekord hisoblanmaydi)` : ''));
          if (!hints && b === secs && old !== secs) ctx.toast('Yangi rekord!');
        }, 500);
      } else if (errs) ctx.status('Xatolar bor (qizil)');
      else if (val.every(Boolean)) ctx.status('Jadval to\'ldi, lekin yechim boshqacha — tekshiring');
      else ctx.status(`Bo'sh kataklar: ${val.filter(v => !v).length}`);
    }
    function undo() {
      if (done || !hist.length) return;
      const h = hist.pop(); val[h.i] = h.v; sel = h.i; ctx.sound('move'); check(draw());
    }
    function hint() {
      if (done || !val) return;
      let i = sel;
      if (i < 0 || given[i] || val[i] === sol[i]) { const pool = [...Array(N * N).keys()].filter(j => val[j] !== sol[j]); if (!pool.length) return; i = U.pick(pool); }
      hist.push({ i, v: val[i] });
      val[i] = sol[i]; hints++; hinted.add(i); sel = i; started = true;
      ctx.sound('coin'); check(draw(i));
    }
    ctx.on(window, 'keydown', e => {
      if (done || !val) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return; }
      if (e.key >= '1' && e.key <= String(N)) input(+e.key);
      else if (e.key === '0' || e.key === 'Backspace' || e.key === 'Delete') input(0);
      else if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        let r = Math.max(0, sel) / N | 0, c = Math.max(0, sel) % N;
        for (let t = 0; t < N * N; t++) {
          if (e.key === 'ArrowUp') r = (r + N - 1) % N; if (e.key === 'ArrowDown') r = (r + 1) % N;
          if (e.key === 'ArrowLeft') c = (c + N - 1) % N; if (e.key === 'ArrowRight') c = (c + 1) % N;
          if (!given[r * N + c]) break;
        }
        sel = r * N + c; draw();
      }
    });
    newGame();
  },
});
