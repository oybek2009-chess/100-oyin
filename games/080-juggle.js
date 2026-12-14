GAMES.register({
  n: 80,
  id: 'juggle',
  name: 'Koptokni tushirma',
  cat: 'arkada',
  icon: 'gi:soccer-ball',
  players: '1 kishi',
  desc: "Koptokni bosib havoga oting va yerga tushirmang.",
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="juggle-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070a1e"/><stop offset="1" stop-color="#1c2a5a"/></linearGradient><linearGradient id="juggle-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6d0" stop-opacity=".45"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></linearGradient><linearGradient id="juggle-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f9a5a"/><stop offset="1" stop-color="#1a5e36"/></linearGradient><radialGradient id="juggle-ball" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e6e8f2"/><stop offset="1" stop-color="#9da2b8"/></radialGradient><filter id="juggle-gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="320" height="200" fill="url(#juggle-sky)"/><path d="M30 10 L-20 150 L110 150Z" fill="url(#juggle-beam)"/><path d="M290 10 L210 150 L340 150Z" fill="url(#juggle-beam)"/><g fill="#fff6d0" filter="url(#juggle-gl)"><rect x="20" y="4" width="22" height="9" rx="2"/><rect x="278" y="4" width="22" height="9" rx="2"/></g><path d="M0 120 L320 120 L320 140 L0 140Z" fill="#141c3a"/><g fill="#ff6b9a" opacity=".55"><circle cx="12" cy="128" r="2.5"/><circle cx="40" cy="126" r="2.5"/><circle cx="96" cy="129" r="2.5"/><circle cx="150" cy="127" r="2.5"/><circle cx="210" cy="129" r="2.5"/><circle cx="270" cy="126" r="2.5"/><circle cx="304" cy="128" r="2.5"/></g><g fill="#6ea8ff" opacity=".55"><circle cx="26" cy="132" r="2.5"/><circle cx="70" cy="131" r="2.5"/><circle cx="122" cy="133" r="2.5"/><circle cx="180" cy="131" r="2.5"/><circle cx="240" cy="133" r="2.5"/><circle cx="290" cy="132" r="2.5"/></g><rect y="140" width="320" height="60" fill="url(#juggle-grass)"/><g fill="#fff" opacity=".06"><rect x="0" y="140" width="40" height="60"/><rect x="80" y="140" width="40" height="60"/><rect x="160" y="140" width="40" height="60"/><rect x="240" y="140" width="40" height="60"/></g><path d="M60 156 Q96 40 150 74" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2" stroke-dasharray="4 6"/><ellipse cx="170" cy="176" rx="22" ry="5" fill="#000" opacity=".3"/><circle cx="170" cy="96" r="34" fill="none" stroke="#ffd166" stroke-width="2.5" opacity=".7" filter="url(#juggle-gl)"/><g transform="translate(170 96) rotate(15)"><circle r="24" fill="url(#juggle-ball)" stroke="#2a2e44" stroke-width="1.5"/><path d="M0 -8 L7.6 -2.5 L4.7 6.5 L-4.7 6.5 L-7.6 -2.5Z" fill="#1a1d29"/><g stroke="#1a1d29" stroke-width="1.5"><path d="M0 -8 L0 -17 M7.6 -2.5 L16 -6 M4.7 6.5 L10 14 M-4.7 6.5 L-10 14 M-7.6 -2.5 L-16 -6"/></g><path d="M-6 -22 L6 -22 L4 -17 L-4 -17Z M20 -10 L23 2 L16 -1Z M-20 -10 L-23 2 L-16 -1Z M-12 20 L-2 23 L-8 16Z M12 20 L2 23 L8 16Z" fill="#1a1d29"/><ellipse cx="-8" cy="-11" rx="6" ry="3.5" fill="#fff" opacity=".7" transform="rotate(-30 -8 -11)"/></g><g stroke="#ffd166" stroke-width="2.5" stroke-linecap="round"><line x1="170" y1="140" x2="170" y2="150"/><line x1="146" y1="140" x2="140" y2="148"/><line x1="194" y1="140" x2="200" y2="148"/></g><g fill="#ffd166"><circle cx="140" cy="128" r="2"/><circle cx="202" cy="124" r="1.6"/></g></svg>',
  rules: "Koptokni bosing — u yuqoriga sakraydi.\nKoptokning chetiga bossangiz, u qarama-qarshi tomonga og'adi; markaziga bossangiz — tik ko'tariladi.\nKoptok yon devorlardan va shiftdan qaytadi.\nKoptok yerga tushsa — o'yin tugaydi.\nHar bir zarba +1 ochko. Ochko oshgan sari koptok kichrayadi va og'irlashadi.\nSichqoncha / telefon: koptokni bosing. Klaviatura: Space yoki Enter — boshlash / qayta o'ynash, P — pauza.\nOxirida havoda turgan vaqt va bosishlar aniqligi (koptokka tekkan bosishlar ulushi) ko'rsatiladi.",
  start(root, ctx) {
    const W = 420, H = 480, GROUND = H - 34;
    let state = 'idle', b = { x: W / 2, y: H * 0.45, vx: 0, vy: 0, r: 44, rot: 0, sq: 0 }, score = 0, grav = 900, t = 0;
    let best = U.best('juggle'), recordBeaten = false, gid = 0, airT = 0, clicks = 0, center = 0, parts = [], pops = [], rings = [], trail = [], shake = 0;
    const stars = Array.from({ length: 40 }, () => ({ x: Math.random() * W, y: Math.random() * GROUND * .6, r: Math.random() * 1.3 + .3, p: Math.random() * 6 }));

    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const pbSet = p => pauseBtn.replaceChildren(U.icon(p ? 'lu:play' : 'lu:pause'), p ? ' Davom' : ' Pauza');
    const lab = (n, t, c) => U.el('span', { style: 'display:inline-flex;align-items:center;gap:4px' }, [U.icon(n, c ? { color: c } : {}), t]);
    const ovl = (p, o) => { const ov = U.overlay(p, Object.assign({}, o, { icon: null })); if (o.icon) ov.prepend(U.el('div', { style: 'line-height:0;filter:drop-shadow(0 6px 18px ' + o.icon[1] + '80)' }, [U.icon(o.icon[0], { size: 60, color: o.icon[1] })])); return ov; };
    const sb = U.scoreboard();
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, U.el('button', { class: 'btn sm', onclick: () => begin() }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);

    function board() {
      sb.set([
        { label: lab('gi:soccer-kick', 'Zarbalar'), value: score, cls: 'p2', active: state === 'play' },
        { label: lab('lu:layers', 'Daraja'), value: 1 + Math.floor(score / 10) },
        { label: lab('lu:trophy', 'Rekord', '#ffb547'), value: best ?? '—', cls: 'p1' },
      ]);
    }
    function begin() {
      b = { x: W / 2, y: H * 0.45, vx: 0, vy: -200, r: 44, rot: 0, sq: 0 }; score = 0; grav = 900; recordBeaten = false; gid++; airT = 0; clicks = 0; center = 0;
      parts = []; pops = []; rings = []; trail = [];
      state = 'play'; wrap.querySelectorAll('.overlay').forEach(o => o.remove()); pbSet(0);
      ctx.status('Koptokni bosing!'); ctx.sound('click'); board();
    }
    function togglePause() {
      if (state === 'play') {
        state = 'pause'; pbSet(1);
        ovl(wrap, { icon: ['lu:pause', '#6ea8ff'], title: 'Pauza', text: 'Davom etish uchun tugmani yoki P ni bosing.', button: 'Davom etish', onClick: () => togglePause() });
      } else if (state === 'pause') { state = 'play'; pbSet(0); wrap.querySelectorAll('.overlay').forEach(o => o.remove()); }
    }
    function click(p) {
      if (state !== 'play') return;
      clicks++;
      const d = Math.hypot(p.x - b.x, p.y - b.y);
      if (d <= b.r * 1.25 + 6) {
        const off = Math.max(-1, Math.min(1, (b.x - p.x) / b.r));
        b.vy = -(560 + Math.min(score * 4, 120)); b.vx = off * 300 + (Math.random() - 0.5) * 40;
        score++; b.sq = .25; if (Math.abs(off) < .25) center++;
        b.r = Math.max(24, 44 - score * 0.5); grav = Math.min(1500, 900 + score * 15);
        rings.push({ x: p.x, y: p.y, life: .4, miss: false });
        for (let i = 0; i < 10 && parts.length < 150; i++) { const a = -Math.PI / 2 + (Math.random() - .5) * 2.4, v = 100 + Math.random() * 160; parts.push({ x: p.x, y: p.y, vx: Math.cos(a) * v, vy: -Math.sin(a) * -v, life: .5, max: .5, c: U.pick(['#ffd166', '#fff', '#5ad1a6']), r: 1.5 + Math.random() * 2 }); }
        pops.push({ x: b.x, y: b.y - b.r - 10, txt: '+1', col: '#ffd166', life: 1 });
        ctx.sound(score % 10 === 0 ? 'coin' : 'pop');
        if (score % 10 === 0) pops.push({ x: W / 2, y: 110, txt: 'Daraja ' + (1 + score / 10) + '!', col: '#5ad1a6', life: 1.4 });
        if (best != null && score > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!'); }
        board();
      } else rings.push({ x: p.x, y: p.y, life: .25, miss: true });
    }
    function update(dt) {
      airT += dt; b.vy += grav * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vx * dt / b.r;
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.85; ctx.sound('tick'); }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.85; ctx.sound('tick'); }
      if (b.y < b.r) { b.y = b.r; b.vy = Math.abs(b.vy) * 0.5; }
      trail.push({ x: b.x, y: b.y, r: b.r }); if (trail.length > 10) trail.shift();
      if (b.y + b.r >= GROUND) {
        b.y = GROUND - b.r; b.sq = .35; state = 'over'; shake = 12; trail = [];
        for (let i = 0; i < 24; i++) { const a = Math.PI + Math.random() * Math.PI, v = 80 + Math.random() * 200; parts.push({ x: b.x, y: GROUND, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .7, max: .7, c: U.pick(['#7bd88f', '#3d9a4a', '#c9a36b']), r: 2 + Math.random() * 2 }); }
        ctx.sound('capture');
        const old = best; if (score > 0) best = U.best('juggle', score); board();
        const rec = score > 0 && (old == null || score > old);
        const g0 = gid, acc = clicks ? Math.round(100 * score / clicks) : 0;
        ctx.after(() => {
          if (g0 !== gid) return;
          const sum = `${score} zarba · havoda ${airT.toFixed(1)} s${clicks ? ` · aniqlik ${acc}%` : ''}`;
          if (rec) ctx.win('Yangi rekord! ' + sum); else ctx.done('Koptok tushdi. ' + sum, 'lu:flag');
          ovl(wrap, { icon: rec ? ['gi:trophy-cup', '#ffd166'] : ['gi:soccer-ball', '#e8eaf6'], title: rec ? 'Yangi rekord!' : 'Koptok tushdi!', big: score, text: `zarba · Havoda: ${airT.toFixed(1)} s · Bosishlar aniqligi: ${acc}% · Markazdan: ${center} · Daraja: ${1 + Math.floor(score / 10)} · Rekord: ${best ?? '—'}`, button: 'Qayta o\'ynash', onClick: () => begin() });
        }, 650);
      }
    }

    const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
    (() => {
      const c = bg.getContext('2d');
      const sky = c.createLinearGradient(0, 0, 0, GROUND); sky.addColorStop(0, '#16224d'); sky.addColorStop(.7, '#2a4a8a'); sky.addColorStop(1, '#3d6aa8');
      c.fillStyle = sky; c.fillRect(0, 0, W, H);
      // stadium lights
      for (const lx of [40, W - 40]) {
        const lg = c.createRadialGradient(lx, 60, 4, lx, 60, 150); lg.addColorStop(0, 'rgba(255,250,220,.55)'); lg.addColorStop(1, 'rgba(255,250,220,0)'); c.fillStyle = lg; c.fillRect(0, 0, W, H);
        c.fillStyle = '#2a3158'; c.fillRect(lx - 3, 60, 6, GROUND - 160);
        c.fillStyle = '#fffbe0'; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { c.beginPath(); c.arc(lx - 10 + i * 10, 52 + j * 9, 3.5, 0, 7); c.fill(); }
      }
      // stands
      c.fillStyle = '#1d2a55'; c.fillRect(0, GROUND - 100, W, 100);
      for (let row = 0; row < 5; row++) for (let x = (row % 2) * 7; x < W; x += 14) { c.fillStyle = ['#ff6b6b', '#ffb547', '#5ad1a6', '#6ea8ff', '#ff6b9a'][(x / 14 + row * 3) % 5 | 0]; c.globalAlpha = .35; c.beginPath(); c.arc(x + 4, GROUND - 90 + row * 16, 4, 0, 7); c.fill(); }
      c.globalAlpha = 1;
      c.fillStyle = '#121a3a'; c.fillRect(0, GROUND - 14, W, 14);
      // grass with stripes
      for (let x = 0; x < W; x += 30) { c.fillStyle = (x / 30) % 2 ? '#2f8a42' : '#38a04d'; c.fillRect(x, GROUND, 30, H - GROUND); }
      c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(0, GROUND, W, 2);
    })();
    function drawBall(x, y, r, rot, sq) {
      g.save(); g.translate(x, y); g.scale(1 + sq * .5, 1 - sq * .5); g.rotate(rot);
      const gr = g.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.7, '#e8e8ee'); gr.addColorStop(1, '#a8acc0');
      g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, 7); g.fill();
      g.save(); g.beginPath(); g.arc(0, 0, r, 0, 7); g.clip();
      // pentagon panels
      g.fillStyle = '#1f2233';
      const pent = (cx, cy, s, a0) => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = a0 + i * Math.PI * 2 / 5; g.lineTo(cx + Math.cos(a) * s, cy + Math.sin(a) * s); } g.closePath(); g.fill(); };
      pent(0, 0, r * .3, -Math.PI / 2);
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; pent(Math.cos(a) * r * .82, Math.sin(a) * r * .82, r * .26, a + Math.PI / 2); }
      g.strokeStyle = 'rgba(30,34,51,.5)'; g.lineWidth = 1.5;
      for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; g.beginPath(); g.moveTo(Math.cos(a) * r * .3, Math.sin(a) * r * .3); g.lineTo(Math.cos(a) * r * .6, Math.sin(a) * r * .6); g.stroke(); }
      g.restore();
      g.restore();
      // fixed specular highlight (not rotating)
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(x - r * .35, y - r * .4, r * .25, r * .14, -.6, 0, 7); g.fill();
    }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      g.drawImage(bg, 0, 0, W, H);
      for (const s of stars) { g.globalAlpha = .3 + .3 * Math.sin(t * 2 + s.p); g.fillStyle = '#fff'; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      // big score in background
      g.textAlign = 'center'; g.textBaseline = 'top'; g.font = '900 72px system-ui,sans-serif'; g.fillStyle = 'rgba(255,255,255,.14)'; g.fillText(score, W / 2, 34);
      const sh = Math.max(0.2, 1 - (GROUND - b.y) / H);
      g.fillStyle = `rgba(0,0,0,${0.4 * sh})`; g.beginPath(); g.ellipse(b.x, GROUND + 5, b.r * sh, 7 * sh, 0, 0, 7); g.fill();
      trail.forEach((p, i) => { g.globalAlpha = i / trail.length * .18; g.fillStyle = '#cfe0ff'; g.beginPath(); g.arc(p.x, p.y, p.r * (.5 + i / trail.length * .5), 0, 7); g.fill(); });
      g.globalAlpha = 1;
      drawBall(b.x, b.y, b.r, b.rot, b.sq);
      for (const r of rings) { const k = 1 - r.life / (r.miss ? .25 : .4); g.strokeStyle = r.miss ? `rgba(255,107,107,${1 - k})` : `rgba(255,217,90,${1 - k})`; g.lineWidth = 3; g.beginPath(); g.arc(r.x, r.y, (r.miss ? 4 : 8) + k * 40, 0, 7); g.stroke(); }
      for (const p of parts) { g.globalAlpha = Math.max(0, p.life / p.max); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      g.textBaseline = 'middle'; g.font = '900 22px system-ui,sans-serif';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.5); g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.4)'; g.strokeText(p.txt, p.x, p.y); g.fillStyle = p.col; g.fillText(p.txt, p.x, p.y); }
      g.globalAlpha = 1;
      g.restore();
    }
    ctx.on(cv.canvas, 'pointerdown', e => { e.preventDefault(); click(U.pos(cv.canvas, e, W, H)); });
    ctx.on(window, 'keydown', e => {
      if ((e.key === ' ' || e.key === 'Enter') && (state === 'idle' || state === 'over')) { e.preventDefault(); begin(); }
      else if (e.key === ' ') e.preventDefault();
      if (e.key === 'p' || e.key === 'P') togglePause();
    });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

    board();
    ovl(wrap, { icon: ['gi:soccer-ball', '#e8eaf6'], title: 'Koptokni tushirma', text: 'Koptokni bosib havoda ushlab turing. Yerga tushirmang!', big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: () => begin() });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => {
      if (state === 'pause') return draw();
      t += dt;
      if (state === 'play') update(dt);
      if (state === 'idle') { b.y = H * .45 + Math.sin(t * 2) * 8; }
      b.sq = Math.max(0, b.sq - dt * 1.5);
      for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 500 * dt; p.life -= dt; } parts = parts.filter(p => p.life > 0);
      for (const p of pops) { p.y -= 40 * dt; p.life -= dt; } pops = pops.filter(p => p.life > 0);
      for (const r of rings) r.life -= dt; rings = rings.filter(r => r.life > 0);
      shake = Math.max(0, shake - dt * 40);
      draw();
    });
  },
});
