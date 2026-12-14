GAMES.register({
  n: 71,
  id: 'catcher',
  name: 'Savat',
  cat: 'arkada',
  icon: 'gi:basket',
  players: '1 kishi',
  desc: "Savat bilan tushayotgan mevalarni tuting, bombalardan qoching.",
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="catcher-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2350"/><stop offset=".6" stop-color="#5b3a74"/><stop offset="1" stop-color="#d9775a"/></linearGradient><radialGradient id="catcher-ap" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#ffc2c2"/><stop offset=".5" stop-color="#ff4f5a"/><stop offset="1" stop-color="#9a1c28"/></radialGradient><radialGradient id="catcher-or" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#ffe3a8"/><stop offset=".55" stop-color="#ff9c2a"/><stop offset="1" stop-color="#b35a0a"/></radialGradient><radialGradient id="catcher-bm" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#6b7088"/><stop offset="1" stop-color="#0c0e18"/></radialGradient><linearGradient id="catcher-bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2a85a"/><stop offset="1" stop-color="#8a5422"/></linearGradient><filter id="catcher-gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="320" height="200" fill="url(#catcher-sky)"/><circle cx="262" cy="150" r="40" fill="#ffb547" opacity=".25"/><path d="M0 160 Q20 132 40 156 Q62 124 86 152 Q110 128 132 156 Q160 120 186 154 Q212 130 236 156 Q262 126 290 152 Q306 136 320 150 V200 H0Z" fill="#1d2a3a"/><rect y="170" width="320" height="30" fill="#1f5a3e"/><g stroke="#3f9a68" stroke-width="2" stroke-linecap="round"><path d="M10 172 l-3 -8 M30 172 l2 -9 M60 172 l-2 -7 M250 172 l3 -8 M280 172 l-2 -9 M305 172 l2 -7"/></g><g stroke="#fff" stroke-width="2.5" stroke-linecap="round"><path d="M96 26v6M200 52v6M152 2v6M250 18v6" stroke-opacity=".5"/><path d="M96 14v5M200 40v5M250 6v5" stroke-opacity=".28"/><path d="M96 4v4M200 30v4" stroke-opacity=".12"/></g><circle cx="96" cy="54" r="13" fill="url(#catcher-ap)"/><path d="M96 41 l1 -6" stroke="#6b4226" stroke-width="2"/><ellipse cx="102" cy="37" rx="5" ry="2.5" fill="#5ad1a6" transform="rotate(-25 102 37)"/><circle cx="200" cy="80" r="12" fill="url(#catcher-or)"/><path d="M152 26 l4.4 9 9.9 1.4 -7.2 7 1.7 9.8 -8.8 -4.6 -8.8 4.6 1.7 -9.8 -7.2 -7 9.9 -1.4z" fill="#ffd166" filter="url(#catcher-gl)"/><circle cx="250" cy="44" r="12" fill="url(#catcher-bm)" stroke="#ff6b6b" stroke-opacity=".6" stroke-width="2"/><path d="M256 33 q6 -6 4 -12" stroke="#c9a27a" stroke-width="2" fill="none"/><circle cx="260" cy="20" r="3.5" fill="#ffd166" filter="url(#catcher-gl)"/><g transform="translate(152 150) rotate(-6)"><ellipse cx="0" cy="22" rx="40" ry="5" fill="#000" opacity=".35"/><path d="M-38 -10 L38 -10 L28 18 L-28 18Z" fill="url(#catcher-bk)" stroke="#6b3d14" stroke-width="2"/><g stroke="#6b3d14" stroke-opacity=".7" stroke-width="1.5"><line x1="-35" y1="-1" x2="35" y2="-1"/><line x1="-32" y1="8" x2="32" y2="8"/><line x1="-18" y1="-10" x2="-14" y2="18"/><line x1="0" y1="-10" x2="0" y2="18"/><line x1="18" y1="-10" x2="14" y2="18"/></g><rect x="-41" y="-14" width="82" height="7" rx="3.5" fill="#f0c27a" stroke="#6b3d14" stroke-width="1.5"/><circle cx="-12" cy="-16" r="9" fill="url(#catcher-ap)"/><circle cx="8" cy="-17" r="8" fill="url(#catcher-or)"/></g><g fill="#ffd166"><circle cx="128" cy="128" r="2"/><circle cx="178" cy="124" r="1.8"/><circle cx="170" cy="114" r="1.4"/><circle cx="136" cy="116" r="1.4"/></g></svg>',
  rules: "Yuqoridan mevalar tushadi — ularni savat bilan tuting: har biri +1 ochko.\nOltin yulduz +5 ochko beradi.\nMevani yerga tushirib yuborsangiz yoki qora bombani tutsangiz bitta jon yo'qotasiz. Jami 3 ta jon.\nKetma-ket 10 ta meva tutsangiz — bitta jon qaytadi (ko'pi bilan 3 ta).\nVaqt o'tgan sari mevalar tezroq va ko'proq tushadi.\nSichqoncha / telefon: savatni barmoq yoki kursor bilan suring.\nKlaviatura: ← → yoki A / D; P yoki Space — pauza.",
  start(root, ctx) {
    const W = 480, H = 480, BWID = 90, BY = H - 64;
    const FRUITS = [['gi:shiny-apple', '#ff5a5a'], ['gi:orange', '#ffa23a'], ['gi:grapes', '#b57bff'], ['gi:banana', '#ffe066'], ['gi:strawberry', '#ff4d6d'], ['gi:pear', '#b5e05a'], ['gi:peach', '#ffb38a'], ['gi:cherry', '#e0304a']];
    const IMG = { bomb: U.iconImage('gi:unlit-bomb', '#3d4360'), gold: U.iconImage('gi:beveled-star', '#ffd166') };
    FRUITS.forEach(f => { f.img = U.iconImage(f[0], f[1]); });
    const heartImg = U.iconImage('lu:heart', '#ff6b9a');
    let state = 'idle', bx = W / 2, bvx = 0, items = [], score = 0, lives = 3, spawnT = 0, t = 0, keys = {}, targetX = null, combo = 0;
    let best = U.best('catcher'), recordBeaten = false, parts = [], pops = [], shake = 0, wob = 0, redFlash = 0, time = 0, gen = 0, caught = 0, dropped = 0, bombsHit = 0, bestCombo = 0, overAt = 0;
    const leaves = Array.from({ length: 12 }, () => ({ x: Math.random() * W, y: Math.random() * H, s: 6 + Math.random() * 6, v: 15 + Math.random() * 20, a: Math.random() * 6 }));

    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const pbSet = p => pauseBtn.replaceChildren(U.icon(p ? 'lu:play' : 'lu:pause'), p ? ' Davom' : ' Pauza');
    const lab = (n, t, c) => U.el('span', { style: 'display:inline-flex;align-items:center;gap:4px' }, [U.icon(n, c ? { color: c } : {}), t]);
    const ovl = (p, o) => { const ov = U.overlay(p, Object.assign({}, o, { icon: null })); if (o.icon) ov.prepend(U.el('div', { style: 'line-height:0;filter:drop-shadow(0 6px 18px ' + o.icon[1] + '80)' }, [U.icon(o.icon[0], { size: 60, color: o.icon[1] })])); return ov; };
    const sb = U.scoreboard();
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, U.el('button', { class: 'btn sm', onclick: () => begin() }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);

    function board() {
      sb.set([
        { label: 'Ochko', value: score, cls: 'p2', active: state === 'play' },
        { label: lab('lu:heart', 'Jon', '#ff6b9a'), value: ' ' },
        { label: lab('lu:trophy', 'Rekord', '#ffb547'), value: best ?? '—', cls: 'p1' },
      ]);
      const hb = sb.children[1] && sb.children[1].querySelector('b');
      if (hb) { hb.style.cssText = 'display:flex;gap:3px;align-items:center;height:28px'; hb.replaceChildren(...[0, 1, 2].map(i => { const h = U.icon('lu:heart', { size: 20, color: i < lives ? '#ff6b9a' : '#4a4f6a' }); if (i < lives) { const sv = h.querySelector('svg'); sv.style.fill = '#ff6b9a'; sv.style.filter = 'drop-shadow(0 0 4px rgba(255,107,154,.6))'; } return h; })); }
    }
    function begin() {
      gen++; caught = 0; dropped = 0; bombsHit = 0; bestCombo = 0; items = []; parts = []; pops = []; score = 0; lives = 3; spawnT = 0.5; t = 0; combo = 0; recordBeaten = false; bx = W / 2;
      state = 'play'; wrap.querySelectorAll('.overlay').forEach(o => o.remove()); pbSet(0);
      ctx.status('Mevalarni tuting!'); ctx.sound('click'); board();
    }
    function togglePause() {
      if (state === 'play') {
        state = 'pause'; keys = {}; pbSet(1);
        ovl(wrap, { icon: ['lu:pause', '#6ea8ff'], title: 'Pauza', text: 'Davom etish uchun tugmani yoki P ni bosing.', button: 'Davom etish', onClick: () => togglePause() });
      } else if (state === 'pause') { state = 'play'; pbSet(0); wrap.querySelectorAll('.overlay').forEach(o => o.remove()); }
    }
    function burst(x, y, cols, n, sp = 180) {
      for (let i = 0; i < n && parts.length < 160; i++) { const a = Math.random() * 6.28, v = sp * (.3 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, life: .7, max: .7, c: U.pick(cols), r: 2 + Math.random() * 3 }); }
    }
    function loseLife(x, y, bomb) {
      lives--; combo = 0; if (bomb) bombsHit++; else dropped++; redFlash = .35; shake = bomb ? 16 : 7;
      pops.push({ x, y, txt: '−1', heart: true, col: '#ff6b6b', life: 1 });
      ctx.sound(bomb ? 'capture' : 'error'); board();
      if (lives <= 0) gameOver();
    }
    function gameOver() {
      state = 'over'; overAt = performance.now();
      const old = best; if (score > 0) best = U.best('catcher', score); board();
      const rec = old != null && score > old, my = gen;
      const stats = `tutildi: ${caught} · tushib ketdi: ${dropped} · bomba: ${bombsHit} · eng uzun seriya: ${bestCombo} · vaqt: ${U.fmtTime(t)}`;
      ctx.after(() => {
        if (my !== gen) return;
        if (rec) ctx.win('Yangi rekord: ' + score + '! ' + stats); else ctx.done('O\'yin tugadi. Ochko: ' + score + ' · ' + stats);
        ovl(wrap, { icon: rec ? ['gi:trophy-cup', '#ffd166'] : ['gi:basket', '#e0a35a'], title: rec ? 'Yangi rekord!' : 'O\'yin tugadi', big: score, text: stats + ' · Rekord: ' + (best ?? '—'), button: 'Qayta o\'ynash', onClick: () => begin() });
      }, 700);
    }
    function update(dt) {
      t += dt;
      const ox = bx;
      const kv = ((keys.ArrowRight || keys.d || keys.D) ? 1 : 0) - ((keys.ArrowLeft || keys.a || keys.A) ? 1 : 0);
      if (kv) { bx += kv * 480 * dt; targetX = null; }
      else if (targetX != null) { const d = targetX - bx; bx += Math.sign(d) * Math.min(Math.abs(d), 1000 * dt); }
      bx = Math.max(BWID / 2, Math.min(W - BWID / 2, bx));
      bvx = (bx - ox) / Math.max(dt, .001);
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = Math.max(0.35, 1.0 - t * 0.012) * (0.7 + Math.random() * 0.6);
        const r = Math.random(), bombP = Math.min(0.3, 0.1 + t * 0.003);
        const kind = r < bombP ? 'bomb' : r < bombP + 0.05 ? 'gold' : 'fruit';
        items.push({ x: 24 + Math.random() * (W - 48), y: -20, vy: 150 + Math.min(t, 90) * 4 + Math.random() * 80, kind, f: kind === 'fruit' ? U.pick(FRUITS) : null, rot: (Math.random() - 0.5) * 2, a: 0 });
      }
      for (const it of items) {
        const py = it.y; it.y += it.vy * dt; it.a += it.rot * dt;
        if (!it.done && py < BY && it.y >= BY - 4 && Math.abs(it.x - bx) < BWID / 2 + 6) {
          it.done = true; wob = .3;
          if (it.kind === 'bomb') { burst(it.x, BY - 10, ['#ff6b6b', '#ffb547', '#ffd166', '#555'], 36, 280); pops.push({ x: it.x, y: BY - 40, txt: 'BUM!', col: '#ffd166', life: .8 }); loseLife(it.x, BY - 20, true); }
          else {
            const p = it.kind === 'gold' ? 5 : 1; score += p; combo++; caught++; bestCombo = Math.max(bestCombo, combo);
            burst(it.x, BY - 6, it.kind === 'gold' ? ['#ffd166', '#fff3c4'] : ['#5ad1a6', '#b8f5df', '#ffb547'], it.kind === 'gold' ? 22 : 10);
            pops.push({ x: it.x, y: BY - 24, txt: '+' + p, col: it.kind === 'gold' ? '#ffd166' : '#5ad1a6', life: 1 });
            ctx.sound(it.kind === 'gold' ? 'coin' : 'pop');
            if (combo % 10 === 0 && lives < 3) { lives++; pops.push({ x: bx, y: BY - 50, txt: '+1', heart: true, col: '#ff6b9a', life: 1.2 }); ctx.sound('coin'); }
            if (best != null && score > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!'); }
            board();
          }
          if (state !== 'play') return;
        }
        if (!it.done && it.y > H - 30) {
          it.done = true;
          if (it.kind !== 'bomb') { burst(it.x, H - 26, ['#ff8a8a', '#a8323e'], 8, 120); loseLife(it.x, H - 40, false); if (state !== 'play') return; }
          else burst(it.x, H - 26, ['#888', '#555'], 6, 80);
        }
      }
      items = items.filter(it => !it.done);
    }

    const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
    (() => {
      const b = bg.getContext('2d');
      const sky = b.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#1d3f6e'); sky.addColorStop(.6, '#2f6a7a'); sky.addColorStop(1, '#3b7d5a');
      b.fillStyle = sky; b.fillRect(0, 0, W, H);
      // sun glow
      const sg = b.createRadialGradient(380, 70, 10, 380, 70, 160); sg.addColorStop(0, 'rgba(255,220,150,.5)'); sg.addColorStop(1, 'rgba(255,220,150,0)'); b.fillStyle = sg; b.fillRect(0, 0, W, H);
      b.fillStyle = '#ffe7b0'; b.beginPath(); b.arc(380, 70, 30, 0, 7); b.fill();
      // distant trees
      for (let i = 0; i < 9; i++) { const x = i * 60 + 10, h = 60 + (i * 37) % 30; b.fillStyle = 'rgba(20,60,50,.7)'; b.beginPath(); b.ellipse(x, H - 40 - h * .6, 38, h * .6, 0, 0, 7); b.fill(); b.fillStyle = 'rgba(40,30,20,.6)'; b.fillRect(x - 4, H - 50 - h * .2, 8, h * .3); }
      // grass
      const gr = b.createLinearGradient(0, H - 34, 0, H); gr.addColorStop(0, '#4caf6a'); gr.addColorStop(1, '#1f5a35'); b.fillStyle = gr; b.fillRect(0, H - 34, W, 34);
      b.fillStyle = '#5ec97c'; for (let x = 0; x < W; x += 6) { b.beginPath(); b.moveTo(x, H - 34); b.lineTo(x + 3, H - 42 - (x * 7) % 6); b.lineTo(x + 6, H - 34); b.fill(); }
    })();

    function drawBasket() {
      const tilt = Math.max(-.2, Math.min(.2, bvx / 4000)), sq = Math.sin(wob * 30) * wob * .3;
      g.save(); g.translate(bx, BY); g.rotate(tilt); g.scale(1 + sq, 1 - sq);
      g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(0, 44, BWID / 2 - 4, 6, 0, 0, 7); g.fill();
      const bgd = g.createLinearGradient(0, 0, 0, 40); bgd.addColorStop(0, '#d9a060'); bgd.addColorStop(1, '#8a5626');
      g.fillStyle = bgd; g.beginPath(); g.moveTo(-BWID / 2, 0); g.lineTo(BWID / 2, 0); g.lineTo(BWID / 2 - 12, 38); g.quadraticCurveTo(0, 44, -BWID / 2 + 12, 38); g.closePath(); g.fill();
      g.save(); g.clip();
      g.strokeStyle = 'rgba(90,50,20,.6)'; g.lineWidth = 2;
      for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(-BWID / 2, i * 10); g.lineTo(BWID / 2, i * 10); g.stroke(); }
      for (let x = -BWID / 2; x < BWID / 2; x += 12) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 3, 40); g.stroke(); }
      g.restore();
      g.strokeStyle = '#f0c486'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-BWID / 2 - 3, 0); g.lineTo(BWID / 2 + 3, 0); g.stroke();
      g.strokeStyle = '#a86e33'; g.lineWidth = 3; g.beginPath(); g.ellipse(0, 0, BWID / 2 - 8, 26, 0, Math.PI, 0); g.stroke();
      g.restore();
    }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      g.drawImage(bg, 0, 0, W, H);
      for (const l of leaves) { g.save(); g.translate(l.x, l.y); g.rotate(l.a); g.fillStyle = 'rgba(140,220,160,.18)'; g.beginPath(); g.ellipse(0, 0, l.s, l.s / 2.5, 0, 0, 7); g.fill(); g.restore(); }
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const it of items) {
        const sh = Math.max(.2, 1 - (BY - it.y) / H);
        g.fillStyle = `rgba(0,0,0,${.18 * sh})`; g.beginPath(); g.ellipse(it.x, H - 30, 14 * sh, 4 * sh, 0, 0, 7); g.fill();
        g.save(); g.translate(it.x, it.y); g.rotate(it.a);
        if (it.kind !== 'fruit') { g.shadowColor = it.kind === 'gold' ? '#ffd166' : '#ff4040'; g.shadowBlur = it.kind === 'gold' ? 22 : 12 + Math.sin(time * 14) * 6; }
        const im = it.kind === 'fruit' ? it.f.img : IMG[it.kind]; if (it.kind === 'fruit') { g.shadowColor = it.f[1]; g.shadowBlur = 10; }
        if (it.kind === 'bomb') { g.fillStyle = 'rgba(255,90,90,.25)'; g.beginPath(); g.arc(0, 2, 20, 0, 7); g.fill(); }
        if (im.complete && im.naturalWidth) g.drawImage(im, -20, -20, 40, 40);
        if (it.kind === 'fruit') { g.shadowBlur = 0; g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(-7, -8, 5, 3, -.6, 0, 7); g.fill(); }
        g.restore();
        if (it.kind === 'bomb') { g.fillStyle = Math.sin(time * 30) > 0 ? '#ffd166' : '#ff6b6b'; g.beginPath(); g.arc(it.x + 10, it.y - 16, 2.5, 0, 7); g.fill(); }
      }
      drawBasket();
      for (const p of parts) { g.globalAlpha = Math.max(0, p.life / p.max); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      g.font = '800 22px system-ui,sans-serif';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.5); g.fillStyle = p.col; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 4; g.fillText(p.txt, p.x - (p.heart ? 10 : 0), p.y); if (p.heart && heartImg.complete) g.drawImage(heartImg, p.x + 12, p.y - 10, 20, 20); }
      g.globalAlpha = 1; g.shadowBlur = 0;
      if (combo >= 3 && state === 'play') { g.font = '800 16px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top'; g.fillStyle = 'rgba(0,0,0,.35)'; U.roundRect(g, 10, 10, 104, 28, 14); g.fill(); g.fillStyle = '#ffd166'; g.fillText('Seriya ×' + combo, 22, 16); }
      if (redFlash > 0) { g.fillStyle = `rgba(255,60,60,${redFlash * .6})`; g.fillRect(-20, -20, W + 40, H + 40); }
      g.restore();
    }

    const setT = e => { targetX = U.pos(cv.canvas, e, W, H).x; };
    ctx.on(cv.canvas, 'pointermove', setT);
    ctx.on(cv.canvas, 'pointerdown', e => { setT(e); try { cv.canvas.setPointerCapture(e.pointerId); } catch (_) { } });
    ctx.on(window, 'keydown', e => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      keys[e.key] = true;
      if ((e.key === ' ' || e.key === 'p' || e.key === 'P') && !e.repeat) { if (state === 'idle') begin(); else togglePause(); }
      if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && state === 'over' && performance.now() - overAt > 900) begin();
      else if (e.key === 'Enter' && state === 'idle') begin();
    });
    ctx.on(window, 'keyup', e => { keys[e.key] = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

    board();
    ovl(wrap, { icon: ['gi:basket', '#e0a35a'], title: 'Savat', text: 'Mevalarni tuting, bombalardan qoching! Savatni suring yoki ← → bilan boshqaring.', big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: () => begin() });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => {
      if (state === 'pause') return draw();
      time += dt;
      if (state === 'play') update(dt);
      for (const l of leaves) { l.y += l.v * dt; l.x += Math.sin(time + l.a) * 10 * dt; l.a += dt; if (l.y > H) { l.y = -10; l.x = Math.random() * W; } }
      for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 400 * dt; p.life -= dt; }
      parts = parts.filter(p => p.life > 0);
      for (const p of pops) { p.y -= 45 * dt; p.life -= dt; } pops = pops.filter(p => p.life > 0);
      shake = Math.max(0, shake - dt * 40); wob = Math.max(0, wob - dt); redFlash = Math.max(0, redFlash - dt);
      draw();
    });
  },
});
