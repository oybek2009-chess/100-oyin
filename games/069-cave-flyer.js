GAMES.register({
  n: 69,
  id: 'cave-flyer',
  name: "G'or uchuvchisi",
  cat: 'arkada',
  icon: '🛸',
  players: '1 kishi',
  desc: "Tor g'or ichida devorlarga tegmasdan iloji boricha uzoq uching.",
  rules: "Bosib tursangiz kema yuqoriga ko'tariladi, qo'yib yuborsangiz pastga tushadi.\nG'or devorlari va ichidagi tosh ustunlarga tegmang.\nOldinga siljigan sari g'or torayib, tezlik oshadi. Ochko — bosib o'tilgan masofa.\nBoshqaruv: sichqoncha/barmoqni bosib turish yoki Space / ↑ tugmasini bosib turish.",
  start(root, ctx) {
    const W = 600, H = 400, SEG = 10, SX = 130;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    let state = 'idle', y, vy, cave, pillars, dist, speed, holding = false, center, gap, drift, overAt = 0, trail = [], parts = [];
    let best = U.best('cave-flyer');

    function newGame() {
      y = H / 2; vy = 0; dist = 0; speed = 170; center = H / 2; gap = 280; drift = 0; trail = []; parts = [];
      cave = []; pillars = [];
      for (let x = 0; x <= W + SEG * 2; x += SEG) cave.push({ x, top: center - gap / 2, bot: center + gap / 2 });
      state = 'play';
    }
    function genSeg(x) {
      drift += (Math.random() - 0.5) * 2.2; drift = Math.max(-3.2, Math.min(3.2, drift));
      center += drift;
      gap = Math.max(130, 280 - dist * 0.012);
      const minC = gap / 2 + 12, maxC = H - gap / 2 - 12;
      if (center < minC) { center = minC; drift = Math.abs(drift); }
      if (center > maxC) { center = maxC; drift = -Math.abs(drift); }
      cave.push({ x, top: center - gap / 2, bot: center + gap / 2 });
      if (dist > 400 && Math.random() < 0.02 && (!pillars.length || x - pillars[pillars.length - 1].x > 220)) {
        const h = gap * (0.25 + Math.random() * 0.2), fromTop = Math.random() < 0.5;
        pillars.push({ x, w: 18, y0: fromTop ? center - gap / 2 - 5 : center + gap / 2 - h, y1: fromTop ? center - gap / 2 + h : center + gap / 2 + 5 });
      }
    }
    function caveAt(x) {
      for (let i = 0; i < cave.length - 1; i++) if (cave[i].x <= x && cave[i + 1].x > x) {
        const a = cave[i], b = cave[i + 1], k = (x - a.x) / (b.x - a.x);
        return { top: a.top + (b.top - a.top) * k, bot: a.bot + (b.bot - a.bot) * k };
      }
      return { top: 0, bot: H };
    }
    function crash() {
      state = 'over'; overAt = performance.now();
      for (let i = 0; i < 40; i++) { const a = Math.random() * 7, s = 40 + Math.random() * 220; parts.push({ x: SX, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0.9 }); }
      const sc = Math.floor(dist / 10); best = U.best('cave-flyer', sc);
      ctx.status(`To'qnashdingiz! Masofa: ${sc} m · Rekord: ${best} m`);
    }
    function update(dt) {
      speed = 170 + Math.min(dist * 0.02, 230);
      vy += (holding ? -900 : 700) * dt; vy = Math.max(-330, Math.min(380, vy));
      y += vy * dt;
      const dx = speed * dt; dist += dx;
      for (const c of cave) c.x -= dx;
      for (const p of pillars) p.x -= dx;
      while (cave.length && cave[1].x < 0) cave.shift();
      while (cave[cave.length - 1].x < W + SEG) genSeg(cave[cave.length - 1].x + SEG);
      pillars = pillars.filter(p => p.x + p.w > 0);
      trail.push({ x: SX, y }); for (const t of trail) t.x -= dx; trail = trail.filter(t => t.x > SX - 90);
      const c = caveAt(SX), R = 8;
      if (y - R < c.top || y + R > c.bot) return crash();
      for (const p of pillars) if (SX + R > p.x && SX - R < p.x + p.w && y + R > p.y0 && y - R < p.y1) return crash();
      const sc = Math.floor(dist / 10);
      ctx.status(`Masofa: ${sc} m` + (best != null ? ` · Rekord: ${best} m` : ''));
    }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.72)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function draw(dt) {
      g.fillStyle = '#120d1c'; g.fillRect(0, 0, W, H);
      if (cave) {
        g.fillStyle = '#4a3a2c';
        g.beginPath(); g.moveTo(0, 0); for (const c of cave) g.lineTo(c.x, c.top); g.lineTo(W + SEG * 3, 0); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(0, H); for (const c of cave) g.lineTo(c.x, c.bot); g.lineTo(W + SEG * 3, H); g.closePath(); g.fill();
        g.strokeStyle = '#8a6a48'; g.lineWidth = 3;
        g.beginPath(); cave.forEach((c, i) => i ? g.lineTo(c.x, c.top) : g.moveTo(c.x, c.top)); g.stroke();
        g.beginPath(); cave.forEach((c, i) => i ? g.lineTo(c.x, c.bot) : g.moveTo(c.x, c.bot)); g.stroke();
        g.fillStyle = '#6b5440'; for (const p of pillars) g.fillRect(p.x, p.y0, p.w, p.y1 - p.y0);
        g.fillStyle = 'rgba(90,209,166,.35)'; for (const t of trail) g.fillRect(t.x - 2, t.y - 2, 4, 4);
        if (state !== 'over') {
          g.save(); g.translate(SX, y); g.rotate(Math.max(-0.5, Math.min(0.5, vy / 600)));
          g.fillStyle = '#5ad1a6'; g.beginPath(); g.ellipse(0, 0, 14, 7, 0, 0, 7); g.fill();
          g.fillStyle = '#e8eaf6'; g.beginPath(); g.ellipse(3, -3, 6, 4, 0, 0, 7); g.fill();
          if (holding && state === 'play') { g.fillStyle = '#ffb547'; g.beginPath(); g.moveTo(-12, -3); g.lineTo(-22 - Math.random() * 8, 0); g.lineTo(-12, 3); g.fill(); }
          g.restore();
        }
        for (const p of parts) { if (state !== 'pause') { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; } g.globalAlpha = Math.max(0, p.t); g.fillStyle = '#ffb547'; g.fillRect(p.x, p.y, 3, 3); }
        g.globalAlpha = 1; parts = parts.filter(p => p.t > 0);
        g.fillStyle = '#e8eaf6'; g.font = 'bold 18px system-ui,sans-serif'; g.textAlign = 'right'; g.textBaseline = 'top'; g.fillText(Math.floor(dist / 10) + ' m', W - 12, 10);
      }
      if (state === 'idle') overlay("G'or uchuvchisi", 'Boshlash uchun bosing · bosib turing — ko\'tariladi');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over' && !parts.length) overlay("To'qnashdingiz!", `${Math.floor(dist / 10)} m · Qayta boshlash uchun bosing`);
    }
    function down() {
      if (state === 'idle') newGame();
      else if (state === 'over') { if (performance.now() - overAt > 700) newGame(); else return; }
      else if (state === 'pause') state = 'play';
      holding = true;
    }
    ctx.on(cv, 'pointerdown', e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) { } down(); });
    ctx.on(cv, 'pointerup', () => { holding = false; });
    ctx.on(cv, 'pointercancel', () => { holding = false; });
    ctx.on(window, 'keydown', e => { if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); if (!e.repeat) down(); } });
    ctx.on(window, 'keyup', e => { if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') holding = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') { state = 'pause'; holding = false; } });
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best} m` : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); draw(dt); });
  },
});
