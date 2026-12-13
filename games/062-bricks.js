GAMES.register({
  n: 62,
  id: 'bricks',
  name: "G'isht sindirish",
  cat: 'arkada',
  icon: '🧱',
  players: '1 kishi',
  desc: "Taxtacha bilan to'pni qaytarib, barcha g'ishtlarni sindiring.",
  rules: "To'pni taxtacha bilan qaytaring va barcha g'ishtlarni sindiring.\nTo'p pastga tushib ketsa bitta jon yo'qotasiz (3 ta jon).\nHar bosqichda g'ishtlar ko'payadi, to'p tezlashadi. Ba'zi g'ishtlar 2 marta urishni talab qiladi.\nBoshqaruv: sichqoncha/barmoq bilan taxtachani suring yoki ← → strelkalar. To'pni otish — bosish yoki Space.",
  start(root, ctx) {
    const W = 480, H = 640;
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    const COLS = 8, BW = 54, BH = 20, GAP = 4, OX = (W - (COLS * BW + (COLS - 1) * GAP)) / 2, OY = 80;
    const COLORS = ['#ff6b6b', '#ffb547', '#ffd95a', '#5ad1a6', '#56b4f0', '#a78bfa', '#f472b6'];
    let state = 'idle', level, lives, score, bricks, ball, pad, keys = {}, overAt = 0, best = U.best('bricks');
    pad = { x: W / 2, w: 86, y: H - 40 };

    function buildLevel() {
      bricks = [];
      const rows = Math.min(4 + level, 9);
      for (let r = 0; r < rows; r++) for (let c = 0; c < COLS; c++) {
        if (level > 1 && (r + c + level) % 7 === 0) continue; // some gaps
        const hp = (level >= 2 && r < Math.min(level - 1, 3)) ? 2 : 1;
        bricks.push({ x: OX + c * (BW + GAP), y: OY + r * (BH + GAP), hp, col: COLORS[r % COLORS.length] });
      }
      resetBall();
    }
    function resetBall() { ball = { x: pad.x, y: pad.y - 10, vx: 0, vy: 0, r: 7, stuck: true }; }
    function speed() { return 300 + level * 35; }
    function launch() {
      if (!ball.stuck) return;
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.6;
      ball.vx = Math.cos(a) * speed(); ball.vy = Math.sin(a) * speed(); ball.stuck = false;
    }
    function newGame() { level = 1; lives = 3; score = 0; buildLevel(); state = 'play'; upd(); }
    function upd() { ctx.status(`Bosqich: ${level} · Ochko: ${score} · Jon: ${'❤️'.repeat(Math.max(0, lives))}` + (best != null ? ` · Rekord: ${best}` : '')); }
    function gameOver() { state = 'over'; overAt = performance.now(); best = U.best('bricks', score); ctx.status(`O'yin tugadi. Ochko: ${score} · Rekord: ${best}`); }

    function tap() {
      if (state === 'idle') newGame();
      else if (state === 'over') { if (performance.now() - overAt > 600) newGame(); }
      else if (state === 'pause') state = 'play';
      else if (state === 'between') { level++; buildLevel(); state = 'play'; upd(); }
      else launch();
    }

    function update(dt) {
      const kv = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0);
      pad.x += kv * 520 * dt;
      pad.x = Math.max(pad.w / 2, Math.min(W - pad.w / 2, pad.x));
      if (ball.stuck) { ball.x = pad.x; ball.y = pad.y - ball.r - 1; return; }
      const sp = Math.hypot(ball.vx, ball.vy) * dt, n = Math.max(1, Math.ceil(sp / 3));
      for (let i = 0; i < n; i++) { if (substep(dt / n)) return; }
    }
    function substep(dt) {
      const b = ball;
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx); }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx); }
      if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy); }
      if (b.y > H + 20) {
        lives--; if (lives <= 0) { gameOver(); return true; }
        resetBall(); upd(); return true;
      }
      // paddle
      if (b.vy > 0 && b.y + b.r >= pad.y && b.y + b.r <= pad.y + 14 && b.x > pad.x - pad.w / 2 - b.r && b.x < pad.x + pad.w / 2 + b.r) {
        const off = Math.max(-1, Math.min(1, (b.x - pad.x) / (pad.w / 2)));
        const a = -Math.PI / 2 + off * 1.05, s = speed();
        b.vx = Math.cos(a) * s; b.vy = Math.sin(a) * s; b.y = pad.y - b.r;
      }
      // bricks
      for (let i = 0; i < bricks.length; i++) {
        const k = bricks[i];
        const cx = Math.max(k.x, Math.min(b.x, k.x + BW)), cy = Math.max(k.y, Math.min(b.y, k.y + BH));
        const dx = b.x - cx, dy = b.y - cy;
        if (dx * dx + dy * dy <= b.r * b.r) {
          const ox = Math.min(b.x + b.r - k.x, k.x + BW - (b.x - b.r)), oy = Math.min(b.y + b.r - k.y, k.y + BH - (b.y - b.r));
          if (ox < oy) b.vx = b.x < k.x + BW / 2 ? -Math.abs(b.vx) : Math.abs(b.vx);
          else b.vy = b.y < k.y + BH / 2 ? -Math.abs(b.vy) : Math.abs(b.vy);
          k.hp--; score += 10;
          if (k.hp <= 0) bricks.splice(i, 1);
          upd();
          if (!bricks.length) { score += 100 * level; state = 'between'; upd(); return true; }
          break;
        }
      }
      return false;
    }

    function rr(x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.75)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function draw() {
      g.fillStyle = '#0b0e1a'; g.fillRect(0, 0, W, H);
      if (bricks) for (const k of bricks) {
        g.fillStyle = k.col; g.globalAlpha = k.hp > 1 ? 1 : 0.85; rr(k.x, k.y, BW, BH, 4); g.fill(); g.globalAlpha = 1;
        if (k.hp > 1) { g.strokeStyle = '#fff'; g.lineWidth = 2; rr(k.x + 2, k.y + 2, BW - 4, BH - 4, 3); g.stroke(); }
      }
      g.fillStyle = '#5ad1a6'; rr(pad.x - pad.w / 2, pad.y, pad.w, 12, 6); g.fill();
      if (ball) { g.fillStyle = '#fff'; g.beginPath(); g.arc(ball.x, ball.y, ball.r, 0, 7); g.fill(); }
      g.fillStyle = '#9aa0c3'; g.font = '15px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top';
      if (state !== 'idle') { g.fillText(`Bosqich ${level}   Ochko ${score}`, 10, 10); g.textAlign = 'right'; g.fillText('❤️'.repeat(Math.max(0, lives)), W - 10, 10); }
      if (state === 'play' && ball.stuck) { g.textAlign = 'center'; g.fillStyle = '#e8eaf6'; g.fillText("To'pni otish uchun bosing", W / 2, H / 2 + 60); }
      if (state === 'idle') overlay("G'isht sindirish", 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'between') overlay(`${level}-bosqich tugadi! 🎉`, 'Keyingi bosqich uchun bosing');
      else if (state === 'over') overlay("O'yin tugadi", `Ochko: ${score} · Qayta boshlash uchun bosing`);
    }

    const movePad = e => { const p = U.pos(cv, e, W, H); pad.x = Math.max(pad.w / 2, Math.min(W - pad.w / 2, p.x)); };
    ctx.on(cv, 'pointermove', movePad);
    ctx.on(cv, 'pointerdown', e => { movePad(e); tap(); });
    ctx.on(window, 'keydown', e => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      keys[e.key] = true;
      if (e.key === ' ' || e.key === 'Enter') tap();
    });
    ctx.on(window, 'keyup', e => { keys[e.key] = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') state = 'pause'; });
    ctx.status('Boshlash uchun bosing' + (best != null ? ' · Rekord: ' + best : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); draw(); });
  },
});
