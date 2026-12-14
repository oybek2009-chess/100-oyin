GAMES.register({
  n: 65,
  id: 'dodge',
  name: 'Qochish',
  cat: 'arkada',
  icon: 'gi:burning-meteor',
  cover: "<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"xMidYMid slice\"><defs><linearGradient id=\"dodge-sky\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1b1640\"/><stop offset=\".55\" stop-color=\"#7a2f5a\"/><stop offset=\".85\" stop-color=\"#f08a4b\"/></linearGradient><linearGradient id=\"dodge-tail\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ff6b6b\" stop-opacity=\"0\"/><stop offset=\".7\" stop-color=\"#ffb547\" stop-opacity=\".8\"/><stop offset=\"1\" stop-color=\"#fff2b0\"/></linearGradient><radialGradient id=\"dodge-rock\" cx=\".35\" cy=\".3\"><stop offset=\"0\" stop-color=\"#b08a70\"/><stop offset=\"1\" stop-color=\"#4a3328\"/></radialGradient><linearGradient id=\"dodge-bot\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#cfe0ff\"/><stop offset=\"1\" stop-color=\"#5b7fd8\"/></linearGradient><filter id=\"dodge-gl\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\"><feGaussianBlur stdDeviation=\"3\"/></filter></defs><rect width=\"320\" height=\"200\" fill=\"url(#dodge-sky)\"/><g fill=\"#fff\" fill-opacity=\".8\"><circle cx=\"30\" cy=\"20\" r=\"1\"/><circle cx=\"90\" cy=\"40\" r=\".8\"/><circle cx=\"250\" cy=\"16\" r=\"1.2\"/><circle cx=\"300\" cy=\"50\" r=\".8\"/><circle cx=\"180\" cy=\"30\" r=\".9\"/></g><path d=\"M0 160L40 128 80 146 130 112 180 140 230 118 280 142 320 126V200H0Z\" fill=\"#3a1f45\"/><path d=\"M0 172L60 152 120 168 190 150 250 166 320 154V200H0Z\" fill=\"#26173a\"/><rect y=\"176\" width=\"320\" height=\"24\" fill=\"#1a1230\"/><path d=\"M0 176H320\" stroke=\"#ffb547\" stroke-opacity=\".4\"/><g><path d=\"M20 -10L112 82\" stroke=\"url(#dodge-tail)\" stroke-width=\"16\" stroke-linecap=\"round\" filter=\"url(#dodge-gl)\"/><path d=\"M30 0L112 82\" stroke=\"url(#dodge-tail)\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"116\" cy=\"86\" r=\"13\" fill=\"#ffb547\" fill-opacity=\".6\" filter=\"url(#dodge-gl)\"/><circle cx=\"116\" cy=\"86\" r=\"11\" fill=\"url(#dodge-rock)\"/><circle cx=\"112\" cy=\"84\" r=\"2.5\" fill=\"#000\" fill-opacity=\".3\"/><circle cx=\"120\" cy=\"90\" r=\"2\" fill=\"#000\" fill-opacity=\".3\"/></g><g><path d=\"M260 -20L222 40\" stroke=\"url(#dodge-tail)\" stroke-width=\"11\" stroke-linecap=\"round\" filter=\"url(#dodge-gl)\" transform=\"rotate(0)\"/><path d=\"M256 -10L222 40\" stroke=\"url(#dodge-tail)\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"220\" cy=\"44\" r=\"8\" fill=\"url(#dodge-rock)\"/></g><g><path d=\"M300 60L274 112\" stroke=\"url(#dodge-tail)\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"272\" cy=\"116\" r=\"6\" fill=\"url(#dodge-rock)\"/></g><g transform=\"translate(268 172)\"><circle r=\"16\" fill=\"#ffb547\" fill-opacity=\".4\" filter=\"url(#dodge-gl)\"/><g fill=\"#d8a07a\"><circle cx=\"-10\" cy=\"-6\" r=\"3\"/><circle cx=\"8\" cy=\"-10\" r=\"2.5\"/><circle cx=\"14\" cy=\"-2\" r=\"2\"/><circle cx=\"-16\" cy=\"-2\" r=\"2\"/></g></g><g transform=\"translate(172 150)\"><ellipse cy=\"26\" rx=\"16\" ry=\"4\" fill=\"#000\" fill-opacity=\".35\"/><path d=\"M-6 14l6 12 6-12z\" fill=\"#ffb547\" filter=\"url(#dodge-gl)\"/><circle r=\"22\" fill=\"#6ea8ff\" fill-opacity=\".3\" filter=\"url(#dodge-gl)\"/><rect x=\"-14\" y=\"-12\" width=\"28\" height=\"26\" rx=\"9\" fill=\"url(#dodge-bot)\"/><rect x=\"-10\" y=\"-6\" width=\"20\" height=\"9\" rx=\"4.5\" fill=\"#132044\"/><circle cx=\"4\" cy=\"-1.5\" r=\"2.4\" fill=\"#5ad1a6\"/><path d=\"M0-12v-8\" stroke=\"#cfe0ff\" stroke-width=\"2\"/><circle cy=\"-21\" r=\"3\" fill=\"#ff6b9a\"/></g><g stroke=\"#fff\" stroke-opacity=\".6\" stroke-width=\"2\" stroke-linecap=\"round\"><path d=\"M138 140h-14M140 152h-20M138 164h-12\"/></g></svg>",
  players: '1 kishi',
  desc: "Osmondan tushayotgan toshlardan qochib, iloji boricha uzoq omon qoling.",
  rules: "Osmondan yonayotgan toshlar tushadi — ularga tegmang!\nVaqt o'tgan sari toshlar ko'payadi, kattalashadi va tezlashadi; 20 soniyadan keyin ular yonga ham uchadi.\nBitta tegish — o'yin tugaydi. Ochko — omon qolgan vaqtingiz (soniya).\nToshga juda yaqin o'tib ketsangiz «Yaqin!» belgisi chiqadi.\nSichqoncha yoki barmoq: maydonda chapga-o'ngga suring.\nKlaviatura: ← → yoki A/D; P — pauza.",
  start(root, ctx) {
    const W = 480, H = 640, PR = 14, PY = H - 58, GROUND = H - 34;
    let state = 'idle', px = W / 2, vx = 0, rocks = [], time = 0, spawnT = 0, keys = {}, targetX = null;
    let parts = [], pops = [], shake = 0, t = 0, best = U.best('dodge'), recordBeaten = false, lastSec = 0, gen = 0, nears = 0, dodged = 0;
    const fmt = v => v.toFixed(1);
    const stars = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * (H - 120), r: Math.random() * 1.4 + .3, p: Math.random() * 6 }));

    // ---- UI
    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const sb = U.scoreboard();
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    const hideOv = () => wrap.querySelectorAll('.overlay').forEach(o => o.remove());
    const ICOL = {"lu:pause":"#6ea8ff","lu:trophy":"#ffd166","gi:explosion-rays":"#ff6b6b","lu:party-popper":"#5ad1a6","gi:brick-wall":"#ff8f5a","gi:ping-pong-bat":"#ffb547","gi:spaceship":"#6ea8ff","gi:burning-meteor":"#ff8f5a","gi:ufo":"#a78bfa"};
    // overlay with a real icon (no emoji): {icon:'gi:…'|'lu:…', title, big, text, button, onClick}
    const ovl = o => { const { icon, ...r } = o; const ov = U.overlay(wrap, r); if (icon) { const c = ICOL[icon] || '#ffb547'; ov.prepend(U.el('div', { class: 'pop', style: `display:grid;place-items:center;width:84px;height:84px;border-radius:24px;background:radial-gradient(circle at 50% 35%, ${c}33, ${c}0d 70%);border:1px solid ${c}55;box-shadow:0 0 30px ${c}40,inset 0 1px 0 rgba(255,255,255,.08)` }, [U.icon(icon, { size: 54, color: c })])); } return ov; };

    function board() {
      sb.set([
        { label: U.el('span', {}, [U.icon('lu:timer'), ' Vaqt']), value: fmt(time) + ' s', cls: 'p2', active: state === 'play' },
        { label: U.el('span', {}, [U.icon('lu:circle-dot'), ' Toshlar']), value: rocks.length },
        { label: U.el('span', {}, [U.icon('lu:trophy'), ' Rekord']), value: best != null ? fmt(best) + ' s' : '—', cls: 'p1' },
      ]);
    }
    function newGame() {
      gen++; nears = 0; dodged = 0; px = W / 2; vx = 0; rocks = []; time = 0; spawnT = 0; parts = []; pops = []; recordBeaten = false; lastSec = 0;
      state = 'play'; hideOv(); pauseBtn.replaceChildren(U.icon('lu:pause'), ' Pauza'); board(); ctx.status('Toshlardan qoching!');
    }
    function togglePause() {
      if (state === 'play') { state = 'pause'; keys = {}; pauseBtn.replaceChildren(U.icon('lu:play'), ' Davom'); ovl({ icon: 'lu:pause', title: 'Pauza', text: 'Davom etish uchun tugmani yoki P ni bosing.', button: 'Davom etish', onClick: togglePause }); }
      else if (state === 'pause') { state = 'play'; pauseBtn.replaceChildren(U.icon('lu:pause'), ' Pauza'); hideOv(); }
    }
    function burst(x, y, cols, n = 14, sp = 160, up = 0) {
      for (let i = 0; i < n && parts.length < 240; i++) { const a = Math.random() * 6.28, s = sp * (.2 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - up, t: .5 + Math.random() * .5, max: 1, c: U.pick(cols), r: 1.5 + Math.random() * 2.5 }); }
    }
    function die() {
      state = 'over'; shake = 18; ctx.sound('capture');
      burst(px, PY, ['#5ad1a6', '#b8f5df', '#ffb547', '#ff6b6b'], 50, 280, 60);
      const sc = Math.round(time * 10) / 10, old = best; if (sc > 0) best = U.best('dodge', sc); board();
      const rec = old != null && sc > old, my = gen, stats = `${dodged} tosh o'tkazildi · «Yaqin!»: ${nears}`;
      ctx.after(() => {
        if (my !== gen) return;
        if (rec) ctx.win('Yangi rekord: ' + fmt(sc) + ' s! ' + stats); else ctx.done('Tosh tegdi! Vaqt: ' + fmt(sc) + ' s · ' + stats);
        ovl({ icon: rec ? 'lu:trophy' : 'gi:burning-meteor', title: rec ? 'Yangi rekord!' : 'O\'yin tugadi', big: fmt(sc) + ' s', text: stats + ' · Rekord: ' + (best != null ? fmt(best) + ' s' : '—'), button: 'Qayta o\'ynash', onClick: newGame });
      }, 800);
    }
    function update(dt) {
      time += dt;
      const kv = ((keys.ArrowRight || keys.d || keys.D) ? 1 : 0) - ((keys.ArrowLeft || keys.a || keys.A) ? 1 : 0);
      const ox = px;
      if (kv) { px += kv * 380 * dt; targetX = null; }
      else if (targetX != null) { const d = targetX - px; px += Math.sign(d) * Math.min(Math.abs(d), 600 * dt); }
      px = Math.max(PR, Math.min(W - PR, px)); vx = (px - ox) / dt;
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = Math.max(0.12, 0.7 - time * 0.012);
        const r = 8 + Math.random() * (10 + Math.min(time, 40) * 0.4);
        rocks.push({ x: r + Math.random() * (W - 2 * r), y: -r, r, vy: 160 + Math.min(time, 80) * 6 + Math.random() * 120, vx: (Math.random() - 0.5) * (time > 20 ? 80 : 0), rot: Math.random() * 6, sides: U.randInt(6, 9), near: false, seed: Math.random() * 10 });
      }
      for (const k of rocks) {
        k.y += k.vy * dt; k.x += k.vx * dt; k.rot += dt * 2;
        if (k.x < k.r || k.x > W - k.r) k.vx *= -1;
        const dist = Math.hypot(k.x - px, k.y - PY);
        if (dist < k.r * 0.85 + PR) { die(); return; }
        if (!k.near && dist < k.r + PR + 12 && k.y > PY - 10) { k.near = true; nears++; pops.push({ x: px, y: PY - 30, txt: 'Yaqin!', col: '#ffd166', life: .9 }); ctx.sound('flip'); }
        if (k.y + k.r * .6 >= GROUND && !k.landed) { k.landed = true; burst(k.x, GROUND, ['#ff9a4a', '#ffd166', '#7a6a8a'], 8, 120, 80); shake = Math.max(shake, k.r > 20 ? 3 : 1.5); }
      }
      dodged += rocks.filter(k => k.landed).length;
      rocks = rocks.filter(k => !k.landed);
      if (Math.floor(time) !== lastSec) {
        lastSec = Math.floor(time); board();
        if (lastSec % 10 === 0) { pops.push({ x: W / 2, y: H / 2 - 60, txt: lastSec + ' s!', col: '#5ad1a6', life: 1.2, big: true }); ctx.sound('coin'); }
        if (best != null && time > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!'); }
      }
    }

    // ---- drawing
    const bgc = document.createElement('canvas'); bgc.width = W; bgc.height = H;
    (() => {
      const b = bgc.getContext('2d');
      const gr = b.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#120c2e'); gr.addColorStop(.55, '#2a1440'); gr.addColorStop(.85, '#5a2440'); gr.addColorStop(1, '#2a1630');
      b.fillStyle = gr; b.fillRect(0, 0, W, H);
      const glow = b.createRadialGradient(W / 2, GROUND, 20, W / 2, GROUND, 340); glow.addColorStop(0, 'rgba(255,140,80,.35)'); glow.addColorStop(1, 'rgba(255,140,80,0)'); b.fillStyle = glow; b.fillRect(0, 0, W, H);
      // distant mountains
      const ridge = (base, amp, col, seed) => { b.fillStyle = col; b.beginPath(); b.moveTo(0, H); for (let x = 0; x <= W; x += 8) b.lineTo(x, base - Math.abs(Math.sin(x * .013 + seed) * amp) - Math.sin(x * .05 + seed * 2) * amp * .2); b.lineTo(W, H); b.fill(); };
      ridge(GROUND - 30, 70, '#2c1838', 1); ridge(GROUND - 6, 40, '#1e1230', 4);
      const gg = b.createLinearGradient(0, GROUND, 0, H); gg.addColorStop(0, '#3a2a4a'); gg.addColorStop(1, '#1a1226'); b.fillStyle = gg; b.fillRect(0, GROUND, W, H - GROUND);
      b.fillStyle = 'rgba(255,170,110,.35)'; b.fillRect(0, GROUND, W, 2);
      for (let i = 0; i < 26; i++) { b.fillStyle = 'rgba(0,0,0,.25)'; b.beginPath(); b.ellipse(Math.random() * W, GROUND + 8 + Math.random() * 22, 6 + Math.random() * 14, 2 + Math.random() * 3, 0, 0, 7); b.fill(); }
    })();
    function rock(k) {
      // fire tail
      const ang = Math.atan2(k.vy, k.vx), len = k.r * 3 + k.vy * .08;
      g.save(); g.translate(k.x, k.y); g.rotate(ang + Math.PI);
      const tg = g.createLinearGradient(0, 0, len, 0); tg.addColorStop(0, 'rgba(255,200,90,.85)'); tg.addColorStop(.4, 'rgba(255,107,60,.45)'); tg.addColorStop(1, 'rgba(255,60,60,0)');
      g.fillStyle = tg; g.beginPath(); g.moveTo(0, -k.r * .9); g.quadraticCurveTo(len * .6, -k.r * .4 + Math.sin(t * 20 + k.seed) * 2, len, 0); g.quadraticCurveTo(len * .6, k.r * .4, 0, k.r * .9); g.fill();
      g.restore();
      g.save(); g.translate(k.x, k.y); g.rotate(k.rot);
      g.shadowColor = '#ff8a4a'; g.shadowBlur = 16;
      const rg = g.createRadialGradient(-k.r * .3, -k.r * .3, k.r * .1, 0, 0, k.r);
      rg.addColorStop(0, '#c9b6c9'); rg.addColorStop(.6, '#7a6a86'); rg.addColorStop(1, '#3e3348');
      g.fillStyle = rg; g.beginPath();
      for (let i = 0; i < k.sides; i++) { const a = i / k.sides * Math.PI * 2, rr = k.r * (0.82 + ((i * 7 + Math.floor(k.seed)) % 3) * 0.09); g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
      g.closePath(); g.fill(); g.shadowBlur = 0;
      g.fillStyle = 'rgba(40,30,50,.55)'; g.beginPath(); g.arc(k.r * .25, -k.r * .15, k.r * .22, 0, 7); g.arc(-k.r * .3, k.r * .3, k.r * .14, 0, 7); g.fill();
      g.strokeStyle = 'rgba(255,170,90,.5)'; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, k.r * .85, .3, 1.6); g.stroke();
      g.restore();
    }
    function hero() {
      const tilt = Math.max(-.35, Math.min(.35, vx / 1400));
      g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(px, GROUND + 6, PR * 1.1, 4, 0, 0, 7); g.fill();
      g.save(); g.translate(px, PY + Math.sin(t * 6) * 2); g.rotate(tilt);
      // jet glow
      const jg = g.createLinearGradient(0, PR - 2, 0, PR + 16); jg.addColorStop(0, 'rgba(110,168,255,.9)'); jg.addColorStop(1, 'rgba(110,168,255,0)');
      g.fillStyle = jg; g.beginPath(); g.moveTo(-6, PR - 4); g.lineTo(0, PR + 12 + Math.random() * 6); g.lineTo(6, PR - 4); g.fill();
      g.shadowColor = '#5ad1a6'; g.shadowBlur = 18;
      const bg = g.createRadialGradient(-4, -5, 2, 0, 0, PR); bg.addColorStop(0, '#d4fff0'); bg.addColorStop(.5, '#5ad1a6'); bg.addColorStop(1, '#23825f');
      g.fillStyle = bg; g.beginPath(); g.arc(0, 0, PR, 0, 7); g.fill(); g.shadowBlur = 0;
      g.fillStyle = '#123'; U.roundRect(g, -9, -6, 18, 9, 4.5); g.fill();
      g.fillStyle = '#7ff7ff'; g.shadowColor = '#7ff7ff'; g.shadowBlur = 6; const look = Math.max(-2, Math.min(2, vx / 200));
      g.beginPath(); g.arc(-4 + look, -1.5, 2, 0, 7); g.arc(4 + look, -1.5, 2, 0, 7); g.fill(); g.shadowBlur = 0;
      g.strokeStyle = '#b8f5df'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, -PR); g.lineTo(0, -PR - 6); g.stroke();
      g.fillStyle = '#ff6b9a'; g.beginPath(); g.arc(0, -PR - 7, 2.5, 0, 7); g.fill();
      g.restore();
    }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      g.drawImage(bgc, 0, 0, W, H);
      for (const s of stars) { g.globalAlpha = .4 + Math.sin(t * 2 + s.p) * .3; g.fillStyle = '#fff'; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      // warning markers for incoming rocks
      for (const k of rocks) if (k.y < 30) { g.fillStyle = `rgba(255,107,107,${.4 + Math.sin(t * 16) * .3})`; g.beginPath(); g.moveTo(k.x - 6, 4); g.lineTo(k.x + 6, 4); g.lineTo(k.x, 12); g.fill(); }
      for (const k of rocks) rock(k);
      if (state !== 'over') hero();
      for (const p of parts) { g.globalAlpha = Math.max(0, p.t / p.max); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.5); g.font = p.big ? '900 40px system-ui' : '800 15px system-ui'; g.fillStyle = p.col; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 5; g.fillText(p.txt, p.x, p.y); }
      g.globalAlpha = 1; g.shadowBlur = 0;
      if (state === 'play' || state === 'pause') {
        g.font = '800 24px system-ui'; g.textBaseline = 'top'; g.fillStyle = '#fff'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 6;
        g.fillText(fmt(time) + ' s', W / 2, 14); g.shadowBlur = 0;
        if (best != null) { const k = Math.min(1, time / best); g.fillStyle = 'rgba(255,255,255,.15)'; U.roundRect(g, W / 2 - 60, 46, 120, 5, 3); g.fill(); g.fillStyle = k >= 1 ? '#ffd166' : '#5ad1a6'; U.roundRect(g, W / 2 - 60, 46, 120 * k, 5, 3); g.fill(); }
      }
      g.restore();
    }

    const setT = e => { targetX = U.pos(cv.canvas, e, W, H).x; };
    ctx.on(cv.canvas, 'pointermove', setT);
    ctx.on(cv.canvas, 'pointerdown', e => { setT(e); if (state === 'pause') togglePause(); });
    ctx.on(window, 'keydown', e => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      keys[e.key] = true;
      if (e.key === 'p' || e.key === 'P') togglePause();
      if ((e.key === ' ' || e.key === 'Enter') && !e.repeat && (state === 'idle' || state === 'over')) newGame();
    });
    ctx.on(window, 'keyup', e => { keys[e.key] = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

    board();
    ovl({ icon: 'gi:burning-meteor', title: 'Qochish', text: 'Yonayotgan toshlardan qoching. Suring yoki ← → tugmalaridan foydalaning.', big: best != null ? 'Rekord: ' + fmt(best) + ' s' : null, button: 'Boshlash', onClick: newGame });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => {
      t += dt;
      if (state === 'play') update(dt);
      if (state !== 'pause') {
        for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.vx *= .97; p.t -= dt; }
        parts = parts.filter(p => p.t > 0);
        for (const p of pops) { p.y -= 35 * dt; p.life -= dt; }
        pops = pops.filter(p => p.life > 0);
        shake = Math.max(0, shake - dt * 35);
      }
      draw();
    });
  },
});
