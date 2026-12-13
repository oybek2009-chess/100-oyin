GAMES.register({
  n: 64,
  id: 'star-shooter',
  name: 'Kosmik otishma',
  cat: 'arkada',
  icon: '🚀',
  players: '1 kishi',
  desc: "Kemangizni boshqarib, dron to'lqinlarini yo'q qiling.",
  rules: "Kemangiz ekran pastida chapga-o'ngga harakatlanadi va dronlarni otadi.\nDronlar to'lqin bo'lib keladi, ba'zilari pastga sho'ng'iydi va o'q uzadi.\nDron yoki uning o'qi tegsa jon yo'qotasiz (3 ta jon). Har to'lqin oldingisidan qiyinroq.\nBoshqaruv: sichqoncha/barmoq bilan suring — barmoq yoki tugma bosilganda kema avtomatik otadi.\nKlaviatura: ← → yoki A/D — harakat, Space — otish.",
  start(root, ctx) {
    const W = 480, H = 640;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    let state = 'idle', ship, bullets, ebullets, drones, parts, wave, score, lives, fireT, inv, keys = {}, firing = false, targetX = null, overAt = 0, waveT = 0;
    let best = U.best('star-shooter');
    const stars = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: 20 + Math.random() * 80 }));
    const DCOL = ['#5ad1a6', '#56b4f0', '#a78bfa', '#f472b6', '#ffb547'];

    function newGame() {
      ship = { x: W / 2, y: H - 60 }; bullets = []; ebullets = []; parts = []; wave = 0; score = 0; lives = 3; fireT = 0; inv = 0;
      nextWave(); state = 'play'; upd();
    }
    function nextWave() {
      wave++; drones = []; waveT = 1.2;
      const rows = Math.min(3 + Math.floor(wave / 2), 6), cols = 7;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++)
        drones.push({ hx: 60 + c * 60, hy: 70 + r * 46, x: 60 + c * 60, y: -40 - r * 40, hp: r === 0 && wave > 2 ? 2 : 1, col: DCOL[(r + wave) % DCOL.length], dive: null, ph: Math.random() * 6 });
    }
    function upd() { ctx.status(`To'lqin: ${wave} · Ochko: ${score} · Jon: ${'❤️'.repeat(Math.max(0, lives))}` + (best != null ? ` · Rekord: ${best}` : '')); }
    function boom(x, y, col, n = 14) { for (let i = 0; i < n; i++) { const a = Math.random() * 7, s = 40 + Math.random() * 160; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0.5 + Math.random() * 0.3, col }); } }
    function hurt() {
      if (inv > 0) return;
      lives--; boom(ship.x, ship.y, '#ffb547', 30); inv = 2; upd();
      if (lives <= 0) { state = 'over'; overAt = performance.now(); best = U.best('star-shooter', score); ctx.status(`O'yin tugadi. Ochko: ${score} · Rekord: ${best}`); }
    }
    function tap() {
      if (state === 'idle') newGame();
      else if (state === 'over' && performance.now() - overAt > 600) newGame();
      else if (state === 'pause') state = 'play';
    }
    let sway = 0;
    function update(dt) {
      // ship
      const kv = ((keys.ArrowRight || keys.d || keys.D) ? 1 : 0) - ((keys.ArrowLeft || keys.a || keys.A) ? 1 : 0);
      if (kv) { ship.x += kv * 360 * dt; targetX = null; }
      else if (targetX != null) { const d = targetX - ship.x; ship.x += Math.sign(d) * Math.min(Math.abs(d), 700 * dt); }
      ship.x = Math.max(20, Math.min(W - 20, ship.x));
      inv = Math.max(0, inv - dt);
      fireT -= dt;
      if ((firing || keys[' ']) && fireT <= 0 && lives > 0) { fireT = 0.2; bullets.push({ x: ship.x, y: ship.y - 20 }); }
      for (const b of bullets) b.y -= 560 * dt;
      bullets = bullets.filter(b => b.y > -10);
      // drones
      sway += dt; waveT -= dt;
      const sx = Math.sin(sway * 0.9) * 40, lvl = wave;
      for (const d of drones) {
        if (!d.dive) {
          const tx = d.hx + sx, ty = d.hy + Math.sin(sway * 2 + d.ph) * 4;
          d.x += (tx - d.x) * Math.min(1, dt * 4); d.y += (ty - d.y) * Math.min(1, dt * 3);
          if (waveT < 0 && Math.random() < dt * (0.03 + lvl * 0.012)) d.dive = { vx: (ship.x - d.x) * 0.6, t: 0 };
          if (waveT < 0 && Math.random() < dt * (0.04 + lvl * 0.015)) ebullets.push({ x: d.x, y: d.y + 12, vy: 200 + lvl * 15, vx: 0 });
        } else {
          d.dive.t += dt;
          d.x += (d.dive.vx + Math.sin(d.dive.t * 4) * 120) * dt; d.y += (180 + lvl * 15) * dt;
          if (d.y > H + 30) { d.dive = null; d.y = -30; d.x = d.hx; }
        }
        if (Math.abs(d.x - ship.x) < 26 && Math.abs(d.y - ship.y) < 22 && inv <= 0 && state === 'play') { d.hp = 0; boom(d.x, d.y, d.col); hurt(); }
      }
      for (const e of ebullets) { e.y += e.vy * dt; if (state === 'play' && inv <= 0 && Math.abs(e.x - ship.x) < 14 && Math.abs(e.y - ship.y) < 16) { e.y = H + 99; hurt(); } }
      ebullets = ebullets.filter(e => e.y < H + 10);
      // collisions
      for (const b of bullets) for (const d of drones) {
        if (d.hp > 0 && b.y > -5 && Math.abs(b.x - d.x) < 18 && Math.abs(b.y - d.y) < 16) {
          b.y = -99; d.hp--;
          if (d.hp <= 0) { score += d.dive ? 30 : 10; boom(d.x, d.y, d.col); upd(); }
        }
      }
      drones = drones.filter(d => d.hp > 0);
      if (!drones.length && state === 'play') { score += 50 * wave; nextWave(); upd(); }
      for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; }
      parts = parts.filter(p => p.t > 0);
    }
    function drawDrone(d) {
      g.save(); g.translate(d.x, d.y);
      g.fillStyle = d.col; g.beginPath();
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; g.lineTo(Math.cos(a) * 15, Math.sin(a) * 12); }
      g.closePath(); g.fill();
      g.strokeStyle = d.col; g.lineWidth = 2; g.beginPath(); g.moveTo(-15, 0); g.lineTo(-22, 8); g.moveTo(15, 0); g.lineTo(22, 8); g.stroke();
      g.fillStyle = '#0b0e1a'; g.beginPath(); g.arc(0, 0, 6, 0, 7); g.fill();
      g.fillStyle = d.hp > 1 ? '#fff' : '#ff6b6b'; g.beginPath(); g.arc(0, 0, 3, 0, 7); g.fill();
      g.restore();
    }
    function drawShip() {
      if (inv > 0 && Math.floor(inv * 10) % 2) return;
      g.save(); g.translate(ship.x, ship.y);
      g.fillStyle = '#e8eaf6'; g.beginPath(); g.moveTo(0, -22); g.lineTo(16, 14); g.lineTo(0, 7); g.lineTo(-16, 14); g.closePath(); g.fill();
      g.fillStyle = '#56b4f0'; g.beginPath(); g.ellipse(0, -4, 4, 8, 0, 0, 7); g.fill();
      g.fillStyle = '#ffb547'; g.beginPath(); g.moveTo(-5, 10); g.lineTo(0, 18 + Math.random() * 8); g.lineTo(5, 10); g.fill();
      g.restore();
    }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.75)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function draw(dt) {
      g.fillStyle = '#070912'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#9aa0c3';
      for (const s of stars) { if (state !== 'pause') s.y += s.s * dt; if (s.y > H) { s.y = 0; s.x = Math.random() * W; } g.globalAlpha = s.s / 100; g.fillRect(s.x, s.y, 2, 2); }
      g.globalAlpha = 1;
      if (ship) {
        drones.forEach(drawDrone);
        g.fillStyle = '#ffd95a'; for (const b of bullets) g.fillRect(b.x - 2, b.y - 8, 4, 12);
        g.fillStyle = '#ff6b6b'; for (const e of ebullets) { g.beginPath(); g.arc(e.x, e.y, 4, 0, 7); g.fill(); }
        for (const p of parts) { g.globalAlpha = Math.min(1, p.t * 2); g.fillStyle = p.col; g.fillRect(p.x - 2, p.y - 2, 4, 4); }
        g.globalAlpha = 1;
        if (lives > 0) drawShip();
        g.fillStyle = '#9aa0c3'; g.font = '15px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top';
        g.fillText(`To'lqin ${wave}   Ochko ${score}`, 10, 10); g.textAlign = 'right'; g.fillText('❤️'.repeat(Math.max(0, lives)), W - 10, 10);
        if (state === 'play' && waveT > 0) { g.textAlign = 'center'; g.fillStyle = '#ffb547'; g.font = 'bold 26px system-ui,sans-serif'; g.fillText(`${wave}-to'lqin`, W / 2, H / 2); }
      }
      if (state === 'idle') overlay('Kosmik otishma', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over') overlay("O'yin tugadi", `Ochko: ${score} · Qayta boshlash uchun bosing`);
    }
    const setT = e => { targetX = U.pos(cv, e, W, H).x; };
    ctx.on(cv, 'pointermove', setT);
    ctx.on(cv, 'pointerdown', e => { setT(e); firing = true; tap(); try { cv.setPointerCapture(e.pointerId); } catch (_) { } });
    ctx.on(cv, 'pointerup', () => { firing = false; });
    ctx.on(cv, 'pointercancel', () => { firing = false; });
    ctx.on(window, 'keydown', e => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      keys[e.key] = true;
      if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) tap();
    });
    ctx.on(window, 'keyup', e => { keys[e.key] = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') { state = 'pause'; firing = false; keys = {}; } });
    ctx.status('Boshlash uchun bosing' + (best != null ? ' · Rekord: ' + best : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); draw(dt); });
  },
});
