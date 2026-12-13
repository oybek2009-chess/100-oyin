GAMES.register({
  n: 11,
  id: 'fox-geese',
  name: 'Tulki va g\'ozlar',
  cat: 'stol',
  icon: 'gi:fox-head',
  players: '1–2 kishi',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="fox-geese-bg" cx="50%" cy="55%" r="75%"><stop offset="0" stop-color="#2f5a3c"/><stop offset=".7" stop-color="#16301f"/><stop offset="1" stop-color="#0a1510"/></radialGradient>
<linearGradient id="fox-geese-w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d9a8"/><stop offset="1" stop-color="#cfa66b"/></linearGradient>
<radialGradient id="fox-geese-g" cx="35%" cy="30%"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#eceff5"/><stop offset="1" stop-color="#aeb4c6"/></radialGradient>
<radialGradient id="fox-geese-f" cx="40%" cy="35%"><stop offset="0" stop-color="#ffb066"/><stop offset=".6" stop-color="#ee7424"/><stop offset="1" stop-color="#a5430c"/></radialGradient>
<radialGradient id="fox-geese-glow"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".5"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
<g id="fox-geese-goose"><ellipse cx="2" cy="4" rx="13" ry="12" fill="#000" opacity=".35"/><circle r="12" fill="url(#fox-geese-g)"/><circle cx="-4" cy="-3" r="1.7" fill="#1b1d26"/><circle cx="4" cy="-3" r="1.7" fill="#1b1d26"/><path d="M-4 1Q0 -1 4 1L0 7Z" fill="#ff9d2e"/></g>
</defs>
<rect width="320" height="200" fill="url(#fox-geese-bg)"/>
<g transform="translate(160 100)">
<path d="M-34 -96H34V-34H96V34H34V96H-34V34H-96V-34H-34Z" fill="#000" opacity=".35" transform="translate(5 7)"/>
<path d="M-34 -96H34V-34H96V34H34V96H-34V34H-96V-34H-34Z" fill="url(#fox-geese-w)" stroke="#5b3814" stroke-width="3"/>
<g stroke="#7a4a1e" stroke-width="2.2" stroke-linecap="round" fill="none">
<path d="M-22 -66V66M0 -66V66M22 -66V66M-66 -22H66M-66 0H66M-66 22H66M-22 -66H22M-22 -44H22M-22 44H22M-22 66H22M-66 -22V22M-44 -22V22M44 -22V22M66 -22V22"/>
</g>
<circle r="44" fill="url(#fox-geese-glow)"/>
</g>
<use href="#fox-geese-goose" x="138" y="34"/><use href="#fox-geese-goose" x="160" y="34"/><use href="#fox-geese-goose" x="182" y="34"/><use href="#fox-geese-goose" x="138" y="56"/><use href="#fox-geese-goose" x="182" y="56"/><use href="#fox-geese-goose" x="94" y="78"/><use href="#fox-geese-goose" x="116" y="78"/><use href="#fox-geese-goose" x="160" y="78"/><use href="#fox-geese-goose" x="204" y="78"/><use href="#fox-geese-goose" x="226" y="78"/><use href="#fox-geese-goose" x="138" y="100"/><use href="#fox-geese-goose" x="182" y="100"/><use href="#fox-geese-goose" x="204" y="122"/>
<g transform="translate(160 100) scale(.82)">
<ellipse cx="3" cy="14" rx="22" ry="7" fill="#000" opacity=".4"/>
<path d="M-17 -6L-22 -30L-5 -16Z" fill="#c85a14"/><path d="M17 -6L22 -30L5 -16Z" fill="#c85a14"/>
<path d="M-15 -10L-18 -24L-8 -15Z" fill="#3b1a08"/><path d="M15 -10L18 -24L8 -15Z" fill="#3b1a08"/>
<path d="M-20 -8Q-20 -20 0 -20Q20 -20 20 -8Q18 6 0 16Q-18 6 -20 -8Z" fill="url(#fox-geese-f)"/>
<path d="M-14 0Q-8 4 0 4Q8 4 14 0Q8 12 0 15Q-8 12 -14 0Z" fill="#fff4e6"/>
<circle cx="-7" cy="-5" r="2.3" fill="#1d1208"/><circle cx="7" cy="-5" r="2.3" fill="#1d1208"/>
<circle cx="-6.3" cy="-5.8" r=".8" fill="#fff"/><circle cx="7.7" cy="-5.8" r=".8" fill="#fff"/>
<ellipse cy="9" rx="3" ry="2.2" fill="#1d1208"/>
</g>
</svg>`,
  desc: 'Bitta tulki 13 ta g\'ozga qarshi: tutib oling yoki qochib qoling.',
  rules: 'Xoch shaklidagi taxtada 1 ta tulki va 13 ta g\'oz. G\'ozlar birinchi yuradi.\nG\'ozlar chiziq bo\'ylab bir qadam pastga, chapga yoki o\'ngga yuradi (orqaga — yuqoriga yurolmaydi).\nTulki istalgan tomonga chiziq bo\'ylab bir qadam yuradi yoki qo\'shni g\'ozdan sakrab, orqasidagi bo\'sh nuqtaga tushib, uni yeydi. Sakrashlar ketma-ket davom etishi mumkin (ixtiyoriy).\nG\'ozlar tulkini yurolmaydigan qilib qamasa — g\'ozlar yutadi. Tulki 7 ta g\'ozni yesa yoki g\'ozlar yura olmay qolsa — tulki yutadi.\nFaqat to\'g\'ri chiziqlar bo\'ylab yuriladi (diagonal yo\'q). 50 yurish davomida g\'oz yeyilmasa va g\'ozlar pastga siljimasa — durang.\nBoshqaruv: o\'z donangizni bosing, so\'ng yashil nuqtani. Xavf ostidagi g\'ozlar qizil halqa bilan ko\'rsatiladi.\nTulki ketma-ket sakrayotganda to\'xtash uchun «Yurishni tugatish» tugmasini yoki tulkining o\'zini bosing.\nRejimlar: siz g\'ozlar yoki tulki bo\'lib kompyuterga qarshi, yoki ikki kishi.',
  start(root, ctx) {
    const valid = (r, c) => r >= 0 && r < 7 && c >= 0 && c < 7 && !((r < 2 || r > 4) && (c < 2 || c > 4));
    const ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    const GOAL = 7;
    let idle = 0, capMark = 0, geese, fox, turn, over, mode = 'geese', sel = null, chain = false, captured = 0, busy = false, lastFox = null, lastGoose = null, gen = 0;
    const key = (r, c) => r * 7 + c;
    const aiSide = () => mode === 'geese' ? 'fox' : mode === 'fox' ? 'geese' : null;
    const aiTurn = () => aiSide() === turn;
    const P = 9.5, STEP = (100 - 2 * P) / 6;
    const pos = k => ({ x: P + (k % 7) * STEP, y: P + Math.floor(k / 7) * STEP });

    root.classList.add('g-fox');
    root.append(U.el('style', { text: `
.g-fox .fb{position:relative;width:min(90vw,440px);aspect-ratio:1;border-radius:18px;background:linear-gradient(145deg,#8a5a2b,#5b3814);box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,255,255,.28),inset 0 -3px 6px rgba(0,0,0,.45)}
.g-fox .fb svg{position:absolute;inset:0;width:100%;height:100%}
.g-fox .pt{position:absolute;width:12%;height:12%;transform:translate(-50%,-50%);border-radius:50%;cursor:pointer;z-index:3}
.g-fox .pt.hint::after{content:"";position:absolute;inset:34%;border-radius:50%;background:rgba(90,209,166,.95);box-shadow:0 0 12px rgba(90,209,166,.9);animation:pop .25s var(--ease) both}
.g-fox .pt.hint.jump::after{inset:30%;background:rgba(255,181,71,.95);box-shadow:0 0 14px rgba(255,181,71,.9)}
.g-fox .pt.hint:hover::after{transform:scale(1.25)}
.g-fox .pt.lastf::before{content:"";position:absolute;inset:26%;border-radius:50%;border:2px dashed rgba(255,206,64,.8)}
.g-fox .tk{position:absolute;width:10.6%;height:10.6%;transform:translate(-50%,-50%);border-radius:50%;z-index:2;pointer-events:none;transition:left .3s var(--ease),top .3s var(--ease),opacity .3s,transform .3s var(--ease)}
.g-fox .tk.goose{background:radial-gradient(circle at 35% 30%,#ffffff,#eceff5 55%,#b9bfcf);box-shadow:0 4px 0 #9aa0b3,0 6px 10px rgba(0,0,0,.5),inset 0 2px 3px #fff}
.g-fox .tk.fox{width:12.4%;height:12.4%;background:radial-gradient(circle at 35% 30%,#ffc184,#f07a2a 55%,#a9470f);box-shadow:0 4px 0 #7d3409,0 7px 12px rgba(0,0,0,.55),inset 0 2px 3px rgba(255,255,255,.5);display:grid;place-items:center;font-size:calc(min(90vw,440px)*.075);line-height:1;z-index:4}
.g-fox .tk.goose svg{position:absolute;inset:0;width:100%;height:100%}
.g-fox .tk.fox .icon{width:68%;height:68%;color:#fff3e0;filter:drop-shadow(0 1px 0 #7d3409) drop-shadow(0 2px 2px rgba(0,0,0,.45))}
.g-fox .tk.fox .icon svg{width:100%;height:100%}
.g-fox .seg .icon,.g-fox .btn .icon{width:16px;height:16px}
.g-fox .tk.sel{transform:translate(-50%,-50%) scale(1.12);box-shadow:0 0 0 3px #5ad1a6,0 8px 16px rgba(0,0,0,.55)}
.g-fox .tk.danger{box-shadow:0 0 0 3px rgba(255,107,107,.95),0 4px 0 #9aa0b3,0 6px 10px rgba(0,0,0,.5);animation:pulse 1s ease-in-out infinite}
.g-fox .tk.eaten{opacity:0;transform:translate(-50%,-50%) scale(.3) rotate(60deg)}
.g-fox .tk.trapped{box-shadow:0 0 0 4px rgba(255,107,107,.95),0 7px 12px rgba(0,0,0,.55)}
.g-fox .tk.can{box-shadow:0 0 0 2px rgba(90,209,166,.55),0 4px 0 #9aa0b3,0 6px 10px rgba(0,0,0,.5)}
` }));

    const modeSeg = U.seg([['geese', [U.icon('gi:goose'), ' G\'ozlar']], ['fox', [U.icon('gi:fox-head'), ' Tulki']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], mode, v => { mode = v; reset(); });
    const endBtn = U.el('button', { class: 'btn sm primary', style: 'display:none', onclick: () => { if (chain && !aiTurn()) { ctx.sound('click'); endChain(); } } }, [U.icon('lu:hand'), ' Yurishni tugatish']);
    const sb = U.scoreboard();
    const boardEl = U.el('div', { class: 'fb' });
    const hint = U.el('div', { class: 'hint-text' });
    root.append(U.el('div', { class: 'toolbar' }, [modeSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']), endBtn]), sb, boardEl, hint);

    // static board art: wooden frame + lighter cross-shaped plate with carved lines and holes
    (function buildBoard() {
      const v = x => x.toFixed(2);
      let lines = '', holes = '';
      for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if (valid(r, c)) {
        const a = pos(key(r, c));
        if (valid(r, c + 1)) { const b = pos(key(r, c + 1)); lines += `M${v(a.x)} ${v(a.y)}H${v(b.x)}`; }
        if (valid(r + 1, c)) { const b = pos(key(r + 1, c)); lines += `M${v(a.x)} ${v(a.y)}V${v(b.y)}`; }
        holes += `<circle cx="${v(a.x)}" cy="${v(a.y)}" r="1.5" fill="#5b3814"/><circle cx="${v(a.x)}" cy="${v(a.y) - 0}" r="1.5" fill="none" stroke="rgba(255,255,255,.25)" stroke-width=".3" transform="translate(.2 .3)"/>`;
      }
      const lo = P + 2 * STEP - STEP * .45, hi = P + 4 * STEP + STEP * .45, e0 = P - STEP * .45, e1 = 100 - P + STEP * .45;
      const cross = `M${v(lo)} ${v(e0)}H${v(hi)}V${v(lo)}H${v(e1)}V${v(hi)}H${v(hi)}V${v(e1)}H${v(lo)}V${v(hi)}H${v(e0)}V${v(lo)}H${v(lo)}Z`;
      boardEl.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">
        <defs><linearGradient id="fgw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0d6a6"/><stop offset="1" stop-color="#d7b07a"/></linearGradient>
        <pattern id="fgg" width="6" height="100" patternUnits="userSpaceOnUse"><path d="M1 0Q2 50 1 100M4 0Q3 50 4.5 100" stroke="rgba(120,80,40,.08)" stroke-width=".6" fill="none"/></pattern></defs>
        <path d="${cross}" fill="url(#fgw)" stroke="#4a2c10" stroke-width=".8" stroke-linejoin="round"/>
        <path d="${cross}" fill="url(#fgg)"/>
        <path d="${lines}" stroke="rgba(255,255,255,.35)" stroke-width="1.1" transform="translate(.25 .35)" fill="none" stroke-linecap="round"/>
        <path d="${lines}" stroke="#7a4a1e" stroke-width="1" fill="none" stroke-linecap="round"/>
        ${holes}</svg>`;
    })();
    const ptLayer = U.el('div'), tkLayer = U.el('div');
    boardEl.append(ptLayer, tkLayer);
    const pts = {};
    for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if (valid(r, c)) {
      const k = key(r, c), p = pos(k);
      pts[k] = U.el('div', { class: 'pt', style: `left:${p.x}%;top:${p.y}%`, onclick: () => click(k) });
      ptLayer.append(pts[k]);
    }
    const GOOSE_SVG = '<svg viewBox="0 0 40 40"><circle cx="14" cy="15" r="2.6" fill="#1b1d26"/><circle cx="26" cy="15" r="2.6" fill="#1b1d26"/><circle cx="14.8" cy="14.2" r=".9" fill="#fff"/><circle cx="26.8" cy="14.2" r=".9" fill="#fff"/><path d="M14 21Q20 18 26 21Q22 29 20 29Q18 29 14 21Z" fill="#ff9d2e" stroke="#c46a10" stroke-width=".8"/></svg>';
    let foxEl, gooseEls = {};
    function place(el, k) { const p = pos(k); el.style.left = p.x + '%'; el.style.top = p.y + '%'; }
    function buildPieces() {
      tkLayer.innerHTML = ''; gooseEls = {};
      for (const k of geese) { const e = U.el('div', { class: 'tk goose pop', html: GOOSE_SVG }); place(e, k); gooseEls[k] = e; tkLayer.append(e); }
      foxEl = U.el('div', { class: 'tk fox pop' }, [U.icon('gi:fox-head')]); place(foxEl, fox); tkLayer.append(foxEl);
    }
    function moveGooseEl(from, to) { const e = gooseEls[from]; delete gooseEls[from]; gooseEls[to] = e; place(e, to); }
    function eatGooseEl(k) { const e = gooseEls[k]; delete gooseEls[k]; if (e) { e.classList.add('eaten'); ctx.after(() => e.remove(), 350); } }

    // state: geese Set of keys, fox key
    function foxSteps(gs, f) {
      const r = Math.floor(f / 7), c = f % 7, out = [];
      for (const [dr, dc] of ORTH) { const rr = r + dr, cc = c + dc; if (valid(rr, cc) && !gs.has(key(rr, cc))) out.push(key(rr, cc)); }
      return out;
    }
    function foxJumps(gs, f) {
      const r = Math.floor(f / 7), c = f % 7, out = [];
      for (const [dr, dc] of ORTH) {
        const r1 = r + dr, c1 = c + dc, r2 = r + 2 * dr, c2 = c + 2 * dc;
        if (valid(r2, c2) && gs.has(key(r1, c1)) && !gs.has(key(r2, c2))) out.push({ to: key(r2, c2), cap: key(r1, c1) });
      }
      return out;
    }
    function maxChain(gs, f) {
      let best = 0;
      for (const j of foxJumps(gs, f)) { gs.delete(j.cap); best = Math.max(best, 1 + maxChain(gs, j.to)); gs.add(j.cap); }
      return best;
    }
    function goosemoves(gs, f) {
      const out = [];
      for (const k of gs) {
        const r = Math.floor(k / 7), c = k % 7;
        for (const [dr, dc] of [[1, 0], [0, -1], [0, 1]]) { const rr = r + dr, cc = c + dc; const t = key(rr, cc); if (valid(rr, cc) && !gs.has(t) && t !== f) out.push({ from: k, to: t }); }
      }
      return out;
    }
    function region(gs, f) { // empty points the fox can reach by walking
      const seen = new Set([f]), q = [f];
      while (q.length) { const k = q.pop(); for (const t of foxSteps(gs, k)) if (!seen.has(t)) { seen.add(t); q.push(t); } }
      return seen.size;
    }
    const foxMob = (gs, f) => foxSteps(gs, f).length + foxJumps(gs, f).length;
    // all fox full moves: [{path:[...], caps:[...]}] (simple steps + maximal jump chains)
    function foxMoves(gs, f) {
      const out = foxSteps(gs, f).map(t => ({ path: [t], caps: [] }));
      const rec = (pos, path, caps) => {
        const js = foxJumps(gs, pos);
        if (!js.length) { if (caps.length) out.push({ path: path.slice(), caps: caps.slice() }); return; }
        for (const j of js) { gs.delete(j.cap); path.push(j.to); caps.push(j.cap); rec(j.to, path, caps); path.pop(); caps.pop(); gs.add(j.cap); }
      };
      rec(f, [], []);
      return out;
    }
    function aiFox() {
      let best = -Infinity, pick = null;
      for (const m of foxMoves(geese, fox)) {
        const gs = new Set(geese); m.caps.forEach(c => gs.delete(c));
        const f = m.path[m.path.length - 1];
        let v = m.caps.length * 100 + Math.random();
        if (captured + m.caps.length >= GOAL) v += 1e5;
        let worst = Infinity;
        const gm = goosemoves(gs, f);
        if (!gm.length) worst = 5000;
        for (const g2 of gm) {
          gs.delete(g2.from); gs.add(g2.to);
          const mob = foxMob(gs, f);
          const val = mob === 0 ? -1e4 : maxChain(gs, f) * 60 + mob * 4;
          gs.delete(g2.to); gs.add(g2.from);
          if (val < worst) worst = val;
        }
        v += worst;
        // like open space / center rows
        v -= Math.abs(Math.floor(f / 7) - 3) + Math.abs(f % 7 - 3);
        if (v > best) { best = v; pick = m; }
      }
      return pick;
    }
    function aiGeese() {
      let best = -Infinity, pick = null;
      for (const m of goosemoves(geese, fox)) {
        const gs = new Set(geese); gs.delete(m.from); gs.add(m.to);
        const mob = foxMob(gs, fox);
        let v;
        if (mob === 0) v = 1e6;
        else {
          const cap = maxChain(gs, fox);
          v = -cap * 120 - mob * 4 - region(gs, fox) * 3;
          if (!goosemoves(gs, fox).length) v -= 5000;
          // cohesion: geese supported from behind or side
          for (const k of gs) {
            const r = Math.floor(k / 7), c = k % 7; let sup = 0;
            for (const [dr, dc] of ORTH) if (gs.has(key(r + dr, c + dc)) || !valid(r + dr, c + dc)) sup++;
            v += sup * 0.8;
          }
          v += (Math.floor(m.to / 7) - Math.floor(m.from / 7)) * 1.5; // advance slowly
          v += Math.random() * 0.5;
        }
        if (v > best) { best = v; pick = m; }
      }
      return pick;
    }


    function reset() {
      geese = new Set(); for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) if (valid(r, c)) geese.add(key(r, c));
      fox = key(4, 3); turn = 'geese'; over = false; sel = null; chain = false; captured = 0; busy = false; lastFox = null; lastGoose = null; idle = 0; capMark = 0; gen++;
      buildPieces(); draw(); upd(); maybeAI();
    }
    const me = () => mode === 'geese' ? 'geese' : mode === 'fox' ? 'fox' : null;
    function upd() {
      endBtn.style.display = chain && !aiTurn() && !over ? '' : 'none';
      sb.set([
        { label: (me() === 'fox' ? 'Siz · ' : mode === 'pvp' ? '' : 'Kompyuter · ') + 'tulki', value: `${captured}/${GOAL}`, cls: 'p1', active: !over && turn === 'fox' },
        { label: (me() === 'geese' ? 'Siz · ' : mode === 'pvp' ? '' : 'Kompyuter · ') + 'g\'ozlar', value: geese.size, cls: 'p2', active: !over && turn === 'geese' },
      ]);
      if (over) { hint.textContent = 'Yangi o\'yin uchun «Yangi o\'yin» tugmasini bosing'; return; }
      if (aiTurn()) { ctx.status('Kompyuter o\'ylayapti…'); hint.textContent = ''; return; }
      ctx.status((aiSide() ? 'Sizning navbatingiz: ' : 'Navbat: ') + (turn === 'fox' ? 'tulki' + (chain ? ' — yana sakrash mumkin!' : '') : 'g\'ozlar'));
      hint.textContent = turn === 'fox'
        ? (chain ? 'Sariq nuqtaga sakrang yoki tulkini bosib to\'xtang' : 'Tulkini bosing, so\'ng nuqtani tanlang (sariq — g\'ozni yeyish)')
        : 'G\'ozni bosing va pastga, chapga yoki o\'ngga yuring. Tulkini o\'rab oling!';
    }
    function finish(winner, why) {
      over = true; chain = false; sel = null; draw(); upd();
      const m = me(), w = winner === 'fox' ? 'Tulki' : 'G\'ozlar';
      if (winner === 'geese') foxEl.classList.add('trapped');
      if (!m) ctx.win(w + ' yutdi! ' + why);
      else if (m === winner) ctx.win('Siz yutdingiz! ' + why);
      else ctx.lose('Kompyuter yutdi. ' + why);
    }
    function checkAfterFox() {
      if (captured >= GOAL) return finish('fox', `(tulki ${GOAL} ta g'ozni yedi)`), true;
      if (!goosemoves(geese, fox).length) return finish('fox', '(g\'ozlar yura olmaydi)'), true;
      if (captured > capMark) { capMark = captured; idle = 0; } else idle++;
      if (idle >= 50) { over = true; chain = false; sel = null; draw(); upd(); ctx.draw('Durang! 50 yurish davomida hech narsa o\'zgarmadi'); return true; }
      return false;
    }
    function endChain() { chain = false; sel = null; turn = 'geese'; if (checkAfterFox()) return; draw(); upd(); maybeAI(); }
    function foxStep(to) {
      lastFox = fox; lastGoose = null; fox = to; turn = 'geese'; sel = null; place(foxEl, fox); ctx.sound('move');
      if (checkAfterFox()) return; draw(); upd(); maybeAI();
    }
    function foxJump(j) {
      lastFox = fox; lastGoose = null; geese.delete(j.cap); eatGooseEl(j.cap); fox = j.to; place(foxEl, fox); captured++; ctx.sound('capture');
      if (captured >= GOAL || !foxJumps(geese, fox).length) { chain = false; endChain(); return; }
      chain = true; sel = fox; draw(); upd();
    }
    function gooseMove(m) {
      geese.delete(m.from); geese.add(m.to); moveGooseEl(m.from, m.to); lastGoose = m; lastFox = null; sel = null; turn = 'fox'; ctx.sound('place');
      if (m.to - m.from === 7) idle = 0; else idle++;
      if (!foxMob(geese, fox)) return finish('geese', '(tulki qamaldi)');
      draw(); upd(); maybeAI();
    }
    function maybeAI() {
      if (over || !aiTurn()) return;
      busy = true; const g0 = gen;
      ctx.after(() => {
        if (g0 !== gen) return;
        if (turn === 'geese') { busy = false; gooseMove(aiGeese()); return; }
        const m = aiFox();
        if (!m.caps.length) { busy = false; foxStep(m.path[0]); return; }
        let k = 0;
        const step = () => {
          if (g0 !== gen) return;
          lastFox = fox; geese.delete(m.caps[k]); eatGooseEl(m.caps[k]); fox = m.path[k]; place(foxEl, fox); captured++; k++; ctx.sound('capture'); draw(); upd();
          if (k < m.path.length) ctx.after(step, 420); else { busy = false; turn = 'geese'; if (!checkAfterFox()) { draw(); upd(); } }
        };
        step();
      }, 480);
    }
    function targets() {
      if (turn === 'fox') {
        if (sel !== fox) return [];
        const js = foxJumps(geese, fox).map(j => j.to);
        return chain ? js : foxSteps(geese, fox).concat(js);
      }
      if (sel == null) return [];
      return goosemoves(geese, fox).filter(m => m.from === sel).map(m => m.to);
    }
    function click(k) {
      if (over || busy || aiTurn()) return;
      if (turn === 'fox') {
        if (k === fox) { if (chain) endChain(); else { sel = sel === fox ? null : fox; ctx.sound('click'); draw(); } return; }
        if (sel !== fox) sel = fox;
        const j = foxJumps(geese, fox).find(x => x.to === k);
        if (j) return foxJump(j);
        if (!chain && foxSteps(geese, fox).includes(k)) return foxStep(k);
        draw(); return;
      }
      if (geese.has(k)) {
        const can = goosemoves(geese, fox).some(m => m.from === k);
        sel = can ? (sel === k ? null : k) : null; ctx.sound(can ? 'click' : 'error'); draw(); return;
      }
      if (sel != null) { const m = goosemoves(geese, fox).find(m2 => m2.from === sel && m2.to === k); if (m) gooseMove(m); else { sel = null; draw(); } }
    }
    function draw() {
      const mine = !over && !aiTurn();
      const ts = mine ? targets() : [];
      const jumps = mine && turn === 'fox' ? foxJumps(geese, fox) : [];
      const danger = new Set(!over ? foxJumps(geese, fox).map(j => j.cap) : []);
      const movable = new Set(mine && turn === 'geese' && sel == null ? goosemoves(geese, fox).map(m => m.from) : []);
      for (const k in pts) {
        const kk = +k, e = pts[k];
        e.className = 'pt' + (ts.includes(kk) ? ' hint' + (jumps.some(j => j.to === kk) ? ' jump' : '') : '')
          + ((lastFox === kk && kk !== fox) || (lastGoose && lastGoose.from === kk) ? ' lastf' : '');
      }
      for (const k in gooseEls) {
        const e = gooseEls[k], kk = +k;
        e.classList.toggle('sel', sel === kk);
        e.classList.toggle('danger', danger.has(kk) && sel !== kk);
        e.classList.toggle('can', movable.has(kk));
      }
      foxEl.classList.toggle('sel', sel === fox && turn === 'fox');
      if (!over) foxEl.classList.remove('trapped');
    }
    reset();
  },
});
