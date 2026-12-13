GAMES.register({
  n: 71,
  id: 'catcher',
  name: 'Savat',
  cat: 'arkada',
  icon: '🧺',
  players: '1 kishi',
  desc: "Savat bilan tushayotgan mevalarni tuting, bombalardan qoching.",
  rules: "Yuqoridan mevalar tushadi — ularni savat bilan tuting: +1 ochko (oltin olma +5).\nMevani tushirib yuborsangiz yoki bombani tutsangiz bitta jon yo'qotasiz (3 ta jon).\nVaqt o'tgan sari mevalar tezroq tushadi.\nBoshqaruv: sichqoncha/barmoq bilan savatni suring yoki ← → (A/D) tugmalari.",
  start(root, ctx) {
    const W = 480, H = 640, BWID = 90, BY = H - 60;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    const FRUITS = ['🍎', '🍊', '🍇', '🍌', '🍓', '🍐', '🍑', '🍒'];
    let state = 'idle', bx = W / 2, items, score, lives, spawnT, t, keys = {}, targetX = null, overAt = 0, fx = [];
    let best = U.best('catcher');

    function newGame() { items = []; fx = []; score = 0; lives = 3; spawnT = 0.5; t = 0; state = 'play'; upd(); }
    function upd() { ctx.status(`Ochko: ${score} · Jon: ${'❤️'.repeat(Math.max(0, lives))}` + (best != null ? ` · Rekord: ${best}` : '')); }
    function lose(x, y) {
      lives--; fx.push({ x, y, t: 0.7, txt: '−❤️', col: '#ff6b6b' }); upd();
      if (lives <= 0) { state = 'over'; overAt = performance.now(); best = U.best('catcher', score); ctx.status(`O'yin tugadi. Ochko: ${score} · Rekord: ${best}`); }
    }
    function tap() {
      if (state === 'idle') newGame();
      else if (state === 'over' && performance.now() - overAt > 600) newGame();
      else if (state === 'pause') state = 'play';
    }
    function update(dt) {
      t += dt;
      const kv = ((keys.ArrowRight || keys.d || keys.D) ? 1 : 0) - ((keys.ArrowLeft || keys.a || keys.A) ? 1 : 0);
      if (kv) { bx += kv * 460 * dt; targetX = null; }
      else if (targetX != null) { const d = targetX - bx; bx += Math.sign(d) * Math.min(Math.abs(d), 900 * dt); }
      bx = Math.max(BWID / 2, Math.min(W - BWID / 2, bx));
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = Math.max(0.35, 1.0 - t * 0.012) * (0.7 + Math.random() * 0.6);
        const r = Math.random(), bombP = Math.min(0.3, 0.1 + t * 0.003);
        const kind = r < bombP ? 'bomb' : r < bombP + 0.05 ? 'gold' : 'fruit';
        items.push({ x: 24 + Math.random() * (W - 48), y: -20, vy: 150 + t * 4 + Math.random() * 80, kind, e: kind === 'bomb' ? '💣' : kind === 'gold' ? '🌟' : U.pick(FRUITS), rot: (Math.random() - 0.5) * 2, a: 0 });
      }
      for (const it of items) {
        const py = it.y; it.y += it.vy * dt; it.a += it.rot * dt;
        if (!it.done && py < BY && it.y >= BY - 4 && Math.abs(it.x - bx) < BWID / 2 + 6) {
          it.done = true;
          if (it.kind === 'bomb') { lose(it.x, BY - 20); fx.push({ x: it.x, y: BY - 10, t: 0.5, txt: '💥', col: '#fff' }); }
          else { const p = it.kind === 'gold' ? 5 : 1; score += p; fx.push({ x: it.x, y: BY - 20, t: 0.6, txt: '+' + p, col: '#5ad1a6' }); upd(); }
          if (state !== 'play') return;
        }
        if (!it.done && it.y > H + 20) { it.done = true; if (it.kind !== 'bomb') { lose(it.x, H - 30); if (state !== 'play') return; } }
      }
      items = items.filter(it => !it.done);
      for (const f of fx) { f.t -= dt; f.y -= 40 * dt; }
      fx = fx.filter(f => f.t > 0);
    }
    function overlay(tt, s) {
      g.fillStyle = 'rgba(11,14,26,.75)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(tt, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function draw() {
      const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#16324a'); grd.addColorStop(1, '#0f1d2a');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      g.fillStyle = '#1f4a2c'; g.fillRect(0, H - 24, W, 24);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      if (items) for (const it of items) { g.save(); g.translate(it.x, it.y); g.rotate(it.a); g.font = '34px system-ui,sans-serif'; g.fillText(it.e, 0, 0); g.restore(); }
      // basket
      g.fillStyle = '#b07a3e'; g.beginPath(); g.moveTo(bx - BWID / 2, BY); g.lineTo(bx + BWID / 2, BY); g.lineTo(bx + BWID / 2 - 12, BY + 38); g.lineTo(bx - BWID / 2 + 12, BY + 38); g.closePath(); g.fill();
      g.strokeStyle = '#7a4f22'; g.lineWidth = 2;
      for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(bx - BWID / 2 + 4, BY + i * 9.5); g.lineTo(bx + BWID / 2 - 4, BY + i * 9.5); g.stroke(); }
      g.strokeStyle = '#d9a566'; g.lineWidth = 5; g.beginPath(); g.moveTo(bx - BWID / 2 - 3, BY); g.lineTo(bx + BWID / 2 + 3, BY); g.stroke();
      g.font = 'bold 20px system-ui,sans-serif';
      for (const f of fx) { g.globalAlpha = Math.max(0, f.t / 0.6); g.fillStyle = f.col; g.fillText(f.txt, f.x, f.y); }
      g.globalAlpha = 1;
      if (state !== 'idle') {
        g.fillStyle = '#e8eaf6'; g.font = '16px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top';
        g.fillText('Ochko ' + score, 10, 10); g.textAlign = 'right'; g.fillText('❤️'.repeat(Math.max(0, lives)), W - 10, 10);
      }
      if (state === 'idle') overlay('Savat', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over') overlay("O'yin tugadi", `Ochko: ${score} · Qayta boshlash uchun bosing`);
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
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best}` : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); draw(); });
  },
});
