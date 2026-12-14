GAMES.register({
  n: 73,
  id: 'balloons',
  name: 'Sharlar',
  cat: 'arkada',
  icon: 'gi:balloons',
  players: '1 kishi',
  desc: "45 soniyada iloji boricha ko'p sharni yorib yuboring, qoralaridan saqlaning.",
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="balloons-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4fa8"/><stop offset=".65" stop-color="#7a7fd0"/><stop offset="1" stop-color="#ffb08a"/></linearGradient><radialGradient id="balloons-r" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffd0d0"/><stop offset=".45" stop-color="#ff4f5a"/><stop offset="1" stop-color="#8e1622"/></radialGradient><radialGradient id="balloons-b" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#d6e6ff"/><stop offset=".45" stop-color="#4f8cff"/><stop offset="1" stop-color="#1c3f96"/></radialGradient><radialGradient id="balloons-g" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#c8f8e4"/><stop offset=".45" stop-color="#3fc794"/><stop offset="1" stop-color="#146a4c"/></radialGradient><radialGradient id="balloons-y" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff6cf"/><stop offset=".45" stop-color="#ffc83a"/><stop offset="1" stop-color="#a86a06"/></radialGradient><radialGradient id="balloons-k" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#6a6e84"/><stop offset=".5" stop-color="#22242f"/><stop offset="1" stop-color="#07080d"/></radialGradient><filter id="balloons-gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><g id="balloons-o"><path d="M0 -26 C16 -26 22 -12 22 -2 C22 14 8 24 0 28 C-8 24 -22 14 -22 -2 C-22 -12 -16 -26 0 -26Z"/><path d="M-3 28 l3 4 3 -4z"/></g></defs><rect width="320" height="200" fill="url(#balloons-sky)"/><g fill="#fff" opacity=".35"><ellipse cx="60" cy="40" rx="30" ry="8"/><ellipse cx="80" cy="34" rx="18" ry="8"/><ellipse cx="260" cy="70" rx="34" ry="8"/></g><path d="M0 176 Q80 146 160 170 T320 164 V200 H0Z" fill="#3a6e5a"/><path d="M0 188 Q90 170 190 186 T320 182 V200 H0Z" fill="#2a5444"/><g fill="none" stroke="#e8eaf6" stroke-opacity=".6" stroke-width="1"><path d="M60 120 q-6 20 4 44"/><path d="M118 96 q6 24 -4 52"/><path d="M262 108 q-8 22 2 50"/><path d="M216 150 q4 16 -2 30"/></g><use href="#balloons-o" x="60" y="92" fill="url(#balloons-r)"/><use href="#balloons-o" x="118" y="66" fill="url(#balloons-b)"/><use href="#balloons-o" x="262" y="78" fill="url(#balloons-g)"/><g filter="url(#balloons-gl)"><use href="#balloons-o" x="216" y="122" fill="url(#balloons-y)" transform="translate(216 122) scale(.8) translate(-216 -122)"/></g><g transform="translate(118 160) scale(.65)"><use href="#balloons-o" fill="url(#balloons-k)"/><path d="M-7 -8 L7 6 M7 -8 L-7 6" stroke="#ff4f5a" stroke-width="4" stroke-linecap="round"/></g><g fill="#fff" opacity=".55"><ellipse cx="52" cy="78" rx="5" ry="8" transform="rotate(-20 52 78)"/><ellipse cx="110" cy="52" rx="5" ry="8" transform="rotate(-20 110 52)"/><ellipse cx="254" cy="64" rx="5" ry="8" transform="rotate(-20 254 64)"/></g><g transform="translate(180 50)" stroke-linecap="round"><g stroke="#fff" stroke-width="3"><line x1="0" y1="-26" x2="0" y2="-16"/><line x1="22" y1="-14" x2="14" y2="-8"/><line x1="26" y1="8" x2="16" y2="6"/><line x1="-22" y1="-14" x2="-14" y2="-8"/><line x1="-26" y1="8" x2="-16" y2="6"/><line x1="0" y1="26" x2="0" y2="16"/></g><circle r="11" fill="none" stroke="#ffd166" stroke-width="2.5" filter="url(#balloons-gl)"/><rect x="-16" y="-24" width="6" height="3" fill="#ff6b9a" transform="rotate(30)"/><rect x="14" y="18" width="6" height="3" fill="#5ad1a6" transform="rotate(-20)"/><rect x="20" y="-22" width="5" height="3" fill="#ffd166" transform="rotate(50)"/><rect x="-24" y="16" width="5" height="3" fill="#6ea8ff"/></g></svg>',
  rules: "Pastdan rangli sharlar ko'tariladi — ularni bosib yoring: +1 ochko.\nKichik oltin shar — +5 ochko.\nQora sharni (qizil × belgili) bossangiz −5 ochko!\nKetma-ket 5 ta shar yorsangiz — keyingi sharlar ikki baravar ochko beradi (seriya). Bo'sh joyni bosish yoki sharni qochirib yuborish seriyani uzadi.\nSharlar vaqt o'tgan sari tezlashadi. O'yin 45 soniya davom etadi.\nSichqoncha / telefon: sharni bosing. Klaviatura: Space yoki Enter — boshlash, P — pauza.",
  start(root, ctx) {
    const W = 420, H = 460, DUR = 45;
    const COLS = ['#ff6b6b', '#ffb547', '#5ad1a6', '#56b4f0', '#a78bfa', '#f472b6'];
    let state = 'idle', bl = [], parts = [], pops = [], rings = [], score = 0, left = DUR, spawnT = 0, popped = 0, streak = 0, t = 0, shake = 0;
    let best = U.best('balloons'), recordBeaten = false, blacks = 0, escaped = 0, bestStreak = 0, golds = 0;
    const starImg = U.iconImage('lu:star', '#ffffff');
    const clouds = Array.from({ length: 6 }, () => ({ x: Math.random() * W, y: 40 + Math.random() * 300, w: 60 + Math.random() * 80, v: 6 + Math.random() * 10 }));

    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const pbSet = p => pauseBtn.replaceChildren(U.icon(p ? 'lu:play' : 'lu:pause'), p ? ' Davom' : ' Pauza');
    const lab = (n, t, c) => U.el('span', { style: 'display:inline-flex;align-items:center;gap:4px' }, [U.icon(n, c ? { color: c } : {}), t]);
    const ovl = (p, o) => { const ov = U.overlay(p, Object.assign({}, o, { icon: null })); if (o.icon) ov.prepend(U.el('div', { style: 'line-height:0;filter:drop-shadow(0 6px 18px ' + o.icon[1] + '80)' }, [U.icon(o.icon[0], { size: 60, color: o.icon[1] })])); return ov; };
    const sb = U.scoreboard();
    const flameImg = U.iconImage('lu:flame', '#ffb547');
    const bar = U.el('div', { class: 'bar' }, U.el('i', { style: 'width:100%' }));
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, U.el('button', { class: 'btn sm', onclick: () => begin() }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, bar);
    bar.style.maxWidth = W + 'px';
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);

    function board() {
      sb.set([
        { label: 'Ochko', value: score, cls: 'p2', active: state === 'play' },
        { label: lab('lu:timer', 'Vaqt'), value: Math.ceil(left) + ' s' },
        { label: lab('lu:trophy', 'Rekord', '#ffb547'), value: best ?? '—', cls: 'p1' },
      ]);
      bar.firstChild.style.width = (left / DUR * 100) + '%';
      bar.classList.toggle('warn', left <= 10);
    }
    function begin() {
      bl = []; parts = []; pops = []; rings = []; score = 0; popped = 0; streak = 0; blacks = 0; escaped = 0; bestStreak = 0; golds = 0; left = DUR; spawnT = 0; recordBeaten = false;
      state = 'play'; wrap.querySelectorAll('.overlay').forEach(o => o.remove()); pbSet(0);
      ctx.status('Sharlarni yoring!'); ctx.sound('click'); board();
    }
    function togglePause() {
      if (state === 'play') {
        state = 'pause'; pbSet(1);
        ovl(wrap, { icon: ['lu:pause', '#6ea8ff'], title: 'Pauza', text: 'Davom etish uchun tugmani yoki P ni bosing.', button: 'Davom etish', onClick: () => togglePause() });
      } else if (state === 'pause') { state = 'play'; pbSet(0); wrap.querySelectorAll('.overlay').forEach(o => o.remove()); }
    }
    function spawn() {
      const prog = 1 - left / DUR, r = Math.random();
      const kind = r < 0.18 + prog * 0.1 ? 'black' : r < 0.25 + prog * 0.1 ? 'gold' : 'normal';
      const rad = kind === 'gold' ? 17 : 24 + Math.random() * 8;
      bl.push({ x: rad + Math.random() * (W - 2 * rad), y: H + rad + 20, r: rad, vy: 70 + prog * 120 + Math.random() * 50 + (kind === 'gold' ? 60 : 0), ph: Math.random() * 6, kind, col: kind === 'black' ? '#2a2a36' : kind === 'gold' ? '#ffd95a' : U.pick(COLS) });
    }
    function click(p) {
      if (state !== 'play') return;
      for (let i = bl.length - 1; i >= 0; i--) {
        const b = bl[i];
        if (Math.hypot(p.x - b.x, (p.y - b.y) * 0.9) <= b.r + 6) {
          bl.splice(i, 1);
          let pts = b.kind === 'black' ? -5 : b.kind === 'gold' ? 5 : 1;
          if (pts > 0) { streak++; bestStreak = Math.max(bestStreak, streak); if (streak >= 5) pts *= 2; popped++; if (b.kind === 'gold') golds++; } else { streak = 0; blacks++; shake = 10; }
          score = Math.max(0, score + pts);
          for (let k = 0; k < 14 && parts.length < 180; k++) { const a = Math.random() * 6.28, s = 80 + Math.random() * 180; parts.push({ x: b.x, y: b.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: .6, max: .6, c: b.kind === 'black' ? U.pick(['#444', '#ff6b6b']) : b.col, rot: Math.random() * 6, w: 4 + Math.random() * 5 }); }
          rings.push({ x: b.x, y: b.y, r: b.r, life: .35, c: b.col });
          pops.push({ x: b.x, y: b.y - 10, txt: (pts > 0 ? '+' : '') + pts, col: pts > 0 ? (b.kind === 'gold' ? '#ffd166' : '#fff') : '#ff6b6b', life: 1 });
          ctx.sound(pts < 0 ? 'error' : b.kind === 'gold' ? 'coin' : 'pop');
          if (best != null && score > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!'); }
          board(); return;
        }
      }
      streak = 0;
    }
    function finish() {
      left = 0; state = 'over'; board();
      const old = best; if (score > 0) best = U.best('balloons', score); board();
      const rec = old != null && score > old;
      const stats = `yorildi: ${popped} (oltin: ${golds}) · qochdi: ${escaped} · qora: ${blacks} · eng uzun seriya: ${bestStreak}`;
      if (rec) ctx.win('Yangi rekord: ' + score + '! ' + stats); else ctx.done('Vaqt tugadi! Ochko: ' + score + ' · ' + stats, 'lu:alarm-clock');
      ovl(wrap, { icon: rec ? ['gi:trophy-cup', '#ffd166'] : ['gi:alarm-clock', '#6ea8ff'], title: rec ? 'Yangi rekord!' : 'Vaqt tugadi!', big: score, text: stats + ' · Rekord: ' + (best ?? '—'), button: 'Qayta o\'ynash', onClick: () => begin() });
    }
    function update(dt) {
      const before = Math.ceil(left);
      left -= dt;
      if (left <= 0) return finish();
      if (Math.ceil(left) !== before) { board(); if (left <= 5) ctx.sound('tick'); }
      spawnT -= dt;
      if (spawnT <= 0) { spawn(); spawnT = Math.max(0.22, 0.6 - (1 - left / DUR) * 0.35) * (0.6 + Math.random() * 0.8); }
      for (const b of bl) { b.y -= b.vy * dt; b.ph += dt * 2; b.x += Math.sin(b.ph) * 18 * dt; }
      bl = bl.filter(b => { if (b.y > -b.r * 3) return true; if (b.kind !== 'black') { escaped++; streak = 0; } return false; });
    }

    const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
    (() => {
      const b = bg.getContext('2d');
      const sky = b.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#2c5aa0'); sky.addColorStop(.6, '#5b8fd0'); sky.addColorStop(1, '#f4b38a');
      b.fillStyle = sky; b.fillRect(0, 0, W, H);
      const sun = b.createRadialGradient(W * .78, H * .82, 10, W * .78, H * .82, 160); sun.addColorStop(0, 'rgba(255,230,170,.8)'); sun.addColorStop(1, 'rgba(255,230,170,0)'); b.fillStyle = sun; b.fillRect(0, 0, W, H);
      b.fillStyle = 'rgba(60,70,140,.5)'; b.beginPath(); b.moveTo(0, H);
      for (let x = 0; x <= W; x += 10) b.lineTo(x, H - 40 - 25 * Math.sin(x * .015) - 12 * Math.sin(x * .04)); b.lineTo(W, H); b.fill();
      b.fillStyle = 'rgba(40,50,110,.7)'; b.beginPath(); b.moveTo(0, H);
      for (let x = 0; x <= W; x += 10) b.lineTo(x, H - 18 - 12 * Math.sin(x * .02 + 2)); b.lineTo(W, H); b.fill();
    })();
    function balloon(b) {
      const sway = Math.sin(b.ph) * .12;
      g.save(); g.translate(b.x, b.y); g.rotate(sway);
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, b.r * 1.15);
      g.quadraticCurveTo(Math.sin(b.ph * 2) * 8, b.r * 1.7, 0, b.r * 2.4); g.stroke();
      if (b.kind === 'gold') { g.shadowColor = '#ffd166'; g.shadowBlur = 20; }
      const gr = g.createRadialGradient(-b.r * .35, -b.r * .45, b.r * .1, 0, 0, b.r * 1.1);
      gr.addColorStop(0, b.kind === 'black' ? '#6a6a80' : '#ffffffcc'); gr.addColorStop(.25, b.col); gr.addColorStop(1, b.kind === 'black' ? '#0a0a10' : shade(b.col));
      g.fillStyle = gr; g.beginPath(); g.ellipse(0, 0, b.r * 0.88, b.r * 1.05, 0, 0, 7); g.fill();
      g.shadowBlur = 0;
      g.fillStyle = shade(b.col); g.beginPath(); g.moveTo(-5, b.r * 1.15); g.lineTo(5, b.r * 1.15); g.lineTo(0, b.r * 0.98); g.fill();
      g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(-b.r * 0.35, -b.r * 0.45, b.r * 0.14, b.r * 0.26, -0.4, 0, 7); g.fill();
      if (b.kind === 'black') { g.strokeStyle = '#ff6b6b'; g.lineWidth = 3; g.lineCap = 'round'; const s = b.r * .28; g.beginPath(); g.moveTo(-s, -s); g.lineTo(s, s); g.moveTo(s, -s); g.lineTo(-s, s); g.stroke(); }
      if (b.kind === 'gold') { if (starImg.complete) g.drawImage(starImg, -7, -6, 14, 14); }
      g.restore();
    }
    function shade(hex) { const n = parseInt(hex.slice(1), 16), f = .55; return `rgb(${(n >> 16) * f | 0},${((n >> 8) & 255) * f | 0},${(n & 255) * f | 0})`; }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      g.drawImage(bg, 0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,.45)';
      for (const c of clouds) { g.beginPath(); g.ellipse(c.x, c.y, c.w / 2, c.w / 7, 0, 0, 7); g.ellipse(c.x - c.w * .15, c.y - c.w / 9, c.w / 4, c.w / 7, 0, 0, 7); g.ellipse(c.x + c.w * .15, c.y - c.w / 12, c.w / 5, c.w / 8, 0, 0, 7); g.fill(); }
      for (const b of bl) balloon(b);
      for (const r of rings) { const k = 1 - r.life / .35; g.strokeStyle = r.c; g.globalAlpha = r.life / .35; g.lineWidth = 3; g.beginPath(); g.arc(r.x, r.y, r.r * (1 + k * .8), 0, 7); g.stroke(); }
      g.globalAlpha = 1;
      for (const p of parts) { g.globalAlpha = Math.max(0, p.life / p.max); g.fillStyle = p.c; g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillRect(-p.w / 2, -2, p.w, 4); g.restore(); }
      g.globalAlpha = 1;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '900 22px system-ui,sans-serif';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.5); g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.4)'; g.strokeText(p.txt, p.x, p.y); g.fillStyle = p.col; g.fillText(p.txt, p.x, p.y); }
      g.globalAlpha = 1;
      if (streak >= 5 && state === 'play') { g.font = '800 15px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillStyle = 'rgba(0,0,0,.3)'; U.roundRect(g, 10, 10, 128, 28, 14); g.fill(); g.fillStyle = '#ffd166'; g.fillText('Seriya ×2 (' + streak + ')', 36, 16); if (flameImg.complete) g.drawImage(flameImg, 14, 14, 18, 18); }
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
    ovl(wrap, { icon: ['gi:balloons', '#ff6b9a'], title: 'Sharlar', text: '45 soniyada imkon qadar ko\'p shar yoring. Qora sharlarga tegmang!', big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: () => begin() });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => {
      if (state === 'pause') return draw();
      t += dt;
      if (state === 'play') update(dt);
      for (const c of clouds) { c.x += c.v * dt; if (c.x - c.w > W) c.x = -c.w; }
      for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; p.vx *= .97; p.rot += dt * 8; p.life -= dt; } parts = parts.filter(p => p.life > 0);
      for (const p of pops) { p.y -= 50 * dt; p.life -= dt; } pops = pops.filter(p => p.life > 0);
      for (const r of rings) r.life -= dt; rings = rings.filter(r => r.life > 0);
      shake = Math.max(0, shake - dt * 40);
      draw();
    });
  },
});
