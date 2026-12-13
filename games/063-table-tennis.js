GAMES.register({
  n: 63,
  id: 'table-tennis',
  name: 'Stol tennisi',
  cat: 'arkada',
  icon: '🏓',
  players: '1 kishi',
  desc: "Kompyuterga qarshi raketka bilan to'p o'ynang — 7 ochkogacha.",
  rules: "Siz chap raketkani boshqarasiz, kompyuter — o'ngdagisini.\nTo'pni qaytara olmagan tomon raqibiga ochko beradi. Birinchi bo'lib 7 ochko to'plagan yutadi.\nTo'p raketkaning chetiga tegsa qiyaroq qaytadi va har zarbada biroz tezlashadi.\nBoshqaruv: sichqoncha/barmoq bilan yuqori-pastga suring yoki ↑ ↓ (W/S) tugmalari.\nQiyinlik darajasini tanlashingiz mumkin.",
  start(root, ctx) {
    const W = 600, H = 400, PW = 10, PH = 70, WIN = 7;
    const diffSel = U.el('select', {}, [
      U.el('option', { value: '0', text: 'Oson' }), U.el('option', { value: '1', text: "O'rta", selected: true }), U.el('option', { value: '2', text: 'Qiyin' })]);
    root.append(U.el('div', { class: 'row' }, [U.el('span', { class: 'muted', text: 'Qiyinlik:' }), diffSel]));
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    let state = 'idle', me, ai, ball, sMe, sAi, serveT, keys = {}, overAt = 0, aiErr = 0, targetY = null;
    const AI_SPEED = [220, 320, 430], AI_ERR = [45, 25, 10];
    let best = U.best('table-tennis');

    function newGame() { me = { y: H / 2 }; ai = { y: H / 2 }; sMe = 0; sAi = 0; serve(Math.random() < 0.5 ? 1 : -1); state = 'play'; upd(); }
    function serve(dir) { ball = { x: W / 2, y: H / 2, vx: 0, vy: 0, dir }; serveT = 0.9; }
    function upd() { ctx.status(`Siz ${sMe} : ${sAi} Kompyuter` + (best != null ? ` · Eng yaxshi farq: +${best}` : '')); }
    function point(toMe) {
      if (toMe) sMe++; else sAi++;
      upd();
      if (sMe >= WIN || sAi >= WIN) {
        state = 'over'; overAt = performance.now();
        if (sMe > sAi) { best = U.best('table-tennis', sMe - sAi); ctx.status(`Siz yutdingiz! 🎉 ${sMe} : ${sAi}`); }
        else ctx.status(`Yutqazdingiz. ${sMe} : ${sAi}`);
        return;
      }
      serve(toMe ? -1 : 1);
    }
    function tap() {
      if (state === 'idle') newGame();
      else if (state === 'over' && performance.now() - overAt > 600) newGame();
      else if (state === 'pause') state = 'play';
    }
    function update(dt) {
      const kv = ((keys.ArrowDown || keys.s || keys.S) ? 1 : 0) - ((keys.ArrowUp || keys.w || keys.W) ? 1 : 0);
      if (kv) { me.y += kv * 420 * dt; targetY = null; }
      else if (targetY != null) { const d = targetY - me.y; me.y += Math.sign(d) * Math.min(Math.abs(d), 900 * dt); }
      me.y = Math.max(PH / 2, Math.min(H - PH / 2, me.y));
      // AI
      const lvl = +diffSel.value;
      let aim = H / 2;
      if (ball.vx > 0) aim = ball.y + aiErr;
      const d = aim - ai.y;
      ai.y += Math.sign(d) * Math.min(Math.abs(d), AI_SPEED[lvl] * dt);
      ai.y = Math.max(PH / 2, Math.min(H - PH / 2, ai.y));

      if (serveT > 0) {
        serveT -= dt;
        if (serveT <= 0) { const a = (Math.random() - 0.5) * 0.7; ball.vx = Math.cos(a) * 300 * ball.dir; ball.vy = Math.sin(a) * 300; }
        return;
      }
      const n = Math.max(1, Math.ceil(Math.hypot(ball.vx, ball.vy) * dt / 4));
      for (let i = 0; i < n; i++) if (sub(dt / n)) return;
    }
    function hit(p, side) {
      const off = Math.max(-1, Math.min(1, (ball.y - p.y) / (PH / 2)));
      const sp = Math.min(Math.hypot(ball.vx, ball.vy) * 1.06 + 8, 820);
      const a = off * 1.0;
      ball.vx = Math.cos(a) * sp * side; ball.vy = Math.sin(a) * sp;
      if (side === 1) aiErr = (Math.random() - 0.5) * 2 * AI_ERR[+diffSel.value] * (1 + sp / 600);
    }
    function sub(dt) {
      const b = ball, R = 7;
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.y < R) { b.y = R; b.vy = Math.abs(b.vy); }
      if (b.y > H - R) { b.y = H - R; b.vy = -Math.abs(b.vy); }
      const lx = 20 + PW, rx = W - 20 - PW;
      if (b.vx < 0 && b.x - R <= lx && b.x - R >= lx - 14 && Math.abs(b.y - me.y) <= PH / 2 + R) { b.x = lx + R; hit(me, 1); }
      if (b.vx > 0 && b.x + R >= rx && b.x + R <= rx + 14 && Math.abs(b.y - ai.y) <= PH / 2 + R) { b.x = rx - R; hit(ai, -1); }
      if (b.x < -20) { point(false); return true; }
      if (b.x > W + 20) { point(true); return true; }
      return false;
    }
    function overlay(t, s) {
      g.fillStyle = 'rgba(11,14,26,.75)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(t, W / 2, H / 2 - 22);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 18);
    }
    function draw() {
      g.fillStyle = '#0d3b3a'; g.fillRect(0, 0, W, H);
      g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 3; g.strokeRect(4, 4, W - 8, H - 8);
      g.setLineDash([10, 10]); g.beginPath(); g.moveTo(W / 2, 0); g.lineTo(W / 2, H); g.stroke(); g.setLineDash([]);
      g.lineWidth = 1; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
      if (me) {
        g.fillStyle = 'rgba(255,255,255,.25)'; g.font = 'bold 64px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top';
        g.fillText(sMe, W / 4, 20); g.fillText(sAi, W * 3 / 4, 20);
        g.fillStyle = '#ffb547'; g.fillRect(20, me.y - PH / 2, PW, PH);
        g.fillStyle = '#ff6b6b'; g.fillRect(W - 20 - PW, ai.y - PH / 2, PW, PH);
        g.fillStyle = '#fff'; g.beginPath(); g.arc(ball.x, ball.y, 7, 0, 7); g.fill();
      }
      if (state === 'idle') overlay('Stol tennisi', 'Boshlash uchun bosing');
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over') overlay(sMe > sAi ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz', `${sMe} : ${sAi} · Qayta boshlash uchun bosing`);
    }
    const setT = e => { targetY = U.pos(cv, e, W, H).y; };
    ctx.on(cv, 'pointermove', setT);
    ctx.on(cv, 'pointerdown', e => { setT(e); tap(); });
    ctx.on(window, 'keydown', e => {
      if (['ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      keys[e.key] = true;
      if (e.key === ' ' || e.key === 'Enter') tap();
    });
    ctx.on(window, 'keyup', e => { keys[e.key] = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') state = 'pause'; });
    ctx.status('Boshlash uchun bosing');
    ctx.loop(dt => { if (state === 'play') update(dt); draw(); });
  },
});
