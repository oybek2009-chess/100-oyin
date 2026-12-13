GAMES.register({
  n: 65,
  id: 'dodge',
  name: 'Qochish',
  cat: 'arkada',
  icon: '☄️',
  players: '1 kishi',
  desc: "Osmondan tushayotgan toshlardan qochib, iloji boricha uzoq omon qoling.",
  rules: "Yuqoridan toshlar tushadi — ularga tegmang!\nVaqt o'tgan sari toshlar ko'payadi va tezlashadi. Bitta tegish — o'yin tugaydi.\nOchko — omon qolgan vaqtingiz (soniya).\nBoshqaruv: sichqoncha/barmoq bilan suring yoki ← → (A/D) tugmalari.",
  start(root, ctx) {
    const W = 480, H = 640, PR = 14;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    let state = 'idle', px, rocks, t, spawnT, keys = {}, targetX = null, overAt = 0, parts = [];
    let best = U.best('dodge');
    const fmt = v => v.toFixed(1);

    function newGame() { px = W / 2; rocks = []; t = 0; spawnT = 0; parts = []; state = 'play'; }
    function tap() {
      if (state === 'idle') newGame();
      else if (state === 'over' && performance.now() - overAt > 600) newGame();
      else if (state === 'pause') state = 'play';
    }
    function update(dt) {
      t += dt;
      const kv = ((keys.ArrowRight || keys.d || keys.D) ? 1 : 0) - ((keys.ArrowLeft || keys.a || keys.A) ? 1 : 0);
      if (kv) { px += kv * 380 * dt; targetX = null; }
      else if (targetX != null) { const d = targetX - px; px += Math.sign(d) * Math.min(Math.abs(d), 600 * dt); }
      px = Math.max(PR, Math.min(W - PR, px));
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = Math.max(0.12, 0.7 - t * 0.012);
        const r = 8 + Math.random() * (10 + Math.min(t, 40) * 0.4);
        rocks.push({ x: r + Math.random() * (W - 2 * r), y: -r, r, vy: 160 + t * 6 + Math.random() * 120, vx: (Math.random() - 0.5) * (t > 20 ? 80 : 0), rot: Math.random() * 6, sides: U.randInt(5, 8) });
      }
      const py = H - 50;
      for (const k of rocks) {
        k.y += k.vy * dt; k.x += k.vx * dt; k.rot += dt * 2;
        if (k.x < k.r || k.x > W - k.r) k.vx *= -1;
        if (Math.hypot(k.x - px, k.y - py) < k.r * 0.85 + PR) {
          state = 'over'; overAt = performance.now();
          for (let i = 0; i < 30; i++) { const a = Math.random() * 7, s = 50 + Math.random() * 200; parts.push({ x: px, y: py, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0.8 }); }
          const sc = Math.round(t * 10) / 10;
          best = U.best('dodge', sc);
          ctx.status(`O'yin tugadi. Vaqt: ${fmt(sc)} s · Rekord: ${fmt(best)} s`);
          return;
        }
      }
      rocks = rocks.filter(k => k.y < H + 40);
      ctx.status(`Vaqt: ${fmt(t)} s` + (best != null ? ` · Rekord: ${fmt(best)} s` : ''));
    }
    function overlay(tt, s) {
      g.fillStyle = 'rgba(11,14,26,.75)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(tt, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function draw(dt) {
      const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#1a1030'); grd.addColorStop(1, '#0b0e1a');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      g.fillStyle = '#22273f'; g.fillRect(0, H - 30, W, 30);
      if (px != null) {
        for (const k of rocks) {
          g.save(); g.translate(k.x, k.y); g.rotate(k.rot);
          g.fillStyle = '#8a7f9a'; g.beginPath();
          for (let i = 0; i < k.sides; i++) { const a = i / k.sides * Math.PI * 2, rr = k.r * (0.8 + ((i * 7) % 3) * 0.1); g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
          g.closePath(); g.fill(); g.fillStyle = '#5e5570'; g.beginPath(); g.arc(k.r * 0.2, -k.r * 0.2, k.r * 0.25, 0, 7); g.fill();
          g.restore();
        }
        if (state !== 'over') {
          g.fillStyle = '#5ad1a6'; g.beginPath(); g.arc(px, H - 50, PR, 0, 7); g.fill();
          g.fillStyle = '#0b0e1a'; g.beginPath(); g.arc(px - 5, H - 53, 2.5, 0, 7); g.arc(px + 5, H - 53, 2.5, 0, 7); g.fill();
        }
        for (const p of parts) { if (state !== 'pause') { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; } g.globalAlpha = Math.max(0, p.t); g.fillStyle = '#5ad1a6'; g.fillRect(p.x, p.y, 4, 4); }
        g.globalAlpha = 1; parts = parts.filter(p => p.t > 0);
        g.fillStyle = '#e8eaf6'; g.font = 'bold 22px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText(fmt(t) + ' s', W / 2, 12);
      }
      if (state === 'idle') overlay('Qochish', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over' && !parts.length) overlay("O'yin tugadi", `${fmt(t)} soniya · Qayta boshlash uchun bosing`);
    }
    const setT = e => { targetX = U.pos(cv, e, W, H).x; };
    ctx.on(cv, 'pointermove', setT);
    ctx.on(cv, 'pointerdown', e => { setT(e); tap(); });
    ctx.on(window, 'keydown', e => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      keys[e.key] = true;
      if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) tap();
    });
    ctx.on(window, 'keyup', e => { keys[e.key] = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') { state = 'pause'; keys = {}; } });
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${fmt(best)} s` : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); draw(dt); });
  },
});
