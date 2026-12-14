GAMES.register({
  n: 14,
  id: 'snakes-ladders',
  name: 'Ilon va narvon',
  cat: 'stol',
  icon: 'gi:ladder',
  players: '2–4 kishi',
  desc: 'Zar tashlang, narvonlardan chiqing, ilonlardan qoching!',
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><pattern id="snakes-ladders-p" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#fff0cf"/><rect width="20" height="20" fill="#d6ecff"/><rect x="20" y="20" width="20" height="20" fill="#ffd9e4"/><rect x="20" width="20" height="20" fill="#dff3e4"/></pattern><linearGradient id="snakes-ladders-sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b0e1a" stop-opacity="0"/><stop offset="1" stop-color="#0b0e1a" stop-opacity=".55"/></linearGradient><linearGradient id="snakes-ladders-sn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7be08a"/><stop offset="1" stop-color="#2c7d39"/></linearGradient><radialGradient id="snakes-ladders-pw" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#ff6b6b"/><stop offset="1" stop-color="#a8222b"/></radialGradient></defs><rect width="320" height="200" fill="url(#snakes-ladders-p)"/><g stroke="#5a3c1e" stroke-opacity=".12"><path d="M0 20H320M0 40H320M0 60H320M0 80H320M0 100H320M0 120H320M0 140H320M0 160H320M0 180H320"/><path d="M20 0V200M40 0V200M60 0V200M80 0V200M100 0V200M120 0V200M140 0V200M160 0V200M180 0V200M200 0V200M220 0V200M240 0V200M260 0V200M280 0V200M300 0V200"/></g><g stroke-linecap="round"><path d="M44 196L132 10M76 206L164 20" stroke="#000" stroke-opacity=".25" stroke-width="9" transform="translate(5 6)"/><g stroke="#7a4a1c" stroke-width="5"><path d="M58 170L76 178M70 144L88 152M82 118L100 126M94 92L112 100M106 66L124 74M118 40L136 48"/></g><path d="M44 196L132 10M76 210L164 24" stroke="#6b3e14" stroke-width="8"/><path d="M43 194L131 8M75 208L163 22" stroke="#e8b46e" stroke-width="3"/></g><path d="M262 40C220 50 300 90 250 110S200 150 240 170 290 196 268 214" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="20" stroke-linecap="round" transform="translate(5 6)"/><path d="M262 40C220 50 300 90 250 110S200 150 240 170 290 196 268 214" fill="none" stroke="#1f6a2c" stroke-width="20" stroke-linecap="round"/><path d="M262 40C220 50 300 90 250 110S200 150 240 170 290 196 268 214" fill="none" stroke="url(#snakes-ladders-sn)" stroke-width="14" stroke-linecap="round"/><path d="M262 40C220 50 300 90 250 110S200 150 240 170 290 196 268 214" fill="none" stroke="#f4e04d" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/><g transform="translate(262 36) rotate(-30)"><path d="M-2-16l-6-8m6 8l6-8" stroke="#d3203a" stroke-width="2"/><path d="M0-10v-8" stroke="#d3203a" stroke-width="2"/><ellipse cx="0" cy="2" rx="15" ry="13" fill="#2c7d39"/><ellipse cx="0" cy="0" rx="13" ry="11" fill="#5fcf70"/><circle cx="-5" cy="-3" r="3.5" fill="#fff"/><circle cx="5" cy="-3" r="3.5" fill="#fff"/><circle cx="-4.5" cy="-4" r="1.8" fill="#111"/><circle cx="5.5" cy="-4" r="1.8" fill="#111"/></g><g transform="translate(190 122)"><ellipse cx="0" cy="18" rx="15" ry="5" fill="#000" opacity=".35"/><path d="M-12 16Q-4 4-5-4H5Q4 4 12 16Z" fill="#c43038"/><ellipse cx="0" cy="16" rx="12" ry="4.5" fill="#a8222b"/><circle cy="-10" r="9" fill="url(#snakes-ladders-pw)"/></g><rect width="320" height="200" fill="url(#snakes-ladders-sh)"/></svg>',
  rules: '10×10 taxta: kataklar 1 dan 100 gacha ilonsimon tartibda (pastdan yuqoriga, navbat bilan chapdan o\'ngga va o\'ngdan chapga) raqamlangan.\nHamma toshlar taxta ostidagi «Start» joyidan boshlaydi. Navbat bilan zar tashlab, toshingizni shuncha katak oldinga surasiz.\nNarvon pastiga tushsangiz — tepasiga chiqasiz. Ilon boshiga tushsangiz — dumigacha sirpanib tushasiz.\n100-katakka aniq son bilan yetish kerak: zar ko\'p chiqsa, tosh joyida qoladi.\n100-katakka (marra bayrog\'i) birinchi yetgan yutadi.\nBoshqaruv: «Zar tashlash» tugmasi, zar yoki taxtani bosing (Probel ham ishlaydi).\nRejimlar: 2–4 o\'yinchi; «Kompyuter» — siz qizil, qolganlar kompyuter; «Hamma odam» — hamma o\'yinchilar odam, bitta qurilmada navbat bilan.',
  start(root, ctx) {
    const S = 52, W = S * 10, H = W + 50;
    const JUMPS = { 2: 23, 7: 29, 15: 34, 21: 42, 28: 76, 39: 59, 51: 67, 63: 81, 71: 92, 78: 98, // ladders
      17: 4, 31: 9, 47: 26, 54: 33, 62: 18, 69: 50, 86: 45, 89: 68, 95: 74, 99: 61 }; // snakes
    const COLORS = ['#ff5a5a', '#4da3ff', '#ffc93c', '#38c172'];
    const DARK = ['#a8222b', '#2160b0', '#b98208', '#1d7c45'];
    const PC = ['p4', 'p3', 'p1', 'p2'];
    const NAMES = ['Qizil', 'Ko\'k', 'Sariq', 'Yashil'];
    let pos, n = 2, mode = 'ai', human, turn, over, busy, anim = null, disp, pulse = 0, lastJump = null, gid = 0, rolls = 0, ups = 0, downs = 0;
    const later = (fn, ms) => { const my = gid; ctx.after(() => { if (my === gid) fn(); }, ms); };

    root.append(U.el('style', { html: `
      .g-snl{display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}
      .g-snl .score.p4{--pc:${COLORS[0]}}.g-snl .score.p3{--pc:${COLORS[1]}}.g-snl .score.p1{--pc:${COLORS[2]}}.g-snl .score.p2{--pc:${COLORS[3]}}
      .g-snl .dicebar{display:flex;align-items:center;gap:14px;padding:8px 14px;border-radius:18px;background:var(--panel);border:1px solid var(--line);box-shadow:var(--sh-1);transition:border-color .2s,box-shadow .2s}
      .g-snl .dicebar .die{--d:54px}
      .g-snl .dicebar .who{display:flex;align-items:center;gap:8px;font-weight:700;font-size:14px;min-width:90px}
      .g-snl .dicebar .who i{width:14px;height:14px;border-radius:50%}
      .g-snl .boardwrap{padding:clamp(5px,1.6vw,10px);border-radius:18px;background:linear-gradient(145deg,#8a5a2b,#5b3814);box-shadow:var(--sh-2),inset 0 2px 0 rgba(255,220,170,.35),inset 0 -3px 0 rgba(0,0,0,.35);max-width:100%}
      .g-snl canvas{border-radius:10px!important;border:0!important;cursor:pointer}
      .g-snl .log{max-height:110px}
      @media (max-width:640px){.g-snl .score{min-width:0;padding:6px 10px}.g-snl .score b{font-size:20px}.g-snl .dicebar{gap:10px;padding:6px 10px}.g-snl .dicebar .die{--d:46px}.g-snl .dicebar .who{min-width:0}}
    ` }));
    const gw = U.el('div', { class: 'g-snl' }); root.append(gw);
    const cntSeg = U.seg([[2, [U.icon('gi:pawn'), ' 2']], [3, [U.icon('gi:pawn'), ' 3']], [4, [U.icon('gi:pawn'), ' 4']]], 2, v => { n = v; reset(); });
    const modeSeg = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Hamma odam']]], 'ai', v => { mode = v; reset(); });
    const sb = U.scoreboard();
    const lbl = (t, ic) => { const f = document.createDocumentFragment(); f.append(t + ' ', U.icon(ic)); return f; };
    const die = U.dieEl(6, { onclick: () => humanRoll() });
    const whoEl = U.el('div', { class: 'who' });
    const rollBtn = U.el('button', { class: 'btn primary', onclick: () => humanRoll() }, [U.icon('gi:rolling-dices'), ' Zar tashlash']);
    const dicebar = U.el('div', { class: 'dicebar' }, [whoEl, die, rollBtn]);
    gw.append(U.el('div', { class: 'toolbar' }, [cntSeg, modeSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, dicebar);
    const bw = U.el('div', { class: 'boardwrap' }); gw.append(bw);
    const { canvas, ctx: g } = U.canvas(bw, W, H);
    const log = U.el('div', { class: 'log' }); gw.append(log);
    const addLog = (t, col, ic) => { log.prepend(U.el('div', { html: (col != null ? `<b style="color:${COLORS[col]}">●</b> ` : '') + (ic ? U.iconSVG(ic, { color: ic === 'gi:snake' ? '#ff8a7a' : ic === 'gi:ladder' ? '#e0ad66' : 'currentColor' }) + ' ' : '') + t })); while (log.children.length > 30) log.lastChild.remove(); };

    function xy(sq) {
      const rb = Math.floor((sq - 1) / 10), i = (sq - 1) % 10, col = rb % 2 === 0 ? i : 9 - i;
      return [col * S + S / 2, (9 - rb) * S + S / 2];
    }
    const tokXY = (sq, k) => {
      if (sq === 0) return [70 + k * 40, W + 25];
      const [x, y] = xy(sq), o = [[-10, -8], [10, -8], [-10, 10], [10, 10]][k]; return [x + o[0], y + o[1]];
    };

    // ---------- static board (pre-rendered) ----------
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const bg = document.createElement('canvas'); bg.width = W * dpr; bg.height = H * dpr;
    const bctx = bg.getContext('2d'); bctx.scale(dpr, dpr);
    const TINTS = [['#fff3d6', '#ffe2a6'], ['#e3f6ea', '#c3ebd1'], ['#e6efff', '#c9dcff'], ['#ffe4ec', '#ffc9d8'], ['#efe6ff', '#dccbff']];
    function renderBoard(b) {
      for (let sq = 1; sq <= 100; sq++) {
        const [x, y] = xy(sq), rb = Math.floor((sq - 1) / 10), i = (sq - 1) % 10;
        const t = TINTS[(rb + Math.floor(i / 2)) % TINTS.length][(rb + i) % 2];
        const gr = b.createLinearGradient(x - S / 2, y - S / 2, x + S / 2, y + S / 2); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.15, t); gr.addColorStop(1, t);
        b.fillStyle = gr; b.fillRect(x - S / 2, y - S / 2, S, S);
        b.strokeStyle = 'rgba(90,60,20,.12)'; b.lineWidth = 1; b.strokeRect(x - S / 2 + .5, y - S / 2 + .5, S - 1, S - 1);
      }
      // start/finish
      const [fx, fy] = xy(100);
      const fg = b.createRadialGradient(fx, fy, 2, fx, fy, S * .7); fg.addColorStop(0, '#ffe08a'); fg.addColorStop(1, '#ffb547');
      b.fillStyle = fg; b.fillRect(fx - S / 2, fy - S / 2, S, S);
      if (flagImg.complete) b.drawImage(flagImg, fx - 15, fy - 13, 30, 30);
      for (const [a, c] of Object.entries(JUMPS)) if (c > a) ladder(b, ...xy(+a), ...xy(c));
      for (const [a, c] of Object.entries(JUMPS)) if (c < a) snake(b, ...xy(+a), ...xy(c), +a);
      for (let sq = 1; sq < 100; sq++) { const [x, y] = xy(sq); b.font = '700 11px system-ui,sans-serif'; const tw = b.measureText(sq).width; b.fillStyle = 'rgba(255,252,244,.82)'; U.roundRect(b, x - S / 2 + 2, y - S / 2 + 2, tw + 6, 14, 5); b.fill(); b.fillStyle = 'rgba(70,50,30,.8)'; b.textAlign = 'left'; b.textBaseline = 'top'; b.fillText(sq, x - S / 2 + 5, y - S / 2 + 3.5); }
      const tg = b.createLinearGradient(0, W, 0, H); tg.addColorStop(0, '#6b4320'); tg.addColorStop(1, '#4c2e12');
      b.fillStyle = tg; b.fillRect(0, W, W, H - W);
      b.fillStyle = 'rgba(0,0,0,.25)'; b.fillRect(0, W, W, 3);
      b.fillStyle = '#f0d3a6'; b.font = '800 14px system-ui'; b.textAlign = 'left'; b.textBaseline = 'middle'; b.fillText('START', 12, W + 25);
      b.textAlign = 'right'; b.font = '600 12px system-ui'; b.fillStyle = 'rgba(240,211,166,.7)'; b.fillText('1 → 100', W - 34, W + 25); if (flagImg2.complete) b.drawImage(flagImg2, W - 30, W + 15, 20, 20);
    }
    function ladder(b, x1, y1, x2, y2) {
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy * 9, ny = ux * 9;
      x1 -= ux * 10; y1 -= uy * 10; x2 += ux * 10; y2 += uy * 10;
      const L2 = L + 20;
      b.lineCap = 'round';
      // shadow
      b.strokeStyle = 'rgba(0,0,0,.22)'; b.lineWidth = 6;
      for (const s of [1, -1]) { b.beginPath(); b.moveTo(x1 + nx * s + 3, y1 + ny * s + 4); b.lineTo(x2 + nx * s + 3, y2 + ny * s + 4); b.stroke(); }
      // rungs
      for (let d = 14; d < L2 - 8; d += 15) {
        const t = d / L2, cx = x1 + (x2 - x1) * t, cy = y1 + (y2 - y1) * t;
        b.strokeStyle = '#7a4a1c'; b.lineWidth = 4.5; b.beginPath(); b.moveTo(cx + nx, cy + ny); b.lineTo(cx - nx, cy - ny); b.stroke();
        b.strokeStyle = '#d9a45c'; b.lineWidth = 2; b.beginPath(); b.moveTo(cx + nx, cy + ny - 1); b.lineTo(cx - nx, cy - ny - 1); b.stroke();
      }
      // rails
      for (const s of [1, -1]) {
        b.strokeStyle = '#6b3e14'; b.lineWidth = 6; b.beginPath(); b.moveTo(x1 + nx * s, y1 + ny * s); b.lineTo(x2 + nx * s, y2 + ny * s); b.stroke();
        b.strokeStyle = '#e0ad66'; b.lineWidth = 2.5; b.beginPath(); b.moveTo(x1 + nx * s - .8, y1 + ny * s - .8); b.lineTo(x2 + nx * s - .8, y2 + ny * s - .8); b.stroke();
      }
    }
    function snake(b, x1, y1, x2, y2, seed) {
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
      const pal = [['#4cc35e', '#2c7d39', '#f4e04d'], ['#e05c9a', '#8f2a5e', '#ffd0e4'], ['#9b6cff', '#5a37a8', '#f2d3ff'], ['#f08a3c', '#a24f12', '#ffe0a8'], ['#29b6c6', '#146d78', '#d8fbff']][seed % 5];
      const waves = Math.max(1.5, Math.round(L / 60)) + .5, amp = Math.min(16, 6 + L / 30);
      const pts = [];
      for (let i = 0; i <= 60; i++) { const t = i / 60, w = Math.sin(t * Math.PI * waves) * amp * (1 - t * .4); pts.push([x1 + dx * t + nx * w, y1 + dy * t + ny * w, t]); }
      b.lineCap = 'round'; b.lineJoin = 'round';
      const pass = (col, wf, ox = 0, oy = 0) => { for (let i = 1; i < pts.length; i++) { b.strokeStyle = col; b.lineWidth = wf(pts[i][2]); b.beginPath(); b.moveTo(pts[i - 1][0] + ox, pts[i - 1][1] + oy); b.lineTo(pts[i][0] + ox, pts[i][1] + oy); b.stroke(); } };
      pass('rgba(0,0,0,.25)', t => 13 - t * 9, 3, 4);
      pass(pal[1], t => 13 - t * 9);
      pass(pal[0], t => 9.5 - t * 7);
      // pattern spots
      for (let i = 4; i < pts.length - 3; i += 5) { b.fillStyle = pal[2]; b.globalAlpha = .85; b.beginPath(); b.arc(pts[i][0], pts[i][1], 2.6 - pts[i][2] * 1.4, 0, 7); b.fill(); b.globalAlpha = 1; }
      // head
      const hx = x1, hy = y1, ang = Math.atan2(pts[0][1] - pts[3][1], pts[0][0] - pts[3][0]);
      b.save(); b.translate(hx, hy); b.rotate(ang);
      b.strokeStyle = '#d3203a'; b.lineWidth = 1.6; b.beginPath(); b.moveTo(10, 0); b.lineTo(17, 0); b.moveTo(17, 0); b.lineTo(20, -3); b.moveTo(17, 0); b.lineTo(20, 3); b.stroke();
      b.fillStyle = 'rgba(0,0,0,.25)'; b.beginPath(); b.ellipse(3, 4, 12, 9, 0, 0, 7); b.fill();
      b.fillStyle = pal[1]; b.beginPath(); b.ellipse(0, 0, 12.5, 9.5, 0, 0, 7); b.fill();
      b.fillStyle = pal[0]; b.beginPath(); b.ellipse(-.5, -.5, 11, 8, 0, 0, 7); b.fill();
      for (const s of [-1, 1]) { b.fillStyle = '#fff'; b.beginPath(); b.arc(4, s * 4.2, 3, 0, 7); b.fill(); b.fillStyle = '#111'; b.beginPath(); b.arc(5, s * 4.2, 1.6, 0, 7); b.fill(); }
      b.restore();
    }
    const flagImg = U.iconImage('gi:checkered-flag', '#2b1a08'), flagImg2 = U.iconImage('gi:checkered-flag', '#f0d3a6');
    renderBoard(bctx);
    for (const im of [flagImg, flagImg2]) if (!im.complete) im.addEventListener('load', () => { bctx.clearRect(0, 0, W, H); renderBoard(bctx); });

    function reset() {
      gid++; rolls = ups = downs = 0;
      human = mode === 'pvp' ? [0, 1, 2, 3] : [0];
      pos = Array(n).fill(0); disp = pos.map((p, k) => tokXY(0, k));
      turn = 0; over = false; busy = false; anim = null; lastJump = null;
      U.setDie(die, 6); die.className = 'die';
      log.innerHTML = ''; addLog('O\'yin boshlandi — ' + n + ' o\'yinchi.', null, 'lu:flag');
      upd(); maybeAI();
    }
    const isHuman = k => human.includes(k);
    const who = k => mode === 'ai' ? (k === 0 ? 'Siz' : NAMES[k] + ' (komp.)') : NAMES[k];
    function upd() {
      const can = !over && !busy && isHuman(turn);
      rollBtn.disabled = !can; rollBtn.style.opacity = can ? '1' : '.5';
      dicebar.style.borderColor = COLORS[turn]; dicebar.style.boxShadow = `0 0 0 3px ${COLORS[turn]}33,var(--sh-1)`;
      whoEl.innerHTML = ''; whoEl.append(U.el('i', { style: `background:${COLORS[turn]}` }), mode === 'ai' && turn === 0 ? 'Siz' : NAMES[turn]);
      sb.set(Array.from({ length: n }, (_, k) => ({ label: mode === 'ai' ? (k === 0 ? 'Siz' : lbl(NAMES[k], 'lu:cpu')) : NAMES[k], value: pos[k] || '—', cls: PC[k], active: !over && k === turn })));
      if (over) return;
      ctx.status(mode === 'ai' && turn === 0 ? (busy ? 'Siz yuryapsiz…' : 'Sizning navbatingiz — zar tashlang') : isHuman(turn) ? 'Navbat: ' + NAMES[turn] + (busy ? '' : ' — zar tashlang') : 'Kompyuter (' + NAMES[turn].toLowerCase() + ') yurmoqda…');
    }
    function humanRoll() { if (over || busy || !isHuman(turn)) return; roll(); }
    function roll() {
      busy = true; upd(); ctx.sound('roll');
      die.classList.remove('roll'); void die.offsetWidth; die.classList.add('roll');
      let flick = 0;
      const spin = () => {
        U.setDie(die, U.randInt(1, 6));
        if (++flick < 6) { later(spin, 65); return; }
        const d = U.randInt(1, 6); U.setDie(die, d);
        const k = turn, from = pos[k];
        if (k === 0) rolls++;
        if (from + d > 100) { addLog(`${who(k)}: ${d} — 100 dan oshib ketadi, joyida qoladi`, k, 'lu:ban'); later(() => next(), 700); return; }
        const pts = []; for (let s = from + 1; s <= from + d; s++) pts.push({ p: tokXY(s, k), dur: 0.17, sq: s });
        let to = from + d, line = `${who(k)}: ${d} → ${to}`, kind = null;
        if (JUMPS[to]) {
          const t2 = JUMPS[to]; kind = t2 > to ? 'up' : 'down';
          if (k === 0) { if (kind === 'up') ups++; else downs++; }
          line += kind === 'up' ? ` — narvon! ${to} → ${t2}` : ` — ilon! ${to} → ${t2}`;
          pts.push({ p: tokXY(t2, k), dur: 0.75, pause: 0.2, jump: kind }); lastJump = { from: to, to: t2 };
        }
        addLog(line, k, kind === 'up' ? 'gi:ladder' : kind === 'down' ? 'gi:snake' : 'gi:perspective-dice-six-faces-random');
        pos[k] = JUMPS[to] || to; to = pos[k];
        anim = { k, pts, i: 0, t: 0, from: disp[k].slice(), done: () => {
          upd();
          if (to === 100) {
            over = true; busy = false; upd();
            if (mode === 'ai') k === 0 ? ctx.win(`Siz yutdingiz! ${rolls} ta zarda 100-katakka yetdingiz (narvon: ${ups}, ilon: ${downs})`) : ctx.lose('Yutqazdingiz — ' + NAMES[k] + ` birinchi yetdi. Siz ${pos[0]}-katakdasiz`);
            else ctx.win(NAMES[k] + ' yutdi!');
            return;
          }
          next();
        } };
      };
      spin();
    }
    function next() { turn = (turn + 1) % n; busy = false; upd(); maybeAI(); }
    function maybeAI() { if (!over && !isHuman(turn)) { busy = true; upd(); later(() => roll(), 750); } }
    ctx.on(canvas, 'pointerdown', e => { e.preventDefault(); humanRoll(); });
    ctx.on(window, 'keydown', e => { if (e.code === 'Space' && !(e.target.closest && e.target.closest('input,textarea'))) { e.preventDefault(); humanRoll(); } });

    ctx.loop(dt => {
      pulse += dt;
      if (anim) {
        const a = anim, seg = a.pts[a.i];
        a.t += dt;
        if (!(seg.pause && a.t < seg.pause)) {
          const t = Math.min(1, (a.t - (seg.pause || 0)) / seg.dur);
          const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          disp[a.k] = [a.from[0] + (seg.p[0] - a.from[0]) * e, a.from[1] + (seg.p[1] - a.from[1]) * e - (seg.jump ? 0 : Math.sin(t * Math.PI) * 12)];
          if (t >= 1) {
            if (seg.jump) ctx.sound(seg.jump === 'up' ? 'coin' : 'capture'); else ctx.sound('tick');
            a.from = seg.p.slice(); a.i++; a.t = 0;
            if (a.i < a.pts.length && a.pts[a.i].jump) ctx.sound(a.pts[a.i].jump === 'up' ? 'pop' : 'error');
            if (a.i >= a.pts.length) { anim = null; disp[a.k] = seg.p.slice(); a.done(); }
          }
        }
      }
      draw();
    });
    function pawn(x, y, k, active) {
      g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(x + 2, y + 9, 11, 4.5, 0, 0, 7); g.fill();
      if (active) { g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2.5; g.beginPath(); g.ellipse(x, y + 8, 14 + Math.sin(pulse * 6) * 2, 6 + Math.sin(pulse * 6), 0, 0, 7); g.stroke(); }
      const bg2 = g.createLinearGradient(x - 10, 0, x + 10, 0); bg2.addColorStop(0, DARK[k]); bg2.addColorStop(.4, COLORS[k]); bg2.addColorStop(1, DARK[k]);
      g.fillStyle = bg2; g.beginPath(); g.ellipse(x, y + 7, 10, 4.5, 0, 0, 7); g.fill();
      g.beginPath(); g.moveTo(x - 9, y + 7); g.quadraticCurveTo(x - 3, y - 1, x - 4, y - 6); g.lineTo(x + 4, y - 6); g.quadraticCurveTo(x + 3, y - 1, x + 9, y + 7); g.closePath(); g.fill();
      const hg = g.createRadialGradient(x - 2.5, y - 12, 1, x, y - 9, 8); hg.addColorStop(0, '#fff'); hg.addColorStop(.35, COLORS[k]); hg.addColorStop(1, DARK[k]);
      g.fillStyle = hg; g.beginPath(); g.arc(x, y - 10, 6.5, 0, 7); g.fill();
      g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 1; g.stroke();
    }
    function draw() {
      g.drawImage(bg, 0, 0, W, H);
      const order = Array.from({ length: n }, (_, k) => k).sort((a, b) => disp[a][1] - disp[b][1]);
      for (const k of order) pawn(disp[k][0], disp[k][1], k, k === turn && !over && !anim);
    }
    reset();
  },
});
