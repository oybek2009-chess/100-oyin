GAMES.register({
  n: 79,
  id: 'lanes',
  name: 'Poyga',
  cat: 'arkada',
  icon: 'gi:race-car',
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="lanes-road" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2e45"/><stop offset=".5" stop-color="#383d5c"/><stop offset="1" stop-color="#2a2e45"/></linearGradient><linearGradient id="lanes-grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f5a3c"/><stop offset="1" stop-color="#163f2e"/></linearGradient><linearGradient id="lanes-me" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c22a3a"/><stop offset=".5" stop-color="#ff5a5a"/><stop offset="1" stop-color="#c22a3a"/></linearGradient><linearGradient id="lanes-b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f62b8"/><stop offset=".5" stop-color="#6ea8ff"/><stop offset="1" stop-color="#2f62b8"/></linearGradient><linearGradient id="lanes-y" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8780f"/><stop offset=".5" stop-color="#ffb547"/><stop offset="1" stop-color="#b8780f"/></linearGradient><linearGradient id="lanes-beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient><g id="lanes-car"><rect x="-15" y="-27" width="30" height="54" rx="9"/><rect x="-11" y="-14" width="22" height="11" rx="3" fill="#1b2440" opacity=".85"/><rect x="-11" y="10" width="22" height="8" rx="3" fill="#1b2440" opacity=".85"/><rect x="-18" y="-20" width="4" height="11" rx="2" fill="#111"/><rect x="14" y="-20" width="4" height="11" rx="2" fill="#111"/><rect x="-18" y="10" width="4" height="11" rx="2" fill="#111"/><rect x="14" y="10" width="4" height="11" rx="2" fill="#111"/></g></defs><rect width="320" height="200" fill="url(#lanes-grass)"/><g fill="#2a7a50" opacity=".6"><circle cx="24" cy="30" r="14"/><circle cx="40" cy="120" r="18"/><circle cx="292" cy="60" r="16"/><circle cx="286" cy="160" r="13"/></g><g fill="#5ad1a6" opacity=".35"><circle cx="20" cy="26" r="6"/><circle cx="36" cy="114" r="8"/><circle cx="288" cy="54" r="7"/></g><rect x="70" width="180" height="200" fill="url(#lanes-road)"/><g fill="#ff5a5a"><rect x="64" y="0" width="6" height="200"/><rect x="250" y="0" width="6" height="200"/></g><g fill="#fff"><rect x="64" y="10" width="6" height="16"/><rect x="64" y="58" width="6" height="16"/><rect x="64" y="106" width="6" height="16"/><rect x="64" y="154" width="6" height="16"/><rect x="250" y="34" width="6" height="16"/><rect x="250" y="82" width="6" height="16"/><rect x="250" y="130" width="6" height="16"/><rect x="250" y="178" width="6" height="16"/></g><g fill="#ffd166"><rect x="128" y="-4" width="4" height="26" rx="2"/><rect x="128" y="46" width="4" height="26" rx="2"/><rect x="128" y="96" width="4" height="26" rx="2"/><rect x="128" y="146" width="4" height="26" rx="2"/><rect x="188" y="20" width="4" height="26" rx="2"/><rect x="188" y="70" width="4" height="26" rx="2"/><rect x="188" y="120" width="4" height="26" rx="2"/><rect x="188" y="170" width="4" height="26" rx="2"/></g><g stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"><path d="M88 90v40M236 40v50M110 160v30M212 130v40"/></g><use href="#lanes-car" x="220" y="46" fill="url(#lanes-b)"/><use href="#lanes-car" x="100" y="70" fill="url(#lanes-y)" transform="rotate(180 100 70)"/><path d="M146 124 L132 60 H188 L174 124z" fill="url(#lanes-beam)"/><use href="#lanes-car" x="160" y="150" fill="url(#lanes-me)"/><rect x="157" y="124" width="6" height="52" fill="#fff" opacity=".7"/><g fill="#fff6c8"><circle cx="150" cy="124" r="3"/><circle cx="170" cy="124" r="3"/></g><g fill="#ff3b3b"><rect x="146" y="175" width="7" height="3" rx="1"/><rect x="167" y="175" width="7" height="3" rx="1"/></g><g fill="#c7cbe0" opacity=".4"><circle cx="152" cy="186" r="5"/><circle cx="168" cy="192" r="6"/><circle cx="160" cy="198" r="7"/></g></svg>',
  players: '1 kishi',
  desc: "Uch yo'lakli yo'lda mashinalarni chetlab o'tib, iloji boricha uzoqqa boring.",
  rules: "Mashinangiz o'zi oldinga harakatlanadi — yo'lak almashtirib, oldingi mashinalarga urilmang.\nTezlik asta-sekin oshib boradi.\nOchko: bosib o'tilgan masofa + har bir quvib o'tilgan mashina uchun +5.\nBitta to'qnashuv — o'yin tugaydi.\nKlaviatura: ← → yoki A / D — yo'lak almashtirish; Space yoki P — pauza.\nSichqoncha/barmoq: maydonning chap yoki o'ng yarmini bosing, yoki chapga/o'ngga suring.\nTelefonda pastdagi chap/o'ng tugmalaridan ham foydalanish mumkin.\nEnter yoki Space — boshlash / qayta o'ynash. Oxirida masofa, vaqt, eng yuqori tezlik va quvib o'tilgan mashinalar ko'rsatiladi.",
  start(root, ctx) {
    // ---- icon helpers (no emoji): overlay with icon node, labelled buttons/scoreboard
    const OV = (p, o) => { const ic = o.icon; const ov = U.overlay(p, Object.assign({}, o, { icon: null })); if (ic) { const [n, c] = ic.split('|'); ov.prepend(U.el('div', { style: `line-height:0;filter:drop-shadow(0 0 16px ${c}99);animation:pop .35s var(--ease) both` }, [U.icon(n, { size: 60, color: c })])); } return ov; };
    const setBtn = (b, n, txt) => b.replaceChildren(U.icon(n), ' ' + txt);
    const L = (n, txt) => U.el('span', { style: 'display:inline-flex;align-items:center;gap:4px' }, [U.icon(n), txt]);
    const W = 480, H = 640, LANES = 3, LW = 110, RX = (W - LANES * LW) / 2, CW = 56, CH = 96, PY = H - 130;
    const laneX = l => RX + LW * l + LW / 2;
    const CARCOL = [['#56b4f0', '#2560a8'], ['#a78bfa', '#6a3cc0'], ['#5ad1a6', '#1f8a64'], ['#f472b6', '#b0306e'], ['#e8eaf6', '#9aa0c3'], ['#ffd95a', '#b8900f']];
    let state = 'idle', lane = 1, px = laneX(1), cars = [], speed = 260, dist = 0, passed = 0, spawnD = 300, roadOff = 0, tilt = 0;
    let parts = [], pops = [], smoke = [], shake = 0, t = 0, best = U.best('lanes'), recordBeaten = false, lastScore = -1, gid = 0, runT = 0, topSpeed = 0, changes = 0;
    const deco = Array.from({ length: 14 }, (_, i) => ({ side: i % 2, y: i * 50, kind: U.rand(3), s: .7 + Math.random() * .5 }));

    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const newBtn = U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); begin(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']);
    const sb = U.scoreboard();
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, newBtn]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    const touch = navigator.maxTouchPoints > 0 || matchMedia('(pointer:coarse)').matches;
    if (touch) {
      const b = (txt, d) => U.el('button', { class: 'btn lg', style: 'flex:1;max-width:170px;font-size:24px;touch-action:manipulation', onpointerdown: e => { e.preventDefault(); move(d); } }, txt);
      root.append(U.el('div', { class: 'row', style: 'width:100%;max-width:360px;flex-wrap:nowrap' }, [b(U.icon('lu:chevron-left', { size: 30 }), -1), b(U.icon('lu:chevron-right', { size: 30 }), 1)]));
    }

    const score = () => Math.floor(dist / 50) + passed * 5;
    function board() {
      sb.set([
        { label: L('lu:star', 'Ochko'), value: score(), cls: 'p2', active: state === 'play' },
        { label: L('lu:gauge', 'km/soat'), value: Math.round(speed / 4) },
        { label: L('lu:trophy', 'Rekord'), value: best ?? '—', cls: 'p1' },
      ]);
    }
    function clearOv() { wrap.querySelectorAll('.overlay').forEach(o => o.remove()); }
    function begin() {
      gid++; lane = 1; px = laneX(1); cars = []; speed = 260; dist = 0; passed = 0; spawnD = 300; parts = []; pops = []; smoke = []; recordBeaten = false; lastScore = -1; runT = 0; topSpeed = 0; changes = 0;
      state = 'play'; setBtn(pauseBtn, 'lu:pause', 'Pauza'); clearOv(); ctx.status('Mashinalarni chetlab o\'ting!'); ctx.sound('click'); board();
    }
    function togglePause() {
      if (state === 'play') { state = 'pause'; setBtn(pauseBtn, 'lu:play', 'Davom'); OV(wrap, { icon: 'lu:pause|#6ea8ff', title: 'Pauza', text: 'Davom etish uchun tugmani yoki Space ni bosing.', button: 'Davom etish', onClick: () => togglePause() }); }
      else if (state === 'pause') { state = 'play'; setBtn(pauseBtn, 'lu:pause', 'Pauza'); clearOv(); }
      board();
    }
    function move(d) {
      if (state === 'pause') { togglePause(); return; }
      if (state !== 'play') return;
      const nl = Math.max(0, Math.min(LANES - 1, lane + d));
      if (nl !== lane) { lane = nl; changes++; ctx.sound('tick'); }
    }
    function spawnRow() {
      const n = Math.random() < Math.min(0.55, 0.2 + dist / 30000) ? 2 : 1;
      const ls = U.shuffle([0, 1, 2]).slice(0, n);
      for (const l of ls) cars.push({ lane: l, y: -CH - Math.random() * 30, v: 0.4, col: U.pick(CARCOL), counted: false, kind: U.rand(3) });
    }
    function burst(x, y, cols, n, sp) {
      for (let i = 0; i < n && parts.length < 200; i++) { const a = Math.random() * 6.28, v = sp * (.3 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .5 + Math.random() * .5, max: 1, c: U.pick(cols), r: 2 + Math.random() * 3 }); }
    }
    function crash(c) {
      state = 'over'; shake = 20; ctx.sound('capture');
      const x = (px + laneX(c.lane)) / 2, y = (PY + c.y) / 2;
      burst(x, y, ['#ffd166', '#ff9f43', '#ff6b6b', '#fff'], 50, 320);
      burst(x, y, ['#ffb547', c.col[0], '#555'], 20, 200);
      for (let i = 0; i < 12; i++) smoke.push({ x: x + (Math.random() - .5) * 40, y, vx: (Math.random() - .5) * 30, vy: -30 - Math.random() * 40, r: 10 + Math.random() * 10, life: 1.6, max: 1.6 });
      const sc = score(), old = best; if (sc > 0) best = U.best('lanes', sc);
      const rec = sc > 0 && (old == null || sc > old); board();
      const g0 = gid;
      ctx.after(() => {
        if (g0 !== gid) return;
        const sum = `Ochko: ${sc} · ${(dist / 1000).toFixed(1)} km · ${U.fmtTime(runT)} · quvib o'tildi: ${passed}`;
        if (rec) ctx.win('Yangi rekord! ' + sum); else ctx.done('Avariya! ' + sum, 'lu:flag');
        OV(wrap, { icon: rec ? 'gi:trophy-cup|#ffd166' : 'gi:bright-explosion|#ff6b6b', title: rec ? 'Yangi rekord!' : 'Avariya!', big: sc, text: `Masofa: ${(dist / 1000).toFixed(1)} km · Vaqt: ${U.fmtTime(runT)} · Eng yuqori tezlik: ${Math.round(topSpeed / 4)} km/soat · Quvib o'tildi: ${passed} · Yo'lak almashtirish: ${changes} · Rekord: ${best ?? '—'}`, button: 'Qayta o\'ynash', onClick: () => begin() });
      }, 800);
    }
    function update(dt) {
      speed = Math.min(260 + dist * 0.012, 720); runT += dt; topSpeed = Math.max(topSpeed, speed);
      dist += speed * dt;
      const tx = laneX(lane), d = tx - px;
      px += Math.sign(d) * Math.min(Math.abs(d), 900 * dt);
      tilt = Math.max(-0.25, Math.min(0.25, d / 300));
      spawnD -= speed * dt;
      if (spawnD <= 0) { spawnRow(); spawnD = Math.max(430, 760 - dist * 0.006) + Math.random() * 200; }
      for (const c of cars) {
        c.y += speed * (1 - c.v) * dt;
        if (!c.counted && c.y > PY + CH) { c.counted = true; passed++; pops.push({ x: laneX(c.lane), y: PY + 20, txt: '+5', col: '#5ad1a6', life: 1 }); ctx.sound('coin'); }
      }
      cars = cars.filter(c => c.y < H + CH);
      for (const c of cars) if (Math.abs(laneX(c.lane) - px) < CW - 8 && Math.abs(c.y - PY) < CH - 10) return crash(c);
      // exhaust
      if (Math.random() < .5 && smoke.length < 60) smoke.push({ x: px + (Math.random() < .5 ? -12 : 12), y: PY + CH / 2, vx: (Math.random() - .5) * 15, vy: speed * .25, r: 3 + Math.random() * 3, life: .5, max: .5 });
      const sc = score();
      if (best != null && sc > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!'); }
      if (sc !== lastScore) { lastScore = sc; board(); }
    }
    function anim(dt) {
      const sp = state === 'play' ? speed : state === 'over' ? 0 : 120;
      roadOff = (roadOff + sp * dt) % 80;
      for (const d of deco) { d.y += sp * dt; if (d.y > H + 60) { d.y -= 14 * 50; d.kind = U.rand(3); } }
      for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .95; p.vy *= .95; p.life -= dt; } parts = parts.filter(p => p.life > 0);
      for (const s of smoke) { s.x += s.vx * dt; s.y += s.vy * dt; s.r += 12 * dt; s.life -= dt; } smoke = smoke.filter(s => s.life > 0);
      for (const p of pops) { p.y -= 50 * dt; p.life -= dt; } pops = pops.filter(p => p.life > 0);
      shake = Math.max(0, shake - dt * 40);
    }
    function tree(x, y, s, kind) {
      g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(x + 6, y + 10 * s, 16 * s, 7 * s, 0, 0, 7); g.fill();
      if (kind === 2) { // rock
        g.fillStyle = '#6b7090'; g.beginPath(); g.ellipse(x, y, 11 * s, 8 * s, 0, 0, 7); g.fill();
        g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.ellipse(x - 3 * s, y - 3 * s, 5 * s, 3 * s, 0, 0, 7); g.fill(); return;
      }
      const c1 = kind ? '#2f8a4a' : '#3a9a52', c2 = kind ? '#1c5c30' : '#24703c';
      const gr = g.createRadialGradient(x - 5 * s, y - 5 * s, 2, x, y, 18 * s); gr.addColorStop(0, '#6fd08a'); gr.addColorStop(.5, c1); gr.addColorStop(1, c2);
      g.fillStyle = gr; g.beginPath(); g.arc(x, y, 17 * s, 0, 7); g.arc(x + 9 * s, y + 5 * s, 11 * s, 0, 7); g.arc(x - 9 * s, y + 5 * s, 11 * s, 0, 7); g.fill();
    }
    function car(x, y, col, rot, me, kind) {
      g.save(); g.translate(x, y); g.rotate(rot || 0);
      const w = CW, h = CH, x0 = -w / 2, y0 = -h / 2;
      g.fillStyle = 'rgba(0,0,0,.4)'; U.roundRect(g, x0 + 5, y0 + 8, w, h, 14); g.fill();
      // wheels
      g.fillStyle = '#15171f'; for (const [wx, wy] of [[x0 - 3, y0 + 14], [x0 + w - 5, y0 + 14], [x0 - 3, y0 + h - 30], [x0 + w - 5, y0 + h - 30]]) { U.roundRect(g, wx, wy, 8, 18, 3); g.fill(); }
      // body
      const bg = g.createLinearGradient(x0, 0, x0 + w, 0); bg.addColorStop(0, col[1]); bg.addColorStop(.25, col[0]); bg.addColorStop(.75, col[0]); bg.addColorStop(1, col[1]);
      g.fillStyle = bg; U.roundRect(g, x0, y0, w, h, kind === 1 ? 10 : 16); g.fill();
      // windshields (front is up for everyone; we see others from behind)
      const front = y0 + (kind === 2 ? 26 : 20), back = y0 + h - (kind === 2 ? 24 : 30);
      g.fillStyle = '#1b2235'; g.beginPath(); g.moveTo(x0 + 8, front + 16); g.lineTo(x0 + 13, front); g.lineTo(x0 + w - 13, front); g.lineTo(x0 + w - 8, front + 16); g.closePath(); g.fill();
      g.fillStyle = 'rgba(160,200,255,.35)'; g.beginPath(); g.moveTo(x0 + 14, front + 3); g.lineTo(x0 + 24, front + 3); g.lineTo(x0 + 18, front + 13); g.lineTo(x0 + 11, front + 13); g.fill();
      g.fillStyle = '#1b2235'; g.beginPath(); g.moveTo(x0 + 9, back); g.lineTo(x0 + w - 9, back); g.lineTo(x0 + w - 13, back + 11); g.lineTo(x0 + 13, back + 11); g.closePath(); g.fill();
      // roof
      g.fillStyle = 'rgba(255,255,255,.18)'; U.roundRect(g, x0 + 10, front + 18, w - 20, back - front - 20, 6); g.fill();
      if (me) { g.fillStyle = 'rgba(20,20,30,.55)'; g.fillRect(-4, y0 + 2, 8, h - 4); g.fillStyle = '#fff'; g.fillRect(-1.5, y0 + 2, 3, h - 4); }
      if (kind === 1 && !me) { g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x0 + 6, front + 20, w - 12, 3); }
      // lights
      g.fillStyle = '#fff6c0'; g.shadowColor = '#fff6c0'; g.shadowBlur = me ? 12 : 4;
      U.roundRect(g, x0 + 5, y0 + 2, 11, 5, 2); g.fill(); U.roundRect(g, x0 + w - 16, y0 + 2, 11, 5, 2); g.fill();
      g.fillStyle = '#ff4a4a'; g.shadowColor = '#ff4a4a'; g.shadowBlur = me ? 4 : 10;
      U.roundRect(g, x0 + 5, y0 + h - 7, 11, 5, 2); g.fill(); U.roundRect(g, x0 + w - 16, y0 + h - 7, 11, 5, 2); g.fill();
      g.shadowBlur = 0;
      g.restore();
    }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      // grass with stripes
      g.fillStyle = '#21502f'; g.fillRect(-20, -20, W + 40, H + 40);
      g.fillStyle = 'rgba(255,255,255,.035)';
      for (let y = -80 + roadOff * 2 % 80; y < H; y += 80) g.fillRect(0, y, W, 40);
      for (const d of deco) tree(d.side ? W - RX / 2 + 4 : RX / 2 - 4, d.y, d.s, d.kind);
      // road
      const rg = g.createLinearGradient(RX, 0, RX + LANES * LW, 0); rg.addColorStop(0, '#2a2e3d'); rg.addColorStop(.5, '#363b4e'); rg.addColorStop(1, '#2a2e3d');
      g.fillStyle = rg; g.fillRect(RX, 0, LANES * LW, H);
      // curbs
      for (let i = -2; i < H / 20 + 2; i++) { const y = i * 20 + roadOff % 40; g.fillStyle = (i & 1) ? '#ff5c5c' : '#f2f2f7'; g.fillRect(RX - 10, y, 10, 20); g.fillRect(RX + LANES * LW, y, 10, 20); }
      g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(RX + 4, 0, 3, H); g.fillRect(RX + LANES * LW - 7, 0, 3, H);
      // lane dashes
      g.fillStyle = 'rgba(255,214,90,.85)';
      for (let l = 1; l < LANES; l++) for (let y = -80 + roadOff; y < H; y += 80) U.roundRect(g, RX + l * LW - 2.5, y, 5, 40, 2.5), g.fill();
      // speed lines
      if (state === 'play' && speed > 400) { g.strokeStyle = `rgba(255,255,255,${(speed - 400) / 1600})`; g.lineWidth = 1.5; for (let i = 0; i < 6; i++) { const x = RX + ((i * 73 + t * 900) % (LANES * LW)), y = (i * 131 + t * speed * 1.5) % H; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 40); g.stroke(); } }
      for (const s of smoke) { g.fillStyle = `rgba(180,180,200,${s.life / s.max * .25})`; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); }
      for (const c of cars) car(laneX(c.lane), c.y, c.col, 0, false, c.kind);
      // headlight beams
      if (state !== 'over') { const bg = g.createLinearGradient(0, PY - CH / 2, 0, PY - CH / 2 - 140); bg.addColorStop(0, 'rgba(255,246,192,.22)'); bg.addColorStop(1, 'rgba(255,246,192,0)'); g.fillStyle = bg; g.beginPath(); g.moveTo(px - 22, PY - CH / 2); g.lineTo(px - 50, PY - CH / 2 - 140); g.lineTo(px + 50, PY - CH / 2 - 140); g.lineTo(px + 22, PY - CH / 2); g.fill(); }
      car(px, PY, ['#ffb547', '#c97a12'], state === 'play' ? tilt : 0, true, 0);
      for (const p of parts) { g.globalAlpha = Math.max(0, p.life / p.max); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 20px system-ui,sans-serif';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.5); g.fillStyle = p.col; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 4; g.fillText(p.txt, p.x, p.y); }
      g.globalAlpha = 1; g.shadowBlur = 0;
      // HUD
      if (state !== 'idle') {
        g.fillStyle = 'rgba(10,12,30,.6)'; U.roundRect(g, W / 2 - 60, 10, 120, 40, 14); g.fill();
        g.fillStyle = '#fff'; g.font = '800 24px system-ui,sans-serif'; g.fillText(score(), W / 2, 31);
        g.font = '600 12px system-ui,sans-serif'; g.fillStyle = '#c9cde6'; g.textAlign = 'left'; g.fillText((dist / 1000).toFixed(1) + ' km', 10, 20);
      }
      g.restore();
    }

    let sx = null, sy = 0, moved = false;
    ctx.on(cv.canvas, 'pointerdown', e => { e.preventDefault(); sx = e.clientX; sy = e.clientY; moved = false; });
    ctx.on(cv.canvas, 'pointermove', e => {
      if (sx == null || state !== 'play') return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(e.clientY - sy)) { move(dx > 0 ? 1 : -1); sx = e.clientX; moved = true; }
    });
    ctx.on(cv.canvas, 'pointerup', e => {
      if (sx == null) return; sx = null;
      if (moved || state !== 'play') return;
      const p = U.pos(cv.canvas, e, W, H); move(p.x < W / 2 ? -1 : 1);
    });
    ctx.on(window, 'keydown', e => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) e.preventDefault();
      if (e.repeat) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') move(-1);
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') move(1);
      else if (e.key === ' ' || e.key === 'p' || e.key === 'P') { if (state === 'play' || state === 'pause') togglePause(); else if (e.key === ' ') begin(); }
      else if (e.key === 'Enter' && (state === 'idle' || state === 'over')) begin();
    });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

    board();
    OV(wrap, { icon: 'gi:race-car|#ff6b6b', title: 'Poyga', text: 'Yo\'lak almashtirib mashinalarni chetlab o\'ting. ← → yoki ekranni bosing.', big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: () => begin() });
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => { t += dt; if (state === 'play') update(dt); if (state !== 'pause') anim(dt); draw(); });
  },
});
