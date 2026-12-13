GAMES.register({
  n: 20,
  id: 'battleship',
  name: 'Dengiz jangi',
  cat: 'stol',
  icon: '🚢',
  players: '1 kishi',
  desc: 'Raqib flotini birinchi bo\'lib cho\'ktiring.',
  rules: 'Har bir tomonda 10×10 maydon va 5 ta kema: 5, 4, 3, 3 va 2 katakli. Kemalar tasodifiy joylashtiriladi va bir-biriga tegmaydi (hatto burchak bilan ham).\nO\'ngdagi "Raqib dengizi" maydonidagi katakni bosib o\'q uzasiz: 💥 — tegdi, • — bo\'sh.\nTekkizsangiz — yana otasiz. Kema to\'liq cho\'kkanda atrofidagi kataklar avtomatik bo\'sh deb belgilanadi.\nKompyuter ham xuddi shunday otadi; tekkizgandan so\'ng kemani oxirigacha "ovlaydi".\nRaqibning barcha kemalarini birinchi cho\'ktirgan yutadi.\nO\'yin boshlanishidan oldin "Qayta joylashtirish" bilan o\'z kemalaringizni boshqacha joylashtirish mumkin.\nBoshqaruv: sichqoncha yoki barmoq bilan katakni bosing.',
  start(root, ctx) {
    const N = 10, FLEET = [5, 4, 3, 3, 2];
    let me, ai, turn, over, busy, started, msg = '';
    const reBtn = U.el('button', { class: 'btn', onclick: () => { if (!started) { me = makeSide(); render(); } } }, 'Qayta joylashtirish');
    root.append(U.el('div', { class: 'row' }, [U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin'), reBtn]));
    const wrap = U.el('div', { style: 'display:flex;flex-wrap:wrap;gap:16px;justify-content:center' });
    root.append(wrap);
    const CS = 'min(8.2vw,30px)';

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
    function reset() { me = makeSide(); ai = makeSide(); turn = 'me'; over = false; busy = false; started = false; msg = ''; lastAI = -1; render(); upd(); }
    const left = side => side.ships.filter(s => s.hits < s.cells.length).length;
    function upd() {
      reBtn.style.display = started ? 'none' : '';
      if (over) return;
      const sc = ` · Kemalar: siz ${left(me)}, raqib ${left(ai)}`;
      ctx.status((msg ? msg + ' · ' : '') + (turn === 'me' ? 'Sizning navbatingiz — raqib dengiziga o\'q uzing' : 'Kompyuter otmoqda…') + sc);
    }
    function playerShot(i) {
      if (over || busy || turn !== 'me' || ai.shots[i]) return;
      started = true;
      const r = shoot(ai, i);
      msg = r === 'miss' ? 'Siz: o\'tkazib yubordingiz' : r === 'hit' ? 'Siz: tegdi! 💥' : 'Siz: kema cho\'kdi! 🔥';
      if (allSunk(ai)) { over = true; render(); upd(); ctx.status('Siz yutdingiz! 🎉 Raqibning barcha kemalari cho\'kdi'); return; }
      if (r === 'miss') { turn = 'ai'; render(); upd(); aiTurn(); } else { render(); upd(); }
    }
    function aiTurn() {
      busy = true;
      ctx.after(() => {
        const i = aiTarget(); const r = shoot(me, i);
        msg = r === 'miss' ? 'Kompyuter: o\'tkazib yubordi' : r === 'hit' ? 'Kompyuter: tegdi! 💥' : 'Kompyuter: kemangiz cho\'kdi! 🔥';
        lastAI = i;
        if (allSunk(me)) { over = true; busy = false; render(); upd(); ctx.status('Yutqazdingiz — flotingiz cho\'kdi'); return; }
        if (r === 'miss') { turn = 'me'; busy = false; render(); upd(); }
        else { render(); upd(); aiTurn(); }
      }, 650);
    }
    let lastAI = -1;
    function gridEl(side, own, title) {
      const box = U.el('div', { style: 'display:flex;flex-direction:column;align-items:center;gap:6px' });
      box.append(U.el('div', { class: 'muted', style: 'font-size:14px', text: title + ` (${left(side)} ta kema)` }));
      const gEl = U.el('div', { style: `display:grid;grid-template-columns:repeat(${N},${CS});grid-auto-rows:${CS};gap:2px;background:#0b2340;padding:4px;border-radius:8px;${!own && turn === 'me' && !over ? 'outline:2px solid #ffb547;' : ''}` });
      for (let i = 0; i < N * N; i++) {
        const s = side.shots[i], ship = side.grid[i] >= 0;
        const sunk = ship && side.ships[side.grid[i]].hits === side.ships[side.grid[i]].cells.length;
        let bg = '#14406e', txt = '', col = '#fff';
        if (own && ship) bg = '#7d8aa8';
        if (!own && sunk) bg = '#5a2630';
        if (own && sunk) bg = '#5a2630';
        if (!own && over && ship && !s) bg = '#4b5675';
        if (s === 1) { txt = '•'; col = '#9fc4ff'; }
        if (s === 3) { txt = '·'; col = '#5f7fa8'; }
        if (s === 2) { txt = '💥'; if (!sunk) bg = own ? '#a5563c' : '#7a3a2a'; }
        const canShoot = !own && !s && !over && turn === 'me' && !busy;
        const cell = U.el('div', {
          style: `background:${bg};border-radius:3px;display:flex;align-items:center;justify-content:center;font-size:min(4.5vw,16px);color:${col};cursor:${canShoot ? 'crosshair' : 'default'};${own && i === lastAI ? 'outline:2px solid #ffb547;' : ''}`,
          onclick: () => { if (!own) playerShot(i); },
        }, txt);
        gEl.append(cell);
      }
      box.append(gEl);
      return box;
    }
    function render() {
      wrap.innerHTML = '';
      wrap.append(gridEl(me, true, 'Sizning flotingiz'), gridEl(ai, false, 'Raqib dengizi'));
    }
    reset();
  },
});
