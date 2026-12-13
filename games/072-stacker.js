GAMES.register({
  n: 72,
  id: 'stacker',
  name: 'Minora qur',
  cat: 'arkada',
  icon: '🏗️',
  players: '1 kishi',
  desc: "Harakatlanayotgan blokni aniq tashlab, eng baland minorani quring.",
  rules: "Blok chapdan-o'ngga harakatlanadi. Bosganingizda u pastdagi blok ustiga tushadi.\nPastdagi blokdan chiqib qolgan qismi kesilib tushib ketadi — blok torayadi.\nAniq tushirsangiz (\"Zo'r!\") blok kesilmaydi, ketma-ket 3 ta aniq tushirish blokni biroz kengaytiradi.\nBlok butunlay yonga tushsa o'yin tugaydi. Ochko — qavatlar soni.\nBoshqaruv: ekranni bosish, Space yoki Enter.",
  start(root, ctx) {
    const W = 480, H = 640, BH = 26, BASEW = 220;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    let state = 'idle', stack, cur, dirX, speed, camY, camTarget, falling, combo, flash, overAt = 0;
    let best = U.best('stacker');
    const color = i => `hsl(${(i * 11 + 190) % 360},65%,${58 - (i % 2) * 6}%)`;

    function newGame() {
      stack = [{ x: (W - BASEW) / 2, w: BASEW }];
      falling = []; combo = 0; flash = 0; camY = 0; camTarget = 0; speed = 190;
      spawn(); state = 'play'; upd();
    }
    function spawn() {
      const top = stack[stack.length - 1];
      dirX = stack.length % 2 ? 1 : -1;
      cur = { x: dirX > 0 ? -top.w : W, w: top.w };
      speed = Math.min(190 + stack.length * 9, 520);
    }
    const level = i => H - 80 - i * BH; // y of stack index i (top edge)
    function upd() { ctx.status(`Qavat: ${stack.length - 1}` + (best != null ? ` · Rekord: ${best}` : '')); }
    function drop() {
      if (state === 'idle') { newGame(); return; }
      if (state === 'over') { if (performance.now() - overAt > 600) newGame(); return; }
      if (state === 'pause') { state = 'play'; return; }
      const top = stack[stack.length - 1], i = stack.length;
      const l = Math.max(cur.x, top.x), r = Math.min(cur.x + cur.w, top.x + top.w);
      if (r - l <= 0) {
        falling.push({ x: cur.x, y: level(i), w: cur.w, vy: 0, c: color(i) });
        cur = null; state = 'over'; overAt = performance.now();
        const sc = stack.length - 1; best = U.best('stacker', sc);
        ctx.status(`Minora qulab tushdi! Qavatlar: ${sc} · Rekord: ${best}`);
        return;
      }
      let nb;
      if (Math.abs(cur.x - top.x) <= 5) {
        combo++; flash = 0.4;
        nb = { x: top.x, w: top.w };
        if (combo >= 3) { const grow = Math.min(16, BASEW - nb.w); nb.x -= grow / 2; nb.w += grow; nb.x = Math.max(0, Math.min(W - nb.w, nb.x)); }
      } else {
        combo = 0;
        nb = { x: l, w: r - l };
        if (cur.x < l) falling.push({ x: cur.x, y: level(i), w: l - cur.x, vy: 0, c: color(i) });
        if (cur.x + cur.w > r) falling.push({ x: r, y: level(i), w: cur.x + cur.w - r, vy: 0, c: color(i) });
      }
      stack.push(nb);
      camTarget = Math.max(0, (stack.length - 12) * BH);
      upd(); spawn();
    }
    function update(dt) {
      if (cur) {
        cur.x += dirX * speed * dt;
        const top = stack[stack.length - 1];
        const minX = Math.min(-cur.w * 0.3, top.x - cur.w), maxX = Math.max(W - cur.w * 0.7, top.x + top.w);
        if (cur.x > maxX) { cur.x = maxX; dirX = -1; }
        if (cur.x < minX) { cur.x = minX; dirX = 1; }
      }
    }
    function anim(dt) {
      if (camY == null) return;
      camY += (camTarget - camY) * Math.min(1, dt * 5);
      for (const f of falling) { f.vy += 1400 * dt; f.y += f.vy * dt; }
      falling = falling.filter(f => f.y - camY < H + 200);
      flash = Math.max(0, flash - dt);
    }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.7)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function block(x, y, w, c) { g.fillStyle = c; g.fillRect(x, y + camY, w, BH - 1); g.fillStyle = 'rgba(255,255,255,.18)'; g.fillRect(x, y + camY, w, 4); }
    function draw() {
      const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#0b0e1a'); grd.addColorStop(1, '#1d2246');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      if (stack) {
        g.fillStyle = '#2f3555'; g.fillRect(0, level(0) + BH + camY, W, 200);
        stack.forEach((b, i) => { const y = level(i); if (y + camY > -BH && y + camY < H) block(b.x, y, b.w, i ? color(i) : '#4a5078'); });
        if (cur && state !== 'over') block(cur.x, level(stack.length), cur.w, color(stack.length));
        for (const f of falling) block(f.x, f.y, f.w, f.c);
        g.fillStyle = '#e8eaf6'; g.font = 'bold 40px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top';
        g.fillText(stack.length - 1, W / 2, 20);
        if (flash > 0) { g.globalAlpha = flash / 0.4; g.fillStyle = '#ffb547'; g.font = 'bold 24px system-ui,sans-serif'; g.fillText(combo >= 3 ? "Zo'r! +" : "Zo'r!", W / 2, 70); g.globalAlpha = 1; }
      }
      if (state === 'idle') overlay('Minora qur', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over' && !falling.length) overlay('Minora qulab tushdi', `${stack.length - 1} qavat · Qayta boshlash uchun bosing`);
    }
    ctx.on(cv, 'pointerdown', e => { e.preventDefault(); drop(); });
    ctx.on(window, 'keydown', e => { if ((e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') && !e.repeat) { e.preventDefault(); drop(); } });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') state = 'pause'; });
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best}` : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); if (state !== 'pause') anim(dt); draw(); });
  },
});
