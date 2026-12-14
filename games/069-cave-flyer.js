GAMES.register({
  n: 69,
  id: 'cave-flyer',
  name: "G'or uchuvchisi",
  cat: 'arkada',
  icon: 'gi:ufo',
  cover: "<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"xMidYMid slice\"><defs><radialGradient id=\"cave-flyer-bg\" cx=\".6\" cy=\".5\" r=\".8\"><stop offset=\"0\" stop-color=\"#3a2470\"/><stop offset=\"1\" stop-color=\"#0e0a26\"/></radialGradient><linearGradient id=\"cave-flyer-w\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#1c1240\"/><stop offset=\"1\" stop-color=\"#3d2a78\"/></linearGradient><linearGradient id=\"cave-flyer-f\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop offset=\"0\" stop-color=\"#1c1240\"/><stop offset=\"1\" stop-color=\"#3d2a78\"/></linearGradient><linearGradient id=\"cave-flyer-dome\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#c8f5ff\"/><stop offset=\"1\" stop-color=\"#5ad1a6\" stop-opacity=\".6\"/></linearGradient><linearGradient id=\"cave-flyer-hull\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#e8ecff\"/><stop offset=\"1\" stop-color=\"#6b76a8\"/></linearGradient><filter id=\"cave-flyer-gl\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\"><feGaussianBlur stdDeviation=\"3\"/></filter></defs><rect width=\"320\" height=\"200\" fill=\"url(#cave-flyer-bg)\"/><path d=\"M0 0H320V20L300 38 286 24 270 50 252 30 236 44 220 22 200 34 186 18 170 40 150 26 130 46 112 28 96 40 80 22 60 44 40 30 20 46 0 34Z\" fill=\"#241650\" opacity=\".7\" transform=\"translate(0 10)\"/><path d=\"M0 0H320V30L296 52 280 34 262 70 246 44 228 56 210 30 190 48 174 26 150 50 128 34 104 58 84 36 62 52 40 32 18 54 0 40Z\" fill=\"url(#cave-flyer-w)\" stroke=\"#ff6b9a\" stroke-opacity=\".55\" stroke-width=\"2\"/><path d=\"M0 200H320V164L298 150 278 168 256 138 236 160 214 150 196 172 172 146 150 166 126 152 104 170 82 148 58 166 34 150 14 168 0 158Z\" fill=\"url(#cave-flyer-f)\" stroke=\"#6ea8ff\" stroke-opacity=\".55\" stroke-width=\"2\"/><path d=\"M226 0V96L238 120 250 96V0Z\" fill=\"url(#cave-flyer-w)\" stroke=\"#ff6b9a\" stroke-opacity=\".5\" stroke-width=\"2\"/><g filter=\"url(#cave-flyer-gl)\" opacity=\".9\"><path d=\"M30 166l4-12 4 12zM120 154l5-14 5 14zM262 140l4-12 4 12z\" fill=\"#5ad1a6\"/><path d=\"M88 38l4 12 4-12zM184 28l4 12 4-12z\" fill=\"#ff6b9a\"/></g><g><path d=\"M30 166l4-12 4 12zM120 154l5-14 5 14zM262 140l4-12 4 12z\" fill=\"#9ff0cf\"/><path d=\"M88 38l4 12 4-12zM184 28l4 12 4-12z\" fill=\"#ffb3cc\"/></g><g fill=\"#cfe0ff\"><circle cx=\"40\" cy=\"120\" r=\"5\" fill-opacity=\".12\"/><circle cx=\"60\" cy=\"112\" r=\"6\" fill-opacity=\".16\"/><circle cx=\"82\" cy=\"106\" r=\"7\" fill-opacity=\".22\"/><circle cx=\"104\" cy=\"102\" r=\"7\" fill-opacity=\".3\"/></g><path d=\"M20 128Q80 120 120 100T170 92\" fill=\"none\" stroke=\"#5ad1a6\" stroke-opacity=\".35\" stroke-width=\"2\" stroke-dasharray=\"4 6\"/><g transform=\"translate(150 96) rotate(-8)\"><path d=\"M-6 10l6 20 6-20z\" fill=\"#ffb547\" filter=\"url(#cave-flyer-gl)\"/><path d=\"M-3 10l3 12 3-12z\" fill=\"#fff2b0\"/><ellipse rx=\"34\" ry=\"16\" fill=\"#5ad1a6\" fill-opacity=\".3\" filter=\"url(#cave-flyer-gl)\"/><path d=\"M-14-2a14 13 0 0 1 28 0z\" fill=\"url(#cave-flyer-dome)\"/><ellipse cy=\"3\" rx=\"28\" ry=\"8\" fill=\"url(#cave-flyer-hull)\"/><ellipse cy=\"1\" rx=\"22\" ry=\"3\" fill=\"#fff\" fill-opacity=\".5\"/><circle cx=\"-16\" cy=\"5\" r=\"2\" fill=\"#ffb547\"/><circle cx=\"0\" cy=\"7\" r=\"2\" fill=\"#5ad1a6\"/><circle cx=\"16\" cy=\"5\" r=\"2\" fill=\"#ff6b9a\"/><ellipse cx=\"-4\" cy=\"-8\" rx=\"3\" ry=\"2\" fill=\"#fff\" fill-opacity=\".8\"/></g></svg>",
  players: '1 kishi',
  desc: "Tor g'or ichida devorlarga tegmasdan iloji boricha uzoq uching.",
  rules: "Bosib tursangiz kema yuqoriga ko'tariladi, qo'yib yuborsangiz pastga tushadi.\nG'or devorlari va ichidagi tosh ustunlarga tegmang — bitta tegish o'yinni tugatadi.\nOldinga siljigan sari g'or torayadi va tezlik oshadi.\nOchko — bosib o'tilgan masofa (metr); har 100 m da belgi chiqadi.\nSichqoncha yoki barmoq: maydonni bosib turing.\nKlaviatura: Space, ↑ yoki W ni bosib turing; P — pauza.",
  start(root, ctx) {
    const W = 600, H = 400, SEG = 10, SX = 130, R = 8;
    let state = 'idle', y = H / 2, vy = 0, cave = [], pillars = [], dist = 0, speed = 170, holding = false, center, gap, drift;
    let smoke = [], parts = [], pops = [], shake = 0, t = 0, best = U.best('cave-flyer'), recordBeaten = false, lastM = 0, overAt = 0, gen = 0, passed = 0, flyT = 0;
    const bgRocks = Array.from({ length: 14 }, (_, i) => ({ x: i * 50 + Math.random() * 30, top: Math.random() < .5, h: 30 + Math.random() * 70, w: 16 + Math.random() * 22 }));

    // ---- UI
    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const sb = U.scoreboard();
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    const hideOv = () => wrap.querySelectorAll('.overlay').forEach(o => o.remove());
    const ICOL = {"lu:pause":"#6ea8ff","lu:trophy":"#ffd166","gi:explosion-rays":"#ff6b6b","lu:party-popper":"#5ad1a6","gi:brick-wall":"#ff8f5a","gi:ping-pong-bat":"#ffb547","gi:spaceship":"#6ea8ff","gi:burning-meteor":"#ff8f5a","gi:ufo":"#a78bfa"};
    // overlay with a real icon (no emoji): {icon:'gi:…'|'lu:…', title, big, text, button, onClick}
    const ovl = o => { const { icon, ...r } = o; const ov = U.overlay(wrap, r); if (icon) { const c = ICOL[icon] || '#ffb547'; ov.prepend(U.el('div', { class: 'pop', style: `display:grid;place-items:center;width:84px;height:84px;border-radius:24px;background:radial-gradient(circle at 50% 35%, ${c}33, ${c}0d 70%);border:1px solid ${c}55;box-shadow:0 0 30px ${c}40,inset 0 1px 0 rgba(255,255,255,.08)` }, [U.icon(icon, { size: 54, color: c })])); } return ov; };
    const meters = () => Math.floor(dist / 10);

    function board() {
      sb.set([
        { label: U.el('span', {}, [U.icon('lu:ruler'), ' Masofa']), value: meters() + ' m', cls: 'p2', active: state === 'play' },
        { label: U.el('span', {}, [U.icon('lu:gauge'), ' Tezlik']), value: Math.round(speed / 10) },
        { label: U.el('span', {}, [U.icon('lu:trophy'), ' Rekord']), value: best != null ? best + ' m' : '—', cls: 'p1' },
      ]);
    }
    function buildCave() {
      center = H / 2; gap = 280; drift = 0; cave = []; pillars = [];
      for (let x = 0; x <= W + SEG * 2; x += SEG) cave.push({ x, top: center - gap / 2, bot: center + gap / 2, n1: Math.random(), n2: Math.random(), cr: 0 });
    }
    function newGame() {
      gen++; passed = 0; flyT = 0; y = H / 2; vy = 0; dist = 0; speed = 170; smoke = []; parts = []; pops = []; recordBeaten = false; lastM = 0; holding = false;
      buildCave(); state = 'play'; hideOv(); pauseBtn.replaceChildren(U.icon('lu:pause'), ' Pauza'); board(); ctx.status('Bosib turing — ko\'tarilasiz, qo\'yib yuboring — tushasiz');
    }
    function togglePause() {
      if (state === 'play') { state = 'pause'; holding = false; pauseBtn.replaceChildren(U.icon('lu:play'), ' Davom'); ovl({ icon: 'lu:pause', title: 'Pauza', text: 'Davom etish uchun tugmani yoki P ni bosing.', button: 'Davom etish', onClick: togglePause }); }
      else if (state === 'pause') { state = 'play'; pauseBtn.replaceChildren(U.icon('lu:pause'), ' Pauza'); hideOv(); }
    }
    function genSeg(x) {
      drift += (Math.random() - 0.5) * 2.2; drift = Math.max(-3.2, Math.min(3.2, drift));
      center += drift;
      gap = Math.max(130, 280 - dist * 0.012);
      const minC = gap / 2 + 12, maxC = H - gap / 2 - 12;
      if (center < minC) { center = minC; drift = Math.abs(drift); }
      if (center > maxC) { center = maxC; drift = -Math.abs(drift); }
      cave.push({ x, top: center - gap / 2, bot: center + gap / 2, n1: Math.random(), n2: Math.random(), cr: Math.random() < .06 ? (Math.random() < .5 ? 1 : 2) : 0, hue: U.pick([170, 200, 280, 320]) });
      if (dist > 400 && Math.random() < 0.02 && (!pillars.length || x - pillars[pillars.length - 1].x > 220)) {
        const h = gap * (0.25 + Math.random() * 0.2), fromTop = Math.random() < 0.5;
        pillars.push({ x, w: 20, top: fromTop, y0: fromTop ? center - gap / 2 - 5 : center + gap / 2 - h, y1: fromTop ? center - gap / 2 + h : center + gap / 2 + 5 });
      }
    }
    function caveAt(x) {
      for (let i = 0; i < cave.length - 1; i++) if (cave[i].x <= x && cave[i + 1].x > x) {
        const a = cave[i], b = cave[i + 1], k = (x - a.x) / (b.x - a.x);
        return { top: a.top + (b.top - a.top) * k, bot: a.bot + (b.bot - a.bot) * k };
      }
      return { top: 0, bot: H };
    }
    function burst(x, yy, cols, n, sp) {
      for (let i = 0; i < n && parts.length < 200; i++) { const a = Math.random() * 6.28, s = sp * (.2 + Math.random()); parts.push({ x, y: yy, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: .6 + Math.random() * .5, max: 1.1, c: U.pick(cols), r: 1.5 + Math.random() * 3 }); }
    }
    function crash() {
      state = 'over'; shake = 18; holding = false; overAt = performance.now(); ctx.sound('capture');
      burst(SX, y, ['#ffb547', '#ff6b6b', '#ffd166', '#5ad1a6', '#fff'], 60, 260);
      const sc = meters(), old = best; if (sc > 0) best = U.best('cave-flyer', sc); board();
      const rec = old != null && sc > old, my = gen;
      const stats = `vaqt: ${U.fmtTime(flyT)} · ustunlar: ${passed} · tezlik: ${Math.round(speed / 10)}`;
      ctx.after(() => {
        if (my !== gen) return;
        if (rec) ctx.win('Yangi rekord: ' + sc + ' m! ' + stats); else ctx.done('To\'qnashdingiz! Masofa: ' + sc + ' m · ' + stats);
        ovl({ icon: rec ? 'lu:trophy' : 'gi:explosion-rays', title: rec ? 'Yangi rekord!' : 'To\'qnashdingiz!', big: sc + ' m', text: stats + ' · Rekord: ' + (best != null ? best + ' m' : '—'), button: 'Qayta o\'ynash', onClick: newGame });
      }, 850);
    }
    function update(dt) {
      flyT += dt; speed = 170 + Math.min(dist * 0.02, 230);
      vy += (holding ? -900 : 700) * dt; vy = Math.max(-330, Math.min(380, vy));
      y += vy * dt;
      const dx = speed * dt; dist += dx;
      for (const c of cave) c.x -= dx;
      for (const p of pillars) p.x -= dx;
      for (const r of bgRocks) { r.x -= dx * .35; if (r.x < -40) { r.x += W + 80; r.top = Math.random() < .5; r.h = 30 + Math.random() * 70; } }
      while (cave.length > 2 && cave[1].x < 0) cave.shift();
      while (cave[cave.length - 1].x < W + SEG) genSeg(cave[cave.length - 1].x + SEG);
      for (const p of pillars) if (!p.passed && p.x + p.w < SX - R) { p.passed = true; passed++; }
      pillars = pillars.filter(p => p.x + p.w > 0);
      if (smoke.length < 60) smoke.push({ x: SX - 14, y: y + 2, r: holding ? 4 : 2.5, t: .6, hot: holding });
      for (const s of smoke) { s.x -= dx + 30 * dt; s.r += 10 * dt; s.t -= dt; }
      smoke = smoke.filter(s => s.t > 0);
      const c = caveAt(SX);
      if (y - R < c.top || y + R > c.bot) return crash();
      for (const p of pillars) if (SX + R > p.x && SX - R < p.x + p.w && y + R > p.y0 && y - R < p.y1) return crash();
      const m = meters();
      if (m !== lastM) {
        lastM = m;
        if (m % 100 === 0 && m > 0) { pops.push({ x: SX + 60, y: y - 30, txt: m + ' m!', col: '#5ad1a6', life: 1.2 }); ctx.sound('coin'); }
        if (best != null && m > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!'); pops.push({ x: SX + 60, y: y + 30, txt: 'Rekord!', col: '#ffd166', life: 1.4 }); }
        if (m % 5 === 0) board();
      }
    }

    // ---- drawing
    const bgc = document.createElement('canvas'); bgc.width = W; bgc.height = H;
    (() => {
      const b = bgc.getContext('2d');
      const gr = b.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#1b1230'); gr.addColorStop(.5, '#24183a'); gr.addColorStop(1, '#160f26'); b.fillStyle = gr; b.fillRect(0, 0, W, H);
      const rg = b.createRadialGradient(W * .6, H / 2, 20, W * .6, H / 2, 360); rg.addColorStop(0, 'rgba(90,209,166,.12)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); b.fillStyle = rg; b.fillRect(0, 0, W, H);
      for (let i = 0; i < 50; i++) { b.fillStyle = `rgba(167,139,250,${Math.random() * .25})`; b.beginPath(); b.arc(Math.random() * W, Math.random() * H, Math.random() * 1.5, 0, 7); b.fill(); }
    })();
    function wallPath(top) {
      g.beginPath(); g.moveTo(-SEG, top ? 0 : H);
      for (const c of cave) g.lineTo(c.x, (top ? c.top - c.n1 * 4 : c.bot + c.n1 * 4));
      g.lineTo(W + SEG * 3, top ? 0 : H); g.closePath();
    }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      g.drawImage(bgc, 0, 0, W, H);
      // distant stalactites (parallax)
      g.fillStyle = 'rgba(70,52,100,.55)';
      for (const r of bgRocks) { g.beginPath(); if (r.top) { g.moveTo(r.x - r.w / 2, 0); g.lineTo(r.x, r.h); g.lineTo(r.x + r.w / 2, 0); } else { g.moveTo(r.x - r.w / 2, H); g.lineTo(r.x, H - r.h); g.lineTo(r.x + r.w / 2, H); } g.fill(); }
      if (cave.length) {
        for (const top of [true, false]) {
          const wg = g.createLinearGradient(0, top ? 0 : H, 0, top ? H * .45 : H * .55);
          wg.addColorStop(0, '#2a1d18'); wg.addColorStop(1, '#6b4a34');
          g.fillStyle = wg; wallPath(top); g.fill();
          g.save(); wallPath(top); g.clip();
          g.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < cave.length; i += 3) { const c = cave[i]; g.beginPath(); g.arc(c.x, (top ? c.top - 18 - c.n2 * 20 : c.bot + 18 + c.n2 * 20), 4 + c.n2 * 6, 0, 7); g.fill(); }
          g.restore();
          g.strokeStyle = '#c08a5a'; g.lineWidth = 3; g.shadowColor = 'rgba(255,180,110,.5)'; g.shadowBlur = 8;
          g.beginPath(); cave.forEach((c, i) => { const yy = top ? c.top - c.n1 * 4 : c.bot + c.n1 * 4; i ? g.lineTo(c.x, yy) : g.moveTo(c.x, yy); }); g.stroke(); g.shadowBlur = 0;
        }
        // crystals
        for (const c of cave) if (c.cr) {
          const top = c.cr === 1, yy = top ? c.top - c.n1 * 4 : c.bot + c.n1 * 4, dir = top ? 1 : -1;
          g.save(); g.shadowColor = `hsl(${c.hue},90%,65%)`; g.shadowBlur = 14; g.fillStyle = `hsla(${c.hue},90%,70%,.9)`;
          for (const [ox, h, w] of [[-5, 14, 5], [0, 20, 6], [6, 11, 4]]) { g.beginPath(); g.moveTo(c.x + ox - w, yy - dir * 2); g.lineTo(c.x + ox, yy + dir * h); g.lineTo(c.x + ox + w, yy - dir * 2); g.fill(); }
          g.restore();
        }
        for (const p of pillars) {
          const pg = g.createLinearGradient(p.x, 0, p.x + p.w, 0); pg.addColorStop(0, '#4a3326'); pg.addColorStop(.5, '#a07050'); pg.addColorStop(1, '#3a281e');
          g.fillStyle = pg; g.beginPath();
          if (p.top) { g.moveTo(p.x - 3, p.y0); g.lineTo(p.x + p.w + 3, p.y0); g.lineTo(p.x + p.w, p.y1 - 10); g.lineTo(p.x + p.w / 2, p.y1); g.lineTo(p.x, p.y1 - 10); }
          else { g.moveTo(p.x - 3, p.y1); g.lineTo(p.x + p.w + 3, p.y1); g.lineTo(p.x + p.w, p.y0 + 10); g.lineTo(p.x + p.w / 2, p.y0); g.lineTo(p.x, p.y0 + 10); }
          g.closePath(); g.fill();
          g.strokeStyle = 'rgba(255,190,130,.45)'; g.lineWidth = 1.5; g.stroke();
        }
      }
      // smoke trail
      for (const s of smoke) { g.globalAlpha = s.t / .6 * (s.hot ? .5 : .25); g.fillStyle = s.hot ? '#ffb547' : '#b9a8d6'; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      if (state !== 'over') {
        g.save(); g.translate(SX, y); g.rotate(Math.max(-0.45, Math.min(0.45, vy / 700)));
        if (holding && state === 'play') {
          const fl = 14 + Math.random() * 10, fg = g.createLinearGradient(-12, 0, -12 - fl, 0); fg.addColorStop(0, '#fff3c4'); fg.addColorStop(.4, '#ffb547'); fg.addColorStop(1, 'rgba(255,90,60,0)');
          g.fillStyle = fg; g.beginPath(); g.moveTo(-12, -4); g.quadraticCurveTo(-12 - fl * 1.2, 0, -12, 4); g.fill();
        }
        g.shadowColor = '#5ad1a6'; g.shadowBlur = 16;
        const hull = g.createLinearGradient(0, -8, 0, 8); hull.addColorStop(0, '#b8f5df'); hull.addColorStop(.5, '#5ad1a6'); hull.addColorStop(1, '#1f7a5c');
        g.fillStyle = hull; g.beginPath(); g.ellipse(0, 2, 16, 7, 0, 0, 7); g.fill(); g.shadowBlur = 0;
        const dome = g.createRadialGradient(1, -6, 1, 3, -3, 9); dome.addColorStop(0, '#ffffff'); dome.addColorStop(1, 'rgba(110,168,255,.6)');
        g.fillStyle = dome; g.beginPath(); g.ellipse(3, -2, 8, 6, 0, Math.PI, 0); g.fill();
        for (let i = -1; i <= 1; i++) { g.fillStyle = Math.floor(t * 8 + i) % 3 === 0 ? '#ffd166' : '#ff6b9a'; g.beginPath(); g.arc(i * 7, 4, 1.8, 0, 7); g.fill(); }
        g.restore();
      }
      for (const p of parts) { g.globalAlpha = Math.max(0, p.t / p.max); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.5); g.font = '800 18px system-ui'; g.fillStyle = p.col; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 5; g.fillText(p.txt, p.x, p.y); }
      g.globalAlpha = 1; g.shadowBlur = 0;
      if (state === 'play' || state === 'pause') {
        g.font = '800 20px system-ui'; g.textAlign = 'right'; g.textBaseline = 'top'; g.fillStyle = '#fff'; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 6;
        g.fillText(meters() + ' m', W - 14, 12); g.shadowBlur = 0;
        if (dist < 60 && state === 'play') { g.textAlign = 'center'; g.font = '600 15px system-ui'; g.fillStyle = `rgba(255,255,255,${.6 + Math.sin(t * 5) * .3})`; g.fillText('Bosib turing ↑   ·   Qo\'yib yuboring ↓', W / 2, H - 40); }
      }
      g.restore();
    }
    function down() {
      if (state === 'pause') togglePause();
      if (state === 'play') { holding = true; }
    }
    ctx.on(cv.canvas, 'pointerdown', e => { e.preventDefault(); try { cv.canvas.setPointerCapture(e.pointerId); } catch (_) { } down(); });
    ctx.on(cv.canvas, 'pointerup', () => { holding = false; });
    ctx.on(cv.canvas, 'pointercancel', () => { holding = false; });
    ctx.on(window, 'keydown', e => {
      if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') { e.preventDefault(); if (e.repeat) return; if (state === 'idle' || (state === 'over' && performance.now() - overAt > 900)) newGame(); down(); }
      if (e.key === 'p' || e.key === 'P') togglePause();
    });
    ctx.on(window, 'keyup', e => { if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') holding = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

    buildCave(); board();
    ovl({ icon: 'gi:ufo', title: "G'or uchuvchisi", text: 'Bosib turing — kema ko\'tariladi. Devor va ustunlarga tegmang!', big: best != null ? 'Rekord: ' + best + ' m' : null, button: 'Boshlash', onClick: newGame });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => {
      t += dt;
      if (state === 'play') update(dt);
      if (state !== 'pause') {
        for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 200 * dt; p.vx *= .97; p.t -= dt; }
        parts = parts.filter(p => p.t > 0);
        for (const p of pops) { p.y -= 30 * dt; p.life -= dt; }
        pops = pops.filter(p => p.life > 0);
        if (state === 'over') { for (const s of smoke) s.t -= dt; smoke = smoke.filter(s => s.t > 0); }
        shake = Math.max(0, shake - dt * 35);
      }
      draw();
    });
  },
});
