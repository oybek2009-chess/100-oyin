GAMES.register({
  n: 77,
  id: 'bubbles',
  name: 'Pufakchalar',
  cat: 'arkada',
  icon: '🫧',
  players: '1 kishi',
  desc: "Rangli pufakchalarni otib, bir xil rangdagi 3 tadan ko'pini yorib yuboring.",
  rules: "Pastdagi to'pdan pufakcha otasiz. U boshqa pufakchalarga yopishadi.\nBir xil rangdagi 3 yoki undan ko'p pufakcha tutashsa yoriladi (+10 har biri).\nShiftga ulanmay qolgan pufakchalar pastga tushib ketadi (+20 har biri).\nBir necha marta behuda otsangiz, yuqoridan yangi qator tushadi. Pufakchalar qizil chiziqqa yetsa o'yin tugaydi.\nHammasini tozalasangiz — keyingi bosqich.\nBoshqaruv: sichqoncha/barmoq bilan nishonga oling va qo'yib yuboring (bosing). Klaviatura: ← → — burchak, Space — otish, X yoki ↓ — keyingi pufakcha bilan almashtirish (yoki pastdagi kichik pufakchani bosing).",
  start(root, ctx) {
    const W = 480, H = 640, R = 20, COLS = 12, ROWH = R * Math.sqrt(3), MAXR = 17, DEAD = 14;
    const LX = W / 2, LY = H - 50, SPEED = 950;
    const PAL = ['#ff5c5c', '#ffb547', '#5ad1a6', '#56b4f0', '#b07cff', '#f472b6'];
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    let state = 'idle', grid, shift, level, score, nColors, cur, next, shot, angle = Math.PI / 2, misses, missLimit, falling = [], pops = [], overAt = 0, keys = {};
    let best = U.best('bubbles');

    const isOff = r => ((r + shift) & 1) === 1;
    const rowLen = r => isOff(r) ? COLS - 1 : COLS;
    const valid = (r, c) => r >= 0 && r < MAXR && c >= 0 && c < rowLen(r);
    const cx = (r, c) => R + c * 2 * R + (isOff(r) ? R : 0);
    const cy = r => R + r * ROWH;
    function neighbors(r, c) {
      const o = isOff(r), out = [[r, c - 1], [r, c + 1]];
      for (const dr of [-1, 1]) { if (o) out.push([r + dr, c], [r + dr, c + 1]); else out.push([r + dr, c - 1], [r + dr, c]); }
      return out.filter(([a, b]) => valid(a, b));
    }
    function colorsPresent() { const s = new Set(); for (let r = 0; r < MAXR; r++) for (let c = 0; c < COLS; c++) if (grid[r][c] != null) s.add(grid[r][c]); return [...s]; }
    function randColor() { const p = colorsPresent(); return p.length ? U.pick(p) : U.rand(nColors); }
    function newRow(r) {
      const row = Array(COLS).fill(null);
      for (let c = 0; c < rowLen(r); c++) row[c] = U.rand(nColors);
      return row;
    }
    function buildLevel() {
      nColors = Math.min(3 + Math.ceil(level / 2), PAL.length);
      shift = 0; grid = Array.from({ length: MAXR }, () => Array(COLS).fill(null));
      const rows = Math.min(4 + level, 9);
      for (let r = 0; r < rows; r++) for (let c = 0; c < rowLen(r); c++) {
        // clumpy colors: often copy left or upper neighbor
        const nb = neighbors(r, c).filter(([a, b]) => grid[a][b] != null);
        grid[r][c] = nb.length && Math.random() < 0.45 ? grid[nb[0][0]][nb[0][1]] : U.rand(nColors);
      }
      misses = 0; missLimit = Math.max(3, 7 - level);
      cur = randColor(); next = randColor(); shot = null;
    }
    function newGame() { level = 1; score = 0; falling = []; pops = []; buildLevel(); state = 'play'; upd(); }
    function upd() { ctx.status(`Bosqich: ${level} · Ochko: ${score} · Yangi qatorgacha: ${missLimit - misses}` + (best != null ? ` · Rekord: ${best}` : '')); }
    function gameOver() { state = 'over'; overAt = performance.now(); best = U.best('bubbles', score); ctx.status(`O'yin tugadi. Ochko: ${score} · Rekord: ${best}`); }

    function fire() {
      if (state !== 'play' || shot) return;
      shot = { x: LX, y: LY, vx: Math.cos(angle) * SPEED, vy: -Math.sin(angle) * SPEED, col: cur };
      cur = next; next = randColor();
    }
    function swap() { if (state === 'play' && !shot) { const t = cur; cur = next; next = t; } }
    function touches(x, y) {
      if (y - R <= 0) return true;
      for (let r = 0; r < MAXR; r++) {
        const yy = cy(r); if (Math.abs(yy - y) > 2 * R) continue;
        for (let c = 0; c < rowLen(r); c++) if (grid[r][c] != null && Math.hypot(cx(r, c) - x, yy - y) < 2 * R - 6) return true;
      }
      return false;
    }
    function snap(x, y, col) {
      let bestCell = null, bd = 1e9;
      for (let r = 0; r < MAXR; r++) for (let c = 0; c < rowLen(r); c++) {
        if (grid[r][c] != null) continue;
        if (r !== 0 && !neighbors(r, c).some(([a, b]) => grid[a][b] != null)) continue;
        const d = Math.hypot(cx(r, c) - x, cy(r) - y);
        if (d < bd) { bd = d; bestCell = [r, c]; }
      }
      if (!bestCell) return gameOver();
      const [r, c] = bestCell; grid[r][c] = col;
      // match
      const seen = new Set([r + ',' + c]), group = [[r, c]];
      for (let i = 0; i < group.length; i++) for (const [a, b] of neighbors(...group[i])) {
        const k = a + ',' + b; if (!seen.has(k) && grid[a][b] === col) { seen.add(k); group.push([a, b]); }
      }
      if (group.length >= 3) {
        for (const [a, b] of group) { pops.push({ x: cx(a, b), y: cy(a), col: grid[a][b], t: 0.3 }); grid[a][b] = null; }
        score += group.length * 10;
        // orphans
        const keep = new Set(), q = [];
        for (let cc = 0; cc < rowLen(0); cc++) if (grid[0][cc] != null) { keep.add('0,' + cc); q.push([0, cc]); }
        for (let i = 0; i < q.length; i++) for (const [a, b] of neighbors(...q[i])) { const k = a + ',' + b; if (!keep.has(k) && grid[a][b] != null) { keep.add(k); q.push([a, b]); } }
        for (let a = 0; a < MAXR; a++) for (let b = 0; b < COLS; b++) if (grid[a][b] != null && !keep.has(a + ',' + b)) {
          falling.push({ x: cx(a, b), y: cy(a), vx: (Math.random() - 0.5) * 120, vy: -60 - Math.random() * 80, col: grid[a][b] }); grid[a][b] = null; score += 20;
        }
      } else {
        misses++;
        if (misses >= missLimit) { misses = 0; addRow(); }
      }
      if (!colorsPresent().length) {
        score += 200 * level; state = 'between'; upd(); return;
      }
      for (let a = DEAD; a < MAXR; a++) if (grid[a].some(v => v != null)) { upd(); return gameOver(); }
      // make sure current/next colors still exist
      const pres = colorsPresent();
      if (!pres.includes(cur)) cur = U.pick(pres);
      if (!pres.includes(next)) next = U.pick(pres);
      upd();
    }
    function addRow() {
      shift ^= 1;
      grid.pop(); grid.unshift(newRow(0));
      // trim cells that became invalid (should not happen with consistent parity)
      for (let r = 0; r < MAXR; r++) for (let c = rowLen(r); c < COLS; c++) grid[r][c] = null;
    }
    function update(dt) {
      if (keys.ArrowLeft) angle = Math.min(Math.PI - 0.12, angle + 1.8 * dt);
      if (keys.ArrowRight) angle = Math.max(0.12, angle - 1.8 * dt);
      if (shot) {
        const n = Math.ceil(SPEED * dt / 5);
        for (let i = 0; i < n && shot; i++) {
          shot.x += shot.vx * dt / n; shot.y += shot.vy * dt / n;
          if (shot.x < R) { shot.x = R; shot.vx = Math.abs(shot.vx); }
          if (shot.x > W - R) { shot.x = W - R; shot.vx = -Math.abs(shot.vx); }
          if (touches(shot.x, shot.y)) { const s = shot; shot = null; snap(s.x, s.y, s.col); }
        }
      }
    }
    function anim(dt) {
      for (const f of falling) { f.vy += 1200 * dt; f.x += f.vx * dt; f.y += f.vy * dt; }
      falling = falling.filter(f => f.y < H + 40);
      for (const p of pops) p.t -= dt;
      pops = pops.filter(p => p.t > 0);
    }
    function ball(x, y, col, r = R - 1) {
      g.fillStyle = PAL[col]; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.35, r * 0.3, 0, 7); g.fill();
    }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.75)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function draw() {
      g.fillStyle = '#0b0e1a'; g.fillRect(0, 0, W, H);
      const dl = cy(DEAD) - R;
      g.strokeStyle = 'rgba(255,107,107,.6)'; g.setLineDash([8, 8]); g.lineWidth = 2; g.beginPath(); g.moveTo(0, dl); g.lineTo(W, dl); g.stroke(); g.setLineDash([]);
      if (grid) {
        for (let r = 0; r < MAXR; r++) for (let c = 0; c < rowLen(r); c++) if (grid[r][c] != null) ball(cx(r, c), cy(r), grid[r][c]);
        for (const f of falling) ball(f.x, f.y, f.col);
        for (const p of pops) { g.globalAlpha = p.t / 0.3; ball(p.x, p.y, p.col, R * (1 + (0.3 - p.t) * 2)); g.globalAlpha = 1; }
        // aim guide
        if (state === 'play' && !shot) {
          let x = LX, y = LY, vx = Math.cos(angle), vy = -Math.sin(angle);
          g.fillStyle = 'rgba(232,234,246,.5)';
          for (let i = 0; i < 40; i++) {
            x += vx * 12; y += vy * 12;
            if (x < R) { x = 2 * R - x; vx = -vx; } if (x > W - R) { x = 2 * (W - R) - x; vx = -vx; }
            if (y < R || touches(x, y)) break;
            if (i % 2) { g.beginPath(); g.arc(x, y, 2.5, 0, 7); g.fill(); }
          }
        }
        // launcher
        g.save(); g.translate(LX, LY); g.rotate(-angle);
        g.fillStyle = '#2f3555'; g.fillRect(0, -7, 44, 14); g.restore();
        g.fillStyle = '#22273f'; g.beginPath(); g.arc(LX, LY, 26, 0, 7); g.fill();
        if (cur != null) ball(LX, LY, cur);
        if (next != null) { ball(LX - 70, LY + 18, next, 13); g.fillStyle = '#9aa0c3'; g.font = '12px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText('keyingi', LX - 70, LY + 34); }
        if (shot) ball(shot.x, shot.y, shot.col);
        g.fillStyle = '#9aa0c3'; g.font = '15px system-ui,sans-serif'; g.textAlign = 'right'; g.textBaseline = 'bottom';
        g.fillText(`Ochko ${score}`, W - 10, H - 30); g.fillText(`Bosqich ${level}`, W - 10, H - 10);
        g.textAlign = 'left'; g.fillText('Qator: ' + '●'.repeat(Math.max(0, missLimit - misses)), 10, H - 10);
      }
      if (state === 'idle') overlay('Pufakchalar', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'between') overlay(`${level}-bosqich tozalandi! 🎉`, 'Keyingi bosqich uchun bosing');
      else if (state === 'over') overlay("O'yin tugadi", `Ochko: ${score} · Qayta boshlash uchun bosing`);
    }
    function aimAt(p) {
      let a = Math.atan2(LY - p.y, p.x - LX);
      if (a < 0) a = p.x < LX ? Math.PI - 0.12 : 0.12;
      angle = Math.max(0.12, Math.min(Math.PI - 0.12, a));
    }
    let armed = false;
    function meta() {
      if (state === 'idle') { newGame(); return true; }
      if (state === 'over') { if (performance.now() - overAt > 600) newGame(); return true; }
      if (state === 'pause') { state = 'play'; return true; }
      if (state === 'between') { level++; buildLevel(); state = 'play'; upd(); return true; }
      return false;
    }
    ctx.on(cv, 'pointerdown', e => {
      e.preventDefault();
      if (meta()) { armed = false; return; }
      const p = U.pos(cv, e, W, H);
      if (Math.hypot(p.x - (LX - 70), p.y - (LY + 18)) < 26) { swap(); armed = false; return; }
      armed = true; aimAt(p);
    });
    ctx.on(cv, 'pointermove', e => { if (state === 'play' && (armed || e.pointerType === 'mouse')) aimAt(U.pos(cv, e, W, H)); });
    ctx.on(cv, 'pointerup', e => { if (armed && state === 'play') { aimAt(U.pos(cv, e, W, H)); fire(); } armed = false; });
    ctx.on(cv, 'pointercancel', () => { armed = false; });
    ctx.on(window, 'keydown', e => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      keys[e.key] = true;
      if ((e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowUp') && !e.repeat) { if (!meta()) fire(); }
      if ((e.key === 'x' || e.key === 'X' || e.key === 'ArrowDown') && !e.repeat) swap();
    });
    ctx.on(window, 'keyup', e => { keys[e.key] = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') { state = 'pause'; keys = {}; } });
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best}` : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); if (state !== 'pause') anim(dt); draw(); });
  },
});
