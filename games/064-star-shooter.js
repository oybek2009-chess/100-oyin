GAMES.register({
  n: 64,
  id: 'star-shooter',
  name: 'Kosmik otishma',
  cat: 'arkada',
  icon: 'gi:spaceship',
  cover: "<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" preserveAspectRatio=\"xMidYMid slice\"><defs><radialGradient id=\"star-shooter-neb\" cx=\".75\" cy=\".25\" r=\".7\"><stop offset=\"0\" stop-color=\"#6a2c8a\"/><stop offset=\".5\" stop-color=\"#241a55\"/><stop offset=\"1\" stop-color=\"#080b1f\"/></radialGradient><radialGradient id=\"star-shooter-pl\" cx=\".35\" cy=\".3\"><stop offset=\"0\" stop-color=\"#9fd0ff\"/><stop offset=\"1\" stop-color=\"#2a4a9a\"/></radialGradient><linearGradient id=\"star-shooter-hull\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#8f9ac0\"/><stop offset=\".5\" stop-color=\"#f0f3ff\"/><stop offset=\"1\" stop-color=\"#8f9ac0\"/></linearGradient><linearGradient id=\"star-shooter-fl\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff2b0\"/><stop offset=\".4\" stop-color=\"#ffb547\"/><stop offset=\"1\" stop-color=\"#ff6b6b\" stop-opacity=\"0\"/></linearGradient><radialGradient id=\"star-shooter-en\" cx=\".4\" cy=\".35\"><stop offset=\"0\" stop-color=\"#ffc0d4\"/><stop offset=\"1\" stop-color=\"#c8305a\"/></radialGradient><filter id=\"star-shooter-gl\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\"><feGaussianBlur stdDeviation=\"3\"/></filter></defs><rect width=\"320\" height=\"200\" fill=\"url(#star-shooter-neb)\"/><g fill=\"#fff\"><circle cx=\"20\" cy=\"30\" r=\"1\"/><circle cx=\"60\" cy=\"90\" r=\"1.3\"/><circle cx=\"110\" cy=\"20\" r=\".8\"/><circle cx=\"140\" cy=\"140\" r=\"1\"/><circle cx=\"30\" cy=\"170\" r=\"1.2\"/><circle cx=\"290\" cy=\"160\" r=\"1\"/><circle cx=\"200\" cy=\"110\" r=\".8\"/><circle cx=\"300\" cy=\"80\" r=\"1.3\"/><circle cx=\"80\" cy=\"50\" r=\".7\"/><circle cx=\"170\" cy=\"60\" r=\"1\"/><circle cx=\"250\" cy=\"190\" r=\".9\"/></g><g stroke=\"#cfe0ff\" stroke-opacity=\".35\" stroke-linecap=\"round\"><path d=\"M40 110v14M100 150v10M270 120v16M230 60v8\"/></g><circle cx=\"262\" cy=\"46\" r=\"26\" fill=\"url(#star-shooter-pl)\"/><ellipse cx=\"262\" cy=\"46\" rx=\"42\" ry=\"9\" fill=\"none\" stroke=\"#ffd28a\" stroke-opacity=\".6\" stroke-width=\"3\" transform=\"rotate(-18 262 46)\"/><g transform=\"translate(110 46)\"><circle r=\"18\" fill=\"#ff6b9a\" fill-opacity=\".4\" filter=\"url(#star-shooter-gl)\"/><path d=\"M-20 -2l-6 -10 10 4zM20 -2l6 -10 -10 4z\" fill=\"#ff6b9a\"/><circle r=\"12\" fill=\"url(#star-shooter-en)\"/><circle cx=\"-4\" cy=\"-1\" r=\"2.5\" fill=\"#fff\"/><circle cx=\"4\" cy=\"-1\" r=\"2.5\" fill=\"#fff\"/></g><g transform=\"translate(200 76) rotate(10)\"><circle r=\"14\" fill=\"#ff6b9a\" fill-opacity=\".3\" filter=\"url(#star-shooter-gl)\"/><path d=\"M-15 -2l-5 -8 8 3zM15 -2l5 -8 -8 3z\" fill=\"#ff6b9a\"/><circle r=\"9\" fill=\"url(#star-shooter-en)\"/><circle cx=\"-3\" cy=\"-1\" r=\"2\" fill=\"#fff\"/><circle cx=\"3\" cy=\"-1\" r=\"2\" fill=\"#fff\"/></g><g transform=\"translate(150 40)\"><circle r=\"16\" fill=\"#ffd166\" fill-opacity=\".55\" filter=\"url(#star-shooter-gl)\"/><g stroke=\"#ffd166\" stroke-width=\"2.5\" stroke-linecap=\"round\"><path d=\"M0-14v-6M0 14v6M-14 0h-6M14 0h6M-10-10l-4-4M10 10l4 4M10-10l4-4M-10 10l-4 4\"/></g><circle r=\"6\" fill=\"#fff\"/></g><g stroke=\"#5ad1a6\" stroke-width=\"3\" stroke-linecap=\"round\"><path d=\"M150 112v-14M168 112v-14\" filter=\"url(#star-shooter-gl)\"/><path d=\"M150 112v-14M168 112v-14M150 80v-12M168 80v-12\"/></g><g transform=\"translate(159 150)\"><path d=\"M-9 26l4 22 4-22zM1 26l4 22 4-22z\" fill=\"url(#star-shooter-fl)\"/><ellipse cy=\"10\" rx=\"34\" ry=\"20\" fill=\"#6ea8ff\" fill-opacity=\".25\" filter=\"url(#star-shooter-gl)\"/><path d=\"M0-24l9 18 4 14 22 10 2 8-24-4-4 6h-18l-4-6-24 4 2-8 22-10 4-14z\" fill=\"url(#star-shooter-hull)\" stroke=\"#2a3570\" stroke-width=\"1.5\"/><ellipse cy=\"-4\" rx=\"5\" ry=\"9\" fill=\"#6ea8ff\"/><ellipse cx=\"-1.5\" cy=\"-7\" rx=\"2\" ry=\"4\" fill=\"#fff\" fill-opacity=\".7\"/><path d=\"M-31 20l-4-8M31 20l4-8\" stroke=\"#ff6b9a\" stroke-width=\"3\" stroke-linecap=\"round\"/></g></svg>",
  players: '1 kishi',
  desc: "Kemangizni boshqarib, dron to'lqinlarini yo'q qiling.",
  rules: "Kemangiz ekran pastida chapga-o'ngga harakatlanadi va dronlarni otadi.\nDronlar to'lqin bo'lib keladi; ba'zilari pastga sho'ng'iydi va o'q uzadi.\nOddiy dron +10, sho'ng'iyotgan dron +30, to'lqin tugashi +50×to'lqin ochko.\nDron yoki uning o'qi tegsa jon yo'qotasiz (3 ta jon), keyin kema 2 soniya himoyalangan bo'ladi.\nSichqoncha yoki barmoq: maydonda suring; bosib turganingizda kema o'q uzadi.\nKlaviatura: ← → yoki A/D — harakat, Space — otish, P — pauza.\n«Avto-o'q» yoqilsa kema o'zi to'xtovsiz otadi.",
  start(root, ctx) {
    const W = 480, H = 640;
    const DCOL = ['#5ad1a6', '#56b4f0', '#a78bfa', '#f472b6', '#ffb547'];
    let state = 'idle', ship = { x: W / 2, y: H - 64, tilt: 0 }, bullets = [], ebullets = [], drones = [], parts = [], rings = [], pops = [];
    let wave = 0, score = 0, lives = 3, fireT = 0, inv = 0, keys = {}, firing = false, auto = false, targetX = null, waveT = 0, sway = 0, shake = 0, t = 0, flash = 0;
    let best = U.best('star-shooter'), recordBeaten = false, gen = 0, shots = 0, hits = 0, kills = 0;
    const layers = [0, 1, 2].map(l => Array.from({ length: 30 + l * 20 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: [18, 45, 110][l], r: [0.8, 1.2, 1.8][l], a: [.35, .6, .9][l] })));

    // ---- UI
    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const autoSeg = U.seg([[false, [U.icon('lu:crosshair'), ' Qo\'lda']], [true, [U.icon('lu:zap'), ' Avto-o\'q']]], false, v => { auto = v; });
    const sb = U.scoreboard(); sb.classList.add('ar-sb4');
    // 4 stats must fit one row on a 390px phone
    root.append(U.el('style', { text: '@media (max-width:640px){.ar-sb4{gap:5px;flex-wrap:nowrap;width:100%}.ar-sb4 .score{min-width:0!important;flex:1 1 0;padding:6px 4px!important}.ar-sb4 .score small{white-space:nowrap}.ar-sb4 .score small .icon{display:none}}' }));
    root.append(U.el('div', { class: 'toolbar' }, [autoSeg, pauseBtn, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    const hideOv = () => wrap.querySelectorAll('.overlay').forEach(o => o.remove());
    const ICOL = {"lu:pause":"#6ea8ff","lu:trophy":"#ffd166","gi:explosion-rays":"#ff6b6b","lu:party-popper":"#5ad1a6","gi:brick-wall":"#ff8f5a","gi:ping-pong-bat":"#ffb547","gi:spaceship":"#6ea8ff","gi:burning-meteor":"#ff8f5a","gi:ufo":"#a78bfa"};
    // overlay with a real icon (no emoji): {icon:'gi:…'|'lu:…', title, big, text, button, onClick}
    const ovl = o => { const { icon, ...r } = o; const ov = U.overlay(wrap, r); if (icon) { const c = ICOL[icon] || '#ffb547'; ov.prepend(U.el('div', { class: 'pop', style: `display:grid;place-items:center;width:84px;height:84px;border-radius:24px;background:radial-gradient(circle at 50% 35%, ${c}33, ${c}0d 70%);border:1px solid ${c}55;box-shadow:0 0 30px ${c}40,inset 0 1px 0 rgba(255,255,255,.08)` }, [U.icon(icon, { size: 54, color: c })])); } return ov; };

    function board() {
      sb.set([
        { label: U.el('span', {}, [U.icon('lu:star'), ' Ochko']), value: score, cls: 'p1', active: state === 'play' },
        { label: U.el('span', {}, [U.icon('lu:heart'), ' Jon']), value: lives > 0 ? '' : '—' },
        { label: U.el('span', {}, [U.icon('lu:waves'), ' To\'lqin']), value: wave || 1, cls: 'p3' },
        { label: U.el('span', {}, [U.icon('lu:trophy'), ' Rekord']), value: best ?? '—', cls: 'p2' },
      ]);
      sb.querySelectorAll('.score').forEach((e, i) => { e.style.minWidth = '72px'; e.style.padding = '7px 10px'; if (i === 1) { const b = e.querySelector('b'); b.style.display = 'flex'; b.style.gap = '2px'; b.style.alignItems = 'center'; b.style.minHeight = '28px'; if (lives > 0) b.replaceChildren(...Array.from({ length: lives }, () => { const h = U.icon('lu:heart', { size: 17, color: '#ff6b6b' }); h.querySelectorAll('[fill="none"]').forEach(x => x.setAttribute('fill', 'currentColor')); h.style.filter = 'drop-shadow(0 0 4px rgba(255,107,107,.6))'; return h; })); } });
    }
    function newGame() {
      gen++; shots = 0; hits = 0; kills = 0; ship.x = W / 2; bullets = []; ebullets = []; parts = []; rings = []; pops = []; wave = 0; score = 0; lives = 3; fireT = 0; inv = 0; recordBeaten = false;
      nextWave(); state = 'play'; hideOv(); pauseBtn.replaceChildren(U.icon('lu:pause'), ' Pauza'); board(); ctx.status('Dronlarni yo\'q qiling!');
    }
    function nextWave() {
      wave++; drones = []; waveT = 1.6;
      const rows = Math.min(3 + Math.floor(wave / 2), 6), cols = 7;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++)
        drones.push({ hx: 60 + c * 60, hy: 76 + r * 46, x: 60 + c * 60 + (c - 3) * 40, y: -40 - r * 40, hp: r === 0 && wave > 2 ? 2 : 1, col: DCOL[(r + wave) % DCOL.length], dive: null, ph: Math.random() * 6, hit: 0 });
      board(); if (wave > 1) ctx.sound('win');
    }
    function togglePause() {
      if (state === 'play') { state = 'pause'; firing = false; keys = {}; pauseBtn.replaceChildren(U.icon('lu:play'), ' Davom'); ovl({ icon: 'lu:pause', title: 'Pauza', text: 'Davom etish uchun tugmani yoki P ni bosing.', button: 'Davom etish', onClick: togglePause }); }
      else if (state === 'pause') { state = 'play'; pauseBtn.replaceChildren(U.icon('lu:pause'), ' Pauza'); hideOv(); }
    }
    function boom(x, y, col, n = 16, sp = 180) {
      for (let i = 0; i < n && parts.length < 260; i++) { const a = Math.random() * 6.28, s = sp * (.2 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: 0.4 + Math.random() * 0.4, max: .8, col, r: 1.5 + Math.random() * 2.5 }); }
      if (rings.length < 12) rings.push({ x, y, r: 4, t: .4, col });
    }
    function addScore(n, x, y) {
      score += n; pops.push({ x, y, txt: '+' + n, col: n >= 30 ? '#ffd166' : '#fff', life: .9 });
      if (best != null && score > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!'); }
      board();
    }
    function hurt() {
      if (inv > 0) return;
      lives--; boom(ship.x, ship.y, '#ffb547', 40, 260); boom(ship.x, ship.y, '#ff6b6b', 20, 160); inv = 2; shake = 16; flash = .5; ctx.sound('capture'); board();
      if (lives <= 0) {
        state = 'over'; const old = best; if (score > 0) best = U.best('star-shooter', score); board();
        const rec = old != null && score > old, my = gen;
        const stats = `${wave}-to'lqin · ${kills} dron · aniqlik: ${shots ? Math.round(hits / shots * 100) : 0}%`;
        ctx.after(() => {
          if (my !== gen) return;
          if (rec) ctx.win('Yangi rekord: ' + score + '! ' + stats); else ctx.done('O\'yin tugadi. Ochko: ' + score + ' · ' + stats);
          ovl({ icon: rec ? 'lu:trophy' : 'gi:explosion-rays', title: rec ? 'Yangi rekord!' : 'Kema yo\'q qilindi', big: score, text: stats + ' · Rekord: ' + (best ?? '—'), button: 'Qayta o\'ynash', onClick: newGame });
        }, 900);
      } else ctx.status('Ehtiyot bo\'ling! Qolgan jon: ' + lives);
    }
    function update(dt) {
      const kv = ((keys.ArrowRight || keys.d || keys.D) ? 1 : 0) - ((keys.ArrowLeft || keys.a || keys.A) ? 1 : 0);
      const ox = ship.x;
      if (kv) { ship.x += kv * 380 * dt; targetX = null; }
      else if (targetX != null) { const d = targetX - ship.x; ship.x += Math.sign(d) * Math.min(Math.abs(d), 720 * dt); }
      ship.x = Math.max(20, Math.min(W - 20, ship.x));
      ship.tilt += (Math.max(-1, Math.min(1, (ship.x - ox) / (dt * 400 + 1e-6))) - ship.tilt) * Math.min(1, dt * 10);
      inv = Math.max(0, inv - dt);
      fireT -= dt;
      if ((firing || auto || keys[' ']) && fireT <= 0 && lives > 0) { fireT = 0.2; shots += 2; bullets.push({ x: ship.x - 6, y: ship.y - 16 }, { x: ship.x + 6, y: ship.y - 16 }); if (!auto) ctx.sound('tick'); }
      for (const b of bullets) b.y -= 600 * dt;
      bullets = bullets.filter(b => b.y > -10);
      sway += dt; waveT -= dt;
      // difficulty grows with the wave but is capped so late waves stay playable
      const sx = Math.sin(sway * 0.9) * 40, lvl = Math.min(wave, 10);
      let divers = drones.filter(d => d.dive).length; const maxDivers = Math.min(6, 1 + Math.ceil(wave / 2));
      for (const d of drones) {
        d.hit = Math.max(0, d.hit - dt * 6);
        if (!d.dive) {
          const tx = d.hx + sx, ty = d.hy + Math.sin(sway * 2 + d.ph) * 4;
          d.x += (tx - d.x) * Math.min(1, dt * 3); d.y += (ty - d.y) * Math.min(1, dt * 2.5);
          if (waveT < 0 && divers < maxDivers && Math.random() < dt * (0.03 + lvl * 0.012)) { d.dive = { vx: (ship.x - d.x) * 0.6, t: 0 }; divers++; }
          if (waveT < 0 && ebullets.length < 40 && Math.random() < dt * (0.04 + lvl * 0.015)) ebullets.push({ x: d.x, y: d.y + 12, vy: 200 + lvl * 15, vx: 0 });
        } else {
          d.dive.t += dt;
          d.x += (d.dive.vx + Math.sin(d.dive.t * 4) * 120) * dt; d.y += (180 + lvl * 15) * dt;
          if (d.y > H + 30) { d.dive = null; d.y = -30; d.x = d.hx; }
        }
        if (Math.abs(d.x - ship.x) < 26 && Math.abs(d.y - ship.y) < 22 && inv <= 0 && state === 'play') { d.hp = 0; boom(d.x, d.y, d.col); hurt(); }
      }
      for (const e of ebullets) { e.y += e.vy * dt; if (state === 'play' && inv <= 0 && Math.abs(e.x - ship.x) < 14 && Math.abs(e.y - ship.y) < 16) { e.y = H + 99; hurt(); } }
      ebullets = ebullets.filter(e => e.y < H + 10);
      for (const b of bullets) for (const d of drones) {
        if (d.hp > 0 && b.y > -5 && Math.abs(b.x - d.x) < 18 && Math.abs(b.y - d.y) < 16) {
          b.y = -99; d.hp--; d.hit = 1; hits++;
          if (d.hp <= 0) { kills++; addScore(d.dive ? 30 : 10, d.x, d.y - 10); boom(d.x, d.y, d.col); ctx.sound('pop'); shake = Math.max(shake, d.dive ? 5 : 2); }
          else { boom(d.x, d.y, '#fff', 5, 80); ctx.sound('place'); }
        }
      }
      drones = drones.filter(d => d.hp > 0);
      if (!drones.length && state === 'play') { const bonus = 50 * wave; addScore(bonus, W / 2, H / 2 + 40); ctx.status(wave + '-to\'lqin tozalandi! +' + bonus); nextWave(); }
    }

    // ---- drawing
    const neb = document.createElement('canvas'); neb.width = W; neb.height = H;
    (() => {
      const b = neb.getContext('2d');
      const gr = b.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#0b0f2a'); gr.addColorStop(.6, '#120f30'); gr.addColorStop(1, '#1a0f2e'); b.fillStyle = gr; b.fillRect(0, 0, W, H);
      const blob = (x, y, r, c) => { const rg = b.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, c); rg.addColorStop(1, 'rgba(0,0,0,0)'); b.fillStyle = rg; b.fillRect(0, 0, W, H); };
      blob(W * .2, H * .25, 240, 'rgba(110,80,220,.22)'); blob(W * .85, H * .55, 260, 'rgba(255,107,154,.14)'); blob(W * .4, H * .9, 220, 'rgba(86,180,240,.14)');
      // planet
      const px = W * .82, py = H * .14; const pg = b.createRadialGradient(px - 14, py - 14, 4, px, py, 46); pg.addColorStop(0, '#ffcf8a'); pg.addColorStop(.7, '#c0603a'); pg.addColorStop(1, '#4a1f2a');
      b.fillStyle = pg; b.beginPath(); b.arc(px, py, 42, 0, 7); b.fill();
      b.strokeStyle = 'rgba(255,220,180,.35)'; b.lineWidth = 3; b.beginPath(); b.ellipse(px, py, 70, 14, -.35, 0, 7); b.stroke();
    })();
    function drawDrone(d) {
      g.save(); g.translate(d.x, d.y); if (d.dive) g.rotate(Math.sin(d.dive.t * 4) * .4);
      g.shadowColor = d.col; g.shadowBlur = 14;
      const gr = g.createLinearGradient(0, -12, 0, 12); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.25, d.col); gr.addColorStop(1, '#1b1f3a');
      g.fillStyle = gr; g.beginPath();
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + Math.PI / 6; g.lineTo(Math.cos(a) * 15, Math.sin(a) * 12); }
      g.closePath(); g.fill(); g.shadowBlur = 0;
      g.strokeStyle = d.col; g.lineWidth = 2.5; g.lineCap = 'round';
      const fl = Math.sin(t * 12 + d.ph) * 3;
      g.beginPath(); g.moveTo(-14, 0); g.lineTo(-23, 7 + fl); g.moveTo(14, 0); g.lineTo(23, 7 + fl); g.stroke();
      g.fillStyle = '#0b0e1a'; g.beginPath(); g.arc(0, 0, 6, 0, 7); g.fill();
      g.fillStyle = d.hp > 1 ? '#fff' : '#ff6b6b'; g.shadowColor = g.fillStyle; g.shadowBlur = 8; g.beginPath(); g.arc(0, 0, 3, 0, 7); g.fill();
      if (d.hp > 1) { g.shadowBlur = 0; g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 1.5; g.beginPath(); g.arc(0, 0, 19, 0, 7); g.stroke(); }
      if (d.hit > 0) { g.globalAlpha = d.hit; g.fillStyle = '#fff'; g.beginPath(); g.arc(0, 0, 15, 0, 7); g.fill(); }
      g.restore();
    }
    function drawShip() {
      if (inv > 0 && Math.floor(inv * 12) % 2) return;
      g.save(); g.translate(ship.x, ship.y); g.scale(1 - Math.abs(ship.tilt) * .15, 1);
      // thrusters
      for (const sx of [-7, 7]) {
        const len = 16 + Math.random() * 10;
        const fg = g.createLinearGradient(0, 10, 0, 10 + len); fg.addColorStop(0, 'rgba(255,240,200,1)'); fg.addColorStop(.4, 'rgba(255,181,71,.9)'); fg.addColorStop(1, 'rgba(255,90,60,0)');
        g.fillStyle = fg; g.beginPath(); g.moveTo(sx - 4, 10); g.quadraticCurveTo(sx, 10 + len * 1.2, sx + 4, 10); g.fill();
      }
      g.shadowColor = '#6ea8ff'; g.shadowBlur = 18;
      const hull = g.createLinearGradient(-18, 0, 18, 0); hull.addColorStop(0, '#8a93b8'); hull.addColorStop(.5, '#f2f4ff'); hull.addColorStop(1, '#7d86ad');
      g.fillStyle = hull; g.beginPath(); g.moveTo(0, -24); g.lineTo(7, -6); g.lineTo(20, 10); g.lineTo(20, 15); g.lineTo(6, 11); g.lineTo(0, 14); g.lineTo(-6, 11); g.lineTo(-20, 15); g.lineTo(-20, 10); g.lineTo(-7, -6); g.closePath(); g.fill();
      g.shadowBlur = 0;
      g.fillStyle = '#ff6b9a'; g.fillRect(-20, 8, 3, 7); g.fillRect(17, 8, 3, 7);
      const cp = g.createLinearGradient(0, -14, 0, 4); cp.addColorStop(0, '#d6ecff'); cp.addColorStop(1, '#2f62b8');
      g.fillStyle = cp; g.beginPath(); g.ellipse(0, -5, 4.5, 9, 0, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.ellipse(-1.2, -9, 1.3, 3, 0, 0, 7); g.fill();
      if (inv > 0) { g.strokeStyle = `rgba(110,168,255,${.3 + Math.sin(t * 20) * .2})`; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, 30, 0, 7); g.stroke(); }
      g.restore();
    }
    function draw(dt) {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      g.drawImage(neb, 0, 0, W, H);
      for (const L of layers) for (const s of L) {
        if (state !== 'pause') { s.y += s.s * dt; if (s.y > H) { s.y = 0; s.x = Math.random() * W; } }
        g.globalAlpha = s.a; g.fillStyle = '#dfe6ff'; g.fillRect(s.x, s.y, s.r, s.r * (s.s > 100 ? 4 : 1));
      }
      g.globalAlpha = 1;
      drones.forEach(drawDrone);
      g.save(); g.shadowColor = '#ffd95a'; g.shadowBlur = 10;
      for (const b of bullets) { const bg = g.createLinearGradient(0, b.y - 10, 0, b.y + 6); bg.addColorStop(0, '#fff'); bg.addColorStop(1, 'rgba(255,217,90,0)'); g.fillStyle = bg; U.roundRect(g, b.x - 2, b.y - 10, 4, 16, 2); g.fill(); }
      g.shadowColor = '#ff6b6b';
      for (const e of ebullets) { g.fillStyle = '#ff6b6b'; g.beginPath(); g.arc(e.x, e.y, 5, 0, 7); g.fill(); g.fillStyle = '#ffd0d0'; g.beginPath(); g.arc(e.x, e.y, 2, 0, 7); g.fill(); }
      g.restore();
      for (const r of rings) { g.globalAlpha = r.t / .4; g.strokeStyle = r.col; g.lineWidth = 3; g.beginPath(); g.arc(r.x, r.y, r.r, 0, 7); g.stroke(); }
      for (const p of parts) { g.globalAlpha = Math.max(0, p.t / p.max); g.fillStyle = p.col; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      if (lives > 0) drawShip();
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.6); g.font = '800 15px system-ui'; g.fillStyle = p.col; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 4; g.fillText(p.txt, p.x, p.y); }
      g.globalAlpha = 1; g.shadowBlur = 0;
      if (state === 'play' && waveT > 0 && wave) {
        const k = Math.min(1, waveT / .4, (1.6 - waveT) / .3);
        g.globalAlpha = Math.max(0, k); g.font = '900 34px system-ui'; g.fillStyle = '#ffb547'; g.shadowColor = '#ffb547'; g.shadowBlur = 18;
        g.fillText(`${wave}-to'lqin`, W / 2, H / 2); g.shadowBlur = 0; g.globalAlpha = 1;
      }
      if (flash > 0) { g.fillStyle = `rgba(255,107,107,${flash * .4})`; g.fillRect(0, 0, W, H); }
      g.restore();
    }

    const setT = e => { targetX = U.pos(cv.canvas, e, W, H).x; };
    ctx.on(cv.canvas, 'pointermove', setT);
    ctx.on(cv.canvas, 'pointerdown', e => { setT(e); firing = true; if (state === 'pause') togglePause(); try { cv.canvas.setPointerCapture(e.pointerId); } catch (_) { } });
    ctx.on(cv.canvas, 'pointerup', () => { firing = false; });
    ctx.on(cv.canvas, 'pointercancel', () => { firing = false; });
    ctx.on(window, 'keydown', e => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      keys[e.key] = true;
      if (e.key === 'p' || e.key === 'P') togglePause();
      if ((e.key === ' ' || e.key === 'Enter') && !e.repeat && (state === 'idle' || state === 'over')) newGame();
    });
    ctx.on(window, 'keyup', e => { keys[e.key] = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

    board();
    ovl({ icon: 'gi:spaceship', title: 'Kosmik otishma', text: 'Suring va bosib turing — kema otadi. Klaviatura: ← → va Space.', big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: newGame });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => {
      t += dt;
      if (state === 'play') update(dt);
      if (state !== 'pause') {
        for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .96; p.vy *= .96; p.t -= dt; }
        parts = parts.filter(p => p.t > 0);
        for (const r of rings) { r.r += 160 * dt; r.t -= dt; }
        rings = rings.filter(r => r.t > 0);
        for (const p of pops) { p.y -= 40 * dt; p.life -= dt; }
        pops = pops.filter(p => p.life > 0);
        shake = Math.max(0, shake - dt * 35); flash = Math.max(0, flash - dt);
      }
      draw(dt);
    });
  },
});
