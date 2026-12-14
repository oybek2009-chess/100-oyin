GAMES.register({
  n: 33,
  id: 'magic-square',
  name: 'Sehrli kvadrat',
  cat: 'boshqotirma',
  icon: 'gi:magic-swirl',
  players: '1 kishi',
  desc: `Raqamlarni shunday joylashtiringki, barcha qator, ustun va diagonallar yig'indisi teng bo'lsin.`,
  rules: `3×3 rejim: 1 dan 9 gacha raqamlarni har biri bir marta ishlatib joylashtiring — har bir qator, ustun va ikkala diagonal yig'indisi 15 bo'lsin.
4×4 rejim: ba'zi raqamlar berilgan (qulflangan, och rangli). Qolgan kataklarga 1–16 dan qolgan raqamlarni qo'ying — har bir chiziq yig'indisi 34 bo'lsin.
Katakni tanlang va pastdagi raqamni bosing (yoki klaviaturadan kiriting). Boshqa katakda turgan raqam o'sha yerdan ko'chiriladi.
Chetdagi yig'indilar: to'g'ri bo'lsa — yashil, oshib ketsa yoki to'liq chiziq noto'g'ri bo'lsa — qizil.
«Bekor» (Ctrl+Z) — oxirgi yurishni qaytaradi. «Maslahat» — bitta katakka to'g'ri raqamni qo'yadi (yashil).
Har qanday to'g'ri yechim qabul qilinadi. Rekord — eng kam yurish (maslahatsiz).`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="magic-square-bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#3b2a6e"/><stop offset="1" stop-color="#0a0b1f"/></radialGradient><linearGradient id="magic-square-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#343c78"/><stop offset="1" stop-color="#1d2250"/></linearGradient><radialGradient id="magic-square-h" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffd166"/><stop offset="1" stop-color="#ffd166"/></radialGradient><filter id="magic-square-s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity=".5"/></filter></defs><rect width="320" height="200" fill="url(#magic-square-bg)"/><path d="M40 33l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffe7a8" opacity="0.5"/><path d="M270 23l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffe7a8" opacity="0.6"/><path d="M50 153l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffe7a8" opacity="0.7"/><path d="M285 158l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffe7a8" opacity="0.8"/><path d="M30 93l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#ffe7a8" opacity="0.9"/> <circle cx="160" cy="91" r="85" fill="#ffd166" opacity=".08"/><g filter="url(#magic-square-s)"><rect x="94" y="25" width="40" height="40" rx="9" fill="url(#magic-square-c)" stroke="#5d67b0"/><text x="114" y="54" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="26" fill="#ffc56b">2</text><rect x="140" y="25" width="40" height="40" rx="9" fill="url(#magic-square-c)" stroke="#5d67b0"/><text x="160" y="54" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="26" fill="#ffc56b">7</text><rect x="186" y="25" width="40" height="40" rx="9" fill="url(#magic-square-c)" stroke="#5d67b0"/><text x="206" y="54" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="26" fill="#ffc56b">6</text><rect x="94" y="71" width="40" height="40" rx="9" fill="url(#magic-square-c)" stroke="#5d67b0"/><text x="114" y="100" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="26" fill="#ffc56b">9</text><rect x="140" y="71" width="40" height="40" rx="9" fill="url(#magic-square-c)" stroke="#5d67b0"/><text x="160" y="100" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="26" fill="#ffc56b">5</text><rect x="186" y="71" width="40" height="40" rx="9" fill="url(#magic-square-c)" stroke="#5d67b0"/><text x="206" y="100" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="26" fill="#ffc56b">1</text><rect x="94" y="117" width="40" height="40" rx="9" fill="url(#magic-square-c)" stroke="#5d67b0"/><text x="114" y="146" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="26" fill="#ffc56b">4</text><rect x="140" y="117" width="40" height="40" rx="9" fill="url(#magic-square-c)" stroke="#5d67b0"/><text x="160" y="146" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="26" fill="#ffc56b">3</text><rect x="186" y="117" width="40" height="40" rx="9" fill="url(#magic-square-c)" stroke="#5d67b0"/><text x="206" y="146" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="26" fill="#ffc56b">8</text></g><rect x="236" y="34" width="30" height="22" rx="11" fill="#5ad1a6"/><text x="251" y="50" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#0b3326">15</text><rect x="99" y="167" width="30" height="22" rx="11" fill="#5ad1a6"/><text x="114" y="183" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#0b3326">15</text><rect x="236" y="80" width="30" height="22" rx="11" fill="#5ad1a6"/><text x="251" y="96" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#0b3326">15</text><rect x="145" y="167" width="30" height="22" rx="11" fill="#5ad1a6"/><text x="160" y="183" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#0b3326">15</text><rect x="236" y="126" width="30" height="22" rx="11" fill="#5ad1a6"/><text x="251" y="142" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#0b3326">15</text><rect x="191" y="167" width="30" height="22" rx="11" fill="#5ad1a6"/><text x="206" y="183" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#0b3326">15</text><rect x="236" y="167" width="30" height="22" rx="11" fill="#5ad1a6"/><text x="251" y="183" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="13" fill="#0b3326">15</text></svg>`,
  start(root, ctx) {
    let mode = '3', N, T, val, given, sel, done, moves, secs, started, sol4, hist = [], hints = 0, hinted = new Set(), gid = 0;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .ms{--cs:80px;display:grid;gap:6px;align-items:center;justify-items:center}
      .ms-c{width:var(--cs);height:var(--cs);display:flex;align-items:center;justify-content:center;border-radius:14px;cursor:pointer;font-weight:850;font-size:calc(var(--cs)*.44);
        background:linear-gradient(160deg,#272e5a,#1b2044);border:1px solid var(--line2);box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 3px 8px rgba(0,0,0,.35);color:#ffc56b;transition:transform .12s,box-shadow .15s,background .2s;font-variant-numeric:tabular-nums;position:relative}
      .ms-c:hover{transform:translateY(-1px)}
      .ms-c.g{color:#e9ecff;background:linear-gradient(160deg,#343c70,#262d58);cursor:default}
      .ms-c.g::after{content:"";position:absolute;top:6px;right:7px;width:6px;height:6px;border-radius:50%;background:#8a95d8;opacity:.7}
      .ms-c.hinted{color:#7fe0bb}
      .ms-c.sel{box-shadow:0 0 0 3px var(--accent),0 0 18px rgba(255,181,71,.35);background:linear-gradient(160deg,#4a3d24,#2f2818)}
      .ms-c .pop{animation:pop .25s var(--ease)}
      .ms-c.win{animation:msWin .8s ease both}
      @keyframes msWin{40%{transform:scale(1.1);background:#5ad1a6;color:#0b3326}100%{background:linear-gradient(160deg,#2f8a6c,#236a52);color:#e8fff6}}
      .ms-s{min-width:36px;white-space:nowrap;padding:3px 8px;border-radius:999px;font-weight:800;font-size:14px;text-align:center;background:var(--bg2);border:1px solid var(--line);color:var(--muted);font-variant-numeric:tabular-nums;transition:all .2s}
      .ms-s.ok{color:#0b3326;background:#5ad1a6;border-color:#5ad1a6}
      .ms-s.bad{color:#fff;background:#d65454;border-color:#ff6b6b}
      .ms-s.d{font-size:12px;opacity:.95;padding:3px 6px}
      .ms-pad{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:430px}
      .ms-k{width:46px;height:46px;border-radius:11px;border:1px solid var(--line2);border-bottom-width:3px;background:linear-gradient(180deg,var(--panel3),var(--panel2));color:var(--text);font-weight:800;font-size:18px;cursor:pointer;transition:opacity .2s,transform .06s}
      .ms-k:active{transform:translateY(2px);border-bottom-width:1px}
      .ms-k.used{opacity:.32}
      .ms-k.del{width:auto;padding:0 14px;font-size:15px}
      @media (max-width:520px){.ms-l{display:none}.ms-sb{gap:6px}.ms-sb .score{min-width:0;flex:1;padding:6px 8px}.ms-sb .score b{font-size:20px}.ms-k{width:40px;height:42px;font-size:16px}.ms-tb .seg button{padding:6px 9px}}
    ` }));
    const seg = U.seg([['3', '3×3'], ['4e', '4×4 oson'], ['4h', '4×4 qiyin']], mode, v => { mode = v; reset(); });
    root.append(U.el('div', { class: 'toolbar ms-tb' }, [seg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish (Ctrl+Z)' }, [U.icon('lu:undo-2'), U.el('span', { class: 'ms-l', text: ' Bekor' })]),
      U.el('button', { class: 'btn sm', onclick: hint, title: 'Maslahat' }, [U.icon('lu:lightbulb'), U.el('span', { class: 'ms-l', text: ' Maslahat' })]),
      U.el('button', { class: 'btn sm', onclick: () => { if (done || val.every((v, i) => given[i] || !v)) return; hist.push(val.slice()); val = val.map((v, i) => given[i] ? v : 0); hinted.clear(); sel = given.indexOf(false); ctx.sound('click'); draw(); check(); }, title: 'Tozalash' }, [U.icon('lu:eraser'), U.el('span', { class: 'ms-l', text: ' Tozalash' })]),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); }, title: 'Yangi' }, [U.icon('lu:refresh-cw'), U.el('span', { class: 'ms-l', text: ' Yangi' })])]));
    const sb = U.scoreboard(); sb.classList.add('ms-sb'); root.append(sb);
    const wrap = U.el('div', { class: 'ms' });
    const pad = U.el('div', { class: 'ms-pad' });
    root.append(wrap, pad);
    ctx.every(() => { if (started && !done) { secs++; drawScore(); } }, 1000);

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
        const sol = sol4 = gen4();
        const k = mode === '4e' ? 8 : 5;
        for (const i of U.shuffle([...Array(16).keys()]).slice(0, k)) { val[i] = sol[i]; given[i] = true; }
      }
      sel = given.indexOf(false); done = false; moves = 0; secs = 0; started = false; hist = []; hints = 0; hinted = new Set(); gid++; typed = '';
      const avail = Math.min((root.clientWidth || innerWidth - 30), 460);
      const cs = Math.min(N === 3 ? 92 : 76, Math.floor((avail - 2 * 50 - 6 * (N + 1)) / N));
      wrap.style.setProperty('--cs', cs + 'px');
      wrap.style.gridTemplateColumns = `44px repeat(${N},var(--cs)) 44px`;
      draw();
      ctx.status(`Har bir qator, ustun va diagonal yig'indisi ${T} bo'lsin`);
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
      return { s, cls: full ? (s === T ? 'ok' : 'bad') : s >= T ? 'bad' : '' };
    }
    function drawScore() {
      const b = U.best('magic-' + mode);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:target'), ' Maqsad']), value: T, cls: 'p2' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:footprints'), ' Yurish']), value: moves, cls: 'p1' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:lightbulb'), ' Maslahat']), value: hints },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? b : '–', cls: 'best' },
      ]);
    }
    function draw(popAt = -1) {
      wrap.innerHTML = '';
      const by = Object.fromEntries(lines().map(l => [l.k, sumInfo(l.cells)]));
      const lab = (info, extra = '', pre = '') => U.el('div', { class: 'ms-s ' + info.cls + extra, title: 'Yig\'indi' }, pre + info.s);
      wrap.append(U.el('div'));
      for (let c = 0; c < N; c++) wrap.append(U.el('div'));
      wrap.append(lab(by.d1, ' d', '╱ '));
      for (let r = 0; r < N; r++) {
        wrap.append(U.el('div'));
        for (let c = 0; c < N; c++) {
          const i = r * N + c;
          const el = U.el('div', { class: 'ms-c' + (given[i] ? ' g' : '') + (hinted.has(i) ? ' hinted' : '') + (i === sel && !done ? ' sel' : ''), onclick: () => { if (!given[i] && !done) { sel = i; ctx.sound('tick'); draw(); } } },
            val[i] ? U.el('span', { class: i === popAt ? 'pop' : '', text: val[i] }) : '');
          if (done) { el.classList.add('win'); el.style.animationDelay = (r + c) * 80 + 'ms'; }
          wrap.append(el);
        }
        wrap.append(lab(by['r' + r]));
      }
      wrap.append(U.el('div'));
      for (let c = 0; c < N; c++) wrap.append(lab(by['c' + c]));
      wrap.append(lab(by.d0, ' d', '╲ '));
      pad.innerHTML = '';
      const usedSet = new Set(val.filter(Boolean));
      for (let d = 1; d <= N * N; d++) {
        if (given.some((g, i) => g && val[i] === d)) continue;
        pad.append(U.el('button', { class: 'ms-k' + (usedSet.has(d) ? ' used' : ''), onclick: () => input(d) }, String(d)));
      }
      pad.append(U.el('button', { class: 'ms-k del', onclick: () => input(0), 'aria-label': 'O\'chirish' }, U.icon('lu:delete', { size: 20 })));
      drawScore();
    }
    function input(d) {
      if (done || sel < 0 || given[sel]) return;
      if (d) { const j = val.indexOf(d); if (j >= 0 && j !== sel && given[j]) { ctx.sound('error'); return; } }
      if (!d && !val[sel]) return;
      if (val[sel] === d) return;
      hist.push(val.slice());
      if (d) { const j = val.indexOf(d); if (j >= 0 && j !== sel) { val[j] = 0; hinted.delete(j); } }
      val[sel] = d; moves++; started = true; hinted.delete(sel);
      const at = sel;
      if (d) { let k = sel; for (let t = 1; t <= N * N; t++) { const j = (sel + t) % (N * N); if (!given[j] && !val[j]) { k = j; break; } } sel = k; }
      ctx.sound(d ? 'place' : 'click');
      draw(d ? at : -1); check();
    }
    function check() {
      if (!val.every(Boolean)) { ctx.status(`Har bir chiziq yig'indisi ${T} bo'lsin`); return; }
      if (lines().every(l => sumInfo(l.cells).s === T)) {
        done = true; draw();
        const my = gid, old = U.best('magic-' + mode), b = hints ? old : U.best('magic-' + mode, moves, false);
        ctx.after(() => {
          if (my !== gid) return;
          drawScore();
          ctx.win(`Sehrli kvadrat tayyor! ${moves} yurish, ${U.fmtTime(secs)}` + (hints ? ` · ${hints} ta maslahat` : ''));
          if (!hints && b === moves && old !== moves) ctx.toast('Yangi rekord!');
        }, 600);
      } else { ctx.sound('error'); ctx.status('Hamma kataklar to\'ldi, lekin ba\'zi yig\'indilar noto\'g\'ri (qizil)'); }
    }
    function undo() {
      if (done || !hist.length) return;
      val = hist.pop(); moves = Math.max(0, moves - 1);
      for (const i of [...hinted]) if (!val[i]) hinted.delete(i);
      ctx.sound('move'); draw(); check();
    }
    const M3 = [2, 7, 6, 9, 5, 1, 4, 3, 8];
    function solutions() {
      if (N === 4) return [sol4];
      const out = [];
      for (let s = 0; s < 8; s++) out.push([...Array(9).keys()].map(i => { let r = i / 3 | 0, c = i % 3; if (s & 1) c = 2 - c; if (s & 2) r = 2 - r; if (s & 4) [r, c] = [c, r]; return M3[r * 3 + c]; }));
      return out;
    }
    function hint() {
      if (done) return;
      // the target solution that agrees with most of the numbers already placed
      let best = null, bs = -1;
      for (const s of solutions()) { const sc = val.reduce((a, v, i) => a + (v && v === s[i] ? 1 : 0), 0); if (sc > bs) { bs = sc; best = s; } }
      const pool = [...Array(N * N).keys()].filter(i => !given[i] && val[i] !== best[i]);
      if (!pool.length) return;
      const i = pool.includes(sel) ? sel : (pool.find(j => !val[j]) ?? pool[0]), d = best[i];
      hist.push(val.slice());
      const j = val.indexOf(d); if (j >= 0) { val[j] = 0; hinted.delete(j); }
      val[i] = d; hints++; started = true; hinted.add(i); sel = i;
      ctx.sound('coin'); draw(i); check();
    }
    let typed = '', typedT = 0;
    ctx.on(window, 'keydown', e => {
      if (done) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return; }
      if (e.key.startsWith('Arrow') && sel >= 0) {
        e.preventDefault();
        const dd = { ArrowUp: -N, ArrowDown: N, ArrowLeft: -1, ArrowRight: 1 }[e.key];
        let j = sel; for (let t = 0; t < N * N; t++) { j = (j + dd + N * N) % (N * N); if (!given[j]) break; }
        sel = j; draw(); return;
      }
      if (e.key >= '0' && e.key <= '9') {
        if (N === 3) { input(+e.key); return; }
        typed += e.key; const v = +typed;
        if (typed === '0') { typed = ''; input(0); return; }
        if (typed.length === 2 || v > 1) { typed = ''; if (v >= 1 && v <= 16) input(v); }
        else { const my = ++typedT; ctx.after(() => { if (my === typedT && typed === '1') { typed = ''; input(1); } }, 700); }
      } else if (e.key === 'Backspace' || e.key === 'Delete') input(0);
    });
    reset();
  },
});
