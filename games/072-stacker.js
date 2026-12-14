GAMES.register({
  n: 72,
  id: 'stacker',
  name: 'Minora qur',
  cat: 'arkada',
  icon: 'gi:stack',
  players: '1 kishi',
  desc: "Harakatlanayotgan blokni aniq tashlab, eng baland minorani quring.",
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="stacker-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090b22"/><stop offset=".55" stop-color="#22306a"/><stop offset="1" stop-color="#4a6fb0"/></linearGradient><linearGradient id="stacker-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd38a"/><stop offset="1" stop-color="#e08a1e"/></linearGradient><linearGradient id="stacker-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ff0cc"/><stop offset="1" stop-color="#2a9e78"/></linearGradient><linearGradient id="stacker-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c8ff"/><stop offset="1" stop-color="#3d6fd0"/></linearGradient><linearGradient id="stacker-d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa6c2"/><stop offset="1" stop-color="#d43a6c"/></linearGradient><filter id="stacker-gl" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><pattern id="stacker-w" width="12" height="10" patternUnits="userSpaceOnUse"><rect x="3" y="3" width="5" height="4" rx="1" fill="#fff6c8" opacity=".7"/></pattern></defs><rect width="320" height="200" fill="url(#stacker-sky)"/><g fill="#fff"><circle cx="24" cy="18" r="1.2"/><circle cx="70" cy="44" r=".9"/><circle cx="120" cy="12" r="1"/><circle cx="214" cy="26" r="1.3"/><circle cx="280" cy="14" r="1"/><circle cx="300" cy="52" r=".8"/><circle cx="40" cy="70" r=".8"/></g><path d="M0 200 V160 h18 v-22 h16 v14 h14 v-30 h20 v38 h14 v-18 h16 v28 h22 V200Z M200 200 v-46 h18 v-20 h16 v34 h12 v-26 h22 v18 h14 v-30 h20 v26 h18 V200Z" fill="#141c3e"/><rect x="0" y="188" width="320" height="12" fill="#0d1230"/><rect x="118" y="164" width="84" height="24" rx="2" fill="url(#stacker-c)"/><rect x="118" y="164" width="84" height="24" fill="url(#stacker-w)"/><rect x="120" y="140" width="80" height="24" rx="2" fill="url(#stacker-d)"/><rect x="120" y="140" width="80" height="24" fill="url(#stacker-w)"/><rect x="126" y="116" width="72" height="24" rx="2" fill="url(#stacker-b)"/><rect x="126" y="116" width="72" height="24" fill="url(#stacker-w)"/><rect x="126" y="92" width="66" height="24" rx="2" fill="url(#stacker-a)"/><rect x="126" y="92" width="66" height="24" fill="url(#stacker-w)"/><ellipse cx="159" cy="92" rx="44" ry="6" fill="none" stroke="#ffd166" stroke-width="2.5" filter="url(#stacker-gl)"/><g filter="url(#stacker-gl)"><rect x="150" y="50" width="66" height="24" rx="2" fill="url(#stacker-c)"/><rect x="150" y="50" width="66" height="24" fill="url(#stacker-w)"/></g><rect x="126" y="74" width="66" height="18" fill="#fff" opacity=".08"/><g stroke="#a9c8ff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"><line x1="226" y1="56" x2="250" y2="56"/><line x1="224" y1="64" x2="258" y2="64"/><line x1="226" y1="72" x2="246" y2="72"/></g><g transform="translate(232 128) rotate(28)"><rect x="-12" y="-11" width="24" height="22" rx="2" fill="url(#stacker-a)" opacity=".9"/></g><g fill="#ffd166"><circle cx="112" cy="86" r="2"/><circle cx="208" cy="84" r="2"/><circle cx="104" cy="94" r="1.4"/></g></svg>',
  rules: "Blok chapdan o'ngga va orqaga harakatlanadi. Bosganingizda u pastdagi blok ustiga tushadi.\nPastdagi blokdan chiqib qolgan qismi kesilib tushib ketadi — keyingi blok torayadi.\nAniq tushirsangiz («Zo'r!») blok kesilmaydi.\nKetma-ket 3 va undan ko'p aniq tushirish blokni biroz kengaytiradi.\nBlok butunlay yonga tushsa — minora qulaydi va o'yin tugaydi.\nOchko — qavatlar soni. Qavat oshgani sari blok tezlashadi.\nSichqoncha / telefon: maydonni bosing. Klaviatura: Space, Enter yoki ↓; P — pauza.",
  start(root, ctx) {
    const W = 420, H = 500, BH = 26, BASEW = 200;
    let state = 'idle', stack = [], cur = null, dirX = 1, speed = 190, camY = 0, camTarget = 0, falling = [], combo = 0, flash = 0, t = 0;
    let best = U.best('stacker'), recordBeaten = false, parts = [], pops = [], rings = [], shake = 0, gen = 0, perfects = 0, bestCombo = 0, overAt = 0;
    const stars = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + .3, p: Math.random() * 6 }));
    const color = i => `hsl(${(i * 11 + 190) % 360},68%,${60 - (i % 2) * 6}%)`;
    const dark = i => `hsl(${(i * 11 + 190) % 360},60%,${38 - (i % 2) * 4}%)`;

    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const pbSet = p => pauseBtn.replaceChildren(U.icon(p ? 'lu:play' : 'lu:pause'), p ? ' Davom' : ' Pauza');
    const lab = (n, t, c) => U.el('span', { style: 'display:inline-flex;align-items:center;gap:4px' }, [U.icon(n, c ? { color: c } : {}), t]);
    const ovl = (p, o) => { const ov = U.overlay(p, Object.assign({}, o, { icon: null })); if (o.icon) ov.prepend(U.el('div', { style: 'line-height:0;filter:drop-shadow(0 6px 18px ' + o.icon[1] + '80)' }, [U.icon(o.icon[0], { size: 60, color: o.icon[1] })])); return ov; };
    const sb = U.scoreboard();
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, U.el('button', { class: 'btn sm', onclick: () => begin() }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    root.append(U.el('div', { class: 'hint-text' }, 'Bosing, Space yoki Enter — blokni tashlash'));

    const floors = () => Math.max(0, stack.length - 1);
    function board() {
      sb.set([
        { label: 'Qavat', value: floors(), cls: 'p2', active: state === 'play' },
        { label: lab('lu:flame', 'Seriya', '#ff8a3d'), value: combo ? '×' + combo : '—' },
        { label: lab('lu:trophy', 'Rekord', '#ffb547'), value: best ?? '—', cls: 'p1' },
      ]);
    }
    function begin() {
      stack = [{ x: (W - BASEW) / 2, w: BASEW }];
      gen++; perfects = 0; bestCombo = 0; falling = []; parts = []; pops = []; rings = []; combo = 0; flash = 0; camY = 0; camTarget = 0; recordBeaten = false;
      spawn(); state = 'play'; wrap.querySelectorAll('.overlay').forEach(o => o.remove()); pbSet(0);
      ctx.status('Blokni aniq tashlang!'); ctx.sound('click'); board();
    }
    function togglePause() {
      if (state === 'play') {
        state = 'pause'; pbSet(1);
        ovl(wrap, { icon: ['lu:pause', '#6ea8ff'], title: 'Pauza', text: 'Davom etish uchun tugmani yoki P ni bosing.', button: 'Davom etish', onClick: () => togglePause() });
      } else if (state === 'pause') { state = 'play'; pbSet(0); wrap.querySelectorAll('.overlay').forEach(o => o.remove()); }
    }
    function spawn() {
      const top = stack[stack.length - 1];
      dirX = stack.length % 2 ? 1 : -1;
      cur = { x: dirX > 0 ? Math.min(-top.w * 0.3, top.x - top.w) : Math.max(W - top.w * 0.7, top.x + top.w), w: top.w };
      speed = Math.min(190 + stack.length * 9, 520);
    }
    const level = i => H - 70 - i * BH;
    function burst(x, y, w, col, n) { for (let i = 0; i < n && parts.length < 160; i++) parts.push({ x: x + Math.random() * w, y: y + Math.random() * BH, vx: (Math.random() - .5) * 160, vy: -Math.random() * 160, life: .6, max: .6, c: col, r: 1.5 + Math.random() * 2.5 }); }
    function drop() {
      if (state === 'idle') return begin();
      if (state === 'pause') return togglePause();
      if (state !== 'play') return;
      const top = stack[stack.length - 1], i = stack.length;
      const l = Math.max(cur.x, top.x), r = Math.min(cur.x + cur.w, top.x + top.w);
      if (r - l <= 0) {
        falling.push({ x: cur.x, y: level(i), w: cur.w, vy: 0, vr: (cur.x < top.x ? -1 : 1) * 2, a: 0, c: color(i), d: dark(i) });
        cur = null; state = 'over'; overAt = performance.now(); shake = 14; ctx.sound('capture');
        const sc = floors(), old = best; if (sc > 0) best = U.best('stacker', sc); board();
        const rec = old != null && sc > old, my = gen;
        const stats = `aniq tushirish: ${perfects} · eng uzun seriya: ${bestCombo}`;
        ctx.after(() => {
          if (my !== gen) return;
          if (rec) ctx.win('Yangi rekord: ' + sc + ' qavat! ' + stats); else ctx.done('Minora qulab tushdi! Qavatlar: ' + sc + ' · ' + stats);
          ovl(wrap, { icon: rec ? ['gi:trophy-cup', '#ffd166'] : ['gi:tower-fall', '#ff6b6b'], title: rec ? 'Yangi rekord!' : 'Minora qulab tushdi', big: sc, text: 'qavat · ' + stats + ' · Rekord: ' + (best ?? '—'), button: 'Qayta o\'ynash', onClick: () => begin() });
        }, 900);
        return;
      }
      let nb;
      if (Math.abs(cur.x - top.x) <= 5) {
        combo++; perfects++; bestCombo = Math.max(bestCombo, combo); flash = 0.6;
        nb = { x: top.x, w: top.w };
        if (combo >= 3) { const grow = Math.min(16, BASEW - nb.w); nb.x -= grow / 2; nb.w += grow; nb.x = Math.max(0, Math.min(W - nb.w, nb.x)); }
        rings.push({ x: nb.x, y: level(i), w: nb.w, life: .6 });
        burst(nb.x, level(i), nb.w, '#ffd166', 16);
        pops.push({ x: W / 2, y: level(i) - 14, txt: combo >= 3 ? 'Zo\'r! ×' + combo : 'Zo\'r!', col: '#ffd166', life: 1 });
        ctx.sound('coin');
      } else {
        combo = 0; shake = 4;
        nb = { x: l, w: r - l };
        if (cur.x < l) falling.push({ x: cur.x, y: level(i), w: l - cur.x, vy: 0, vr: -2 - Math.random() * 2, a: 0, c: color(i), d: dark(i) });
        if (cur.x + cur.w > r) falling.push({ x: r, y: level(i), w: cur.x + cur.w - r, vy: 0, vr: 2 + Math.random() * 2, a: 0, c: color(i), d: dark(i) });
        burst(cur.x < l ? l - 4 : r - 4, level(i), 8, color(i), 8);
        ctx.sound('place');
      }
      stack.push(nb);
      camTarget = Math.max(0, (stack.length - 11) * BH);
      if (best != null && floors() > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!'); }
      board(); spawn();
    }
    function update(dt) {
      if (!cur) return;
      cur.x += dirX * speed * dt;
      const top = stack[stack.length - 1];
      const minX = Math.min(-cur.w * 0.3, top.x - cur.w), maxX = Math.max(W - cur.w * 0.7, top.x + top.w);
      if (cur.x > maxX) { cur.x = maxX; dirX = -1; }
      if (cur.x < minX) { cur.x = minX; dirX = 1; }
    }
    function anim(dt) {
      camY += (camTarget - camY) * Math.min(1, dt * 5);
      for (const f of falling) { f.vy += 1400 * dt; f.y += f.vy * dt; f.a += f.vr * dt; }
      falling = falling.filter(f => f.y + camY < H + 100);
      for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 500 * dt; p.life -= dt; } parts = parts.filter(p => p.life > 0);
      for (const p of pops) { p.y -= 30 * dt; p.life -= dt; } pops = pops.filter(p => p.life > 0);
      for (const r of rings) r.life -= dt; rings = rings.filter(r => r.life > 0);
      flash = Math.max(0, flash - dt); shake = Math.max(0, shake - dt * 40);
    }
    function block(x, y, w, i, c, d) {
      const Y = y + camY;
      const gr = g.createLinearGradient(0, Y, 0, Y + BH); gr.addColorStop(0, c); gr.addColorStop(1, d);
      g.fillStyle = gr; U.roundRect(g, x, Y, w, BH - 1, 4); g.fill();
      g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(x + 3, Y + 1, w - 6, 3);
      g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + 3, Y + BH - 5, w - 6, 3);
      // windows
      if (w > 22) { g.fillStyle = (i * 7) % 3 ? 'rgba(255,240,180,.55)' : 'rgba(20,24,50,.35)'; for (let wx = x + 8; wx < x + w - 12; wx += 16) g.fillRect(wx, Y + 9, 7, 8); }
    }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      // sky darkens into space as the tower grows
      const h = Math.min(1, camY / 900);
      const sky = g.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, `hsl(${215 + h * 35},${60 - h * 20}%,${42 - h * 32}%)`);
      sky.addColorStop(1, `hsl(${320 - h * 70},${55 - h * 15}%,${55 - h * 36}%)`);
      g.fillStyle = sky; g.fillRect(-20, -20, W + 40, H + 40);
      for (const s of stars) { g.globalAlpha = (.25 + h * .6) * (.6 + .4 * Math.sin(t * 2 + s.p)); g.fillStyle = '#fff'; g.beginPath(); g.arc(s.x, (s.y + camY * .2) % H, s.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      // city skyline (parallax)
      const sy = H - 40 + camY * .5;
      if (sy < H + 120) {
        g.fillStyle = 'rgba(40,34,90,.85)';
        for (let i = 0; i < 12; i++) { const bw = 30 + (i * 17) % 20, bh = 40 + (i * 53) % 90; g.fillRect(i * 36 - 6, sy - bh, bw, bh + 200); }
        g.fillStyle = 'rgba(255,220,140,.35)';
        for (let i = 0; i < 12; i++) { const bh = 40 + (i * 53) % 90; for (let k = 10; k < bh - 6; k += 14) if ((i + k) % 3) g.fillRect(i * 36 + 2, sy - bh + k, 4, 5); }
      }
      // ground
      const gy = level(0) + BH + camY;
      if (gy < H) { const gg = g.createLinearGradient(0, gy, 0, H); gg.addColorStop(0, '#3a3f6a'); gg.addColorStop(1, '#1d2040'); g.fillStyle = gg; g.fillRect(-20, gy, W + 40, H - gy + 40); }
      stack.forEach((b, i) => { const y = level(i); if (y + camY > -BH && y + camY < H) block(b.x, y, b.w, i, i ? color(i) : '#5a6090', i ? dark(i) : '#353a60'); });
      if (cur && state !== 'over') {
        const i = stack.length, top = stack[i - 1];
        // guide shadow on the top block
        g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(Math.max(cur.x, top.x), level(i - 1) + camY, Math.max(0, Math.min(cur.x + cur.w, top.x + top.w) - Math.max(cur.x, top.x)), BH - 1);
        g.save(); g.shadowColor = color(i); g.shadowBlur = 16; block(cur.x, level(i), cur.w, i, color(i), dark(i)); g.restore();
      }
      for (const f of falling) { g.save(); g.translate(f.x + f.w / 2, f.y + camY + BH / 2); g.rotate(f.a); g.translate(-f.x - f.w / 2, -f.y - camY - BH / 2); block(f.x, f.y, f.w, 1, f.c, f.d); g.restore(); }
      for (const r of rings) { const k = 1 - r.life / .6; g.strokeStyle = `rgba(255,209,102,${r.life / .6})`; g.lineWidth = 3; U.roundRect(g, r.x - k * 14, r.y + camY - k * 8, r.w + k * 28, BH + k * 16, 6); g.stroke(); }
      for (const p of parts) { g.globalAlpha = Math.max(0, p.life / p.max); g.fillStyle = p.c; g.fillRect(p.x + 0, p.y + camY, p.r * 1.5, p.r * 1.5); }
      g.globalAlpha = 1;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 20px system-ui,sans-serif';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.5); g.fillStyle = p.col; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 5; g.fillText(p.txt, p.x, p.y + camY); }
      g.globalAlpha = 1; g.shadowBlur = 0;
      // big floor counter
      if (state !== 'idle') { g.font = '900 46px system-ui,sans-serif'; g.textBaseline = 'top'; g.fillStyle = 'rgba(0,0,0,.3)'; g.fillText(floors(), W / 2 + 2, 20); g.fillStyle = flash > 0 ? '#ffd166' : '#fff'; g.fillText(floors(), W / 2, 18); }
      g.restore();
    }
    ctx.on(cv.canvas, 'pointerdown', e => { e.preventDefault(); drop(); });
    ctx.on(window, 'keydown', e => {
      if ((e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowDown') && !e.repeat) { e.preventDefault(); if (state !== 'over') drop(); else if (performance.now() - overAt > 1000) begin(); }
      else if (e.key === 'p' || e.key === 'P') togglePause();
    });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

    stack = [{ x: (W - BASEW) / 2, w: BASEW }]; board();
    ovl(wrap, { icon: ['gi:stack', '#6ea8ff'], title: 'Minora qur', text: 'Blokni aniq vaqtda tashlab, osmono\'par minora quring!', big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: () => begin() });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => { if (state === 'pause') return draw(); t += dt; if (state === 'play') update(dt); anim(dt); draw(); });
  },
});
