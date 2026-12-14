GAMES.register({
  n: 20,
  id: 'battleship',
  name: 'Dengiz jangi',
  cat: 'stol',
  icon: 'gi:battleship',
  players: '1 kishi',
  desc: 'Raqib flotini birinchi bo\'lib cho\'ktiring.',
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="battleship-sea" cx=".3" cy="0" r="1.2"><stop offset="0" stop-color="#2f86d0"/><stop offset=".55" stop-color="#155090"/><stop offset="1" stop-color="#0a2a55"/></radialGradient><linearGradient id="battleship-hull" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3e8f2"/><stop offset=".5" stop-color="#8b97b0"/><stop offset="1" stop-color="#4a5670"/></linearGradient><radialGradient id="battleship-fire" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#fff3b0"/><stop offset=".4" stop-color="#ffa53a"/><stop offset="1" stop-color="#ff4d2a" stop-opacity="0"/></radialGradient><radialGradient id="battleship-vg" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></radialGradient></defs><rect width="320" height="200" fill="url(#battleship-sea)"/><g stroke="#cfe6ff" stroke-opacity=".13"><path d="M0 25H320M0 50H320M0 75H320M0 100H320M0 125H320M0 150H320M0 175H320M25 0V200M50 0V200M75 0V200M100 0V200M125 0V200M150 0V200M175 0V200M200 0V200M225 0V200M250 0V200M275 0V200M300 0V200"/></g><g fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"><path d="M10 40q10-6 20 0t20 0M200 20q10-6 20 0t20 0M150 180q10-6 20 0t20 0M260 120q10-6 20 0t20 0"/></g><g transform="translate(30 62)"><path d="M6 32h128l-18 14H20Z" fill="#000" opacity=".35" transform="translate(4 6)"/><path d="M0 24h140l-16 20H14Z" fill="url(#battleship-hull)"/><rect x="30" y="10" width="50" height="14" rx="3" fill="#b9c3d6"/><rect x="44" y="0" width="18" height="12" rx="2" fill="#d7dde9"/><path d="M84 18h28" stroke="#5d6984" stroke-width="5" stroke-linecap="round"/><path d="M14 18h18" stroke="#5d6984" stroke-width="4" stroke-linecap="round"/><path d="M14 44h110" stroke="#fff" stroke-opacity=".35"/></g><g transform="translate(172 132) rotate(-4)"><path d="M0 16h92l-12 14H10Z" fill="url(#battleship-hull)"/><rect x="26" y="4" width="34" height="12" rx="3" fill="#9aa6bf"/><circle cx="60" cy="10" r="20" fill="url(#battleship-fire)"/><path d="M54 14q-2-12 6-18 0 8 5 10 1-6 4-8 4 10-2 18Z" fill="#ffcf4d"/><path d="M58 12q0-6 3-9 1 5 4 6-1 5-7 5Z" fill="#fff6c8"/><path d="M50-6q-6-10 2-20M62-8q6-12-2-22" stroke="#555a66" stroke-width="6" stroke-linecap="round" opacity=".5"/></g><g transform="translate(250 60)"><ellipse rx="18" ry="6" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2"/><ellipse rx="30" ry="10" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><path d="M-6 0q-4-18 2-28M0 0q0-22 6-34M6 0q6-16 12-22" stroke="#e8f4ff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".85"/><circle cy="-36" r="3" fill="#fff"/><circle cx="-6" cy="-30" r="2.5" fill="#fff"/></g><g transform="translate(96 160)"><circle r="12" fill="none" stroke="#ffb547" stroke-width="2.5"/><path d="M-18 0h10M8 0h10M0-18v10M0 8v10" stroke="#ffb547" stroke-width="2.5"/></g><rect width="320" height="200" fill="url(#battleship-vg)"/></svg>',
  rules: 'Har bir tomonda 10×10 maydon va 5 ta kema: 5, 4, 3, 3 va 2 katakli. Kemalar tasodifiy joylashtiriladi va bir-biriga tegmaydi (hatto burchak bilan ham).\n«Raqib dengizi» maydonidagi katakni bosib o\'q uzasiz: olov belgisi — tegdi, suv sachrashi — bo\'sh suv (o\'tkazib yubordingiz).\nTekkizsangiz — yana otasiz. Kema to\'liq cho\'kkanda u ko\'rinib qoladi va atrofidagi kataklar avtomatik bo\'sh deb belgilanadi.\nKompyuter ham xuddi shunday otadi; tekkizgandan so\'ng kemani oxirigacha «ovlaydi». «Qiyin» darajada u kemalar qayerda bo\'lishi ehtimolini hisoblaydi.\nRaqibning barcha kemalarini birinchi cho\'ktirgan yutadi. Rekord — g\'alaba uchun eng kam o\'q soni.\nBirinchi o\'qdan oldin «Qayta joylashtirish» bilan o\'z kemalaringizni boshqacha joylashtirishingiz mumkin.\nBoshqaruv: sichqoncha yoki barmoq bilan raqib maydonidagi katakni bosing. Ustunlar A–J harflari, qatorlar 1–10 raqamlari bilan belgilangan.',
  start(root, ctx) {
    const N = 10, FLEET = [5, 4, 3, 3, 2], LET = 'ABCDEFGHIJ';
    let me, ai, turn, over, busy, started, diff = 'hard', shots = 0, hitsN = 0, lastMe = -1, lastAI = -1, fx = {}, gid = 0, aiShots = 0;
    root.append(U.el('style', { html: `
      .g-bs{--c:min(8.1vw,34px);display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}
      .g-bs .fields{display:flex;flex-wrap:wrap;gap:22px 28px;justify-content:center;align-items:flex-start}
      .g-bs .field{display:flex;flex-direction:column;align-items:center;gap:8px}
      .g-bs .ftitle{display:flex;align-items:center;gap:8px;font-weight:700;font-size:15px}
      .g-bs .ftitle small{font-weight:600;color:var(--muted);font-size:12px}
      .g-bs .frame{display:grid;grid-template-columns:calc(var(--c)*.62) calc(var(--c)*10);grid-template-rows:calc(var(--c)*.62) calc(var(--c)*10);padding:6px 8px 8px 4px;border-radius:16px;background:linear-gradient(160deg,#1b2547,#121a36);border:1px solid var(--line2);box-shadow:var(--sh-2);transition:box-shadow .25s,border-color .25s}
      .g-bs .field.target .frame{border-color:rgba(255,181,71,.7);box-shadow:0 0 0 3px rgba(255,181,71,.22),var(--sh-2)}
      .g-bs .lets,.g-bs .nums{display:grid;font-size:calc(var(--c)*.34);font-weight:700;color:var(--muted);place-items:center}
      .g-bs .lets{grid-column:2;grid-template-columns:repeat(10,1fr)}
      .g-bs .nums{grid-row:2;grid-template-rows:repeat(10,1fr)}
      .g-bs .sea{grid-column:2;grid-row:2;position:relative;display:grid;grid-template-columns:repeat(10,1fr);grid-template-rows:repeat(10,1fr);border-radius:8px;overflow:hidden;
        background:repeating-radial-gradient(circle at 30% 20%,rgba(255,255,255,.035) 0 2px,transparent 2px 14px),radial-gradient(ellipse at 30% 0%,#2a7bc4,#16508f 55%,#0d3667);box-shadow:inset 0 0 0 1px rgba(0,0,0,.4),inset 0 4px 18px rgba(0,0,0,.35)}
      .g-bs .bc{position:relative;border-right:1px solid rgba(180,220,255,.10);border-bottom:1px solid rgba(180,220,255,.10);display:flex;align-items:center;justify-content:center;z-index:2}
      .g-bs .bc:nth-child(10n+1){border-right:0}.g-bs .bc:nth-last-child(-n+10){border-bottom:0}
      .g-bs .field.target .cell.open{cursor:crosshair}
      .g-bs .field.target .cell.open:hover{background:rgba(255,181,71,.18);box-shadow:inset 0 0 0 2px rgba(255,181,71,.8)}
      .g-bs .field.target .cell.open:hover::after{content:"";position:absolute;width:44%;height:44%;border-radius:50%;border:2px solid #ffb547;box-shadow:0 0 0 2px rgba(0,0,0,.15)}
      .g-bs .bc .icon{font-size:calc(var(--c)*.66);line-height:0;position:relative}.g-bs .bc .fi{color:#ffb347;filter:drop-shadow(0 0 4px rgba(255,120,40,.9)) drop-shadow(0 2px 2px rgba(0,0,0,.5))}.g-bs .bc .sp{color:#e8f4ff;opacity:.9;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}.g-bs .ftitle .ti{color:var(--accent)}
      .g-bs .miss.fx::after{content:"";position:absolute;inset:15%;border-radius:50%;border:2px solid rgba(255,255,255,.8);animation:bsRipple .6s ease-out forwards}
      .g-bs .known::before{content:"";width:12%;height:12%;border-radius:50%;background:rgba(200,225,255,.35)}
      .g-bs .hit{font-size:calc(var(--c)*.6);line-height:1}
      .g-bs .hit::before{content:"";position:absolute;inset:8%;border-radius:50%;background:radial-gradient(circle,rgba(255,220,120,.9),rgba(255,120,40,.6) 40%,transparent 70%);animation:bsFlame 1.1s ease-in-out infinite alternate}
      .g-bs .hit span{position:relative;filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))}
      .g-bs .hit.sunk::before{background:radial-gradient(circle,rgba(40,20,20,.7),transparent 70%);animation:none}
      .g-bs .hit.sunk span{opacity:.0}
      .g-bs .hit.sunk::after{content:"✕";position:absolute;color:#ff8a7a;font-weight:900;font-size:calc(var(--c)*.5);text-shadow:0 1px 2px #000}
      .g-bs .bc.fx.hit{animation:bsBoom .45s ease-out}
      .g-bs .bc.last{box-shadow:inset 0 0 0 2px #ffd166}
      .g-bs .ships{position:absolute;inset:0;z-index:1;pointer-events:none}
      .g-bs .ship{position:absolute}
      .g-bs .ship i{display:block;position:absolute;inset:calc(var(--c)*.12);border-radius:999px 40% 40% 999px/50%;background:linear-gradient(180deg,#d7dde9,#8b97b0 45%,#56627d);box-shadow:0 3px 6px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.6),inset 0 -2px 3px rgba(0,0,0,.35)}
      .g-bs .ship.v i{border-radius:50% 50% 40% 40%/999px 999px 40% 40%;background:linear-gradient(90deg,#d7dde9,#8b97b0 45%,#56627d)}
      .g-bs .ship i::after{content:"";position:absolute;left:22%;right:22%;top:30%;bottom:30%;border-radius:4px;background:repeating-linear-gradient(90deg,#3d4760 0 6px,#6c7893 6px 9px);opacity:.75}
      .g-bs .ship.v i::after{left:30%;right:30%;top:22%;bottom:22%;background:repeating-linear-gradient(180deg,#3d4760 0 6px,#6c7893 6px 9px)}
      .g-bs .ship.dead i{background:linear-gradient(180deg,#6b3a35,#3a1c1a);box-shadow:0 0 0 2px #ff6b6b,0 3px 6px rgba(0,0,0,.45)}
      .g-bs .ship.v.dead i{background:linear-gradient(90deg,#6b3a35,#3a1c1a)}
      .g-bs .ship.ghost i{opacity:.45;filter:grayscale(.4)}
      .g-bs .ship.sinkfx{animation:pop .4s var(--ease) both}
      .g-bs .fleet{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
      .g-bs .fleet b{display:flex;gap:2px;padding:3px;border-radius:6px;background:rgba(255,255,255,.04)}
      .g-bs .fleet b i{width:9px;height:9px;border-radius:2px;background:#8b97b0}
      .g-bs .fleet b.dead i{background:#ff6b6b;opacity:.55}
      @keyframes bsRipple{from{transform:scale(.4);opacity:1}to{transform:scale(1.6);opacity:0}}
      @keyframes bsFlame{from{transform:scale(.85);opacity:.75}to{transform:scale(1.08);opacity:1}}
      @keyframes bsBoom{0%{background:rgba(255,230,150,.95)}100%{background:transparent}}
      @media (max-width:640px){.g-bs .fields{flex-direction:column-reverse;align-items:center}.g-bs .scoreboard{gap:6px}.g-bs .score{min-width:0;padding:6px 9px}.g-bs .score b{font-size:19px}.g-bs .score small{font-size:11px}}
    ` }));
    const gw = U.el('div', { class: 'g-bs' }); root.append(gw);
    const diffSeg = U.seg([['easy', [U.icon('lu:smile'), ' Oson']], ['hard', [U.icon('lu:brain'), ' Qiyin']]], diff, v => { diff = v; reset(); });
    const reBtn = U.el('button', { class: 'btn sm', onclick: () => { if (!started) { ctx.sound('flip'); me = makeSide(); render(); } } }, [U.icon('lu:shuffle'), ' Qayta joylashtirish']);
    const sb = U.scoreboard();
    const fields = U.el('div', { class: 'fields' });
    const hint = U.el('div', { class: 'hint-text' });
    gw.append(U.el('div', { class: 'toolbar' }, [diffSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']), reBtn]), sb, fields, hint);

    function makeSide() {
      for (;;) {
        const grid = Array(N * N).fill(-1), ships = [];
        let ok = true;
        for (const len of FLEET) {
          let placed = false;
          for (let tries = 0; tries < 300 && !placed; tries++) {
            const hor = Math.random() < 0.5, r = U.rand(hor ? N : N - len + 1), c = U.rand(hor ? N - len + 1 : N);
            const cells = []; for (let k = 0; k < len; k++) cells.push(hor ? r * N + c + k : (r + k) * N + c);
            const free = cells.every(i => { const rr = Math.floor(i / N), cc = i % N; for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { const r2 = rr + dr, c2 = cc + dc; if (r2 >= 0 && r2 < N && c2 >= 0 && c2 < N && grid[r2 * N + c2] >= 0) return false; } return true; });
            if (free) { cells.forEach(i => grid[i] = ships.length); ships.push({ cells, hits: 0 }); placed = true; }
          }
          if (!placed) { ok = false; break; }
        }
        if (ok) return { grid, ships, shots: Array(N * N).fill(0) }; // shots: 0 none, 1 miss, 2 hit, 3 known-empty
      }
    }
    const around = i => { const r = Math.floor(i / N), c = i % N, o = []; for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { const r2 = r + dr, c2 = c + dc; if ((dr || dc) && r2 >= 0 && r2 < N && c2 >= 0 && c2 < N) o.push(r2 * N + c2); } return o; };
    // returns 'miss' | 'hit' | 'sunk'
    function shoot(side, i) {
      if (side.grid[i] < 0) { side.shots[i] = 1; return 'miss'; }
      side.shots[i] = 2; const sh = side.ships[side.grid[i]]; sh.hits++;
      if (sh.hits === sh.cells.length) { for (const c of sh.cells) for (const a of around(c)) if (!side.shots[a]) side.shots[a] = 3; return 'sunk'; }
      return 'hit';
    }
    const allSunk = side => side.ships.every(s => s.hits === s.cells.length);
    function aiTarget() {
      const sh = me.shots;
      // open hits (hit cells belonging to not-yet-sunk ships, as known to AI)
      const open = []; for (let i = 0; i < N * N; i++) if (sh[i] === 2) { const s = me.ships[me.grid[i]]; if (s.hits < s.cells.length) open.push(i); }
      const unknown = i => sh[i] === 0;
      if (open.length) {
        let cands = [];
        if (open.length >= 2) {
          const rows = new Set(open.map(i => Math.floor(i / N))), cols = new Set(open.map(i => i % N));
          if (rows.size === 1) { const r = [...rows][0], cs = open.map(i => i % N); const lo = Math.min(...cs) - 1, hi = Math.max(...cs) + 1; if (lo >= 0) cands.push(r * N + lo); if (hi < N) cands.push(r * N + hi); }
          else if (cols.size === 1) { const c = [...cols][0], rs = open.map(i => Math.floor(i / N)); const lo = Math.min(...rs) - 1, hi = Math.max(...rs) + 1; if (lo >= 0) cands.push(lo * N + c); if (hi < N) cands.push(hi * N + c); }
          cands = cands.filter(unknown);
        }
        if (!cands.length) for (const h of open) { const r = Math.floor(h / N), c = h % N; for (const [dr, dc] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const r2 = r + dr, c2 = c + dc; if (r2 >= 0 && r2 < N && c2 >= 0 && c2 < N && unknown(r2 * N + c2)) cands.push(r2 * N + c2); } }
        if (cands.length) return U.pick(cands);
      }
      // hunt: placement density of remaining ships
      const remaining = me.ships.filter(s => s.hits < s.cells.length).map(s => s.cells.length);
      const dens = Array(N * N).fill(0);
      for (const len of remaining) for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) for (const hor of [true, false]) {
        if (hor ? c + len > N : r + len > N) continue;
        let ok = true; for (let k = 0; k < len; k++) if (!unknown(hor ? r * N + c + k : (r + k) * N + c)) { ok = false; break; }
        if (ok) for (let k = 0; k < len; k++) dens[hor ? r * N + c + k : (r + k) * N + c]++;
      }
      let best = -1, picks = [];
      for (let i = 0; i < N * N; i++) if (unknown(i)) { const v = dens[i] + Math.random() * 0.5; if (v > best) { best = v; picks = [i]; } }
      return picks.length ? picks[0] : sh.findIndex(v => v === 0);
    }
    function aiPick() {
      if (diff === 'easy') {
        const open = []; for (let i = 0; i < N * N; i++) if (me.shots[i] === 2) { const s = me.ships[me.grid[i]]; if (s.hits < s.cells.length) open.push(i); }
        if (!open.length) { const u = []; for (let i = 0; i < N * N; i++) if (!me.shots[i]) u.push(i); return U.pick(u); }
      }
      return aiTarget();
    }
    const left = side => side.ships.filter(s => s.hits < s.cells.length).length;
    const coord = i => LET[i % N] + (Math.floor(i / N) + 1);
    function reset() { gid++; aiShots = 0; me = makeSide(); ai = makeSide(); turn = 'me'; over = false; busy = false; started = false; shots = 0; hitsN = 0; lastMe = lastAI = -1; fx = {}; hint.textContent = 'O\'q uzish uchun raqib dengizidagi katakni bosing.'; render(); upd(); }
    function upd() {
      reBtn.style.display = started ? 'none' : '';
      const best = U.best('battleship');
      sb.set([
        { label: 'Siz · kema', value: left(me) + '/5', cls: 'p1', active: !over && turn === 'me' },
        { label: 'O\'q · aniqlik', value: shots + (shots ? ' · ' + Math.round(hitsN / shots * 100) + '%' : '') },
        { label: 'Rekord', value: best == null ? '—' : best, cls: 'best' },
        { label: 'Raqib · kema', value: left(ai) + '/5', cls: 'p2', active: !over && turn === 'ai' },
      ]);
      if (over) return;
      ctx.status(turn === 'me' ? 'Sizning navbatingiz — o\'q uzing' : 'Kompyuter o\'q uzmoqda…');
    }
    function playerShot(i) {
      if (over || busy || turn !== 'me' || ai.shots[i]) return;
      started = true; shots++;
      const r = shoot(ai, i); lastMe = i; fx = { ai: i };
      if (r !== 'miss') hitsN++;
      hint.textContent = 'Siz ' + coord(i) + ': ' + (r === 'miss' ? 'o\'tkazib yubordingiz' : r === 'hit' ? 'tegdi! Yana oting.' : 'kema cho\'kdi! Yana oting.');
      ctx.sound(r === 'miss' ? 'pop' : r === 'hit' ? 'capture' : 'coin');
      if (r === 'sunk') fx.sunkAi = ai.grid[i];
      if (allSunk(ai)) {
        over = true; const old = U.best('battleship'); U.best('battleship', shots, false);
        render(); upd();
        ctx.win('Siz yutdingiz! ' + shots + ' ta o\'q bilan butun flot cho\'kdi (aniqlik ' + Math.round(hitsN / shots * 100) + '%)' + (old == null || shots < old ? ' — yangi rekord!' : ''));
        if (old == null || shots < old) ctx.toast('Yangi rekord!', 2000, 'lu:trophy');
        return;
      }
      if (r === 'miss') { turn = 'ai'; render(); upd(); aiTurn(); } else { render(); upd(); }
    }
    function aiTurn() {
      busy = true; upd();
      const my = gid;
      ctx.after(() => {
        if (my !== gid) return;
        const i = aiPick(); aiShots++; const r = shoot(me, i); lastAI = i; fx = { me: i };
        hint.textContent = 'Kompyuter ' + coord(i) + ': ' + (r === 'miss' ? 'o\'tkazib yubordi' : r === 'hit' ? 'kemangizga tegdi!' : 'kemangizni cho\'ktirdi!');
        ctx.sound(r === 'miss' ? 'pop' : 'capture');
        if (r === 'sunk') fx.sunkMe = me.grid[i];
        if (allSunk(me)) { over = true; busy = false; render(); upd(); ctx.lose(`Yutqazdingiz — flotingiz ${aiShots} ta o'qda cho'kdi. Siz ${5 - left(ai)} ta kemani cho'ktirdingiz`); return; }
        if (r === 'miss') { turn = 'me'; busy = false; render(); upd(); }
        else { render(); upd(); aiTurn(); }
      }, 700);
    }
    function field(side, own) {
      const target = !own && turn === 'me' && !over && !busy;
      const f = U.el('div', { class: 'field' + (target ? ' target' : '') });
      f.append(U.el('div', { class: 'ftitle' }, [U.el('span', {}, [U.icon(own ? 'gi:shield' : 'gi:crosshair', { cls: 'ti' }), own ? ' Sizning flotingiz' : ' Raqib dengizi']), U.el('small', { text: left(side) + ' ta kema qoldi' })]));
      const lets = U.el('div', { class: 'lets' }); for (const l of LET) lets.append(U.el('span', { text: l }));
      const nums = U.el('div', { class: 'nums' }); for (let r = 1; r <= N; r++) nums.append(U.el('span', { text: r }));
      const sea = U.el('div', { class: 'sea' });
      const layer = U.el('div', { class: 'ships' }); sea.append(layer);
      side.ships.forEach((sh, k) => {
        const dead = sh.hits === sh.cells.length;
        if (!own && !dead && !over) return;
        const r0 = Math.floor(sh.cells[0] / N), c0 = sh.cells[0] % N, v = sh.cells.length > 1 && sh.cells[1] - sh.cells[0] === N;
        const len = sh.cells.length;
        const fxSunk = (own ? fx.sunkMe : fx.sunkAi) === k;
        layer.append(U.el('div', { class: 'ship' + (v ? ' v' : '') + (dead ? ' dead' : '') + (!own && !dead ? ' ghost' : '') + (fxSunk ? ' sinkfx' : ''), style: `left:${c0 * 10}%;top:${r0 * 10}%;width:${(v ? 1 : len) * 10}%;height:${(v ? len : 1) * 10}%` }, U.el('i')));
      });
      const last = own ? lastAI : lastMe, fxi = own ? fx.me : fx.ai;
      for (let i = 0; i < N * N; i++) {
        const s = side.shots[i];
        const sunk = side.grid[i] >= 0 && side.ships[side.grid[i]].hits === side.ships[side.grid[i]].cells.length;
        const cls = ['bc'];
        if (!s) cls.push('open');
        if (s === 1) cls.push('miss'); if (s === 3) cls.push('known');
        if (s === 2) cls.push('hit'), sunk && cls.push('sunk');
        if (i === last) cls.push('last');
        if (i === fxi) cls.push('fx');
        const c = U.el('div', { class: cls.join(' '), 'aria-label': coord(i), onclick: own ? null : () => playerShot(i) });
        if (s === 2) c.append(U.icon('gi:fire', { cls: 'fi' }));
        if (s === 1) c.append(U.icon('gi:water-splash', { cls: 'sp' }));
        sea.append(c);
      }
      const fleet = U.el('div', { class: 'fleet' });
      side.ships.slice().sort((a, b) => b.cells.length - a.cells.length).forEach(sh => { const b = U.el('b', { class: sh.hits === sh.cells.length ? 'dead' : '' }); sh.cells.forEach(() => b.append(U.el('i'))); fleet.append(b); });
      f.append(U.el('div', { class: 'frame' }, [U.el('div'), lets, nums, sea]), fleet);
      return f;
    }
    function render() {
      fields.innerHTML = '';
      fields.append(field(me, true), field(ai, false));
    }
    reset();
  },
});
