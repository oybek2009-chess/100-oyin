GAMES.register({
  n: 79,
  id: 'lanes',
  name: 'Poyga',
  cat: 'arkada',
  icon: '🏎️',
  players: '1 kishi',
  desc: "Uch yo'lakli yo'lda mashinalarni chetlab o'tib, iloji boricha uzoqqa boring.",
  rules: "Mashinangiz o'zi oldinga harakatlanadi. Yo'lak almashtirib, oldingi mashinalarga urilmang.\nTezlik asta-sekin oshib boradi. Ochko — bosib o'tilgan masofa va quvib o'tilgan mashinalar.\nBoshqaruv: ← → (A/D) tugmalari, ekranning chap/o'ng yarmini bosish yoki barmoq bilan surish.",
  start(root, ctx) {
    const W = 480, H = 640, LANES = 3, LW = 110, RX = (W - LANES * LW) / 2, CW = 56, CH = 96, PY = H - 130;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    const laneX = l => RX + LW * l + LW / 2;
    const CARCOL = ['#56b4f0', '#a78bfa', '#5ad1a6', '#f472b6', '#e8eaf6', '#ffd95a'];
    let state = 'idle', lane, px, cars, speed, dist, passed, spawnD, roadOff = 0, overAt = 0, tilt = 0;
    let best = U.best('lanes');

    function newGame() { lane = 1; px = laneX(1); cars = []; speed = 260; dist = 0; passed = 0; spawnD = 300; state = 'play'; }
    const score = () => Math.floor(dist / 50) + passed * 5;
    function move(d) {
      if (state === 'idle') { newGame(); return; }
      if (state === 'over') { if (performance.now() - overAt > 600) newGame(); return; }
      if (state === 'pause') { state = 'play'; return; }
      lane = Math.max(0, Math.min(LANES - 1, lane + d));
    }
    function spawnRow() {
      const n = Math.random() < Math.min(0.55, 0.2 + dist / 30000) ? 2 : 1;
      const ls = U.shuffle([0, 1, 2]).slice(0, n);
      for (const l of ls) cars.push({ lane: l, y: -CH - Math.random() * 30, v: 0.4, col: U.pick(CARCOL), counted: false });
    }
    function update(dt) {
      speed = Math.min(260 + dist * 0.012, 720);
      dist += speed * dt;
      roadOff = (roadOff + speed * dt) % 60;
      const tx = laneX(lane), d = tx - px;
      px += Math.sign(d) * Math.min(Math.abs(d), 900 * dt);
      tilt = Math.max(-0.25, Math.min(0.25, d / 300));
      spawnD -= speed * dt;
      if (spawnD <= 0) { spawnRow(); spawnD = Math.max(430, 760 - dist * 0.006) + Math.random() * 200; }
      for (const c of cars) {
        c.y += speed * (1 - c.v) * dt; // traffic moves forward slower than us
        if (!c.counted && c.y > PY + CH) { c.counted = true; passed++; }
      }
      cars = cars.filter(c => c.y < H + CH);
      for (const c of cars) {
        if (Math.abs(laneX(c.lane) - px) < CW - 8 && Math.abs(c.y - PY) < CH - 10) {
          state = 'over'; overAt = performance.now(); best = U.best('lanes', score());
          ctx.status(`Avariya! Ochko: ${score()} · Rekord: ${best}`); return;
        }
      }
      ctx.status(`Ochko: ${score()} · Tezlik: ${Math.round(speed / 4)} km/soat` + (best != null ? ` · Rekord: ${best}` : ''));
    }
    function car(x, y, col, rot, me) {
      g.save(); g.translate(x + CW / 2 - CW / 2, y); g.translate(0, CH / 2); g.rotate(rot || 0); g.translate(-CW / 2, -CH / 2);
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(4, 6, CW, CH);
      g.fillStyle = col; g.beginPath(); if (g.roundRect) g.roundRect(0, 0, CW, CH, 12); else g.rect(0, 0, CW, CH); g.fill();
      g.fillStyle = '#1b2033'; g.fillRect(8, me ? 22 : CH - 40, CW - 16, 18); g.fillRect(8, me ? CH - 30 : 16, CW - 16, 12);
      g.fillStyle = me ? '#fff6c0' : '#ff6b6b';
      if (me) { g.fillRect(6, 2, 10, 5); g.fillRect(CW - 16, 2, 10, 5); } else { g.fillRect(6, CH - 7, 10, 5); g.fillRect(CW - 16, CH - 7, 10, 5); }
      g.restore();
    }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.72)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function draw() {
      g.fillStyle = '#1f3a24'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#2b2f3a'; g.fillRect(RX, 0, LANES * LW, H);
      g.fillStyle = '#e8eaf6'; g.fillRect(RX - 6, 0, 6, H); g.fillRect(RX + LANES * LW, 0, 6, H);
      g.fillStyle = 'rgba(255,255,255,.6)';
      for (let l = 1; l < LANES; l++) for (let y = -60 + roadOff; y < H; y += 60) g.fillRect(RX + l * LW - 2, y, 4, 32);
      g.fillStyle = '#2d5a33'; for (let y = -60 + roadOff; y < H; y += 60) { g.fillRect(14, y, 16, 16); g.fillRect(W - 30, y + 30, 16, 16); }
      if (cars) for (const c of cars) car(laneX(c.lane) - CW / 2, c.y - CH / 2, c.col, 0, false);
      car((px ?? laneX(1)) - CW / 2, PY - CH / 2, '#ffb547', state === 'play' ? tilt : 0, true);
      if (state !== 'idle' && dist != null) { g.fillStyle = '#e8eaf6'; g.font = 'bold 20px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText(score(), W / 2, 10); }
      if (state === 'idle') overlay('Poyga', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over') overlay('Avariya!', `Ochko: ${score()} · Qayta boshlash uchun bosing`);
    }
    let sx = null, sy = 0, moved = false;
    ctx.on(cv, 'pointerdown', e => { e.preventDefault(); sx = e.clientX; sy = e.clientY; moved = false; });
    ctx.on(cv, 'pointermove', e => {
      if (sx == null || state !== 'play') return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(e.clientY - sy)) { move(dx > 0 ? 1 : -1); sx = e.clientX; moved = true; }
    });
    ctx.on(cv, 'pointerup', e => {
      if (sx == null) return; sx = null;
      if (moved) return;
      if (state !== 'play') { move(0); return; }
      const p = U.pos(cv, e, W, H); move(p.x < W / 2 ? -1 : 1);
    });
    ctx.on(window, 'keydown', e => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      if (e.repeat) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') move(-1);
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') move(1);
      else if ((e.key === ' ' || e.key === 'Enter') && state !== 'play') move(0);
    });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') state = 'pause'; });
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best}` : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); draw(); });
  },
});
