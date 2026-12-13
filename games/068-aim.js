GAMES.register({
  n: 68,
  id: 'aim',
  name: 'Nishonga ol',
  cat: 'arkada',
  icon: '🎯',
  players: '1 kishi',
  desc: "Kichrayib borayotgan nishonlarni 30 soniya ichida tez va aniq bosing.",
  rules: "Ekranda nishonlar paydo bo'ladi va asta-sekin kichrayib yo'qoladi.\nNishonni bosing: markazga qanchalik yaqin va qanchalik tez bossangiz, shuncha ko'p ochko (10–30).\nBo'sh joyni bosish aniqlikni pasaytiradi. O'yin 30 soniya davom etadi.\nOxirida ochko, urilgan nishonlar va aniqlik (%) ko'rsatiladi.\nBoshqaruv: sichqoncha yoki barmoq.",
  start(root, ctx) {
    const W = 600, H = 400, DUR = 30, R0 = 34;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    let state = 'idle', targets, fx, score, hits, shots, missed, left, spawnT, overAt = 0, best = U.best('aim');

    function newGame() { targets = []; fx = []; score = 0; hits = 0; shots = 0; missed = 0; left = DUR; spawnT = 0; state = 'play'; }
    const acc = () => shots ? Math.round(hits / shots * 100) : 100;
    function upd() { ctx.status(`Ochko: ${score} · Urildi: ${hits} · Aniqlik: ${acc()}% · ⏱ ${Math.ceil(left)}` + (best != null ? ` · Rekord: ${best}` : '')); }
    function end() {
      state = 'over'; overAt = performance.now(); best = U.best('aim', score);
      ctx.status(`Vaqt tugadi! Ochko: ${score} · Urildi: ${hits} · O'tkazildi: ${missed} · Aniqlik: ${acc()}% · Rekord: ${best}`);
    }
    function spawn() {
      const life = Math.max(1.1, 2.2 - (DUR - left) * 0.03);
      let x, y, tries = 0;
      do { x = R0 + 10 + Math.random() * (W - 2 * R0 - 20); y = R0 + 40 + Math.random() * (H - 2 * R0 - 50); tries++; }
      while (tries < 20 && targets.some(t => Math.hypot(t.x - x, t.y - y) < R0 * 2.2));
      targets.push({ x, y, age: 0, life });
    }
    const radius = t => R0 * Math.max(0, 1 - t.age / t.life);
    function click(p) {
      if (state === 'idle') { newGame(); return; }
      if (state === 'over') { if (performance.now() - overAt > 700) newGame(); return; }
      if (state === 'pause') { state = 'play'; return; }
      shots++;
      for (let i = targets.length - 1; i >= 0; i--) {
        const t = targets[i], r = radius(t), d = Math.hypot(p.x - t.x, p.y - t.y);
        if (d <= r + 3) {
          const pts = Math.round(10 + 10 * (1 - d / Math.max(r, 1)) + 10 * (1 - t.age / t.life));
          score += pts; hits++; targets.splice(i, 1);
          fx.push({ x: t.x, y: t.y, t: 0.6, txt: '+' + pts, col: '#5ad1a6' });
          upd(); return;
        }
      }
      fx.push({ x: p.x, y: p.y, t: 0.4, txt: '✕', col: '#ff6b6b' });
      upd();
    }
    function update(dt) {
      left -= dt;
      if (left <= 0) { left = 0; end(); return; }
      spawnT -= dt;
      const maxT = 2 + Math.floor((DUR - left) / 10);
      if (spawnT <= 0 && targets.length < maxT) { spawn(); spawnT = Math.max(0.35, 0.8 - (DUR - left) * 0.015); }
      for (const t of targets) t.age += dt;
      const before = targets.length;
      targets = targets.filter(t => t.age < t.life);
      missed += before - targets.length;
      upd();
    }
    function overlay(t, s, s2) {
      g.fillStyle = 'rgba(11,14,26,.78)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 30);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 10);
      if (s2) g.fillText(s2, W / 2, H / 2 + 38);
    }
    function draw(dt) {
      g.fillStyle = '#0b0e1a'; g.fillRect(0, 0, W, H);
      g.strokeStyle = '#161b30'; g.lineWidth = 1;
      for (let x = 0; x < W; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
      for (let y = 0; y < H; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
      if (targets) {
        for (const t of targets) {
          const r = radius(t);
          [['#ff6b6b', 1], ['#f5f5f5', 0.7], ['#ff6b6b', 0.42], ['#f5f5f5', 0.16]].forEach(([c, k]) => { g.fillStyle = c; g.beginPath(); g.arc(t.x, t.y, r * k, 0, 7); g.fill(); });
        }
        g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 18px system-ui,sans-serif';
        for (const f of fx) { if (state === 'play') { f.t -= dt; f.y -= 30 * dt; } g.globalAlpha = Math.max(0, f.t / 0.6); g.fillStyle = f.col; g.fillText(f.txt, f.x, f.y); }
        g.globalAlpha = 1; fx = fx.filter(f => f.t > 0);
        g.fillStyle = '#9aa0c3'; g.font = '15px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top';
        g.fillText(`Ochko ${score}   Aniqlik ${acc()}%`, 10, 10); g.textAlign = 'right'; g.fillText(`⏱ ${Math.ceil(left)}`, W - 10, 10);
        g.fillStyle = '#ffb547'; g.fillRect(0, H - 4, W * left / DUR, 4);
      }
      if (state === 'idle') overlay('Nishonga ol', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over') overlay('Vaqt tugadi!', `Ochko: ${score} · Urildi: ${hits} · Aniqlik: ${acc()}%`, 'Qayta boshlash uchun bosing');
    }
    ctx.on(cv, 'pointerdown', e => { e.preventDefault(); click(U.pos(cv, e, W, H)); });
    ctx.on(window, 'keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && state !== 'play') { e.preventDefault(); click({ x: -99, y: -99 }); } });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') state = 'pause'; });
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best}` : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); draw(dt); });
  },
});
