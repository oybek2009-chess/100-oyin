GAMES.register({
  n: 70,
  id: 'runner',
  name: 'Sakrovchi',
  cat: 'arkada',
  icon: 'gi:running-ninja',
  players: '1 kishi',
  desc: "To'siqlar ustidan sakrab, cheksiz yo'lda iloji boricha uzoq yuguring.",
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="runner-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1446"/><stop offset=".55" stop-color="#7a2f6b"/><stop offset=".85" stop-color="#ff8a4c"/></linearGradient><radialGradient id="runner-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#ffb547"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></radialGradient><linearGradient id="runner-box" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e0a060"/><stop offset="1" stop-color="#8a5226"/></linearGradient><filter id="runner-gl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="320" height="200" fill="url(#runner-sky)"/><g fill="#fff" opacity=".7"><circle cx="30" cy="22" r="1"/><circle cx="90" cy="40" r=".8"/><circle cx="150" cy="16" r="1.1"/><circle cx="270" cy="30" r=".9"/><circle cx="300" cy="60" r=".7"/></g><circle cx="230" cy="128" r="62" fill="url(#runner-sun)"/><circle cx="230" cy="128" r="26" fill="#ffd98a"/><path d="M0 140 Q60 96 120 130 T240 120 T320 128 V200 H0Z" fill="#4a2358"/><path d="M0 156 Q50 132 110 150 T220 146 T320 150 V200 H0Z" fill="#2b1840"/><rect y="164" width="320" height="36" fill="#140e26"/><line x1="0" y1="164" x2="320" y2="164" stroke="#ff6b9a" stroke-width="2.5" filter="url(#runner-gl)"/><g stroke="#ff6b9a" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"><line x1="20" y1="180" x2="50" y2="180"/><line x1="110" y1="180" x2="140" y2="180"/><line x1="200" y1="180" x2="230" y2="180"/><line x1="290" y1="180" x2="320" y2="180"/></g><rect x="176" y="134" width="30" height="30" rx="3" fill="url(#runner-box)" stroke="#5a3214" stroke-width="2"/><path d="M176 134 L206 164 M206 134 L176 164" stroke="#5a3214" stroke-width="2"/><path d="M80 150 Q120 70 178 110" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="3 6"/><g stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"><line x1="104" y1="92" x2="124" y2="92"/><line x1="98" y1="102" x2="122" y2="102"/><line x1="106" y1="112" x2="124" y2="112"/></g><g filter="url(#runner-gl)" transform="translate(150 98) rotate(-8)"><path d="M-6 -16 Q-22 -14 -30 -6" stroke="#ff6b9a" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="0" cy="-20" r="7" fill="#5ad1a6"/><circle cx="3" cy="-21" r="1.6" fill="#0b0e1a"/><path d="M0 -13 L-2 6" stroke="#5ad1a6" stroke-width="8" stroke-linecap="round"/><path d="M-1 -8 L12 -14 M-1 -8 L-14 0" stroke="#5ad1a6" stroke-width="4" stroke-linecap="round"/><path d="M-2 6 L10 10 L8 20 M-2 6 L-14 12 L-20 4" stroke="#5ad1a6" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g><g fill="#c9a2d6" opacity=".55"><circle cx="76" cy="160" r="5"/><circle cx="66" cy="157" r="3.5"/><circle cx="58" cy="161" r="2.5"/></g></svg>',
  rules: "Qahramon o'zi yuguradi — siz faqat uni sakratasiz.\nQutilar va tikanlar ustidan sakrang, uchib yuruvchi sharlar tagidan o'ting.\nTugmani uzoqroq bosib tursangiz, qahramon balandroq sakraydi.\nTezlik asta-sekin oshib boradi. Ochko — bosib o'tilgan masofa (metr).\nHar 100 metrda kichik bonus ovozi chalinadi.\nKlaviatura: Space, ↑ yoki W — sakrash; P — pauza.\nSichqoncha / telefon: maydonni bosing (bosib turing — balandroq sakrash); «Pauza» tugmasi — pauza.",
  start(root, ctx) {
    const W = 600, H = 300, GY = 250, PX = 90, PW = 26, PH = 36;
    let state = 'idle', py = GY, vy = 0, onGround = true, holdT = 0, holding = false, obs = [], dist = 0, speed = 300, nextT = 1, runPh = 0, t = 0;
    let best = U.best('runner'), recordBeaten = false, parts = [], pops = [], shake = 0, squash = 0, lastMark = 0, gen = 0, jumps = 0, cleared = 0, overAt = 0;
    const stars = Array.from({ length: 50 }, () => ({ x: Math.random() * W, y: Math.random() * 150, r: Math.random() * 1.4 + .3, p: Math.random() * 6 }));
    const clouds = Array.from({ length: 5 }, () => ({ x: Math.random() * W, y: 30 + Math.random() * 80, w: 50 + Math.random() * 60 }));
    // parallax hill profiles
    const hill = (seed, amp, base) => x => base - amp * (Math.sin(x * .011 + seed) * .55 + Math.sin(x * .023 + seed * 2) * .3 + Math.sin(x * .005 + seed * 3) * .4);

    const hillA = hill(1, 34, 170), hillB = hill(4, 22, 205);
    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const pbSet = p => pauseBtn.replaceChildren(U.icon(p ? 'lu:play' : 'lu:pause'), p ? ' Davom' : ' Pauza');
    const lab = (n, t, c) => U.el('span', { style: 'display:inline-flex;align-items:center;gap:4px' }, [U.icon(n, c ? { color: c } : {}), t]);
    const ovl = (p, o) => { const ov = U.overlay(p, Object.assign({}, o, { icon: null })); if (o.icon) ov.prepend(U.el('div', { style: 'line-height:0;filter:drop-shadow(0 6px 18px ' + o.icon[1] + '80)' }, [U.icon(o.icon[0], { size: 60, color: o.icon[1] })])); return ov; };
    const sb = U.scoreboard();
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, U.el('button', { class: 'btn sm', onclick: () => begin() }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    root.append(U.el('div', { class: 'hint-text' }, 'Bosing yoki Space — sakrash · bosib turing — balandroq'));

    const sc = () => Math.floor(dist / 10);
    function board() {
      sb.set([
        { label: 'Masofa', value: sc() + ' m', cls: 'p2', active: state === 'play' },
        { label: lab('lu:gauge', 'Tezlik'), value: '×' + (speed / 300).toFixed(1) },
        { label: lab('lu:trophy', 'Rekord', '#ffb547'), value: best != null ? best + ' m' : '—', cls: 'p1' },
      ]);
    }
    function begin() {
      gen++; jumps = 0; cleared = 0; py = GY; vy = 0; onGround = true; holdT = 0; obs = []; dist = 0; speed = 300; nextT = 1; parts = []; pops = []; recordBeaten = false; lastMark = 0;
      state = 'play'; wrap.querySelectorAll('.overlay').forEach(o => o.remove()); pbSet(0);
      ctx.status('Yuguring! Bosing — sakrang'); ctx.sound('click'); board();
    }
    function togglePause() {
      if (state === 'play') {
        state = 'pause'; holding = false; pbSet(1);
        ovl(wrap, { icon: ['lu:pause', '#6ea8ff'], title: 'Pauza', text: 'Davom etish uchun tugmani yoki P ni bosing.', button: 'Davom etish', onClick: () => togglePause() });
      } else if (state === 'pause') { state = 'play'; pbSet(0); wrap.querySelectorAll('.overlay').forEach(o => o.remove()); }
    }
    function jump() {
      if (state === 'idle') begin();
      if (state !== 'play') return;
      if (onGround) {
        vy = -560; onGround = false; holdT = 0.22; jumps++; ctx.sound('flip');
        for (let i = 0; i < 6; i++) parts.push({ x: PX + (Math.random() - .5) * 16, y: GY, vx: -60 - Math.random() * 80, vy: -Math.random() * 60, life: .4, max: .4, c: '#c9b8ff', r: 2 + Math.random() * 2 });
      }
    }
    function spawn() {
      const r = Math.random();
      if (dist > 1500 && r < 0.2) obs.push({ type: 'fly', x: W + 20, w: 30, h: 22, y: GY - PH - 34 - Math.random() * 6 });
      else if (r < 0.55) { const n = U.randInt(1, dist > 1000 ? 3 : 2); obs.push({ type: 'box', x: W + 20, w: 26 * n, h: 26 + U.rand(2) * 18, y: 0 }); }
      else obs.push({ type: 'spike', x: W + 20, w: 18 * U.randInt(1, 3), h: 22, y: 0 });
      nextT = 0.55 + 140 / speed + Math.random() * 0.9;
    }
    function crash() {
      state = 'over'; shake = 16; holding = false; overAt = performance.now(); ctx.sound('capture');
      for (let i = 0; i < 34; i++) { const a = Math.random() * 6.28, v = 80 + Math.random() * 260; parts.push({ x: PX, y: py - PH / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, life: .8, max: .8, c: U.pick(['#ffb547', '#ff6b6b', '#ffd166']), r: 2 + Math.random() * 3, gr: 1 }); }
      const s = sc(), old = best; if (s > 0) best = U.best('runner', s); board();
      const rec = old != null && s > old, my = gen;
      const stats = `${cleared} to'siqdan o'tdingiz · ${jumps} sakrash · tezlik ×${(speed / 300).toFixed(1)}`;
      ctx.after(() => {
        if (my !== gen) return;
        if (rec) ctx.win('Yangi rekord: ' + s + ' m! ' + stats); else ctx.done('Urildingiz! Masofa: ' + s + ' m · ' + stats);
        ovl(wrap, { icon: rec ? ['gi:trophy-cup', '#ffd166'] : ['gi:spiky-explosion', '#ff6b6b'], title: rec ? 'Yangi rekord!' : 'Urildingiz!', big: s + ' m', text: stats + ' · Rekord: ' + (best != null ? best + ' m' : '—') + ' · Space — qayta', button: 'Qayta o\'ynash', onClick: () => begin() });
      }, 600);
    }
    function update(dt) {
      speed = Math.min(300 + dist * 0.03, 720);
      dist += speed * dt / 4;
      runPh += dt * speed / 30;
      if (holding && holdT > 0 && !onGround) { vy -= 1300 * dt; holdT -= dt; } else holdT = 0;
      vy += 2000 * dt; py += vy * dt;
      if (py >= GY) { if (!onGround) { squash = .18; for (let i = 0; i < 5; i++) parts.push({ x: PX + (Math.random() - .5) * 20, y: GY, vx: (Math.random() - .5) * 120, vy: -Math.random() * 50, life: .35, max: .35, c: '#9aa3d6', r: 2 }); } py = GY; vy = 0; onGround = true; }
      nextT -= dt; if (nextT <= 0) spawn();
      for (const o of obs) o.x -= speed * dt;
      for (const o of obs) if (!o.done && o.x + o.w < PX - PW / 2) { o.done = true; cleared++; }
      obs = obs.filter(o => o.x + o.w > -10);
      for (const c of clouds) { c.x -= speed * 0.08 * dt; if (c.x + c.w < -60) { c.x = W + 40; c.y = 30 + Math.random() * 80; } }
      if (onGround && Math.random() < dt * 20) parts.push({ x: PX - 8, y: GY - 2, vx: -speed * .4, vy: -20 - Math.random() * 30, life: .3, max: .3, c: 'rgba(200,190,255,.6)', r: 1.5 });
      const m = Math.floor(sc() / 100);
      if (m > lastMark) { lastMark = m; ctx.sound('coin'); pops.push({ x: PX + 40, y: py - PH - 10, txt: m * 100 + ' m!', col: '#ffd166', life: 1.2 }); board(); }
      if (best != null && sc() > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!'); }
      if (Math.floor(t * 4) !== Math.floor((t - dt) * 4)) board();
      const l = PX - PW / 2 + 4, r = PX + PW / 2 - 4, top = py - PH + 4, bot = py - 2;
      for (const o of obs) {
        const oy0 = o.type === 'fly' ? o.y : GY - o.h, oy1 = o.type === 'fly' ? o.y + o.h : GY;
        if (r > o.x + 3 && l < o.x + o.w - 3 && bot > oy0 + 3 && top < oy1) return crash();
      }
    }

    function drawHills(f, off, c1, c2) {
      const gr = g.createLinearGradient(0, 120, 0, GY); gr.addColorStop(0, c1); gr.addColorStop(1, c2);
      g.fillStyle = gr; g.beginPath(); g.moveTo(0, GY);
      for (let x = 0; x <= W; x += 8) g.lineTo(x, f(x + off)); g.lineTo(W + 20, f(W + 20 + off)); g.lineTo(W + 20, GY); g.closePath(); g.fill();
    }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      const sky = g.createLinearGradient(0, 0, 0, GY); sky.addColorStop(0, '#141a45'); sky.addColorStop(.6, '#3b2d6b'); sky.addColorStop(1, '#b0507a');
      g.fillStyle = sky; g.fillRect(-20, -20, W + 40, H + 40);
      for (const s of stars) { g.globalAlpha = .35 + .35 * Math.sin(t * 2 + s.p); g.fillStyle = '#fff'; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      // moon/sun
      g.save(); g.shadowColor = '#ffd9a0'; g.shadowBlur = 40; g.fillStyle = '#ffe3b0'; g.beginPath(); g.arc(470, 70, 26, 0, 7); g.fill(); g.restore();
      g.fillStyle = 'rgba(255,255,255,.08)'; for (const c of clouds) { g.beginPath(); g.ellipse(c.x, c.y, c.w / 2, 11, 0, 0, 7); g.ellipse(c.x + c.w * .2, c.y - 7, c.w / 3, 10, 0, 0, 7); g.fill(); }
      drawHills(hillA, dist * .4, '#4a3a86', '#2d2660');
      drawHills(hillB, dist * 1.1, '#2c2a5e', '#1f1c45');
      // ground
      const gg = g.createLinearGradient(0, GY, 0, H); gg.addColorStop(0, '#2d2452'); gg.addColorStop(1, '#151231');
      g.fillStyle = gg; g.fillRect(-20, GY, W + 40, H - GY + 20);
      g.save(); g.shadowColor = '#5ad1a6'; g.shadowBlur = 10; g.strokeStyle = '#5ad1a6'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, GY + 1); g.lineTo(W, GY + 1); g.stroke(); g.restore();
      const off = (dist * 4) % 40;
      g.fillStyle = 'rgba(160,140,255,.25)'; for (let x = -off; x < W; x += 40) g.fillRect(x, GY + 14, 18, 3);
      const off2 = (dist * 4) % 70; g.fillStyle = 'rgba(160,140,255,.12)'; for (let x = -off2; x < W; x += 70) g.fillRect(x + 30, GY + 32, 30, 3);
      for (const o of obs) {
        g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(o.x + o.w / 2, GY + 3, o.w / 2 + 3, 4, 0, 0, 7); g.fill();
        if (o.type === 'box') {
          for (let i = 0; i < o.w / 26; i++) {
            const x = o.x + i * 26 + 1, y = GY - o.h;
            const bg = g.createLinearGradient(x, y, x + 24, y + o.h); bg.addColorStop(0, '#e0a868'); bg.addColorStop(1, '#a8682f');
            g.fillStyle = bg; U.roundRect(g, x, y, 24, o.h, 3); g.fill();
            g.strokeStyle = '#7a4a1e'; g.lineWidth = 2; U.roundRect(g, x + 2, y + 2, 20, o.h - 4, 2); g.stroke();
            g.beginPath(); g.moveTo(x + 3, y + 3); g.lineTo(x + 21, y + o.h - 3); g.stroke();
            g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(x + 1, y, 22, 2);
          }
        } else if (o.type === 'spike') {
          for (let i = 0; i < o.w / 18; i++) {
            const x = o.x + i * 18; const sg = g.createLinearGradient(x, 0, x + 18, 0); sg.addColorStop(0, '#eef0ff'); sg.addColorStop(.5, '#a3a8c8'); sg.addColorStop(1, '#6a6f93');
            g.fillStyle = sg; g.beginPath(); g.moveTo(x, GY); g.lineTo(x + 9, GY - o.h); g.lineTo(x + 18, GY); g.fill();
          }
          g.save(); g.shadowColor = '#ff6b6b'; g.shadowBlur = 8; g.fillStyle = '#ff6b6b'; for (let i = 0; i < o.w / 18; i++) { g.beginPath(); g.arc(o.x + i * 18 + 9, GY - o.h + 2, 1.6, 0, 7); g.fill(); } g.restore();
        } else {
          const bob = Math.sin(t * 6 + o.x * .05) * 3, cx = o.x + o.w / 2, cy = o.y + o.h / 2 + bob;
          g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1; g.beginPath(); g.moveTo(cx, cy + o.h / 2); g.quadraticCurveTo(cx - 4, cy + o.h, cx + 2, cy + o.h + 10); g.stroke();
          g.save(); g.shadowColor = '#ff6b6b'; g.shadowBlur = 14;
          const rg = g.createRadialGradient(cx - 5, cy - 5, 2, cx, cy, o.w / 2); rg.addColorStop(0, '#ffc2c2'); rg.addColorStop(.5, '#ff5a6a'); rg.addColorStop(1, '#a81e3a');
          g.fillStyle = rg; g.beginPath(); g.ellipse(cx, cy, o.w / 2, o.h / 2 + 2, 0, 0, 7); g.fill(); g.restore();
          g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(cx - 6, cy - 5, 3, 5, -.5, 0, 7); g.fill();
        }
      }
      // player
      const y = py, run = state === 'play' && onGround, s = run ? Math.sin(runPh) : 0;
      const sq = squash > 0 ? squash : 0, sx = 1 + sq, sy = 1 - sq;
      g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(PX, GY + 3, 14 * (1 - (GY - y) / 300), 4, 0, 0, 7); g.fill();
      g.save(); g.translate(PX, y); g.scale(sx, sy);
      g.lineCap = 'round';
      // legs
      g.strokeStyle = '#d98a2b'; g.lineWidth = 5;
      const lg = run ? 7 : onGround ? 2 : 5;
      g.beginPath(); g.moveTo(-4, -10); g.lineTo(-4 + s * lg, 0); g.moveTo(4, -10); g.lineTo(4 - s * lg, onGround ? 0 : -4); g.stroke();
      // body
      g.save(); g.shadowColor = '#ffb547'; g.shadowBlur = 12;
      const bgd = g.createLinearGradient(0, -PH, 0, -8); bgd.addColorStop(0, '#ffd27a'); bgd.addColorStop(1, '#f39a2a');
      g.fillStyle = bgd; U.roundRect(g, -PW / 2, -PH, PW, PH - 8, 9); g.fill(); g.restore();
      // scarf
      g.strokeStyle = '#ff6b9a'; g.lineWidth = 4; g.beginPath(); g.moveTo(-PW / 2 + 2, -PH + 16); g.lineTo(PW / 2 - 2, -PH + 16); g.stroke();
      g.beginPath(); g.moveTo(-PW / 2 + 2, -PH + 16); g.quadraticCurveTo(-PW / 2 - 8, -PH + 14 + Math.sin(t * 20) * 3, -PW / 2 - 14, -PH + 18 + Math.sin(t * 20 + 1) * 4); g.stroke();
      // arm
      g.strokeStyle = '#e8902e'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -PH + 20); g.lineTo(-s * 7, -PH + 28); g.stroke();
      // eye
      g.fillStyle = '#fff'; g.beginPath(); g.arc(6, -PH + 9, 4, 0, 7); g.fill();
      g.fillStyle = '#1b1b2a'; g.beginPath(); g.arc(7.5, -PH + 9, 2, 0, 7); g.fill();
      g.restore(); g.lineCap = 'butt';
      for (const p of parts) { g.globalAlpha = Math.max(0, p.life / p.max); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 18px system-ui,sans-serif';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.5); g.fillStyle = p.col; g.fillText(p.txt, p.x, p.y); }
      g.globalAlpha = 1;
      // HUD distance
      g.font = '800 20px system-ui,sans-serif'; g.textAlign = 'right'; g.textBaseline = 'top';
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillText(sc() + ' m', W - 11, 13); g.fillStyle = '#fff'; g.fillText(sc() + ' m', W - 12, 12);
      g.restore();
    }

    ctx.on(cv.canvas, 'pointerdown', e => { e.preventDefault(); try { cv.canvas.setPointerCapture(e.pointerId); } catch (_) { } holding = true; jump(); });
    ctx.on(cv.canvas, 'pointerup', () => { holding = false; });
    ctx.on(cv.canvas, 'pointercancel', () => { holding = false; });
    const JK = [' ', 'ArrowUp', 'w', 'W'];
    ctx.on(window, 'keydown', e => {
      if (JK.includes(e.key) || e.key === 'ArrowDown') e.preventDefault();
      if (e.key === 'p' || e.key === 'P') return togglePause();
      if (JK.includes(e.key) && !e.repeat) {
        if (state === 'pause') return togglePause();
        if (state === 'over') { if (performance.now() - overAt > 700) begin(); return; }
        holding = true; jump();
      }
    });
    ctx.on(window, 'keyup', e => { if (JK.includes(e.key)) holding = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

    board();
    ovl(wrap, { icon: ['gi:running-ninja', '#5ad1a6'], title: 'Sakrovchi', text: 'To\'siqlardan sakrab o\'ting. Bosing, Space yoki ↑ — sakrash.', big: best != null ? 'Rekord: ' + best + ' m' : null, button: 'Boshlash', onClick: () => begin() });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => {
      if (state === 'play') { t += dt; update(dt); } else if (state !== 'pause') t += dt;
      if (state !== 'pause') {
        for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; if (p.gr) p.vy += 500 * dt; p.life -= dt; }
        parts = parts.filter(p => p.life > 0); if (parts.length > 150) parts.splice(0, parts.length - 150);
        for (const p of pops) { p.y -= 40 * dt; p.life -= dt; } pops = pops.filter(p => p.life > 0);
        shake = Math.max(0, shake - dt * 40); squash = Math.max(0, squash - dt);
      }
      draw();
    });
  },
});
