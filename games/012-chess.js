GAMES.register({
  n: 12,
  id: 'chess',
  name: 'Shaxmat',
  cat: 'stol',
  icon: 'gi:chess-knight',
  players: '1–2 kishi',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="chess-bg" cx="55%" cy="25%" r="85%"><stop offset="0" stop-color="#3b2d52"/><stop offset=".6" stop-color="#171a33"/><stop offset="1" stop-color="#0b0d1a"/></radialGradient>
<pattern id="chess-sq" width="45" height="45" patternUnits="userSpaceOnUse"><rect width="45" height="45" fill="#ecd3a6"/><rect width="22.5" height="22.5" fill="#a9713d"/><rect x="22.5" y="22.5" width="22.5" height="22.5" fill="#a9713d"/></pattern>
<linearGradient id="chess-w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffaf0"/><stop offset=".55" stop-color="#efe3c8"/><stop offset="1" stop-color="#a89470"/></linearGradient>
<linearGradient id="chess-b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a5c70"/><stop offset=".5" stop-color="#25262f"/><stop offset="1" stop-color="#0c0c10"/></linearGradient>
<radialGradient id="chess-glow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
<linearGradient id="chess-sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
</defs>
<rect width="320" height="200" fill="url(#chess-bg)"/>
<g transform="translate(160 132) scale(1 .46) rotate(45)">
<rect x="-104" y="-104" width="208" height="208" rx="6" fill="#3a220b" transform="translate(14 14)"/>
<rect x="-100" y="-100" width="200" height="200" rx="5" fill="#6b4220"/>
<rect x="-90" y="-90" width="180" height="180" fill="url(#chess-sq)"/>
</g>
<rect y="120" width="320" height="80" fill="url(#chess-sh)"/>
<ellipse cx="190" cy="86" rx="70" ry="60" fill="url(#chess-glow)"/>
<g transform="translate(122 132)">
<ellipse cx="4" cy="2" rx="26" ry="8" fill="#000" opacity=".45"/>
<ellipse cy="-2" rx="21" ry="7" fill="url(#chess-b)"/>
<path d="M-18 -4L18 -4L14 -12Q17 -34 8 -48Q1 -62 -9 -63L-11 -71L-15 -61Q-27 -53 -30 -40Q-28 -33 -19 -35Q-11 -37 -6 -42Q-15 -26 -18 -10Z" fill="url(#chess-b)" stroke="#000" stroke-opacity=".4"/>
<circle cx="-10" cy="-50" r="2.4" fill="#cfd2e6"/>
<path d="M2 -55Q10 -42 10 -18" stroke="#8a8ca4" stroke-width="2" fill="none" opacity=".6"/>
</g>
<g transform="translate(192 120)">
<ellipse cx="8" cy="3" rx="30" ry="9" fill="#000" opacity=".45"/>
<ellipse rx="24" ry="8" fill="url(#chess-w)"/>
<path d="M-17 -3L-10 -50L10 -50L17 -3Z" fill="url(#chess-w)"/>
<ellipse cy="-52" rx="15" ry="5" fill="url(#chess-w)" stroke="#8c7854" stroke-width=".8"/>
<path d="M-12 -56Q-15 -74 0 -76Q15 -74 12 -56Z" fill="url(#chess-w)"/>
<rect x="-2.6" y="-93" width="5.2" height="18" rx="1.5" fill="#ffe6a6"/>
<rect x="-8" y="-87" width="16" height="5.2" rx="1.5" fill="#ffe6a6"/>
<path d="M-6 -48L-3 -6" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round"/>
</g>
<circle cx="192" cy="40" r="22" fill="url(#chess-glow)"/>
</svg>`,
  desc: 'To\'liq qoidali shaxmat: kompyuterga qarshi yoki ikki kishi.',
  rules: 'Klassik shaxmat qoidalari: barcha donalarning yurishlari, rokirovka, «o\'tib ketayotganda urish» (en passant) va piyodaning aylanishi.\nOqlar birinchi yuradi. Shoh shax ostida qolib, undan chiqa olmasa — mat, o\'yin tugaydi.\nYurish imkoni bo\'lmasa-yu shax bo\'lmasa — pat (durang). Uch marta takrorlangan pozitsiya, 50 yurish qoidasi yoki mat uchun dona yetishmasa ham durang.\nPiyoda oxirgi qatorga yetganda farzin, ruh, fil yoki otga aylanadi — tanlash oynasi chiqadi.\nBoshqaruv: donani bosing — bo\'sh nishon kataklar nuqta, urish mumkin bo\'lganlari halqa bilan ko\'rsatiladi; so\'ng nishon katakni bosing.\nOxirgi yurish sariq rangda, shax qizil nur bilan belgilanadi. Urilgan donalar va material ustunligi taxta tepasida va pastida ko\'rinadi.\n«Qaytarish» oxirgi yurishni bekor qiladi (kompyuterga qarshi o\'yinda — ikki yarim yurish). «Taslim» tugmasi bilan o\'yinni yutqazgan deb tugatish mumkin.\nRejimlar: kompyuterga qarshi oq yoki qora bo\'lib (Oson / O\'rta) yoki bitta qurilmada ikki kishi.',
  start(root, ctx) {
    const PN = { k: 'gi:chess-king', q: 'gi:chess-queen', r: 'gi:chess-rook', b: 'gi:chess-bishop', n: 'gi:chess-knight', p: 'gi:chess-pawn' };
    const pcEl = (t, white, cls = 'pc') => U.el('span', { class: cls + ' ' + (white ? 'w' : 'b'), html: U.iconSVG(PN[t]) });
    const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
    const isW = p => p && p === p.toUpperCase();
    const colorOf = p => !p ? null : isW(p) ? 'w' : 'b';
    const N8 = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    const K8 = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
    const RD = [[-1, 0], [1, 0], [0, -1], [0, 1]], BD = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
    const inb = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
    const sqName = i => 'abcdefgh'[i & 7] + (8 - (i >> 3));
    let st, mode = 'w', depth = 2, sel = -1, over = false, busy = false, last = null, hist = [], capW = [], capB = [];
    let sans = [], undo = [], gen = 0, promoPick = null;

    // ---------- UI ----------
    root.classList.add('g-chess');
    root.append(U.el('style', { text: `
.g-chess{--cs:min(10.4vw,56px)}
.g-chess .cmain{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;align-items:flex-start;width:100%}
.g-chess .bcol{display:flex;flex-direction:column;align-items:center;gap:6px}
.g-chess .frame{position:relative;padding:calc(var(--cs)*.16);border-radius:14px;background:linear-gradient(145deg,#8a5a2b,#5b3814);box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,255,255,.28),inset 0 -2px 5px rgba(0,0,0,.45)}
.g-chess .cb{display:grid;grid-template-columns:repeat(8,var(--cs));grid-auto-rows:var(--cs);border-radius:4px;overflow:hidden;box-shadow:0 0 0 2px #3a220b,0 2px 6px rgba(0,0,0,.5)}
.g-chess .sq{position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer}
.g-chess .sq.l{background:linear-gradient(135deg,#f1ddb8,#e4c695)}
.g-chess .sq.d{background:linear-gradient(135deg,#bb8853,#a26d3c)}
.g-chess .sq::before{content:"";position:absolute;inset:0;pointer-events:none}
.g-chess .sq.last::before{background:rgba(255,206,64,.45)}
.g-chess .sq.sel::before{background:rgba(90,209,166,.62)}
.g-chess .sq.chk::before{background:radial-gradient(circle,rgba(255,40,40,1) 0,rgba(235,40,40,.75) 35%,rgba(235,40,40,0) 72%)}
.g-chess .sq.mv:hover::before{background:rgba(90,209,166,.35)}
.g-chess .sq.mv::after{content:"";position:absolute;z-index:2;width:30%;height:30%;border-radius:50%;background:rgba(24,70,48,.42);pointer-events:none}
.g-chess .sq.mv.cap::after{width:auto;height:auto;inset:5%;background:none;border:calc(var(--cs)*.075) solid rgba(24,70,48,.5)}
.g-chess .pc{position:relative;z-index:1;width:100%;height:100%;display:flex;align-items:center;justify-content:center;pointer-events:none}
.g-chess .pc svg{width:84%;height:84%;overflow:visible}
.g-chess .pc.w svg path{fill:url(#chess-gw)}
.g-chess .pc.b svg path{fill:url(#chess-gb)}
.g-chess .pc.w svg{filter:drop-shadow(1px 0 0 #2b1c0e) drop-shadow(-1px 0 0 #2b1c0e) drop-shadow(0 1px 0 #2b1c0e) drop-shadow(0 -1px 0 #2b1c0e) drop-shadow(0 4px 3px rgba(0,0,0,.45))}
.g-chess .pc.b svg{filter:drop-shadow(1px 0 0 rgba(255,236,200,.55)) drop-shadow(-1px 0 0 rgba(255,236,200,.55)) drop-shadow(0 -1px 0 rgba(255,236,200,.7)) drop-shadow(0 4px 3px rgba(0,0,0,.55))}
.g-chess .sq.own:hover .pc{transform:translateY(-2px);transition:transform .12s}
.g-chess .co{position:absolute;z-index:1;font-size:calc(var(--cs)*.2);font-weight:800;line-height:1;pointer-events:none}
.g-chess .co.r{left:3px;top:3px}.g-chess .co.f{right:3px;bottom:2px}
.g-chess .sq.l .co{color:#a26d3c}.g-chess .sq.d .co{color:#f1ddb8}
.g-chess .tray{display:flex;align-items:center;gap:6px;min-height:28px;width:100%;padding:0 4px;font-size:13px;color:var(--muted);font-weight:600}
.g-chess .tray .gl{display:flex;align-items:center}
.g-chess .tray .gl .pc{width:20px;height:22px;margin-right:-5px}
.g-chess .tray .gl .pc svg{width:100%;height:100%}
.g-chess .tray .adv{margin-left:8px;color:var(--good)}
.g-chess .tray .who{margin-right:auto;display:flex;align-items:center;gap:6px}
.g-chess .tray .who i{width:10px;height:10px;border-radius:50%}
.g-chess .tray .who .icon{color:var(--muted)}
.g-chess .side{display:flex;flex-direction:column;gap:8px;width:min(100%,230px)}
.g-chess .side h4{margin:0;font-size:13px;color:var(--muted);font-weight:700;letter-spacing:.02em}
.g-chess .log{max-height:calc(var(--cs)*8 - 10px);min-height:120px;max-width:none;font-variant-numeric:tabular-nums}
.g-chess .log .mr{display:grid;grid-template-columns:30px 1fr 1fr;gap:4px;padding:3px 0}
.g-chess .log .mr span{color:var(--text);font-weight:600;display:flex;align-items:center;gap:1px}
.g-chess .log .mr span .icon{width:15px;height:15px;color:#e8dcc0}
.g-chess .log .mr span.cur .icon{color:var(--accent)}
.g-chess .promo .pc svg{width:78%;height:78%}
.g-chess .seg .icon,.g-chess .btn .icon{width:16px;height:16px}
.g-chess .ic-w{color:#f3ead4}.g-chess .ic-b{color:#8d93b8}
.g-chess .log .mr span.cur{color:var(--accent)}
.g-chess .log .mr em{font-style:normal;color:var(--dim)}
.g-chess .promo{position:absolute;inset:0;z-index:6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;border-radius:14px;background:rgba(8,10,22,.72);backdrop-filter:blur(3px);animation:fadeIn .2s ease both}
.g-chess .promo b{font-size:17px}
.g-chess .promo .opts{display:flex;gap:8px}
.g-chess .promo button{width:calc(var(--cs)*1.15);height:calc(var(--cs)*1.15);border-radius:14px;border:2px solid var(--line2);background:linear-gradient(180deg,#f1ddb8,#d8b47f);cursor:pointer;padding:0;transition:transform .12s,border-color .12s}
.g-chess .promo button:hover{transform:translateY(-3px);border-color:var(--accent)}
@media (max-width:640px){.g-chess .side{width:100%}.g-chess .log{min-height:0;max-height:110px}}
` }));

    const modeSeg = U.seg([['w', [U.icon('gi:chess-king', { cls: 'ic-w' }), ' Oq bilan']], ['b', [U.icon('gi:chess-king', { cls: 'ic-b' }), ' Qora bilan']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], mode, v => { mode = v; lvlSeg.style.display = v === 'pvp' ? 'none' : ''; reset(); });
    const lvlSeg = U.seg([['2', [U.icon('lu:signal-low'), ' Oson']], ['3', [U.icon('lu:signal-medium'), ' O\'rta']]], '2', v => { depth = +v; });
    const undoBtn = U.el('button', { class: 'btn sm', onclick: () => doUndo() }, [U.icon('lu:undo-2'), ' Qaytarish']);
    const resignBtn = U.el('button', { class: 'btn sm', onclick: () => resign() }, [U.icon('lu:flag'), ' Taslim']);
    root.append(U.el('div', { class: 'toolbar' }, [modeSeg, lvlSeg, undoBtn, resignBtn, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]));
    root.append(U.el('div', { style: 'position:absolute;width:0;height:0;overflow:hidden', html: '<svg width="0" height="0"><defs><linearGradient id="chess-gw" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset=".55" stop-color="#efe4c9"/><stop offset="1" stop-color="#c3ad84"/></linearGradient><linearGradient id="chess-gb" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#62667c"/><stop offset=".5" stop-color="#2a2c37"/><stop offset="1" stop-color="#0d0e13"/></linearGradient></defs></svg>' }));
    const sb = U.scoreboard();
    root.append(sb);
    const trayTop = U.el('div', { class: 'tray' }), trayBot = U.el('div', { class: 'tray' });
    const boardEl = U.el('div', { class: 'cb' });
    const frame = U.el('div', { class: 'frame' }, [boardEl]);
    const logEl = U.el('div', { class: 'log' });
    root.append(U.el('div', { class: 'cmain' }, [
      U.el('div', { class: 'bcol' }, [trayTop, frame, trayBot]),
      U.el('div', { class: 'side' }, [U.el('h4', { text: 'Yurishlar' }), logEl]),
    ]));

    function attacked(b, sq, byWhite) {
      const r = sq >> 3, c = sq & 7;
      const own = p => p && isW(p) === byWhite;
      // pawns
      const pr = byWhite ? r + 1 : r - 1;
      for (const dc of [-1, 1]) if (inb(pr, c + dc)) { const p = b[pr * 8 + c + dc]; if (own(p) && p.toLowerCase() === 'p') return true; }
      for (const [dr, dc] of N8) if (inb(r + dr, c + dc)) { const p = b[(r + dr) * 8 + c + dc]; if (own(p) && p.toLowerCase() === 'n') return true; }
      for (const [dr, dc] of K8) if (inb(r + dr, c + dc)) { const p = b[(r + dr) * 8 + c + dc]; if (own(p) && p.toLowerCase() === 'k') return true; }
      for (const [dirs, kinds] of [[RD, 'rq'], [BD, 'bq']]) for (const [dr, dc] of dirs) {
        let rr = r + dr, cc = c + dc;
        while (inb(rr, cc)) { const p = b[rr * 8 + cc]; if (p) { if (own(p) && kinds.includes(p.toLowerCase())) return true; break; } rr += dr; cc += dc; }
      }
      return false;
    }
    const kingSq = (b, w) => b.indexOf(w ? 'K' : 'k');
    const inCheck = (s, side) => attacked(s.b, kingSq(s.b, side === 'w'), side !== 'w');
    function pseudo(s) {
      const b = s.b, w = s.turn === 'w', out = [];
      const add = (f, t, extra) => out.push(Object.assign({ from: f, to: t, cap: b[t] }, extra));
      for (let i = 0; i < 64; i++) {
        const p = b[i]; if (!p || isW(p) !== w) continue;
        const r = i >> 3, c = i & 7, k = p.toLowerCase();
        if (k === 'p') {
          const d = w ? -1 : 1, start = w ? 6 : 1, promoR = w ? 0 : 7;
          const r1 = r + d;
          if (inb(r1, c) && !b[r1 * 8 + c]) {
            add(i, r1 * 8 + c, r1 === promoR ? { promo: true } : {});
            if (r === start && !b[(r + 2 * d) * 8 + c]) add(i, (r + 2 * d) * 8 + c, { dbl: true });
          }
          for (const dc of [-1, 1]) {
            if (!inb(r1, c + dc)) continue;
            const t = r1 * 8 + c + dc;
            if (b[t] && isW(b[t]) !== w) add(i, t, r1 === promoR ? { promo: true } : {});
            else if (t === s.ep) out.push({ from: i, to: t, cap: w ? 'p' : 'P', ep: true });
          }
        } else if (k === 'n' || k === 'k') {
          for (const [dr, dc] of (k === 'n' ? N8 : K8)) {
            const rr = r + dr, cc = c + dc; if (!inb(rr, cc)) continue;
            const t = rr * 8 + cc; if (!b[t] || isW(b[t]) !== w) add(i, t);
          }
          if (k === 'k') {
            const home = w ? 60 : 4, R = w ? 'R' : 'r', enemyW = !w;
            if (i === home && !attacked(b, home, enemyW)) {
              if (s.castle[w ? 'K' : 'k'] && b[home + 3] === R && !b[home + 1] && !b[home + 2] && !attacked(b, home + 1, enemyW) && !attacked(b, home + 2, enemyW)) add(i, home + 2, { castle: 'K' });
              if (s.castle[w ? 'Q' : 'q'] && b[home - 4] === R && !b[home - 1] && !b[home - 2] && !b[home - 3] && !attacked(b, home - 1, enemyW) && !attacked(b, home - 2, enemyW)) add(i, home - 2, { castle: 'Q' });
            }
          }
        } else {
          const dirs = k === 'r' ? RD : k === 'b' ? BD : RD.concat(BD);
          for (const [dr, dc] of dirs) {
            let rr = r + dr, cc = c + dc;
            while (inb(rr, cc)) { const t = rr * 8 + cc; if (b[t]) { if (isW(b[t]) !== w) add(i, t); break; } add(i, t); rr += dr; cc += dc; }
          }
        }
      }
      return out;
    }
    function make(s, m) {
      const b = s.b.slice(), p = b[m.from], w = isW(p);
      b[m.to] = m.promo ? (w ? (m.pt || 'q').toUpperCase() : (m.pt || 'q')) : p; b[m.from] = '';
      if (m.ep) b[m.to + (w ? 8 : -8)] = '';
      if (m.castle === 'K') { b[m.to - 1] = b[m.to + 1]; b[m.to + 1] = ''; }
      if (m.castle === 'Q') { b[m.to + 1] = b[m.to - 2]; b[m.to - 2] = ''; }
      const cs = Object.assign({}, s.castle);
      if (p === 'K') cs.K = cs.Q = false; if (p === 'k') cs.k = cs.q = false;
      for (const sq of [m.from, m.to]) { if (sq === 63) cs.K = false; if (sq === 56) cs.Q = false; if (sq === 7) cs.k = false; if (sq === 0) cs.q = false; }
      return { b, turn: w ? 'b' : 'w', castle: cs, ep: m.dbl ? (m.from + m.to) / 2 : -1, half: (p.toLowerCase() === 'p' || m.cap) ? 0 : s.half + 1 };
    }
    function legal(s) { return pseudo(s).filter(m => { const n = make(s, m); return !attacked(n.b, kingSq(n.b, s.turn === 'w'), s.turn !== 'w'); }); }
    const posKey = s => s.b.map(x => x || '.').join('') + s.turn + (s.castle.K ? 'K' : '') + (s.castle.Q ? 'Q' : '') + (s.castle.k ? 'k' : '') + (s.castle.q ? 'q' : '') + s.ep;
    function insufficient(b) {
      const ps = b.filter(x => x && x.toLowerCase() !== 'k');
      if (!ps.length) return true;
      return ps.length === 1 && 'nb'.includes(ps[0].toLowerCase());
    }
    function evaluate(b) { // white's perspective
      let v = 0;
      for (let i = 0; i < 64; i++) {
        const p = b[i]; if (!p) continue;
        const k = p.toLowerCase(), w = isW(p), r = i >> 3, c = i & 7;
        let x = VAL[k];
        const center = 3.5 - Math.max(Math.abs(r - 3.5), Math.abs(c - 3.5));
        if (k === 'n' || k === 'b') x += center * 8;
        else if (k === 'p') { x += (w ? 6 - r : r - 1) * 6; if (c >= 2 && c <= 5) x += center * 4; }
        else if (k === 'q') x += center * 2;
        else if (k === 'k') x += (w ? r === 7 : r === 0) ? 10 : -10;
        v += w ? x : -x;
      }
      return v;
    }
    const MATE = 100000;
    const order = ms => ms.sort((a, z) => (z.cap ? VAL[z.cap.toLowerCase()] * 10 - 1 : 0) + (z.promo ? 800 : 0) - ((a.cap ? VAL[a.cap.toLowerCase()] * 10 - 1 : 0) + (a.promo ? 800 : 0)));
    function quiesce(s, alpha, beta, qd) {
      const stand = (s.turn === 'w' ? 1 : -1) * evaluate(s.b);
      if (stand >= beta) return beta; if (stand > alpha) alpha = stand;
      if (qd === 0) return alpha;
      for (const m of order(pseudo(s).filter(x => x.cap))) {
        const n = make(s, m);
        if (attacked(n.b, kingSq(n.b, s.turn === 'w'), s.turn !== 'w')) continue;
        const v = -quiesce(n, -beta, -alpha, qd - 1);
        if (v >= beta) return beta; if (v > alpha) alpha = v;
      }
      return alpha;
    }
    function negamax(s, d, alpha, beta, ply) {
      if (d === 0) return quiesce(s, alpha, beta, 4);
      let any = false, best = -Infinity;
      for (const m of order(pseudo(s))) {
        const n = make(s, m);
        if (attacked(n.b, kingSq(n.b, s.turn === 'w'), s.turn !== 'w')) continue;
        any = true;
        const v = -negamax(n, d - 1, -beta, -alpha, ply + 1);
        if (v > best) best = v; if (v > alpha) alpha = v; if (alpha >= beta) break;
      }
      if (!any) return inCheck(s, s.turn) ? -MATE + ply : 0;
      return best;
    }
    function aiPick() {
      const ms = order(legal(st));
      let best = -Infinity; const scored = [];
      for (const m of ms) {
        const n = make(st, m);
        const a = best - 12;
        let v = -negamax(n, depth - 1, -Infinity, -a, 1);
        if (hist.includes(posKey(n))) v -= 25; // avoid repetition
        scored.push([v, m]);
        if (v > best) best = v;
      }
      const good = scored.filter(([v]) => v >= best - 12).map(x => x[1]);
      return U.pick(good.length ? good : ms);
    }


    function san(s, m) {
      const p = s.b[m.from], k = p.toLowerCase();
      let t;
      if (m.castle) t = m.castle === 'K' ? 'O-O' : 'O-O-O';
      else if (k === 'p') t = (m.cap ? 'abcdefgh'[m.from & 7] + '×' : '') + sqName(m.to) + (m.promo ? '={' + (m.pt || 'q') + '}' : '');
      else {
        const amb = legal(s).filter(x => x.from !== m.from && x.to === m.to && s.b[x.from] === p);
        let d = '';
        if (amb.length) {
          if (!amb.some(x => (x.from & 7) === (m.from & 7))) d = 'abcdefgh'[m.from & 7];
          else if (!amb.some(x => (x.from >> 3) === (m.from >> 3))) d = String(8 - (m.from >> 3));
          else d = sqName(m.from);
        }
        t = '{' + k + '}' + d + (m.cap ? '×' : '') + sqName(m.to);
      }
      const n = make(s, m);
      if (inCheck(n, n.turn)) t += legal(n).length ? '+' : '#';
      return t;
    }
    function reset() {
      const back = 'rnbqkbnr';
      const b = Array(64).fill('');
      for (let c = 0; c < 8; c++) { b[c] = back[c]; b[8 + c] = 'p'; b[48 + c] = 'P'; b[56 + c] = back[c].toUpperCase(); }
      st = { b, turn: 'w', castle: { K: true, Q: true, k: true, q: true }, ep: -1, half: 0 };
      sel = -1; over = false; busy = false; last = null; hist = [posKey(st)]; capW = []; capB = []; sans = []; undo = []; gen++;
      closePromo();
      render(); status(); maybeAI();
    }
    const aiColor = () => mode === 'w' ? 'b' : mode === 'b' ? 'w' : null;
    const nm = c => c === 'w' ? 'Oqlar' : 'Qoralar';
    function status() {
      const ms = legal(st), chk = inCheck(st, st.turn);
      const ai = aiColor();
      if (!ms.length) {
        over = true;
        if (chk) {
          const winner = st.turn === 'w' ? 'b' : 'w';
          if (!ai) ctx.win('Mat! ' + nm(winner) + ' yutdi!');
          else if (winner === ai) ctx.lose('Mat! Kompyuter yutdi. Yana urinib ko\'ring!');
          else ctx.win('Mat! Siz yutdingiz!');
        } else ctx.draw('Pat — durang!');
      } else if (st.half >= 100) { over = true; ctx.draw('Durang! (50 yurish qoidasi)'); }
      else if (insufficient(st.b)) { over = true; ctx.draw('Durang! Mat uchun dona yetarli emas'); }
      else if (hist.filter(k => k === hist[hist.length - 1]).length >= 3) { over = true; ctx.draw('Durang! Pozitsiya uch marta takrorlandi'); }
      else {
        const ch = chk ? 'Shax! ' : '';
        if (ai === st.turn) ctx.status(ch + 'Kompyuter o\'ylayapti…');
        else ctx.status(ch + (ai ? 'Sizning navbatingiz' : 'Navbat: ' + nm(st.turn)));
      }
      drawScore();
    }
    function material(arr) { return arr.reduce((x, p) => x + VAL[p.toLowerCase()], 0) / 100; }
    function drawScore() {
      const ai = aiColor();
      const dW = material(capB) - material(capW); // white captured black pieces (capB)
      const lbl = c => ai ? (c === ai ? 'Kompyuter' : 'Siz') + (c === 'w' ? ' · oq' : ' · qora') : nm(c);
      const fmt = d => d > 0 ? '+' + d : d < 0 ? String(d) : '0';
      sb.set([
        { label: lbl('w'), value: fmt(dW), cls: 'p1', active: !over && st.turn === 'w' },
        { label: 'Yurish', value: Math.floor(sans.length / 2) + 1 },
        { label: lbl('b'), value: fmt(-dW), cls: 'p2', active: !over && st.turn === 'b' },
      ]);
      undoBtn.disabled = !undo.length || busy; resignBtn.disabled = over || busy;
    }
    function doMove(m, byAI) {
      undo.push({ st, last, capW: capW.slice(), capB: capB.slice(), hl: hist.length, sl: sans.length });
      const text = san(st, m);
      if (m.cap) (isW(m.cap) ? capW : capB).push(m.cap);
      st = make(st, m); last = m; sel = -1; hist.push(posKey(st)); sans.push(text);
      ctx.sound(text.endsWith('+') || text.endsWith('#') ? 'pop' : m.cap ? 'capture' : byAI ? 'move' : 'place');
      render(m); status(); maybeAI();
    }
    function doUndo() {
      if (busy || !undo.length || promoPick) return;
      let n = aiColor() ? 2 : 1;
      while (n-- > 0 && undo.length) {
        const u = undo.pop();
        st = u.st; last = u.last; capW = u.capW; capB = u.capB; hist.length = u.hl; sans.length = u.sl;
        if (aiColor() && st.turn !== aiColor()) break;
      }
      over = false; sel = -1; gen++; ctx.sound('click');
      render(); status(); maybeAI();
    }
    function maybeAI() {
      if (over || aiColor() !== st.turn) return;
      busy = true; drawScore();
      const g0 = gen;
      ctx.after(() => { if (g0 !== gen) return; const m = aiPick(); busy = false; doMove(m, true); }, 420);
    }
    function closePromo() { if (promoPick) { promoPick.remove(); promoPick = null; } }
    function askPromo(m) {
      const w = st.turn === 'w';
      promoPick = U.el('div', { class: 'promo' }, [U.el('b', { text: 'Piyoda nimaga aylansin?' }),
        U.el('div', { class: 'opts' }, ['q', 'r', 'b', 'n'].map(t => U.el('button', { 'aria-label': t, onclick: e => { e.stopPropagation(); closePromo(); doMove(Object.assign({}, m, { pt: t })); } },
          [pcEl(t, w)])))]);
      frame.append(promoPick);
    }
    function click(i) {
      if (over || busy || promoPick || aiColor() === st.turn) return;
      const p = st.b[i];
      if (sel >= 0) {
        const m = legal(st).find(x => x.from === sel && x.to === i);
        if (m) return m.promo ? askPromo(m) : doMove(m);
      }
      if (p && colorOf(p) === st.turn && legal(st).some(x => x.from === i)) { sel = i === sel ? -1 : i; ctx.sound('click'); }
      else { if (sel >= 0 && p == null) ctx.sound('error'); sel = -1; }
      render();
    }
    const fig = t => t.split(/(\{[kqrbnp]\})/).filter(Boolean).map(x => x[0] === '{' ? U.icon(PN[x[1]]) : x);
    function resign() {
      if (over || busy || promoPick) return;
      const loser = aiColor() ? (aiColor() === 'w' ? 'b' : 'w') : st.turn;
      over = true; sel = -1; render(); drawScore();
      if (aiColor()) ctx.lose('Siz taslim bo\'ldingiz. Kompyuter yutdi.');
      else ctx.win(nm(loser) + ' taslim bo\'ldi — ' + nm(loser === 'w' ? 'b' : 'w') + ' yutdi!');
    }
    function tray(el, capturedBy, color) {
      // capturedBy: list of opponent pieces taken by `color`
      const sorted = capturedBy.slice().sort((a, z) => VAL[z.toLowerCase()] - VAL[a.toLowerCase()]);
      const mine = color === 'w' ? material(capB) - material(capW) : material(capW) - material(capB);
      const ai = aiColor();
      el.innerHTML = '';
      el.append(U.el('span', { class: 'who' }, [U.el('i', { style: `background:var(--${color === 'w' ? 'p1' : 'p2'})` }), U.icon(ai && color === ai ? 'lu:cpu' : 'lu:user'), ai ? (color === ai ? 'Kompyuter' : 'Siz') : nm(color)]),
        U.el('span', { class: 'gl' }, sorted.map(p => pcEl(p.toLowerCase(), color !== 'w'))),
        mine > 0 ? U.el('span', { class: 'adv', text: '+' + mine }) : '');
    }
    function render(anim) {
      boardEl.innerHTML = '';
      const flip = mode === 'b';
      const targets = sel >= 0 ? legal(st).filter(m => m.from === sel) : [];
      const chkSq = inCheck(st, st.turn) ? kingSq(st.b, st.turn === 'w') : -1;
      const myTurn = !over && !busy && aiColor() !== st.turn;
      const cells = [];
      for (let k = 0; k < 64; k++) {
        const i = flip ? 63 - k : k, r = i >> 3, c = i & 7, p = st.b[i];
        const tg = targets.find(m => m.to === i);
        let cls = 'sq ' + ((r + c) % 2 ? 'd' : 'l');
        if (last && (i === last.from || i === last.to)) cls += ' last';
        if (i === sel) cls += ' sel';
        if (i === chkSq) cls += ' chk';
        if (tg) cls += ' mv' + (tg.cap ? ' cap' : '');
        if (myTurn && p && colorOf(p) === st.turn) cls += ' own';
        const cell = U.el('div', { class: cls, onclick: () => click(i), 'aria-label': sqName(i) });
        if (p) cell.append(pcEl(p.toLowerCase(), isW(p)));
        if (k % 8 === 0) cell.append(U.el('span', { class: 'co r', text: 8 - r }));
        if (k >= 56) cell.append(U.el('span', { class: 'co f', text: 'abcdefgh'[c] }));
        boardEl.append(cell); cells[i] = cell;
      }
      // slide the moved piece (and the castling rook) from its origin
      if (anim) {
        const slide = (from, to) => {
          const pc = cells[to] && cells[to].querySelector('.pc'); if (!pc || !pc.animate) return;
          const d = i => flip ? 63 - i : i;
          const dc = (d(from) & 7) - (d(to) & 7), dr = (d(from) >> 3) - (d(to) >> 3);
          pc.animate([{ transform: `translate(${dc * 100}%,${dr * 100}%) scale(1.08)`, zIndex: 5 }, { transform: 'none', zIndex: 5 }], { duration: 240, easing: 'cubic-bezier(.2,.8,.2,1)' });
        };
        slide(anim.from, anim.to);
        if (anim.castle === 'K') slide(anim.to + 1, anim.to - 1);
        if (anim.castle === 'Q') slide(anim.to - 2, anim.to + 1);
      }
      const topColor = flip ? 'w' : 'b', botColor = flip ? 'b' : 'w';
      tray(trayTop, topColor === 'w' ? capB : capW, topColor);
      tray(trayBot, botColor === 'w' ? capB : capW, botColor);
      // move list
      logEl.innerHTML = '';
      if (!sans.length) logEl.append(U.el('div', { class: 'hint-text', text: 'Hali yurish qilinmadi' }));
      for (let j = 0; j < sans.length; j += 2) {
        logEl.append(U.el('div', { class: 'mr' }, [U.el('em', { text: (j / 2 + 1) + '.' }),
          U.el('span', { class: j === sans.length - 1 ? 'cur' : '' }, fig(sans[j])),
          U.el('span', { class: j + 1 === sans.length - 1 ? 'cur' : '' }, fig(sans[j + 1] || ''))]));
      }
      logEl.scrollTop = logEl.scrollHeight;
    }
    reset();
  },
});
