GAMES.register({
  n: 63,
  id: 'table-tennis',
  name: 'Stol tennisi',
  cat: 'arkada',
  icon: 'gi:ping-pong-bat',
  cover: "<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"xMidYMid slice\"><defs><radialGradient id=\"table-tennis-bg\" cx=\".5\" cy=\".2\" r=\".9\"><stop offset=\"0\" stop-color=\"#2a3570\"/><stop offset=\"1\" stop-color=\"#0d1130\"/></radialGradient><linearGradient id=\"table-tennis-t\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#2f6fd8\"/><stop offset=\"1\" stop-color=\"#1b3f8f\"/></linearGradient><linearGradient id=\"table-tennis-p1\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ff9ab8\"/><stop offset=\"1\" stop-color=\"#c8305a\"/></linearGradient><linearGradient id=\"table-tennis-p2\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffe0a3\"/><stop offset=\"1\" stop-color=\"#e08a1e\"/></linearGradient><radialGradient id=\"table-tennis-ball\" cx=\".35\" cy=\".35\"><stop offset=\"0\" stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#ffcf8a\"/></radialGradient><filter id=\"table-tennis-gl\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\"><feGaussianBlur stdDeviation=\"4\"/></filter></defs><rect width=\"320\" height=\"200\" fill=\"url(#table-tennis-bg)\"/><ellipse cx=\"160\" cy=\"20\" rx=\"140\" ry=\"40\" fill=\"#6ea8ff\" fill-opacity=\".12\" filter=\"url(#table-tennis-gl)\"/><path d=\"M40 196L92 96H228L280 196Z\" fill=\"#000\" fill-opacity=\".35\" transform=\"translate(0 6)\"/><path d=\"M40 190L92 92H228L280 190Z\" fill=\"url(#table-tennis-t)\" stroke=\"#fff\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M160 92V190\" stroke=\"#fff\" stroke-opacity=\".6\" stroke-width=\"2\"/><path d=\"M40 190V198M280 190V198\" stroke=\"#0a0f2a\" stroke-width=\"6\"/><path d=\"M64 140H256\" stroke=\"#000\" stroke-opacity=\".25\" stroke-width=\"10\"/><path d=\"M66 132H254\" stroke=\"#e8ecff\" stroke-width=\"2\"/><g stroke=\"#e8ecff\" stroke-opacity=\".45\" stroke-width=\"1\"><path d=\"M68 124V132M80 124V132M92 124V132M104 124V132M116 124V132M128 124V132M140 124V132M152 124V132M164 124V132M176 124V132M188 124V132M200 124V132M212 124V132M224 124V132M236 124V132M248 124V132\"/><path d=\"M66 124H254M66 128H254\"/></g><path d=\"M66 122H254\" stroke=\"#fff\" stroke-width=\"3\"/><path d=\"M74 60Q150 -6 232 56\" fill=\"none\" stroke=\"#ffb547\" stroke-opacity=\".5\" stroke-width=\"2\" stroke-dasharray=\"3 6\"/><path d=\"M196 34Q214 40 228 52\" stroke=\"#ffcf8a\" stroke-width=\"8\" stroke-linecap=\"round\" stroke-opacity=\".3\"/><circle cx=\"234\" cy=\"58\" r=\"12\" fill=\"#ffb547\" fill-opacity=\".5\" filter=\"url(#table-tennis-gl)\"/><circle cx=\"234\" cy=\"58\" r=\"6.5\" fill=\"url(#table-tennis-ball)\"/><g transform=\"translate(52 82) rotate(-30)\"><rect x=\"-4\" y=\"16\" width=\"8\" height=\"26\" rx=\"3\" fill=\"#7a4a24\"/><circle r=\"22\" fill=\"url(#table-tennis-p1)\" stroke=\"#fff\" stroke-opacity=\".25\" stroke-width=\"2\"/><ellipse cx=\"-6\" cy=\"-8\" rx=\"9\" ry=\"5\" fill=\"#fff\" fill-opacity=\".25\"/></g><g transform=\"translate(274 70) rotate(35)\"><rect x=\"-4\" y=\"16\" width=\"8\" height=\"26\" rx=\"3\" fill=\"#7a4a24\"/><circle r=\"22\" fill=\"url(#table-tennis-p2)\" stroke=\"#fff\" stroke-opacity=\".25\" stroke-width=\"2\"/><ellipse cx=\"-6\" cy=\"-8\" rx=\"9\" ry=\"5\" fill=\"#fff\" fill-opacity=\".3\"/></g><g stroke=\"#ffd166\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M250 50l8-5M250 64l9 3M244 44l3-8\"/></g><ellipse cx=\"200\" cy=\"160\" rx=\"8\" ry=\"3\" fill=\"#000\" fill-opacity=\".3\"/></svg>",
  players: '1 kishi',
  desc: "Kompyuterga qarshi raketka bilan to'p o'ynang — 7 ochkogacha.",
  rules: "Siz chap (sariq) raketkani boshqarasiz, kompyuter — o'ngdagi qizilini.\nTo'pni qaytara olmagan tomon raqibiga ochko beradi. Birinchi bo'lib 7 ochko to'plagan yutadi.\nTo'p raketkaning chetiga tegsa qiyaroq qaytadi; har zarbada biroz tezlashadi.\nRekord — g'alabadagi eng katta ochko farqi.\nSichqoncha yoki barmoq: maydonda yuqori-pastga suring.\nKlaviatura: ↑ ↓ yoki W/S; P — pauza.\nQiyinlikni yuqoridagi tugmalar bilan tanlang (o'yin qaytadan boshlanadi).",
  start(root, ctx) {
    const W = 600, H = 400, PW = 12, PH = 74, WIN = 7, R = 7;
    const AI_SPEED = [220, 320, 430], AI_ERR = [45, 25, 10];
    let lvl = 1, state = 'idle', me = { y: H / 2, hit: 0 }, ai = { y: H / 2, hit: 0 }, ball, sMe = 0, sAi = 0, serveT = 0, keys = {}, aiErr = 0, targetY = null;
    let best = U.best('table-tennis'), parts = [], pops = [], shake = 0, t = 0, rally = 0, gen = 0, maxRally = 0, myHits = 0;

    // ---- UI
    const diff = U.seg([[0, 'Oson'], [1, 'O\'rta'], [2, 'Qiyin']], 1, v => { lvl = v; if (state !== 'idle') newGame(); });
    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const sb = U.scoreboard();
    root.append(U.el('div', { class: 'toolbar' }, [diff, pauseBtn, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    const hideOv = () => wrap.querySelectorAll('.overlay').forEach(o => o.remove());
    const ICOL = {"lu:pause":"#6ea8ff","lu:trophy":"#ffd166","gi:explosion-rays":"#ff6b6b","lu:party-popper":"#5ad1a6","gi:brick-wall":"#ff8f5a","gi:ping-pong-bat":"#ffb547","gi:spaceship":"#6ea8ff","gi:burning-meteor":"#ff8f5a","gi:ufo":"#a78bfa"};
    // overlay with a real icon (no emoji): {icon:'gi:…'|'lu:…', title, big, text, button, onClick}
    const ovl = o => { const { icon, ...r } = o; const ov = U.overlay(wrap, r); if (icon) { const c = ICOL[icon] || '#ffb547'; ov.prepend(U.el('div', { class: 'pop', style: `display:grid;place-items:center;width:84px;height:84px;border-radius:24px;background:radial-gradient(circle at 50% 35%, ${c}33, ${c}0d 70%);border:1px solid ${c}55;box-shadow:0 0 30px ${c}40,inset 0 1px 0 rgba(255,255,255,.08)` }, [U.icon(icon, { size: 54, color: c })])); } return ov; };

    function board() {
      sb.set([
        { label: U.el('span', {}, [U.icon('lu:user'), ' Siz']), value: sMe, cls: 'p1', active: state === 'play' && ball && ball.vx < 0 },
        { label: U.el('span', {}, [U.icon('lu:cpu'), ' Kompyuter']), value: sAi, cls: 'p4', active: state === 'play' && ball && ball.vx > 0 },
        { label: U.el('span', {}, [U.icon('lu:trophy'), ' Rekord']), value: best != null ? '+' + best : '—', cls: 'p2' },
      ]);
    }
    function newGame() {
      gen++; me.y = ai.y = H / 2; sMe = sAi = 0; maxRally = 0; myHits = 0; parts = []; pops = []; serve(Math.random() < 0.5 ? 1 : -1);
      state = 'play'; hideOv(); pauseBtn.replaceChildren(U.icon('lu:pause'), ' Pauza'); board(); ctx.status('7 ochkogacha o\'ynaymiz!');
    }
    function serve(dir) { ball = { x: W / 2, y: H / 2, vx: 0, vy: 0, dir, trail: [] }; serveT = 1.1; rally = 0; }
    function togglePause() {
      if (state === 'play') { state = 'pause'; pauseBtn.replaceChildren(U.icon('lu:play'), ' Davom'); ovl({ icon: 'lu:pause', title: 'Pauza', text: 'Davom etish uchun tugmani yoki P ni bosing.', button: 'Davom etish', onClick: togglePause }); }
      else if (state === 'pause') { state = 'play'; pauseBtn.replaceChildren(U.icon('lu:pause'), ' Pauza'); hideOv(); }
    }
    function burst(x, y, col, n = 12, sp = 180) {
      for (let i = 0; i < n && parts.length < 160; i++) { const a = Math.random() * 6.28, v = sp * (.3 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .4 + Math.random() * .4, max: .8, c: col, r: 1.5 + Math.random() * 2 }); }
    }
    function point(toMe) {
      if (toMe) sMe++; else sAi++;
      shake = 10; burst(toMe ? W - 4 : 4, ball.y, toMe ? '#ffb547' : '#ff6b9a', 26, 260);
      pops.push({ x: toMe ? W * .75 : W * .25, y: H / 2, txt: '+1', col: toMe ? '#ffb547' : '#ff6b9a', life: 1.2 });
      ctx.sound(toMe ? 'coin' : 'error');
      board();
      if (sMe >= WIN || sAi >= WIN) {
        state = 'over'; ball.vx = ball.vy = 0;
        const won = sMe > sAi, margin = sMe - sAi; let rec = false;
        if (won) { const old = best; best = U.best('table-tennis', margin); rec = old == null || margin > old; }
        board();
        const my = gen, stats = `eng uzun ralli: ${maxRally} · zarbalaringiz: ${myHits}`;
        ctx.after(() => {
          if (my !== gen) return;
          if (won) { ctx.win(`Siz yutdingiz! ${sMe} : ${sAi} · ${stats}`); if (rec) ctx.toast('Yangi rekord!', 2000, 'lu:trophy'); }
          else ctx.lose(`Kompyuter yutdi. ${sMe} : ${sAi} · ${stats}`);
          ovl({ icon: won ? 'lu:trophy' : 'gi:ping-pong-bat', title: won ? (rec ? 'Yangi rekord!' : 'G\'alaba!') : 'Yutqazdingiz', big: `${sMe} : ${sAi}`, text: (won ? 'Farq: +' + margin + ' · Rekord: +' + best : 'Yana bir bor urinib ko\'ring!') + ' · ' + stats, button: 'Qayta o\'ynash', onClick: newGame });
        }, 500);
        return;
      }
      ctx.status(toMe ? 'Ochko sizga!' : 'Ochko kompyuterga');
      serve(toMe ? -1 : 1);
    }
    function update(dt) {
      const kv = ((keys.ArrowDown || keys.s || keys.S) ? 1 : 0) - ((keys.ArrowUp || keys.w || keys.W) ? 1 : 0);
      if (kv) { me.y += kv * 430 * dt; targetY = null; }
      else if (targetY != null) { const d = targetY - me.y; me.y += Math.sign(d) * Math.min(Math.abs(d), 900 * dt); }
      me.y = Math.max(PH / 2, Math.min(H - PH / 2, me.y));
      let aim = H / 2; if (ball.vx > 0) aim = ball.y + aiErr;
      const d = aim - ai.y; ai.y += Math.sign(d) * Math.min(Math.abs(d), AI_SPEED[lvl] * dt);
      ai.y = Math.max(PH / 2, Math.min(H - PH / 2, ai.y));
      if (serveT > 0) {
        const before = Math.ceil(serveT); serveT -= dt;
        if (serveT > 0 && Math.ceil(serveT) !== before) ctx.sound('tick');
        if (serveT <= 0) { const a = (Math.random() - 0.5) * 0.7; ball.vx = Math.cos(a) * 300 * ball.dir; ball.vy = Math.sin(a) * 300; board(); }
        return;
      }
      ball.trail.push([ball.x, ball.y]); if (ball.trail.length > 12) ball.trail.shift();
      const n = Math.max(1, Math.ceil(Math.hypot(ball.vx, ball.vy) * dt / 4));
      for (let i = 0; i < n; i++) if (sub(dt / n)) return;
    }
    function hit(p, side) {
      const off = Math.max(-1, Math.min(1, (ball.y - p.y) / (PH / 2)));
      const sp = Math.min(Math.hypot(ball.vx, ball.vy) * 1.06 + 8, 820);
      ball.vx = Math.cos(off) * sp * side; ball.vy = Math.sin(off) * sp;
      if (side === 1) aiErr = (Math.random() - 0.5) * 2 * AI_ERR[lvl] * (1 + sp / 600);
      p.hit = 1; rally++; maxRally = Math.max(maxRally, rally); if (side === 1) myHits++; ctx.sound('place'); board();
      burst(ball.x, ball.y, side === 1 ? '#ffd27a' : '#ff9ab8', 10, 150);
      if (Math.abs(off) > .75) pops.push({ x: ball.x + side * 30, y: ball.y - 20, txt: 'Qiya!', col: '#fff', life: .8 });
      if (sp > 600) shake = Math.max(shake, 3);
    }
    function sub(dt) {
      const b = ball;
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

    // ---- drawing
    const bgc = document.createElement('canvas'); bgc.width = W; bgc.height = H;
    (() => {
      const b = bgc.getContext('2d');
      const gr = b.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#1d5f8a'); gr.addColorStop(.5, '#174c74'); gr.addColorStop(1, '#123a5c');
      b.fillStyle = gr; b.fillRect(0, 0, W, H);
      const rg = b.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * .7); rg.addColorStop(0, 'rgba(255,255,255,.10)'); rg.addColorStop(1, 'rgba(0,0,0,.35)'); b.fillStyle = rg; b.fillRect(0, 0, W, H);
      for (let i = 0; i < 1400; i++) { b.fillStyle = `rgba(255,255,255,${Math.random() * .03})`; b.fillRect(Math.random() * W, Math.random() * H, 1, 1); }
      b.strokeStyle = 'rgba(255,255,255,.85)'; b.lineWidth = 4; b.strokeRect(6, 6, W - 12, H - 12);
      b.lineWidth = 1.5; b.strokeStyle = 'rgba(255,255,255,.4)'; b.beginPath(); b.moveTo(6, H / 2); b.lineTo(W - 6, H / 2); b.stroke();
      // net
      b.fillStyle = 'rgba(0,0,0,.28)'; b.fillRect(W / 2 + 2, 0, 6, H);
      b.fillStyle = '#e9eef8'; b.fillRect(W / 2 - 3, 0, 6, H);
      b.fillStyle = 'rgba(20,30,50,.5)'; for (let y = 0; y < H; y += 8) b.fillRect(W / 2 - 3, y, 6, 2);
      b.fillStyle = '#2a2f45'; b.fillRect(W / 2 - 5, 0, 10, 6); b.fillRect(W / 2 - 5, H - 6, 10, 6);
    })();
    function racket(x, y, col, dark, side, h) {
      g.save();
      g.fillStyle = 'rgba(0,0,0,.3)'; U.roundRect(g, x + 4 * side * -1 + 4, y - PH / 2 + 6, PW, PH, 6); g.fill();
      g.shadowColor = col; g.shadowBlur = 12 + h * 24;
      const gr = g.createLinearGradient(x, 0, x + PW, 0); gr.addColorStop(0, side > 0 ? '#fff3d6' : dark); gr.addColorStop(.5, col); gr.addColorStop(1, side > 0 ? dark : '#ffe0ea');
      g.fillStyle = gr; U.roundRect(g, x, y - PH / 2, PW, PH, 6); g.fill(); g.shadowBlur = 0;
      g.fillStyle = 'rgba(255,255,255,.45)'; U.roundRect(g, x + 3, y - PH / 2 + 6, 3, PH - 12, 2); g.fill();
      g.fillStyle = '#8a5a2b'; U.roundRect(g, x + PW / 2 - 3 + (side > 0 ? -12 : 12), y - 6, 12, 12, 3); g.fill();
      if (h > 0) { g.globalAlpha = h; g.fillStyle = '#fff'; U.roundRect(g, x, y - PH / 2, PW, PH, 6); g.fill(); g.globalAlpha = 1; }
      g.restore();
    }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      g.drawImage(bgc, 0, 0, W, H);
      g.font = '900 80px system-ui,sans-serif'; g.textAlign = 'center'; g.textBaseline = 'top';
      g.fillStyle = 'rgba(255,181,71,.22)'; g.fillText(sMe, W / 4, 24);
      g.fillStyle = 'rgba(255,107,154,.22)'; g.fillText(sAi, W * 3 / 4, 24);
      racket(20, me.y, '#ffb547', '#b77414', 1, me.hit);
      racket(W - 20 - PW, ai.y, '#ff6b9a', '#a8335a', -1, ai.hit);
      if (ball) {
        // shadow
        g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(ball.x + 6, ball.y + 9, R, R * .6, 0, 0, 7); g.fill();
        const sp = Math.hypot(ball.vx, ball.vy);
        ball.trail.forEach((p, i) => { const k = i / ball.trail.length; g.fillStyle = sp > 550 ? `rgba(255,170,90,${k * .45})` : `rgba(255,255,255,${k * .3})`; g.beginPath(); g.arc(p[0], p[1], R * k, 0, 7); g.fill(); });
        g.save(); g.shadowColor = sp > 550 ? '#ffb547' : '#fff'; g.shadowBlur = 14;
        const bg = g.createRadialGradient(ball.x - 2, ball.y - 2, 1, ball.x, ball.y, R); bg.addColorStop(0, '#fff'); bg.addColorStop(1, '#ffd9b0');
        g.fillStyle = bg; g.beginPath(); g.arc(ball.x, ball.y, R, 0, 7); g.fill(); g.restore();
        if (state === 'play' && serveT > 0) {
          const n = Math.ceil(serveT), f = serveT - Math.floor(serveT);
          g.globalAlpha = .4 + f * .6; g.font = `900 ${40 + f * 20}px system-ui`; g.textBaseline = 'middle'; g.fillStyle = '#fff';
          g.fillText(n, W / 2 + (ball.dir > 0 ? 60 : -60), H / 2); g.globalAlpha = 1;
          g.font = '600 14px system-ui'; g.fillStyle = 'rgba(255,255,255,.7)'; g.fillText(ball.dir > 0 ? 'Kompyuter tomonga →' : '← Siz tomonga', W / 2, H / 2 + 50);
        }
        if (rally >= 4 && state === 'play') { g.font = '700 14px system-ui'; g.textBaseline = 'bottom'; g.fillStyle = 'rgba(255,255,255,.75)'; g.fillText('Ralli: ' + rally, W / 2, H - 14); }
      }
      for (const p of parts) { g.globalAlpha = Math.max(0, p.life / p.max); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.5); g.font = p.txt === '+1' ? '900 44px system-ui' : '800 16px system-ui'; g.fillStyle = p.col; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 6; g.fillText(p.txt, p.x, p.y); }
      g.globalAlpha = 1; g.shadowBlur = 0;
      g.restore();
    }

    const setT = e => { targetY = U.pos(cv.canvas, e, W, H).y; };
    ctx.on(cv.canvas, 'pointermove', setT);
    ctx.on(cv.canvas, 'pointerdown', setT);
    ctx.on(window, 'keydown', e => {
      if (['ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      keys[e.key] = true;
      if (e.key === 'p' || e.key === 'P') togglePause();
      if ((e.key === ' ' || e.key === 'Enter') && (state === 'idle' || state === 'over')) newGame();
      else if (e.key === ' ' && state === 'pause') togglePause();
    });
    ctx.on(window, 'keyup', e => { keys[e.key] = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

    serve(1); ball.trail = []; board();
    ovl({ icon: 'gi:ping-pong-bat', title: 'Stol tennisi', text: 'Raketkani sichqoncha, barmoq yoki ↑ ↓ bilan boshqaring. 7 ochkogacha!', big: best != null ? 'Rekord: +' + best : null, button: 'Boshlash', onClick: newGame });
    ctx.status('Qiyinlikni tanlang va «Boshlash» ni bosing');
    ctx.loop(dt => {
      t += dt;
      if (state === 'play') update(dt);
      if (state !== 'pause') {
        me.hit = Math.max(0, me.hit - dt * 4); ai.hit = Math.max(0, ai.hit - dt * 4);
        for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .94; p.vy *= .94; p.life -= dt; }
        parts = parts.filter(p => p.life > 0);
        for (const p of pops) { p.y -= 35 * dt; p.life -= dt; }
        pops = pops.filter(p => p.life > 0);
        shake = Math.max(0, shake - dt * 30);
      }
      draw();
    });
  },
});
