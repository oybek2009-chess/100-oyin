GAMES.register({
  n: 68,
  id: 'aim',
  name: 'Nishonga ol',
  cat: 'arkada',
  icon: 'gi:archery-target',
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="aim-bg" cx=".55" cy=".5" r=".8"><stop offset="0" stop-color="#2a3f86"/><stop offset=".6" stop-color="#172154"/><stop offset="1" stop-color="#0d1230"/></radialGradient><pattern id="aim-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#6ea8ff" stroke-opacity=".12"/></pattern><radialGradient id="aim-t" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#ffd0e0"/><stop offset="1" stop-color="#d63a6c"/></radialGradient><radialGradient id="aim-t2" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#e8f8ff"/><stop offset="1" stop-color="#2f74d0"/></radialGradient><filter id="aim-f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter></defs><rect width="320" height="200" fill="url(#aim-bg)"/><rect width="320" height="200" fill="url(#aim-grid)"/><g fill="none" stroke="#6ea8ff" stroke-opacity=".18"><circle cx="160" cy="100" r="70"/><circle cx="160" cy="100" r="95"/></g><circle cx="168" cy="98" r="46" fill="#ff6b9a" opacity=".55" filter="url(#aim-f)"/><circle cx="168" cy="98" r="40" fill="url(#aim-t)"/><circle cx="168" cy="98" r="28" fill="#fff" opacity=".9"/><circle cx="168" cy="98" r="19" fill="#ff6b9a"/><circle cx="168" cy="98" r="9" fill="#fff"/><circle cx="168" cy="98" r="4" fill="#d63a6c"/><circle cx="168" cy="98" r="50" fill="none" stroke="#ffb547" stroke-width="4" stroke-dasharray="230 400" stroke-linecap="round" transform="rotate(-90 168 98)"/><circle cx="60" cy="52" r="16" fill="url(#aim-t2)"/><circle cx="60" cy="52" r="7" fill="#fff" opacity=".85"/><circle cx="268" cy="150" r="11" fill="url(#aim-t2)" opacity=".85"/><circle cx="268" cy="150" r="4" fill="#fff"/><g stroke="#5ad1a6" stroke-width="3" stroke-linecap="round"><path d="M168 40v18M168 138v18M110 98h18M208 98h18"/></g><circle cx="168" cy="98" r="30" fill="none" stroke="#5ad1a6" stroke-width="2" opacity=".8"/><g fill="#ffd166"><circle cx="232" cy="56" r="3"/><circle cx="246" cy="44" r="2"/><circle cx="222" cy="40" r="2.4"/><circle cx="256" cy="66" r="1.8"/></g><path d="M238 30 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z" fill="#ffd166"/><g stroke="#ff6b6b" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M80 150l10 10M90 150l-10 10"/></g></svg>',
  players: '1 kishi',
  desc: "Kichrayib borayotgan nishonlarni 30 soniya ichida tez va aniq bosing.",
  rules: "Maydonda nishonlar paydo bo'ladi va asta-sekin kichrayib yo'qoladi.\nNishonni bosing: markazga qanchalik yaqin va qanchalik tez bossangiz, shuncha ko'p ochko (10–30).\nKetma-ket urishlar seriya (combo) hosil qiladi — har 5 ta urishda bonus +5.\nBo'sh joyni bosish aniqlikni pasaytiradi va seriyani uzadi.\nO'yin 30 soniya davom etadi; oxirida ochko, urilgan nishonlar va aniqlik (%) ko'rsatiladi.\nSichqoncha: nishonni bosing. Telefon: nishonga barmoq bilan teging.\nKlaviatura: Enter — boshlash, Space yoki P — pauza.",
  start(root, ctx) {
    // ---- icon helpers (no emoji): overlay with icon node, labelled buttons/scoreboard
    const OV = (p, o) => { const ic = o.icon; const ov = U.overlay(p, Object.assign({}, o, { icon: null })); if (ic) { const [n, c] = ic.split('|'); ov.prepend(U.el('div', { style: `line-height:0;filter:drop-shadow(0 0 16px ${c}99);animation:pop .35s var(--ease) both` }, [U.icon(n, { size: 60, color: c })])); } return ov; };
    const setBtn = (b, n, txt) => b.replaceChildren(U.icon(n), ' ' + txt);
    const L = (n, txt) => U.el('span', { style: 'display:inline-flex;align-items:center;gap:4px' }, [U.icon(n), txt]);
    const W = 600, H = 400, DUR = 30, R0 = 34;
    let state = 'idle', targets = [], parts = [], pops = [], rings = [], score = 0, hits = 0, shots = 0, missed = 0, combo = 0, left = DUR, spawnT = 0, shake = 0, t = 0;
    let best = U.best('aim'), recordBeaten = false, mouse = null, lastSec = 0, bestCombo = 0, bulls = 0;

    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const newBtn = U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); begin(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']);
    const sb = U.scoreboard();
    const bar = U.el('div', { class: 'bar', style: 'max-width:600px' }, [U.el('i', { style: 'width:100%' })]);
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, newBtn]), sb, bar);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    cv.canvas.style.cursor = 'none';

    const acc = () => shots ? Math.round(hits / shots * 100) : 100;
    function board() {
      sb.set([
        { label: L('lu:star', 'Ochko'), value: score, cls: 'p2', active: state === 'play' },
        { label: L('lu:crosshair', 'Aniqlik'), value: acc() + '%' },
        { label: L('lu:trophy', 'Rekord'), value: best ?? '—', cls: 'p1' },
      ]);
      bar.firstChild.style.width = (left / DUR * 100) + '%';
      bar.classList.toggle('warn', left <= 5);
    }
    function begin() {
      targets = []; parts = []; pops = []; rings = []; score = 0; hits = 0; shots = 0; missed = 0; combo = 0; bestCombo = 0; bulls = 0; left = DUR; spawnT = 0; recordBeaten = false; lastSec = DUR;
      state = 'play'; setBtn(pauseBtn, 'lu:pause', 'Pauza'); wrap.querySelectorAll('.overlay').forEach(o => o.remove());
      ctx.status('Nishonlarni tez va aniq bosing!'); ctx.sound('click'); board();
    }
    function togglePause() {
      if (state === 'play') {
        state = 'pause'; setBtn(pauseBtn, 'lu:play', 'Davom');
        OV(wrap, { icon: 'lu:pause|#6ea8ff', title: 'Pauza', text: 'Vaqt to\'xtatildi.', button: 'Davom etish', onClick: () => togglePause() });
      } else if (state === 'pause') { state = 'play'; setBtn(pauseBtn, 'lu:pause', 'Pauza'); wrap.querySelectorAll('.overlay').forEach(o => o.remove()); }
      board();
    }
    function end() {
      state = 'over'; left = 0;
      const old = best; if (score > 0) best = U.best('aim', score);
      const rec = old != null && score > old;
      const stats = `urildi: ${hits} (markaz: ${bulls}) · o'tkazildi: ${missed} · aniqlik: ${acc()}% · eng uzun seriya: ${bestCombo}`;
      board();
      if (rec) ctx.win('Yangi rekord: ' + score + '! ' + stats); else ctx.done('Vaqt tugadi! Ochko: ' + score + ' · ' + stats, 'lu:timer');
      OV(wrap, { icon: rec ? 'gi:trophy-cup|#ffd166' : 'lu:timer|#6ea8ff', title: rec ? 'Yangi rekord!' : 'Vaqt tugadi!', big: score, text: stats, button: 'Qayta o\'ynash', onClick: () => begin() });
    }
    function spawn() {
      const life = Math.max(1.1, 2.2 - (DUR - left) * 0.03);
      let x, y, tries = 0;
      do { x = R0 + 10 + Math.random() * (W - 2 * R0 - 20); y = R0 + 10 + Math.random() * (H - 2 * R0 - 20); tries++; }
      while (tries < 20 && targets.some(t => Math.hypot(t.x - x, t.y - y) < R0 * 2.2));
      targets.push({ x, y, age: 0, life });
    }
    const radius = t => R0 * Math.max(0, 1 - t.age / t.life) * Math.min(1, t.age * 8);
    function burst(x, y, cols, n, sp) {
      for (let i = 0; i < n && parts.length < 180; i++) { const a = Math.random() * 6.28, v = sp * (.3 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .4 + Math.random() * .4, max: .8, c: U.pick(cols), r: 1.5 + Math.random() * 2.5 }); }
    }
    function click(p) {
      if (state !== 'play') return;
      shots++;
      for (let i = targets.length - 1; i >= 0; i--) {
        const tg = targets[i], r = radius(tg), d = Math.hypot(p.x - tg.x, p.y - tg.y);
        if (d <= r + (p.touch ? 9 : 3)) {
          let pts = Math.round(10 + 10 * (1 - d / Math.max(r, 1)) + 10 * (1 - tg.age / tg.life));
          combo++; bestCombo = Math.max(bestCombo, combo); if (combo % 5 === 0) pts += 5;
          score += pts; hits++; targets.splice(i, 1);
          const bull = d < r * .3; if (bull) bulls++;
          burst(tg.x, tg.y, ['#ff6b6b', '#fff', '#ffb547'], bull ? 26 : 16, bull ? 260 : 180);
          rings.push({ x: tg.x, y: tg.y, r: r, life: .4 });
          pops.push({ x: tg.x, y: tg.y - 10, txt: '+' + pts + (bull ? ' Markaz!' : ''), col: bull ? '#ffd166' : '#5ad1a6', life: 1 });
          if (combo % 5 === 0) pops.push({ x: tg.x, y: tg.y + 18, txt: 'Seriya ×' + combo, col: '#ff6b9a', life: 1.1 });
          ctx.sound(bull ? 'coin' : 'pop');
          if (best != null && score > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!'); }
          board(); return;
        }
      }
      combo = 0; shake = 6;
      burst(p.x, p.y, ['#8a91b8', '#5b6385'], 6, 80);
      pops.push({ x: p.x, y: p.y, txt: '✕', col: '#ff6b6b', life: .6 });
      ctx.sound('error'); board();
    }
    function update(dt) {
      left -= dt;
      if (Math.ceil(left) !== lastSec) { lastSec = Math.ceil(left); if (lastSec <= 5 && lastSec > 0) ctx.sound('tick'); board(); }
      if (left <= 0) { end(); return; }
      spawnT -= dt;
      const maxT = 2 + Math.floor((DUR - left) / 10);
      if (spawnT <= 0 && targets.length < maxT) { spawn(); spawnT = Math.max(0.35, 0.8 - (DUR - left) * 0.015); }
      for (const tg of targets) tg.age += dt;
      const before = targets.length;
      targets = targets.filter(tg => { if (tg.age < tg.life) return true; burst(tg.x, tg.y, ['#5b6385'], 5, 50); return false; });
      if (before !== targets.length) { missed += before - targets.length; combo = 0; }
    }

    // pre-rendered background
    const bgc = document.createElement('canvas'); bgc.width = W; bgc.height = H;
    (() => { const b = bgc.getContext('2d');
      const gr = b.createLinearGradient(0, 0, W, H); gr.addColorStop(0, '#1a1f45'); gr.addColorStop(1, '#101631'); b.fillStyle = gr; b.fillRect(0, 0, W, H);
      b.strokeStyle = 'rgba(110,168,255,.08)'; b.lineWidth = 1;
      for (let x = 20; x < W; x += 40) { b.beginPath(); b.moveTo(x + .5, 0); b.lineTo(x + .5, H); b.stroke(); }
      for (let y = 20; y < H; y += 40) { b.beginPath(); b.moveTo(0, y + .5); b.lineTo(W, y + .5); b.stroke(); }
      const rg = b.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, W * .7); rg.addColorStop(0, 'rgba(110,168,255,.10)'); rg.addColorStop(1, 'rgba(0,0,0,.35)'); b.fillStyle = rg; b.fillRect(0, 0, W, H);
      b.strokeStyle = 'rgba(110,168,255,.15)'; b.lineWidth = 2; b.beginPath(); b.arc(W / 2, H / 2, 120, 0, 7); b.stroke(); b.beginPath(); b.arc(W / 2, H / 2, 60, 0, 7); b.stroke();
    })();
    function target(tg) {
      const r = radius(tg); if (r <= 0.5) return;
      const urgency = tg.age / tg.life;
      g.save();
      g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(tg.x + 4, tg.y + 6, r, r, 0, 0, 7); g.fill();
      g.shadowColor = '#ff6b6b'; g.shadowBlur = 14 + urgency * 14;
      const cols = ['#e84848', '#f5f5f5', '#e84848', '#f5f5f5', '#ffb547'], ks = [1, .78, .56, .34, .14];
      cols.forEach((c, i) => {
        const rr = r * ks[i], gr = g.createRadialGradient(tg.x - rr * .3, tg.y - rr * .3, rr * .1, tg.x, tg.y, rr);
        gr.addColorStop(0, c === '#f5f5f5' ? '#ffffff' : c === '#ffb547' ? '#ffe2a8' : '#ff8a8a'); gr.addColorStop(1, c === '#f5f5f5' ? '#d9dbe6' : c);
        g.fillStyle = gr; g.beginPath(); g.arc(tg.x, tg.y, rr, 0, 7); g.fill(); if (i === 0) g.shadowBlur = 0;
      });
      // life ring
      g.strokeStyle = `rgba(255,${Math.round(220 - urgency * 150)},${Math.round(120 - urgency * 100)},.85)`; g.lineWidth = 3;
      g.beginPath(); g.arc(tg.x, tg.y, R0 + 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - urgency)); g.stroke();
      g.restore();
    }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      g.drawImage(bgc, 0, 0, W, H);
      for (const tg of targets) target(tg);
      for (const r of rings) { g.strokeStyle = `rgba(255,214,140,${r.life * 2.5})`; g.lineWidth = 3; g.beginPath(); g.arc(r.x, r.y, r.r + (0.4 - r.life) * 120, 0, 7); g.stroke(); }
      for (const p of parts) { g.globalAlpha = Math.max(0, p.life / p.max); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 19px system-ui,sans-serif';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.6); g.fillStyle = p.col; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 4; g.fillText(p.txt, p.x, p.y); }
      g.globalAlpha = 1; g.shadowBlur = 0;
      if (combo >= 2 && state === 'play') { g.font = '800 16px system-ui,sans-serif'; g.textAlign = 'left'; g.fillStyle = '#ff6b9a'; g.fillText('Seriya ×' + combo, 12, 18); }
      if (state !== 'idle') { g.font = '800 22px system-ui,sans-serif'; g.textAlign = 'right'; g.fillStyle = left <= 5 ? '#ff6b6b' : 'rgba(232,234,246,.85)'; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 4; g.fillText(Math.ceil(left), W - 12, 20); g.shadowBlur = 0; const ti = U.iconImage('lu:timer', left <= 5 ? '#ff6b6b' : '#e8eaf6'); if (ti.complete) g.drawImage(ti, W - 14 - g.measureText(String(Math.ceil(left))).width - 24, 8, 20, 20); }
      // crosshair
      if (mouse && state === 'play') {
        g.strokeStyle = '#5ad1a6'; g.lineWidth = 2; g.shadowColor = '#5ad1a6'; g.shadowBlur = 8;
        g.beginPath(); g.arc(mouse.x, mouse.y, 12, 0, 7);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { g.moveTo(mouse.x + dx * 6, mouse.y + dy * 6); g.lineTo(mouse.x + dx * 18, mouse.y + dy * 18); }
        g.stroke(); g.fillStyle = '#5ad1a6'; g.beginPath(); g.arc(mouse.x, mouse.y, 2, 0, 7); g.fill(); g.shadowBlur = 0;
      }
      g.restore();
    }
    ctx.on(cv.canvas, 'pointerdown', e => { e.preventDefault(); const p = U.pos(cv.canvas, e, W, H); p.touch = e.pointerType !== 'mouse'; if (!p.touch) mouse = p; click(p); });
    ctx.on(cv.canvas, 'pointermove', e => { if (e.pointerType === 'mouse') mouse = U.pos(cv.canvas, e, W, H); });
    ctx.on(cv.canvas, 'pointerleave', () => { mouse = null; });
    ctx.on(window, 'keydown', e => {
      if (e.key === ' ' || e.key === 'p' || e.key === 'P') { if (state === 'play' || state === 'pause') { e.preventDefault(); togglePause(); } }
      else if (e.key === 'Enter' && (state === 'idle' || state === 'over')) { e.preventDefault(); begin(); }
    });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

    board();
    OV(wrap, { icon: 'gi:archery-target|#ff6b9a', title: 'Nishonga ol', text: '30 soniyada nishonlarni markazidan uring.', big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: () => begin() });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => {
      t += dt;
      if (state === 'play') update(dt);
      if (state !== 'pause') {
        for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .93; p.vy *= .93; p.vy += 200 * dt; p.life -= dt; }
        parts = parts.filter(p => p.life > 0);
        for (const p of pops) { p.y -= 40 * dt; p.life -= dt; }
        pops = pops.filter(p => p.life > 0);
        for (const r of rings) r.life -= dt; rings = rings.filter(r => r.life > 0);
        shake = Math.max(0, shake - dt * 40);
      }
      draw();
    });
  },
});
