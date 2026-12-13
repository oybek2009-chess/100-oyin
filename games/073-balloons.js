GAMES.register({
  n: 73,
  id: 'balloons',
  name: 'Sharlar',
  cat: 'arkada',
  icon: '🎈',
  players: '1 kishi',
  desc: "45 soniyada iloji boricha ko'p sharni yorib yuboring, qoralaridan saqlaning.",
  rules: "Pastdan rangli sharlar ko'tariladi — ularni bosib yoring: +1 ochko.\nKichik oltin shar — +5 ochko. Qora sharni bossangiz −5 ochko!\nSharlar vaqt o'tgan sari tezlashadi. O'yin 45 soniya davom etadi.\nBoshqaruv: sichqoncha yoki barmoq bilan bosing.",
  start(root, ctx) {
    const W = 480, H = 640, DUR = 45;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    const COLS = ['#ff6b6b', '#ffb547', '#5ad1a6', '#56b4f0', '#a78bfa', '#f472b6'];
    let state = 'idle', bl, fx, score, left, spawnT, overAt = 0, popped, best = U.best('balloons');

    function newGame() { bl = []; fx = []; score = 0; popped = 0; left = DUR; spawnT = 0; state = 'play'; upd(); }
    function upd() { ctx.status(`Ochko: ${score} · ⏱ ${Math.ceil(left)} s` + (best != null ? ` · Rekord: ${best}` : '')); }
    function spawn() {
      const prog = 1 - left / DUR, r = Math.random();
      const kind = r < 0.18 + prog * 0.1 ? 'black' : r < 0.25 + prog * 0.1 ? 'gold' : 'normal';
      const rad = kind === 'gold' ? 17 : 24 + Math.random() * 8;
      bl.push({ x: rad + Math.random() * (W - 2 * rad), y: H + rad + 20, r: rad, vy: 70 + prog * 120 + Math.random() * 50 + (kind === 'gold' ? 60 : 0), ph: Math.random() * 6, kind, col: kind === 'black' ? '#15151c' : kind === 'gold' ? '#ffd95a' : U.pick(COLS) });
    }
    function click(p) {
      if (state === 'idle') return newGame();
      if (state === 'over') { if (performance.now() - overAt > 700) newGame(); return; }
      if (state === 'pause') { state = 'play'; return; }
      for (let i = bl.length - 1; i >= 0; i--) {
        const b = bl[i];
        if (Math.hypot(p.x - b.x, (p.y - b.y) * 0.9) <= b.r + 6) {
          bl.splice(i, 1);
          const pts = b.kind === 'black' ? -5 : b.kind === 'gold' ? 5 : 1;
          score = Math.max(0, score + pts); if (pts > 0) popped++;
          for (let k = 0; k < 10; k++) { const a = Math.random() * 7, s = 60 + Math.random() * 140; fx.push({ x: b.x, y: b.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0.45, col: b.col }); }
          fx.push({ x: b.x, y: b.y, vx: 0, vy: -50, t: 0.7, txt: (pts > 0 ? '+' : '') + pts, col: pts > 0 ? '#5ad1a6' : '#ff6b6b' });
          upd(); return;
        }
      }
    }
    function update(dt) {
      left -= dt;
      if (left <= 0) {
        left = 0; state = 'over'; overAt = performance.now(); best = U.best('balloons', score);
        ctx.status(`Vaqt tugadi! Ochko: ${score} · Yorilgan sharlar: ${popped} · Rekord: ${best}`); return;
      }
      spawnT -= dt;
      if (spawnT <= 0) { spawn(); spawnT = Math.max(0.22, 0.6 - (1 - left / DUR) * 0.35) * (0.6 + Math.random() * 0.8); }
      for (const b of bl) { b.y -= b.vy * dt; b.ph += dt * 2; b.x += Math.sin(b.ph) * 18 * dt; }
      bl = bl.filter(b => b.y > -b.r * 3);
      if (Math.ceil(left) !== Math.ceil(left + dt)) upd();
    }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.75)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function draw(dt) {
      const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#2b4a7a'); grd.addColorStop(1, '#0f1d33');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      if (bl) {
        for (const b of bl) {
          g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(b.x, b.y + b.r * 1.15);
          g.quadraticCurveTo(b.x + Math.sin(b.ph * 2) * 8, b.y + b.r * 1.7, b.x, b.y + b.r * 2.3); g.stroke();
          g.fillStyle = b.col; g.beginPath(); g.ellipse(b.x, b.y, b.r * 0.88, b.r * 1.05, 0, 0, 7); g.fill();
          g.beginPath(); g.moveTo(b.x - 5, b.y + b.r * 1.15); g.lineTo(b.x + 5, b.y + b.r * 1.15); g.lineTo(b.x, b.y + b.r * 0.98); g.fill();
          g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(b.x - b.r * 0.35, b.y - b.r * 0.4, b.r * 0.18, b.r * 0.3, -0.4, 0, 7); g.fill();
          if (b.kind === 'black') { g.fillStyle = '#ff6b6b'; g.font = 'bold 16px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('✕', b.x, b.y); }
        }
        g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 20px system-ui,sans-serif';
        for (const f of fx) {
          if (state !== 'pause') { f.x += f.vx * dt; f.y += f.vy * dt; f.t -= dt; }
          g.globalAlpha = Math.max(0, Math.min(1, f.t * 2)); g.fillStyle = f.col;
          if (f.txt) g.fillText(f.txt, f.x, f.y); else g.fillRect(f.x - 2, f.y - 2, 4, 4);
        }
        g.globalAlpha = 1; fx = fx.filter(f => f.t > 0);
        g.fillStyle = '#e8eaf6'; g.font = '16px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top';
        g.fillText('Ochko ' + score, 10, 10); g.textAlign = 'right'; g.fillText('⏱ ' + Math.ceil(left), W - 10, 10);
        g.fillStyle = '#ffb547'; g.fillRect(0, H - 4, W * left / DUR, 4);
      }
      if (state === 'idle') overlay('Sharlar', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over') overlay('Vaqt tugadi!', `Ochko: ${score} · Qayta boshlash uchun bosing`);
    }
    ctx.on(cv, 'pointerdown', e => { e.preventDefault(); click(U.pos(cv, e, W, H)); });
    ctx.on(window, 'keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && state !== 'play') { e.preventDefault(); click({ x: -999, y: -999 }); } });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') state = 'pause'; });
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best}` : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); draw(dt); });
  },
});
