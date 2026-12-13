GAMES.register({
  n: 70,
  id: 'runner',
  name: 'Sakrovchi',
  cat: 'arkada',
  icon: '🏃',
  players: '1 kishi',
  desc: "To'siqlar ustidan sakrab, cheksiz yo'lda iloji boricha uzoq yuguring.",
  rules: "Qahramon o'zi yuguradi — siz faqat sakratasiz.\nQutilar va tikanlar ustidan sakrang, uchib yuruvchi sharlar tagidan o'ting.\nUzoqroq bosib tursangiz balandroq sakraydi. Tezlik asta-sekin oshadi.\nOchko — bosib o'tilgan masofa.\nBoshqaruv: ekranni bosish, Space yoki ↑.",
  start(root, ctx) {
    const W = 600, H = 300, GY = 250, PX = 90, PW = 26, PH = 36;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    let state = 'idle', py, vy, onGround, holdT, holding = false, obs, dist, speed, nextT, overAt = 0, runPh = 0, clouds;
    let best = U.best('runner');
    clouds = Array.from({ length: 5 }, () => ({ x: Math.random() * W, y: 30 + Math.random() * 90, w: 40 + Math.random() * 50 }));

    function newGame() { py = GY; vy = 0; onGround = true; holdT = 0; obs = []; dist = 0; speed = 300; nextT = 1; state = 'play'; }
    function jump() {
      if (state === 'idle') { newGame(); }
      else if (state === 'over') { if (performance.now() - overAt > 600) newGame(); return; }
      else if (state === 'pause') { state = 'play'; return; }
      if (onGround) { vy = -560; onGround = false; holdT = 0.22; }
    }
    function spawn() {
      const r = Math.random();
      if (dist > 1500 && r < 0.2) obs.push({ type: 'fly', x: W + 20, w: 30, h: 22, y: GY - PH - 34 - Math.random() * 6 });
      else if (r < 0.55) { const n = U.randInt(1, dist > 1000 ? 3 : 2); obs.push({ type: 'box', x: W + 20, w: 26 * n, h: 26 + U.rand(2) * 18, y: 0 }); }
      else obs.push({ type: 'spike', x: W + 20, w: 18 * U.randInt(1, 3), h: 22, y: 0 });
      const minGap = 0.55 + 140 / speed;
      nextT = minGap + Math.random() * 0.9;
    }
    function update(dt) {
      speed = Math.min(300 + dist * 0.03, 720);
      dist += speed * dt / 4;
      runPh += dt * speed / 30;
      if (holding && holdT > 0 && !onGround) { vy -= 1300 * dt; holdT -= dt; } else holdT = 0;
      vy += 2000 * dt; py += vy * dt;
      if (py >= GY) { py = GY; vy = 0; onGround = true; }
      nextT -= dt; if (nextT <= 0) spawn();
      for (const o of obs) o.x -= speed * dt;
      obs = obs.filter(o => o.x + o.w > -10);
      for (const c of clouds) { c.x -= speed * 0.15 * dt; if (c.x + c.w < 0) { c.x = W + 10; c.y = 30 + Math.random() * 90; } }
      // collision (slightly forgiving)
      const l = PX - PW / 2 + 4, r = PX + PW / 2 - 4, top = py - PH + 4, bot = py - 2;
      for (const o of obs) {
        const oy0 = o.type === 'fly' ? o.y : GY - o.h, oy1 = o.type === 'fly' ? o.y + o.h : GY;
        if (r > o.x + 3 && l < o.x + o.w - 3 && bot > oy0 + 3 && top < oy1) {
          state = 'over'; overAt = performance.now();
          const sc = Math.floor(dist / 10); best = U.best('runner', sc);
          ctx.status(`Urildingiz! Masofa: ${sc} m · Rekord: ${best} m`);
          return;
        }
      }
      ctx.status(`Masofa: ${Math.floor(dist / 10)} m` + (best != null ? ` · Rekord: ${best} m` : ''));
    }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.7)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 28px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 20);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 16);
    }
    function draw() {
      const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#1b2350'); grd.addColorStop(1, '#3a2f5a');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,.08)'; for (const c of clouds) { g.beginPath(); g.ellipse(c.x, c.y, c.w / 2, 10, 0, 0, 7); g.fill(); }
      g.fillStyle = '#2a2140'; g.fillRect(0, GY, W, H - GY);
      g.strokeStyle = '#5ad1a6'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, GY); g.lineTo(W, GY); g.stroke();
      const off = dist ? (dist * 4) % 40 : 0;
      g.fillStyle = '#3d3160'; for (let x = -off; x < W; x += 40) g.fillRect(x, GY + 14, 18, 3);
      if (obs) for (const o of obs) {
        if (o.type === 'box') {
          for (let i = 0; i < o.w / 26; i++) {
            const x = o.x + i * 26; g.fillStyle = '#c98a4b'; g.fillRect(x + 1, GY - o.h, 24, o.h);
            g.strokeStyle = '#8a5a2b'; g.lineWidth = 2; g.strokeRect(x + 2, GY - o.h + 1, 22, o.h - 2);
            g.beginPath(); g.moveTo(x + 2, GY - o.h + 1); g.lineTo(x + 24, GY - 1); g.stroke();
          }
        } else if (o.type === 'spike') {
          g.fillStyle = '#c5c9e0';
          for (let i = 0; i < o.w / 18; i++) { const x = o.x + i * 18; g.beginPath(); g.moveTo(x, GY); g.lineTo(x + 9, GY - o.h); g.lineTo(x + 18, GY); g.fill(); }
        } else {
          g.fillStyle = '#ff6b6b'; g.beginPath(); g.ellipse(o.x + o.w / 2, o.y + o.h / 2, o.w / 2, o.h / 2, 0, 0, 7); g.fill();
          g.fillStyle = '#ffd95a'; g.fillRect(o.x + o.w / 2 - 2, o.y + o.h - 2, 4, 6);
        }
      }
      // player
      const y = py ?? GY;
      g.fillStyle = '#ffb547';
      g.beginPath(); if (g.roundRect) g.roundRect(PX - PW / 2, y - PH, PW, PH - 8, 8); else g.rect(PX - PW / 2, y - PH, PW, PH - 8); g.fill();
      g.fillStyle = '#0b0e1a'; g.beginPath(); g.arc(PX + 5, y - PH + 10, 3, 0, 7); g.fill();
      g.strokeStyle = '#ffb547'; g.lineWidth = 4; g.lineCap = 'round';
      const s = (state === 'play' && onGround) ? Math.sin(runPh) * 6 : 3;
      g.beginPath(); g.moveTo(PX - 5, y - 9); g.lineTo(PX - 5 + s, y); g.moveTo(PX + 5, y - 9); g.lineTo(PX + 5 - s, y); g.stroke();
      g.lineCap = 'butt';
      if (dist != null) { g.fillStyle = '#e8eaf6'; g.font = 'bold 18px system-ui,sans-serif'; g.textAlign = 'right'; g.textBaseline = 'top'; g.fillText(Math.floor(dist / 10) + ' m', W - 12, 10); }
      if (state === 'idle') overlay('Sakrovchi', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over') overlay('Urildingiz!', `${Math.floor(dist / 10)} m · Qayta boshlash uchun bosing`);
    }
    ctx.on(cv, 'pointerdown', e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) { } holding = true; jump(); });
    ctx.on(cv, 'pointerup', () => { holding = false; });
    ctx.on(cv, 'pointercancel', () => { holding = false; });
    const JK = [' ', 'ArrowUp', 'w', 'W'];
    ctx.on(window, 'keydown', e => { if (JK.includes(e.key) || e.key === 'ArrowDown') e.preventDefault(); if (JK.includes(e.key) && !e.repeat) { holding = true; jump(); } });
    ctx.on(window, 'keyup', e => { if (JK.includes(e.key)) holding = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') { state = 'pause'; holding = false; } });
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best} m` : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); draw(); });
  },
});
