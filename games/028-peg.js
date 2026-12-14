GAMES.register({
  n: 28,
  id: 'peg',
  name: 'Shpilka',
  cat: 'boshqotirma',
  icon: 'gi:marbles',
  players: '1 kishi',
  desc: `Shpilkalarni bir-biridan sakratib, oxirida faqat bittasini qoldiring.`,
  rules: `Taxtada shpilkalar bor, bitta teshik bo'sh.
Yurish: shpilka qo'shni shpilka ustidan (gorizontal yoki vertikal) bo'sh teshikka sakraydi, ustidan sakralgan shpilka olib tashlanadi.
Shpilkani bosing — u ko'tariladi va borishi mumkin bo'lgan teshiklar yashil bilan ko'rsatiladi; so'ng o'sha teshikni bosing.
Yurishi mumkin bo'lgan shpilkalar ozgina yorqinroq ko'rinadi.
Maqsad: faqat 1 ta shpilka qoldirish (oxirgi shpilka boshidagi bo'sh teshikda qolsa — mukammal!). 2–3 ta qolsa ham yaxshi natija.
«Bekor» — yurishni bekor qilish (Ctrl+Z ham), «Qaytadan» — taxtani boshlang'ich holatga qaytarish.
Taxta: «Xoch» (klassik, 32 ta shpilka, bo'sh teshik markazda) yoki «Kichik» (4×4, 15 ta shpilka, bo'sh teshik chetda — osonroq). Ikkalasi ham 1 tagacha yechiladi.`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="peg-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2346"/><stop offset="1" stop-color="#0a0c1a"/></linearGradient><radialGradient id="peg-wood" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#b47a44"/><stop offset=".6" stop-color="#7a4a22"/><stop offset="1" stop-color="#4a2a12"/></radialGradient><radialGradient id="peg-m" cx="34%" cy="28%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".18" stop-color="#a8d0ff"/><stop offset=".6" stop-color="#4f86e0"/><stop offset="1" stop-color="#1d3f8a"/></radialGradient><radialGradient id="peg-s" cx="34%" cy="28%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset=".18" stop-color="#ffe1a3"/><stop offset=".6" stop-color="#ffb547"/><stop offset="1" stop-color="#a8620c"/></radialGradient></defs><rect width="320" height="200" fill="url(#peg-bg)"/><g transform="translate(160 104)"><ellipse rx="138" ry="86" cy="10" fill="#000" opacity=".45"/><ellipse rx="138" ry="84" fill="url(#peg-wood)"/><ellipse rx="128" ry="76" fill="none" stroke="#ffdcaa" stroke-opacity=".15" stroke-width="2"/><ellipse cx="-30" cy="-52" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="-30" cy="-59" r="10" fill="url(#peg-m)"/><ellipse cx="0" cy="-52" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="0" cy="-59" r="10" fill="url(#peg-m)"/><ellipse cx="30" cy="-52" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="30" cy="-59" r="10" fill="url(#peg-m)"/><ellipse cx="-30" cy="-33" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="-30" cy="-40" r="10" fill="url(#peg-m)"/><ellipse cx="0" cy="-33" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="0" cy="-40" r="10" fill="url(#peg-m)"/><ellipse cx="30" cy="-33" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="30" cy="-40" r="10" fill="url(#peg-m)"/><ellipse cx="-90" cy="-14" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="-90" cy="-21" r="10" fill="url(#peg-m)"/><ellipse cx="-60" cy="-14" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="-60" cy="-21" r="10" fill="url(#peg-m)"/><ellipse cx="-30" cy="-14" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="-30" cy="-21" r="10" fill="url(#peg-m)"/><ellipse cx="0" cy="-19" rx="6" ry="4" fill="#1a0f07"/><ellipse cx="30" cy="-14" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="30" cy="-21" r="10" fill="url(#peg-m)"/><ellipse cx="60" cy="-14" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="60" cy="-21" r="10" fill="url(#peg-m)"/><ellipse cx="90" cy="-14" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="90" cy="-21" r="10" fill="url(#peg-m)"/><ellipse cx="-90" cy="5" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="-90" cy="-2" r="10" fill="url(#peg-m)"/><ellipse cx="-60" cy="5" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="-60" cy="-2" r="10" fill="url(#peg-m)"/><ellipse cx="-30" cy="5" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="-30" cy="-2" r="10" fill="url(#peg-m)"/><ellipse cx="0" cy="0" rx="6" ry="4" fill="#1a0f07"/><ellipse cx="30" cy="0" rx="6" ry="4" fill="#1a0f07"/><ellipse cx="60" cy="5" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="60" cy="-2" r="10" fill="url(#peg-m)"/><ellipse cx="90" cy="5" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="90" cy="-2" r="10" fill="url(#peg-m)"/><ellipse cx="-90" cy="24" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="-90" cy="17" r="10" fill="url(#peg-m)"/><ellipse cx="-60" cy="19" rx="6" ry="4" fill="#1a0f07"/><ellipse cx="-30" cy="24" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="-30" cy="17" r="10" fill="url(#peg-m)"/><ellipse cx="0" cy="24" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="0" cy="17" r="10" fill="url(#peg-m)"/><ellipse cx="30" cy="24" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="30" cy="17" r="10" fill="url(#peg-m)"/><ellipse cx="60" cy="24" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="60" cy="17" r="10" fill="url(#peg-m)"/><ellipse cx="90" cy="24" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="90" cy="17" r="10" fill="url(#peg-m)"/><ellipse cx="-30" cy="38" rx="6" ry="4" fill="#1a0f07"/><ellipse cx="0" cy="43" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="0" cy="36" r="10" fill="url(#peg-m)"/><ellipse cx="30" cy="43" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="30" cy="36" r="10" fill="url(#peg-m)"/><ellipse cx="-30" cy="62" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="-30" cy="55" r="10" fill="url(#peg-m)"/><ellipse cx="0" cy="62" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="0" cy="55" r="10" fill="url(#peg-m)"/><ellipse cx="30" cy="62" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle cx="30" cy="55" r="10" fill="url(#peg-m)"/><ellipse cx="0" cy="0" rx="10" ry="6" fill="#5ad1a6" opacity=".35"/><ellipse cx="0" cy="0" rx="6" ry="4" fill="#8af0c8"/><g transform="translate(0 -52)"><ellipse cx="0" cy="20" rx="9" ry="3.5" fill="#000" opacity=".3"/><circle r="11" fill="url(#peg-s)"/></g><path d="M12 -48q22 20 -6 42" stroke="#ffd28a" stroke-width="2.5" fill="none" stroke-dasharray="4 4" stroke-linecap="round"/><circle cx="0" cy="-21" r="13" fill="#ff6b6b" opacity=".25"/></g></svg>`,
  start(root, ctx) {
    const BOARDS = {
      xoch: { N: 7, valid: (r, c) => (r >= 2 && r <= 4) || (c >= 2 && c <= 4), empty: [3, 3] },
      // 4×4 square: solvable down to one peg only when the empty hole is a non-corner edge hole
      kichik: { N: 4, valid: () => true, empties: [[0, 1], [0, 2], [1, 0], [2, 0], [3, 1], [3, 2], [1, 3], [2, 3]] },
    };
    let kind = 'xoch', N, valid, peg, sel, hist, over, moves, empty, secs = 0, gid = 0;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .pg{--cs:52px;display:grid;padding:calc(var(--cs)*.35);border-radius:50%;aspect-ratio:1;align-content:center;justify-content:center;touch-action:manipulation;
        background:radial-gradient(circle at 35% 28%,#a8703f,#7a4a22 55%,#56321a 80%);box-shadow:0 14px 34px rgba(0,0,0,.55),inset 0 3px 0 rgba(255,220,170,.25),inset 0 -6px 16px rgba(0,0,0,.45);position:relative}
      .pg::before{content:"";position:absolute;inset:9px;border-radius:50%;border:2px solid rgba(255,220,170,.12);pointer-events:none}
      .pg::after{content:"";position:absolute;inset:0;border-radius:50%;pointer-events:none;background:repeating-radial-gradient(circle at 70% 120%,rgba(0,0,0,.05) 0 3px,transparent 3px 9px)}
      .pg-c{width:var(--cs);height:var(--cs);display:flex;align-items:center;justify-content:center;cursor:pointer;position:relative;z-index:1}
      .pg-h{position:absolute;width:42%;height:42%;border-radius:50%;background:radial-gradient(circle at 50% 35%,#1a0f07,#2e1c0e);box-shadow:inset 0 3px 5px rgba(0,0,0,.8),0 1px 0 rgba(255,220,170,.2)}
      .pg-c.t .pg-h{background:radial-gradient(circle,#b8f5df,#5ad1a6);box-shadow:0 0 12px #5ad1a6,0 0 0 3px rgba(90,209,166,.3);animation:pulse 1s ease-in-out infinite}
      .pg-p{position:relative;width:74%;height:74%;border-radius:50%;background:radial-gradient(circle at 34% 28%,#ffffff 0 6%,#a8d0ff 16%,#4f86e0 52%,#1d3f8a 100%);box-shadow:0 4px 5px rgba(0,0,0,.5),inset 0 -3px 6px rgba(0,0,0,.3);transition:transform .18s var(--ease),filter .2s}
      .pg-p.mv{filter:brightness(1.15)}
      .pg-p.dim{filter:saturate(.6) brightness(.85)}
      .pg-p.sel{transform:translateY(-5px) scale(1.1);background:radial-gradient(circle at 34% 28%,#fff 0 6%,#ffe1a3 16%,#ffb547 52%,#a8620c 100%);box-shadow:0 10px 12px rgba(0,0,0,.5),0 0 0 3px rgba(255,255,255,.7)}
      .pg-p.land{animation:pgLand .32s cubic-bezier(.3,1.5,.5,1)}
      @keyframes pgLand{0%{transform:translateY(-14px) scale(1.15)}}
      .pg-gone{position:absolute;width:74%;height:74%;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,#ff8a8a 30%,#c81e2e);animation:pgGone .4s ease forwards;pointer-events:none}
      @keyframes pgGone{to{transform:scale(1.6);opacity:0}}
      .pg-p.win{animation:pgWin 1s ease infinite}
      @keyframes pgWin{50%{filter:brightness(1.4) drop-shadow(0 0 10px #ffd166);transform:scale(1.12)}}
      @media (max-width:520px){.pg-sb{gap:6px}.pg-sb .score{min-width:0;flex:1;padding:6px 8px}.pg-sb .score b{font-size:20px}.pg-tb .lbl{display:none}}
    ` }));
    const seg = U.seg([['xoch', 'Xoch'], ['kichik', 'Kichik']], kind, v => { kind = v; reset(); });
    const lbl = (i, t) => [i, U.el('span', { class: 'lbl', text: ' ' + t })];
    root.append(U.el('div', { class: 'toolbar pg-tb' }, [seg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: undo }, lbl(U.icon('lu:undo-2'), 'Bekor')),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, lbl(U.icon('lu:refresh-cw'), 'Qaytadan'))]));
    const sb = U.scoreboard(); sb.classList.add('pg-sb'); root.append(sb);
    ctx.every(() => { if (moves > 0 && !over) { secs++; drawScore(); } }, 1000);
    const board = U.el('div', { class: 'pg' });
    root.append(board, U.el('div', { class: 'hint-text', text: 'Shpilkani tanlang, so\'ng yashil teshikni bosing' }));
    const DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]];
    let cells = [];

    function reset() {
      const B = BOARDS[kind]; N = B.N; valid = (r, c) => r >= 0 && r < N && c >= 0 && c < N && B.valid(r, c);
      empty = B.empty || U.pick(B.empties);
      peg = Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => valid(r, c) && !(r === empty[0] && c === empty[1])));
      sel = null; hist = []; over = false; moves = 0; secs = 0; gid++;
      const avail = Math.min((root.clientWidth || innerWidth - 30), 520);
      const cs = Math.min(N < 5 ? 76 : 60, Math.floor(avail / (N + 0.9)));
      board.style.setProperty('--cs', cs + 'px');
      board.style.gridTemplateColumns = `repeat(${N},var(--cs))`;
      board.innerHTML = ''; cells = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const el = U.el('div', { class: valid(r, c) ? 'pg-c' : '', style: valid(r, c) ? '' : 'width:var(--cs);height:var(--cs)', onclick: () => click(r, c) });
        cells.push(el); board.append(el);
      }
      draw(); ctx.status('Shpilkani tanlang');
    }
    function targets(r, c) {
      const out = [];
      if (!peg[r][c]) return out;
      for (const [dr, dc] of DIRS) {
        const mr = r + dr, mc = c + dc, tr = r + 2 * dr, tc = c + 2 * dc;
        if (valid(tr, tc) && peg[mr][mc] && !peg[tr][tc]) out.push([tr, tc]);
      }
      return out;
    }
    function anyMove() { for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (valid(r, c) && targets(r, c).length) return true; return false; }
    const count = () => peg.flat().filter(Boolean).length;
    function draw(land) {
      const tg = sel ? targets(sel[0], sel[1]) : [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        if (!valid(r, c)) continue;
        const el = cells[r * N + c];
        const isSel = sel && sel[0] === r && sel[1] === c;
        el.className = 'pg-c' + (tg.some(([a, b]) => a === r && b === c) ? ' t' : '');
        el.querySelectorAll('.pg-h,.pg-p').forEach(x => x.remove());
        if (peg[r][c]) {
          const can = targets(r, c).length > 0;
          el.append(U.el('div', { class: 'pg-p' + (isSel ? ' sel' : can && !over ? ' mv' : ' dim') + (land && land[0] === r && land[1] === c ? ' land' : '') }));
        } else el.append(U.el('div', { class: 'pg-h' }));
      }
      drawScore();
    }
    function drawScore() {
      const b = U.best('peg-' + (kind === 'kichik' ? 'k4' : kind));
      sb.set([
        { label: 'Qolgan', value: count(), cls: 'p3' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:footprints'), ' Yurish']), value: moves },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? b : '–', cls: 'best' },
      ]);
    }
    function click(r, c) {
      if (over || !valid(r, c)) return;
      if (peg[r][c]) {
        if (sel && sel[0] === r && sel[1] === c) sel = null;
        else if (!targets(r, c).length) { ctx.sound('error'); sel = null; }
        else { sel = [r, c]; ctx.sound('click'); }
        draw(); return;
      }
      if (!sel) return;
      const t = targets(sel[0], sel[1]).find(([a, b]) => a === r && b === c);
      if (!t) { sel = null; ctx.sound('error'); draw(); return; }
      hist.push(peg.map(row => row.slice()));
      const [sr, sc] = sel, mr = (sr + r) / 2, mc = (sc + c) / 2;
      peg[sr][sc] = false; peg[mr][mc] = false; peg[r][c] = true; moves++;
      ctx.sound('capture');
      sel = targets(r, c).length ? [r, c] : null;
      draw([r, c]);
      const gone = U.el('div', { class: 'pg-gone' }); cells[mr * N + mc].append(gone); setTimeout(() => gone.remove(), 420);
      checkEnd();
    }
    function checkEnd() {
      if (anyMove()) { ctx.status(`Qolgan shpilkalar: ${count()}` + (sel ? ' · shu shpilka yana sakray oladi' : '')); return; }
      over = true; sel = null; draw();
      const n = count(), old = U.best('peg-' + (kind === 'kichik' ? 'k4' : kind)), b = U.best('peg-' + (kind === 'kichik' ? 'k4' : kind), n, false);
      if (n === 1) {
        const [cr, cc] = empty;
        cells.forEach(el => { const p = el.querySelector('.pg-p'); if (p) p.classList.add('win'); });
        ctx.win((peg[cr][cc] ? (kind === 'xoch' ? 'Mukammal! Oxirgi shpilka markazda!' : 'Mukammal! Oxirgi shpilka boshidagi teshikda!') : 'Ajoyib! Faqat 1 ta shpilka qoldi') + ` · ${moves} yurish, ${U.fmtTime(secs)}`);
      } else if (n <= 3) ctx.done(`Yaxshi natija: ${n} ta shpilka qoldi. 1 tagacha tushira olasizmi? «Bekor» bilan qaytib ko'ring`, 'lu:flag');
      else ctx.lose(`Yurish qolmadi — ${n} ta shpilka qoldi. «Bekor» bilan qaytib ko'ring`);
      if (n > 1 && b === n && old !== n && old != null) ctx.toast('Yangi rekord!');
    }
    function undo() {
      if (!hist.length) return;
      peg = hist.pop(); sel = null; over = false; moves--; ctx.sound('move'); draw(); ctx.status(`Bekor qilindi · qolgan shpilkalar: ${count()}`);
    }
    ctx.on(window, 'keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); } });
    reset();
  },
});
