GAMES.register({
  n: 61,
  id: 'snake',
  name: 'Ilon',
  cat: 'arkada',
  icon: 'gi:snake',
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="snake-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d4a4a"/><stop offset=".6" stop-color="#14304a"/><stop offset="1" stop-color="#171b40"/></linearGradient><pattern id="snake-grid" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#5ad1a6" opacity=".08"/><rect x="10" y="10" width="10" height="10" fill="#5ad1a6" opacity=".08"/></pattern><linearGradient id="snake-body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1e7a5c"/><stop offset=".7" stop-color="#3fc08f"/><stop offset="1" stop-color="#7beac0"/></linearGradient><radialGradient id="snake-head" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#b6f7dc"/><stop offset="1" stop-color="#2fa37b"/></radialGradient><radialGradient id="snake-apple" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffc2c2"/><stop offset=".45" stop-color="#ff5a5a"/><stop offset="1" stop-color="#9a1c26"/></radialGradient><radialGradient id="snake-glow"><stop offset="0" stop-color="#ff6b6b" stop-opacity=".55"/><stop offset="1" stop-color="#ff6b6b" stop-opacity="0"/></radialGradient><filter id="snake-f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter></defs><rect width="320" height="200" fill="url(#snake-bg)"/><rect width="320" height="200" fill="url(#snake-grid)"/><path d="M20 172 C70 172 60 120 110 120 S150 170 190 150 S200 80 218 72" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="24" stroke-linecap="round" transform="translate(4 6)"/><path d="M20 172 C70 172 60 120 110 120 S150 170 190 150 S200 80 218 72" fill="none" stroke="#5ad1a6" stroke-opacity=".5" stroke-width="26" stroke-linecap="round" filter="url(#snake-f)"/><path d="M20 172 C70 172 60 120 110 120 S150 170 190 150 S200 80 218 72" fill="none" stroke="url(#snake-body)" stroke-width="22" stroke-linecap="round"/><path d="M20 172 C70 172 60 120 110 120 S150 170 190 150 S200 80 218 72" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round" transform="translate(-2 -3)"/><circle cx="222" cy="66" r="17" fill="url(#snake-head)"/><circle cx="216" cy="58" r="5.5" fill="#fff"/><circle cx="231" cy="63" r="5.5" fill="#fff"/><circle cx="218" cy="57" r="2.8" fill="#111"/><circle cx="233" cy="62" r="2.8" fill="#111"/><path d="M236 72 l10 3 l4 -3 m-4 3 l4 4" stroke="#ff6b9a" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="270" cy="88" r="34" fill="url(#snake-glow)"/><ellipse cx="270" cy="108" rx="14" ry="4" fill="#000" opacity=".3"/><circle cx="270" cy="90" r="15" fill="url(#snake-apple)"/><path d="M270 76 l2 -9" stroke="#6b4226" stroke-width="3" stroke-linecap="round"/><ellipse cx="279" cy="70" rx="7" ry="3.4" fill="#5ad1a6" transform="rotate(-25 279 70)"/><ellipse cx="264" cy="84" rx="4" ry="2.6" fill="#fff" opacity=".55" transform="rotate(-35 264 84)"/><g fill="#ffd166"><circle cx="150" cy="50" r="2.5"/><circle cx="290" cy="150" r="2"/><circle cx="60" cy="70" r="1.6" opacity=".7"/></g><path d="M86 40 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z" fill="#ffd166" opacity=".9"/></svg>',
  players: '1 kishi',
  desc: "Ilonni boshqarib, olmalarni yeng va uzayib boring.",
  rules: "Ilon to'xtovsiz harakatlanadi — uni olma tomon yo'naltiring.\nHar bir olma +1 ochko beradi, ilon uzayadi va biroz tezlashadi.\nOltin olma (yulduzchali) vaqti-vaqti bilan paydo bo'ladi va +5 ochko beradi — u tez yo'qoladi!\nDevorga yoki o'z dumingizga urilsangiz o'yin tugaydi.\nKlaviatura: strelkalar yoki WASD; Space yoki P — pauza.\nTelefon: maydonda barmoq bilan suring (swipe) yoki pastdagi tugmalarni bosing.\nSichqoncha: pastdagi tugmalar; «Pauza» tugmasi — to'xtatish.",
  start(root, ctx) {
    // ---- icon helpers (no emoji): overlay with icon node, labelled buttons/scoreboard
    const OV = (p, o) => { const ic = o.icon; const ov = U.overlay(p, Object.assign({}, o, { icon: null })); if (ic) { const [n, c] = ic.split('|'); ov.prepend(U.el('div', { style: `line-height:0;filter:drop-shadow(0 0 16px ${c}99);animation:pop .35s var(--ease) both` }, [U.icon(n, { size: 60, color: c })])); } return ov; };
    const setBtn = (b, n, txt) => b.replaceChildren(U.icon(n), ' ' + txt);
    const L = (n, txt) => U.el('span', { style: 'display:inline-flex;align-items:center;gap:4px' }, [U.icon(n), txt]);
    const N = 20, CS = 24, W = N * CS, H = N * CS;
    const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
    let state = 'idle', snake, prev, dir, queue, food, gold, score, stepT, interval, best = U.best('snake'), recordBeaten, eaten;
    let parts = [], pops = [], shake = 0, t = 0, flash = 0, gen = 0, golds = 0, playT = 0;

    // ---- UI: toolbar → scoreboard → canvas → dpad
    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const newBtn = U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); begin(true); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']);
    const sb = U.scoreboard();
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, newBtn]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    const btn = (t, d) => U.el('button', { class: d, 'aria-label': d, onpointerdown: e => { e.preventDefault(); turn(d); } }, t);
    const touch = navigator.maxTouchPoints > 0 || matchMedia('(pointer:coarse)').matches;
    if (touch) root.append(U.el('div', { class: 'dpad' }, [btn(U.icon('lu:chevron-up', { size: 26 }), 'up'), btn(U.icon('lu:chevron-left', { size: 26 }), 'left'), btn(U.icon('lu:chevron-down', { size: 26 }), 'down'), btn(U.icon('lu:chevron-right', { size: 26 }), 'right')]));

    function board() {
      sb.set([
        { label: L('lu:star', 'Ochko'), value: score, cls: 'p2', active: state === 'play' },
        { label: L('lu:ruler', 'Uzunlik'), value: snake.length },
        { label: L('lu:trophy', 'Rekord'), value: best ?? '—', cls: 'p1' },
      ]);
    }
    function reset() {
      snake = [[10, 10], [9, 10], [8, 10]]; prev = snake.map(s => s.slice()); dir = 'right'; queue = [];
      gen++; score = 0; eaten = 0; golds = 0; playT = 0; stepT = 0; interval = 0.14; gold = null; parts = []; pops = []; recordBeaten = false;
      placeFood(); board();
    }
    function free() { let p; do { p = [U.rand(N), U.rand(N)]; } while (snake.some(s => s[0] === p[0] && s[1] === p[1]) || (food && p[0] === food[0] && p[1] === food[1]) || (gold && p[0] === gold.x && p[1] === gold.y)); return p; }
    function placeFood() { food = null; food = free(); }

    function startOverlay() {
      OV(wrap, { icon: 'gi:snake|#5ad1a6', title: 'Ilon', text: 'Olmalarni yeng, devor va dumingizga urilmang. Strelkalar, WASD yoki swipe.', big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: () => begin() });
    }
    function begin(force) {
      reset(); state = 'play'; wrap.querySelectorAll('.overlay').forEach(o => o.remove());
      setBtn(pauseBtn, 'lu:pause', 'Pauza'); ctx.status('Olma tomon yuring!'); ctx.sound('click'); board();
    }
    function togglePause() {
      if (state === 'play') {
        state = 'pause'; setBtn(pauseBtn, 'lu:play', 'Davom');
        OV(wrap, { icon: 'lu:pause|#6ea8ff', title: 'Pauza', text: 'Davom etish uchun tugmani yoki Space ni bosing.', button: 'Davom etish', onClick: () => togglePause() });
        board();
      } else if (state === 'pause') {
        state = 'play'; setBtn(pauseBtn, 'lu:pause', 'Pauza'); wrap.querySelectorAll('.overlay').forEach(o => o.remove()); board();
      }
    }
    function turn(d) {
      if (state === 'pause') togglePause();
      if (state !== 'play') return;
      const last = queue.length ? queue[queue.length - 1] : dir;
      const a = DIRS[last], b = DIRS[d];
      if ((a[0] + b[0] === 0 && a[1] + b[1] === 0) || d === last) return;
      if (queue.length < 3) queue.push(d);
    }
    const cx = p => p * CS + CS / 2;
    function burst(x, y, col, n = 14, sp = 160) {
      for (let i = 0; i < n && parts.length < 160; i++) { const a = Math.random() * 6.28, v = sp * (.3 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .5 + Math.random() * .4, max: .9, c: col, r: 2 + Math.random() * 2.5 }); }
    }
    function pop(x, y, txt, col) { pops.push({ x, y, txt, col, life: 1 }); }
    function step() {
      if (queue.length) dir = queue.shift();
      const d = DIRS[dir], h = snake[0], nh = [h[0] + d[0], h[1] + d[1]];
      const eat = nh[0] === food[0] && nh[1] === food[1];
      const eatGold = gold && nh[0] === gold.x && nh[1] === gold.y;
      const body = eat || eatGold ? snake : snake.slice(0, -1);
      if (nh[0] < 0 || nh[1] < 0 || nh[0] >= N || nh[1] >= N || body.some(s => s[0] === nh[0] && s[1] === nh[1])) return die();
      prev = snake.map(s => s.slice());
      snake.unshift(nh);
      if (eat || eatGold) {
        const pts = eatGold ? 5 : 1; score += pts; eaten++; if (eatGold) golds++;
        interval = Math.max(0.06, interval * 0.97);
        burst(cx(nh[0]), cx(nh[1]), eatGold ? '#ffd166' : '#ff6b6b', eatGold ? 26 : 14);
        pop(cx(nh[0]), cx(nh[1]) - 8, '+' + pts, eatGold ? '#ffd166' : '#5ad1a6');
        ctx.sound(eatGold ? 'coin' : 'pop'); flash = .25;
        if (eatGold) gold = null; else placeFood();
        if (!gold && eaten % 5 === 0) { const p = free(); gold = { x: p[0], y: p[1], ttl: 6 }; }
        if (best != null && score > best && !recordBeaten) { recordBeaten = true; ctx.toast('Yangi rekord!'); }
        if (snake.length >= N * N - 2) return die(true);
        board();
      } else { snake.pop(); prev.length = snake.length; }
      while (prev.length < snake.length) prev.push(snake[snake.length - 1].slice());
    }
    function die(won) {
      state = 'over'; shake = 14; ctx.sound('capture');
      const h = snake[0]; burst(cx(h[0]), cx(h[1]), '#ffb547', 30, 240);
      for (let i = 0; i < snake.length; i += 2) burst(cx(snake[i][0]), cx(snake[i][1]), '#5ad1a6', 3, 90);
      const old = best; if (score > 0) best = U.best('snake', score); board();
      // a trophy only for a real record (the very first game just sets the record)
      const rec = old != null && score > old;
      const my = gen, stats = `Olma: ${eaten - golds} · oltin: ${golds} · uzunlik: ${snake.length} · vaqt: ${U.fmtTime(playT)}`;
      ctx.after(() => {
        if (my !== gen) return; // a new game was already started
        if (won) ctx.win('Ajoyib! Maydon to\'ldi! Ochko: ' + score);
        else if (rec) ctx.win('Yangi rekord: ' + score + '! ' + stats);
        else ctx.done('O\'yin tugadi. Ochko: ' + score + ' · ' + stats);
        OV(wrap, { icon: won || rec ? 'gi:trophy-cup|#ffd166' : 'gi:bright-explosion|#ff6b6b', title: won ? 'G\'alaba!' : rec ? 'Yangi rekord!' : 'O\'yin tugadi', big: score, text: stats + ' · Rekord: ' + (best ?? '—'), button: 'Qayta o\'ynash', onClick: () => begin() });
      }, 650);
    }

    // ---- drawing
    const bgc = document.createElement('canvas'); bgc.width = W; bgc.height = H;
    (() => { const b = bgc.getContext('2d');
      const gr = b.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#173a3f'); gr.addColorStop(.5, '#132b3a'); gr.addColorStop(1, '#141a3a'); b.fillStyle = gr; b.fillRect(0, 0, W, H);
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if ((x + y) % 2) { b.fillStyle = 'rgba(90,209,166,.07)'; b.fillRect(x * CS, y * CS, CS, CS); }
      b.strokeStyle = 'rgba(90,209,166,.35)'; b.lineWidth = 3; b.strokeRect(1.5, 1.5, W - 3, H - 3);
      const vg = b.createRadialGradient(W / 2, H / 2, W * .25, W / 2, H / 2, W * .75); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.3)'); b.fillStyle = vg; b.fillRect(0, 0, W, H);
    })();
    function apple(x, y, golden, ttl) {
      const bob = Math.sin(t * 5 + x) * 1.5, X = cx(x), Y = cx(y) + bob, r = CS * .36 * (golden ? 1 + Math.sin(t * 10) * .08 : 1);
      if (golden && ttl < 2 && Math.floor(t * 8) % 2) return;
      g.save();
      g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(X, cx(y) + CS * .38, r * .8, r * .25, 0, 0, 7); g.fill();
      g.shadowColor = golden ? '#ffd166' : '#ff6b6b'; g.shadowBlur = 16;
      const gr = g.createRadialGradient(X - r * .35, Y - r * .35, r * .1, X, Y, r);
      if (golden) { gr.addColorStop(0, '#fff6cf'); gr.addColorStop(.5, '#ffd166'); gr.addColorStop(1, '#c98a12'); }
      else { gr.addColorStop(0, '#ffb3b3'); gr.addColorStop(.45, '#ff5a5a'); gr.addColorStop(1, '#a3202a'); }
      g.fillStyle = gr; g.beginPath(); g.arc(X, Y, r, 0, 7); g.fill(); g.shadowBlur = 0;
      if (golden) { const si = U.iconImage('lu:star', '#ffffff'); if (si.complete) g.drawImage(si, X - 6, Y - 6, 12, 12); }
      else {
        g.strokeStyle = '#6b4226'; g.lineWidth = 2; g.beginPath(); g.moveTo(X, Y - r * .7); g.lineTo(X + 1, Y - r * 1.15); g.stroke();
        g.fillStyle = '#5ad1a6'; g.beginPath(); g.ellipse(X + 4, Y - r * 1.05, 4, 2, -.5, 0, 7); g.fill();
      }
      g.restore();
    }
    function draw(alpha) {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      g.drawImage(bgc, 0, 0, W, H);
      if (flash > 0) { g.fillStyle = `rgba(90,209,166,${flash * .25})`; g.fillRect(0, 0, W, H); }
      apple(food[0], food[1], false);
      if (gold) {
        apple(gold.x, gold.y, true, gold.ttl);
        g.strokeStyle = 'rgba(255,209,102,.5)'; g.lineWidth = 2; g.beginPath(); g.arc(cx(gold.x), cx(gold.y), CS * .62, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * gold.ttl / 6); g.stroke();
      }
      // interpolated snake positions
      const k = state === 'play' ? Math.min(1, alpha) : 1;
      const pts = snake.map((s, i) => { const p = prev[i] || s; return [ (p[0] + (s[0] - p[0]) * k) * CS + CS / 2, (p[1] + (s[1] - p[1]) * k) * CS + CS / 2 ]; });
      const n = pts.length;
      // body: shadow, then thick gradient stroke via circles + connecting segments
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = CS * .78; g.beginPath();
      pts.forEach((p, i) => i ? g.lineTo(p[0] + 2, p[1] + 3) : g.moveTo(p[0] + 2, p[1] + 3)); g.stroke();
      for (let i = n - 1; i >= 1; i--) {
        const f = i / n, w = CS * (.78 - f * .28);
        g.strokeStyle = `hsl(${158 - f * 20},${58 - f * 10}%,${50 - f * 16}%)`; g.lineWidth = w;
        g.beginPath(); g.moveTo(pts[i][0], pts[i][1]); g.lineTo(pts[i - 1][0], pts[i - 1][1]); g.stroke();
      }
      // scale pattern
      for (let i = 1; i < n; i += 2) { const f = i / n; g.fillStyle = `rgba(255,255,255,${.14 - f * .08})`; g.beginPath(); g.arc(pts[i][0] - 2, pts[i][1] - 2, CS * (.16 - f * .06), 0, 7); g.fill(); }
      // head
      const [hx, hy] = pts[0], d = DIRS[dir];
      g.save(); g.shadowColor = '#5ad1a6'; g.shadowBlur = 14;
      const hg = g.createRadialGradient(hx - 3, hy - 3, 2, hx, hy, CS * .5); hg.addColorStop(0, '#9ff0cf'); hg.addColorStop(1, '#2fa37b');
      g.fillStyle = hg; g.beginPath(); g.arc(hx, hy, CS * .46, 0, 7); g.fill(); g.restore();
      // tongue
      if (state === 'play' && Math.sin(t * 9) > .3) {
        g.strokeStyle = '#ff6b9a'; g.lineWidth = 2; const tx = hx + d[0] * CS * .45, ty = hy + d[1] * CS * .45;
        g.beginPath(); g.moveTo(tx, ty); g.lineTo(tx + d[0] * 7, ty + d[1] * 7); g.lineTo(tx + d[0] * 10 + d[1] * 3, ty + d[1] * 10 + d[0] * 3);
        g.moveTo(tx + d[0] * 7, ty + d[1] * 7); g.lineTo(tx + d[0] * 10 - d[1] * 3, ty + d[1] * 10 - d[0] * 3); g.stroke();
      }
      const dead = state === 'over';
      for (const sgn of [-1, 1]) {
        const ex = hx + d[0] * 3 + d[1] * 5.5 * sgn, ey = hy + d[1] * 3 + d[0] * 5.5 * sgn;
        g.fillStyle = '#fff'; g.beginPath(); g.arc(ex, ey, 4, 0, 7); g.fill();
        if (dead) { g.strokeStyle = '#1b1b1b'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(ex - 2.5, ey - 2.5); g.lineTo(ex + 2.5, ey + 2.5); g.moveTo(ex + 2.5, ey - 2.5); g.lineTo(ex - 2.5, ey + 2.5); g.stroke(); }
        else { g.fillStyle = '#111'; g.beginPath(); g.arc(ex + d[0] * 1.5, ey + d[1] * 1.5, 2.2, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(ex + d[0] * 1.5 - .8, ey + d[1] * 1.5 - .8, .8, 0, 7); g.fill(); }
      }
      // particles & popups
      for (const p of parts) { g.globalAlpha = Math.max(0, p.life / p.max); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 18px system-ui,sans-serif';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.5); g.fillStyle = p.col; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 4; g.fillText(p.txt, p.x, p.y); }
      g.globalAlpha = 1; g.shadowBlur = 0;
      g.restore();
    }

    // ---- input
    const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
    ctx.on(window, 'keydown', e => {
      if (KEYS[e.key]) { e.preventDefault(); if (state === 'idle') begin(); turn(KEYS[e.key]); }
      else if (e.key === ' ' || e.key === 'p' || e.key === 'P') { e.preventDefault(); if (state === 'play' || state === 'pause') togglePause(); else begin(); }
      else if (e.key === 'Enter' && (state === 'idle' || state === 'over')) { e.preventDefault(); begin(); }
    });
    let sx = 0, sy = 0, down = false;
    ctx.on(cv.canvas, 'pointerdown', e => { sx = e.clientX; sy = e.clientY; down = true; });
    ctx.on(cv.canvas, 'pointermove', e => {
      if (!down) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.hypot(dx, dy) > 22) { sx = e.clientX; sy = e.clientY; turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); }
    });
    ctx.on(window, 'pointerup', () => { down = false; });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });

    reset(); startOverlay();
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
    ctx.loop(dt => {
      t += dt;
      if (state === 'play') {
        playT += dt; stepT += dt; while (stepT >= interval && state === 'play') { stepT -= interval; step(); }
        if (gold && (gold.ttl -= dt) <= 0) { burst(cx(gold.x), cx(gold.y), '#ffd166', 8, 60); gold = null; }
      }
      if (state !== 'pause') {
        for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .92; p.vy *= .92; p.life -= dt; }
        parts = parts.filter(p => p.life > 0);
        for (const p of pops) { p.y -= 40 * dt; p.life -= dt; }
        pops = pops.filter(p => p.life > 0);
        shake = Math.max(0, shake - dt * 40); flash = Math.max(0, flash - dt);
      }
      draw(state === 'play' ? stepT / interval : 1);
    });
  },
});
