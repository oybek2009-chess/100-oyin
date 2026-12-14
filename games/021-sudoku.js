GAMES.register({
  n: 21,
  id: 'sudoku',
  name: 'Sudoku',
  cat: 'boshqotirma',
  icon: 'gi:notebook',
  players: '1 kishi',
  desc: `9×9 jadvalni 1 dan 9 gacha raqamlar bilan to'ldiring.`,
  rules: `Har bir qator, har bir ustun va har bir qalin chiziqli 3×3 kvadratda 1 dan 9 gacha raqamlar bir martadan uchrashi kerak.
Katakni bosib tanlang, so'ng pastdagi raqam tugmasini bosing. Tugma ostidagi kichik son — shu raqamdan yana nechtasi qolganini ko'rsatadi.
Tanlangan katakning qatori, ustuni va kvadrati, shuningdek bir xil raqamlar yoritiladi.
Bir-biriga zid raqamlar qizil rangda ko'rsatiladi.
Qoralama rejimida katakka kichik eslatma raqamlar yoziladi (qayta bosilsa — o'chadi).
Yordam tanlangan (yoki tasodifiy) katakka to'g'ri raqamni qo'yadi. «Bekor» — oxirgi yurishni bekor qilish.
Klaviatura: strelkalar — tanlash, 1–9 — raqam, Backspace/0 — o'chirish, N — qoralama, H — yordam, Ctrl+Z — bekor qilish.
Har bir jumboqning yechimi yagona. Rekord — har bir qiyinlik uchun eng tez vaqt (yordamsiz yechilganda hisoblanadi).`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"> <defs> <radialGradient id="sudoku-bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#26306a"/><stop offset="1" stop-color="#0b0e1f"/></radialGradient> <linearGradient id="sudoku-pl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b3470"/><stop offset="1" stop-color="#161b3d"/></linearGradient> <radialGradient id="sudoku-gl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb547" stop-opacity=".55"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></radialGradient> </defs> <rect width="320" height="200" fill="url(#sudoku-bg)"/> <g transform="translate(160 100) scale(.78) rotate(-12) skewX(8)"> <rect x="-92" y="-92" width="184" height="184" rx="10" fill="#070914" opacity=".55" transform="translate(8 12)"/> <rect x="-92" y="-92" width="184" height="184" rx="10" fill="url(#sudoku-pl)" stroke="#8a95d8" stroke-width="3"/> <rect x="-31" y="-92" width="61" height="184" fill="#6ea8ff" opacity=".08"/> <rect x="-92" y="-31" width="184" height="61" fill="#6ea8ff" opacity=".08"/> <g stroke="#3d4682" stroke-width="1"><path d="M-72-92v184M-52-92v184M-11-92v184M10-92v184M51-92v184M71-92v184M-92-72h184M-92-52h184M-92-11h184M-92 10h184M-92 51h184M-92 71h184"/></g> <g stroke="#8a95d8" stroke-width="3"><path d="M-31-92v184M30-92v184M-92-31h184M-92 30h184"/></g> <circle cx="0" cy="0" r="40" fill="url(#sudoku-gl)"/> <rect x="-10" y="-10" width="20" height="20" rx="3" fill="#4a3d24" stroke="#ffb547" stroke-width="2.5"/> <g font-family="Segoe UI,Arial,sans-serif" font-weight="800" font-size="15" text-anchor="middle" fill="#e9ecff"> <text x="-82" y="-77">5</text><text x="-41" y="-77">3</text><text x="40" y="-77">7</text><text x="-62" y="-57">6</text><text x="61" y="-57">1</text> <text x="20" y="-36">9</text><text x="-82" y="-16">8</text><text x="81" y="-16">6</text><text x="-41" y="5">4</text><text x="40" y="25">2</text> <text x="-62" y="46">2</text><text x="20" y="66">8</text><text x="-21" y="87">1</text><text x="81" y="87">9</text> <text x="0" y="5" fill="#ffc56b">7</text><text x="-21" y="-36" fill="#ffc56b">4</text><text x="61" y="46" fill="#ffc56b">5</text> </g> <g font-family="Segoe UI,Arial,sans-serif" font-size="6" fill="#9aa3d6" font-weight="700"><text x="-56" y="20">1</text><text x="-46" y="20">3</text><text x="-56" y="28">7</text></g> </g> <g fill="#ffb547" opacity=".5"><circle cx="40" cy="36" r="1.5"/><circle cx="282" cy="160" r="1.5"/><circle cx="270" cy="30" r="1"/><circle cx="56" cy="170" r="1"/></g> </svg>`,
  start(root, ctx) {
    const DIFF = { oson: 40, orta: 32, qiyin: 25 };
    const DNAME = { oson: 'Oson', orta: `O'rta`, qiyin: 'Qiyin' };
    let diff = 'oson', sol, given, val, notes, sel = -1, notesMode = false, hist = [], secs = 0, done = true, hints = 0;

    // ---- solver (bitmask, MRV) ----
    const BOX = i => Math.floor(Math.floor(i / 9) / 3) * 3 + Math.floor((i % 9) / 3);
    const peers = (i, j) => (i / 9 | 0) === (j / 9 | 0) || i % 9 === j % 9 || BOX(i) === BOX(j);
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

    // ---- styles ----
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .sdk{--cs:min(calc((100vw - 60px) / 9), 46px);position:relative;display:grid;grid-template-columns:repeat(9,var(--cs));grid-template-rows:repeat(9,var(--cs));padding:4px;gap:0;border-radius:14px;background:linear-gradient(145deg,#3a4374,#262d55);box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,255,255,.08);touch-action:manipulation}
      .sdk-c{position:relative;display:flex;align-items:center;justify-content:center;background:#171c38;color:#e9ecff;font-weight:700;font-size:calc(var(--cs)*.56);cursor:pointer;font-variant-numeric:tabular-nums;transition:background .12s,color .12s;border-right:1px solid #2c3462;border-bottom:1px solid #2c3462}
      .sdk-c.br{border-right:3px solid #7d88c9}.sdk-c.bb{border-bottom:3px solid #7d88c9}
      .sdk-c.c8{border-right:0}.sdk-c.r8{border-bottom:0}
      .sdk-c.tl{border-top-left-radius:10px}.sdk-c.tr{border-top-right-radius:10px}.sdk-c.bl{border-bottom-left-radius:10px}.sdk-c.brc{border-bottom-right-radius:10px}
      .sdk-c.alt{background:#1a2040}
      .sdk-c:hover{background:#232a50}
      .sdk-c.peer{background:#212851}
      .sdk-c.same{background:#2f3a78;color:#fff}
      .sdk-c.sel{background:linear-gradient(180deg,#5a4a2a,#4a3d24);box-shadow:inset 0 0 0 2px var(--accent);z-index:1}
      .sdk-c.user{color:#ffc56b;font-weight:650}
      .sdk-c.hinted{color:#7fe0bb}
      .sdk-c.bad{color:#ff7b7b;background:linear-gradient(180deg,rgba(255,107,107,.28),rgba(255,107,107,.14))}
      .sdk-c.bad.sel{box-shadow:inset 0 0 0 2px var(--bad)}
      .sdk-c .v{display:inline-block}
      .sdk-c .v.pop{animation:sdkPop .28s var(--ease)}
      @keyframes sdkPop{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.15)}}
      .sdk-n{position:absolute;inset:2px;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);font-size:calc(var(--cs)*.24);font-weight:600;color:#9aa3d6;line-height:1}
      .sdk-n span{display:flex;align-items:center;justify-content:center}
      .sdk-n span.hl{color:#ffd28a;font-weight:800}
      .sdk-c.wave{animation:sdkWave .7s ease both}
      @keyframes sdkWave{0%{background:#171c38}40%{background:#ffb547;color:#1a1300;transform:scale(1.08)}100%{background:#2a3d34;color:#bff3df}}
      .sdk.shake{animation:shake .35s ease}
      .sdk-pad{display:grid;grid-template-columns:repeat(9,1fr);gap:5px;width:calc(var(--cs)*9 + 8px);--cs:min(calc((100vw - 60px) / 9), 46px)}
      .sdk-k{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;height:calc(var(--cs)*1.35);min-height:46px;border-radius:11px;border:1px solid var(--line2);border-bottom-width:3px;background:linear-gradient(180deg,var(--panel3),var(--panel2));color:var(--text);cursor:pointer;padding:0;transition:transform .06s,opacity .2s,border-color .15s;touch-action:manipulation}
      .sdk-k b{font-size:calc(var(--cs)*.55);line-height:1;font-weight:800}
      .sdk-k small{font-size:10px;color:var(--muted);font-weight:700;margin-top:2px}
      .sdk-k:hover{border-color:var(--accent)}
      .sdk-k:active{transform:translateY(2px);border-bottom-width:1px}
      .sdk-k.cur{border-color:var(--accent);background:linear-gradient(180deg,#5a4a2a,#3e3320)}
      .sdk-k.full{opacity:.3;pointer-events:none}
      .sdk-k.note b{font-size:calc(var(--cs)*.36);color:#c9cff5}
      .sdk-act{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
      .sdk-act .btn.on{border-color:var(--accent);color:var(--accent);box-shadow:var(--sh-glow)}
      .sdk-wrap{position:relative}
      @media (max-width:520px){.sdk-sb{gap:6px}.sdk-sb .score{min-width:0;flex:1;padding:6px 8px}.sdk-sb .score b{font-size:20px}.sdk-tb .lbl{display:none}.sdk-tb{gap:5px;padding:6px}.sdk-tb .sep{display:none}.sdk-tb .seg button{padding:6px 10px}}
    ` }));

    // ---- UI ----
    const seg = U.seg(Object.entries(DNAME), diff, v => { diff = v; newGame(); });
    const undoBtn = U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish (Ctrl+Z)' }, [U.icon('lu:undo-2'), U.el('span', { class: 'lbl', text: ' Bekor' })]);
    const hintBtn = U.el('button', { class: 'btn sm', onclick: hint, title: 'Yordam (H)' }, [U.icon('lu:lightbulb'), U.el('span', { class: 'lbl', text: ' Yordam' })]);
    root.append(U.el('div', { class: 'toolbar sdk-tb' }, [seg, U.el('span', { class: 'sep' }), undoBtn, hintBtn,
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:refresh-cw'), U.el('span', { class: 'lbl', text: ' Yangi' })])]));
    const sb = U.scoreboard(); sb.classList.add('sdk-sb'); root.append(sb);
    const board = U.el('div', { class: 'sdk', role: 'grid', 'aria-label': 'Sudoku jadvali' });
    const wrap = U.el('div', { class: 'sdk-wrap' }, [board]);
    root.append(wrap);
    const cells = [];
    for (let i = 0; i < 81; i++) {
      const r = i / 9 | 0, c = i % 9;
      let cls = 'sdk-c';
      if (c % 3 === 2 && c < 8) cls += ' br'; if (r % 3 === 2 && r < 8) cls += ' bb';
      if (c === 8) cls += ' c8'; if (r === 8) cls += ' r8';
      if (i === 0) cls += ' tl'; if (i === 8) cls += ' tr'; if (i === 72) cls += ' bl'; if (i === 80) cls += ' brc';
      if ((Math.floor(r / 3) + Math.floor(c / 3)) % 2) cls += ' alt';
      const el = U.el('div', { class: cls, 'data-cls': cls, role: 'gridcell', onclick: () => { if (done) return; sel = i; ctx.sound('tick'); draw(); } });
      cells.push(el); board.append(el);
    }
    const pad = U.el('div', { class: 'sdk-pad' });
    const keys = [];
    for (let d = 1; d <= 9; d++) { const k = U.el('button', { class: 'sdk-k', onclick: () => input(d), 'aria-label': 'Raqam ' + d }, [U.el('b', { text: d }), U.el('small', { text: '9' })]); keys.push(k); pad.append(k); }
    const noteBtn = U.el('button', { class: 'btn sm', onclick: () => { notesMode = !notesMode; ctx.sound('click'); draw(); } }, [U.icon('lu:pencil'), U.el('span', { text: ' Qoralama: o\'chiq' })]);
    root.append(pad, U.el('div', { class: 'sdk-act' }, [noteBtn, U.el('button', { class: 'btn sm', onclick: () => input(0) }, [U.icon('lu:delete'), ' O\'chirish'])]),
      U.el('div', { class: 'hint-text', text: 'Klaviatura: strelkalar, 1–9, Backspace, N — qoralama, H — yordam' }));

    ctx.every(() => { if (!done && val) { secs++; drawScore(); } }, 1000);

    function newGame() {
      done = true; val = null;
      board.style.opacity = '.4';
      ctx.status('Jumboq tayyorlanmoqda…');
      ctx.after(() => {
        const { full, puzzle } = generate(DIFF[diff]);
        sol = full; given = puzzle.map(Boolean); val = puzzle.slice();
        notes = Array.from({ length: 81 }, () => new Set());
        sel = given.indexOf(false); hist = []; hinted.clear(); secs = 0; done = false; hints = 0; notesMode = false;
        board.style.opacity = '';
        cells.forEach((el, i) => { el.className = el.dataset.cls; el.style.animationDelay = ''; });
        draw(-1); statusMsg();
      }, 30);
    }
    function drawScore() {
      const b = U.best('sudoku-' + diff);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: 'Bo\'sh', value: val ? val.filter(v => !v).length : '–' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:lightbulb'), ' Yordam']), value: hints },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? U.fmtTime(b) : '–', cls: 'best' },
      ]);
    }
    function statusMsg() {
      if (done) return;
      ctx.status(notesMode ? 'Qoralama rejimi: katakka eslatma yozing' : `Katakni tanlang va raqam qo'ying`);
    }
    function conflicts() {
      const bad = new Set();
      for (let i = 0; i < 81; i++) if (val[i]) for (let j = i + 1; j < 81; j++) if (val[j] === val[i] && peers(i, j)) { bad.add(i); bad.add(j); }
      return bad;
    }
    function draw(popAt = -1) {
      if (!val) return;
      const bad = conflicts();
      const sv = sel >= 0 ? val[sel] : 0;
      for (let i = 0; i < 81; i++) {
        const el = cells[i];
        let cls = el.dataset.cls;
        if (sel >= 0 && i !== sel && peers(i, sel)) cls += ' peer';
        if (sv && val[i] === sv && i !== sel) cls += ' same';
        if (i === sel) cls += ' sel';
        if (val[i] && !given[i]) cls += hinted.has(i) ? ' hinted' : ' user';
        if (bad.has(i)) cls += ' bad';
        el.className = cls;
        if (val[i]) {
          el.innerHTML = `<span class="v${i === popAt ? ' pop' : ''}">${val[i]}</span>`;
        } else if (notes[i].size) {
          let h = '<div class="sdk-n">';
          for (let d = 1; d <= 9; d++) h += `<span class="${sv === d ? 'hl' : ''}">${notes[i].has(d) ? d : ''}</span>`;
          el.innerHTML = h + '</div>';
        } else el.innerHTML = '';
        el.setAttribute('aria-label', `${(i / 9 | 0) + 1}-qator ${i % 9 + 1}-ustun: ${val[i] || 'bo\'sh'}`);
      }
      for (let d = 1; d <= 9; d++) {
        const left = 9 - val.filter(v => v === d).length;
        const k = keys[d - 1];
        k.className = 'sdk-k' + (left <= 0 ? ' full' : '') + (sv === d ? ' cur' : '') + (notesMode ? ' note' : '');
        k.lastChild.textContent = left > 0 ? left : '✓';
      }
      noteBtn.classList.toggle('on', notesMode);
      noteBtn.lastChild.textContent = ' Qoralama: ' + (notesMode ? 'yoniq' : 'o\'chiq');
      undoBtn.disabled = !hist.length;
      drawScore();
    }
    const hinted = new Set();
    function input(d) {
      if (done || !val || sel < 0) return;
      if (given[sel]) { ctx.sound('error'); flash(sel); return; }
      const prev = { i: sel, v: val[sel], n: notes.map(s => new Set(s)) };
      if (notesMode && d) {
        if (val[sel]) { ctx.sound('error'); return; }
        notes[sel].has(d) ? notes[sel].delete(d) : notes[sel].add(d);
        ctx.sound('tick');
      } else {
        if (val[sel] === d && d) d = 0;
        if (!d && !val[sel] && !notes[sel].size) return;
        val[sel] = d; hinted.delete(sel);
        if (d) {
          notes[sel].clear();
          for (let j = 0; j < 81; j++) if (peers(j, sel)) notes[j].delete(d);
          const clash = val.some((v, j) => j !== sel && v === d && peers(j, sel));
          ctx.sound(clash ? 'error' : 'place');
        } else { notes[sel].clear(); ctx.sound('click'); }
      }
      hist.push(prev);
      draw(d && !notesMode ? sel : -1); check();
    }
    function flash(i) { const el = cells[i]; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
    function undo() {
      if (done || !hist.length) return;
      const h = hist.pop(); val[h.i] = h.v; notes = h.n; sel = h.i; ctx.sound('move'); draw(); statusMsg();
    }
    function hint() {
      if (done || !val) return;
      let i = sel;
      if (i < 0 || given[i] || val[i] === sol[i]) {
        const empt = [...Array(81).keys()].filter(j => val[j] !== sol[j]);
        if (!empt.length) return;
        i = U.pick(empt);
      }
      hist.push({ i, v: val[i], n: notes.map(s => new Set(s)) });
      val[i] = sol[i]; notes[i].clear(); hinted.add(i); hints++;
      for (let j = 0; j < 81; j++) if (peers(j, i)) notes[j].delete(sol[i]);
      sel = i; ctx.sound('pop'); draw(i); check();
    }
    function check() {
      if (val.every((v, i) => v === sol[i])) {
        done = true; sel = -1; draw();
        board.classList.remove('shake');
        cells.forEach((el, i) => { el.style.animationDelay = ((i / 9 | 0) + i % 9) * 35 + 'ms'; el.classList.add('wave'); });
        const old = U.best('sudoku-' + diff);
        const b = hints ? old : U.best('sudoku-' + diff, secs, false);
        ctx.after(() => {
          drawScore();
          const rec = !hints && b === secs && old !== secs;
          if (hints) ctx.done(`Jumboq yordam bilan yechildi: ${U.fmtTime(secs)}, ${hints} ta yordam (rekordga hisoblanmaydi)`, 'lu:lightbulb');
          else ctx.win(`Jumboq yechildi! Vaqt: ${U.fmtTime(secs)}` + (rec ? ' — yangi rekord!' : old != null ? ` (rekord: ${U.fmtTime(old)})` : ''));
          if (rec) ctx.toast('Yangi rekord!', 2000, 'lu:trophy');
        }, 650);
      } else if (val.every(Boolean)) {
        ctx.status('Jadval to\'ldi, lekin xatolar bor — qizil kataklarni tekshiring.');
        board.classList.remove('shake'); void board.offsetWidth; board.classList.add('shake');
      } else statusMsg();
    }
    ctx.on(window, 'keydown', e => {
      if (!val || done) return;
      const k = e.key;
      if ((e.ctrlKey || e.metaKey) && (k === 'z' || k === 'Z')) { undo(); e.preventDefault(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (k >= '1' && k <= '9') { input(+k); e.preventDefault(); }
      else if (k === '0' || k === 'Backspace' || k === 'Delete') { input(0); e.preventDefault(); }
      else if (k === 'n' || k === 'N') { notesMode = !notesMode; draw(); statusMsg(); }
      else if (k === 'h' || k === 'H') hint();
      else if (k.startsWith('Arrow')) {
        e.preventDefault(); if (sel < 0) sel = 0;
        let r = sel / 9 | 0, c = sel % 9;
        if (k === 'ArrowUp') r = (r + 8) % 9; if (k === 'ArrowDown') r = (r + 1) % 9;
        if (k === 'ArrowLeft') c = (c + 8) % 9; if (k === 'ArrowRight') c = (c + 1) % 9;
        sel = r * 9 + c; draw();
      }
    });
    noteBtn.addEventListener('click', statusMsg);
    drawScore();
    newGame();
  },
});
