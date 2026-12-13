GAMES.register({
  n: 80,
  id: 'juggle',
  name: 'Koptokni tushirma',
  cat: 'arkada',
  icon: '⚽',
  players: '1 kishi',
  desc: "Koptokni bosib havoga oting va yerga tushirmang.",
  rules: "Koptokni bosing — u yuqoriga sakraydi. Koptokning chetidan urilsa, u yon tomonga og'adi.\nKoptok yerga tushsa o'yin tugaydi. Devorlardan qaytadi.\nHar bir zarba +1 ochko. Ochko oshgan sari koptok kichrayadi va og'irlashadi.\nBoshqaruv: sichqoncha yoki barmoq bilan koptokni bosing.",
  start(root, ctx) {
    const W = 480, H = 640, GROUND = H - 30;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    let state = 'idle', b, score, grav, overAt = 0, fx = [], best = U.best('juggle');

    function newGame() { b = { x: W / 2, y: H * 0.45, vx: 0, vy: -200, r: 44, rot: 0 }; score = 0; grav = 900; fx = []; state = 'play'; upd(); }
    function upd() { ctx.status(`Zarbalar: ${score}` + (best != null ? ` · Rekord: ${best}` : '')); }
    function click(p) {
      if (state === 'idle') { newGame(); return; }
      if (state === 'over') { if (performance.now() - overAt > 600) newGame(); return; }
      if (state === 'pause') { state = 'play'; return; }
      const d = Math.hypot(p.x - b.x, p.y - b.y);
      if (d <= b.r * 1.25 + 6) {
        const off = Math.max(-1, Math.min(1, (b.x - p.x) / b.r));
        b.vy = -(560 + Math.min(score * 4, 120)); b.vx = off * 300 + (Math.random() - 0.5) * 40;
        score++;
        b.r = Math.max(24, 44 - score * 0.5); grav = Math.min(1500, 900 + score * 15);
        fx.push({ x: p.x, y: p.y, t: 0.4, r: 8 });
        upd();
      } else fx.push({ x: p.x, y: p.y, t: 0.25, r: 4, miss: true });
    }
    function update(dt) {
      b.vy += grav * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vx * dt / b.r;
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.85; }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.85; }
      if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * 0.5; }
      if (b.y + b.r >= GROUND) {
        b.y = GROUND - b.r; state = 'over'; overAt = performance.now(); best = U.best('juggle', score);
        ctx.status(`Koptok tushdi! Zarbalar: ${score} · Rekord: ${best}`);
      }
    }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.7)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function drawBall(x, y, r, rot) {
      g.save(); g.translate(x, y); g.rotate(rot);
      g.fillStyle = '#f5f5f5'; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
      g.save(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip();
      g.fillStyle = '#ff6b6b'; g.fillRect(-r, -r * 0.18, r * 2, r * 0.36);
      g.fillStyle = '#56b4f0'; g.beginPath(); g.arc(0, 0, r * 0.3, 0, 7); g.fill();
      g.restore();
      g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, r, 0, 7); g.stroke();
      g.restore();
    }
    function draw(dt) {
      const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#1e3c72'); grd.addColorStop(1, '#2a5298');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      g.fillStyle = '#2f7a3a'; g.fillRect(0, GROUND, W, H - GROUND);
      g.fillStyle = '#3d9a4a'; for (let x = 0; x < W; x += 24) g.fillRect(x, GROUND, 12, 4);
      const bb = b || { x: W / 2, y: H * 0.45, r: 44, rot: 0 };
      const sh = Math.max(0.2, 1 - (GROUND - bb.y) / H);
      g.fillStyle = `rgba(0,0,0,${0.35 * sh})`; g.beginPath(); g.ellipse(bb.x, GROUND + 4, bb.r * sh, 6 * sh, 0, 0, 7); g.fill();
      drawBall(bb.x, bb.y, bb.r, bb.rot);
      for (const f of fx) {
        if (state !== 'pause') f.t -= dt;
        g.strokeStyle = f.miss ? 'rgba(255,107,107,.8)' : 'rgba(255,217,90,.9)'; g.lineWidth = 3; g.globalAlpha = Math.max(0, f.t / 0.4);
        g.beginPath(); g.arc(f.x, f.y, f.r + (0.4 - f.t) * 60, 0, 7); g.stroke();
      }
      g.globalAlpha = 1; fx = fx.filter(f => f.t > 0);
      if (b) { g.fillStyle = 'rgba(255,255,255,.85)'; g.font = 'bold 56px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText(score, W / 2, 30); }
      if (state === 'idle') overlay('Koptokni tushirma', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over') overlay('Koptok tushdi!', `Zarbalar: ${score} · Qayta boshlash uchun bosing`);
    }
    ctx.on(cv, 'pointerdown', e => { e.preventDefault(); click(U.pos(cv, e, W, H)); });
    ctx.on(window, 'keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && state !== 'play') { e.preventDefault(); click({ x: -999, y: -999 }); } else if (e.key === ' ') e.preventDefault(); });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') state = 'pause'; });
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best}` : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); draw(dt); });
  },
});
