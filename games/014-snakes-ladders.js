GAMES.register({
  n: 14,
  id: 'snakes-ladders',
  name: 'Ilon va narvon',
  cat: 'stol',
  icon: '🐍',
  players: '2–4 kishi',
  desc: 'Zar tashlang, narvonlardan chiqing, ilonlardan qoching!',
  rules: '10×10 taxta, kataklar 1 dan 100 gacha ilonsimon tartibda raqamlangan.\nNavbat bilan zar tashlab, toshingizni shuncha katak oldinga surasiz.\nNarvon pastiga tushsangiz — tepasiga chiqasiz. Ilon boshiga tushsangiz — dumigacha tushib ketasiz.\n100-katakka aniq son bilan yetish kerak: zar ko\'p chiqsa, tosh joyida qoladi.\n100-katakka birinchi yetgan yutadi.\nBoshqaruv: "Zar tashlash" tugmasi, zar yoki taxtani bosing.\nRejim: 2–4 o\'yinchi; siz + kompyuterlar yoki hamma odam (bitta qurilmada).',
  start(root, ctx) {
    const S = 50, W = S * 10, H = W + 44;
    const JUMPS = { 2: 23, 7: 29, 15: 34, 21: 42, 28: 76, 39: 59, 51: 67, 63: 81, 71: 92, 78: 98, // ladders
      17: 4, 31: 9, 47: 26, 54: 33, 62: 18, 69: 50, 86: 45, 89: 68, 95: 74, 99: 61 }; // snakes
    const COLORS = ['#ff5a5a', '#4da3ff', '#ffd23f', '#38c172'];
    const NAMES = ['Qizil', 'Ko\'k', 'Sariq', 'Yashil'];
    let pos, n, human, turn, over, busy, anim = null, disp, msg = '';
    const cntSel = U.el('select', { onchange: () => reset() }, [2, 3, 4].map(k => U.el('option', { value: k, text: k + ' o\'yinchi' })));
    const modeSel = U.el('select', { onchange: () => reset() }, [U.el('option', { value: 'ai', text: 'Siz + kompyuter' }), U.el('option', { value: 'pvp', text: 'Hamma odam' })]);
    const dieBox = U.el('div', { class: 'die', onclick: () => humanRoll() }, '🎲');
    const rollBtn = U.el('button', { class: 'btn primary', onclick: () => humanRoll() }, 'Zar tashlash');
    root.append(U.el('div', { class: 'row' }, [cntSel, modeSel, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    root.append(U.el('div', { class: 'row' }, [dieBox, rollBtn]));
    const { canvas, ctx: g } = U.canvas(root, W, H);

    function xy(sq, k) {
      if (sq === 0) return [30 + k * 34, W + 22];
      const rb = Math.floor((sq - 1) / 10), i = (sq - 1) % 10, col = rb % 2 === 0 ? i : 9 - i;
      return [col * S + S / 2, (9 - rb) * S + S / 2];
    }
    const tokXY = (sq, k) => { const [x, y] = xy(sq, k); if (sq === 0) return [x, y]; const o = [[-9, -9], [9, -9], [-9, 9], [9, 9]][k]; return [x + o[0], y + o[1]]; };
    function reset() {
      n = +cntSel.value || 2;
      human = modeSel.value === 'pvp' ? [0, 1, 2, 3] : [0];
      pos = Array(n).fill(0); disp = pos.map((p, k) => tokXY(0, k));
      turn = 0; over = false; busy = false; anim = null; msg = ''; dieBox.textContent = '🎲';
      upd(); maybeAI();
    }
    const isHuman = k => human.includes(k);
    const who = k => modeSel.value === 'ai' ? (k === 0 ? 'Siz' : NAMES[k] + ' (komp.)') : NAMES[k];
    function upd() {
      rollBtn.disabled = over || busy || !isHuman(turn); rollBtn.style.opacity = rollBtn.disabled ? '.5' : '1';
      dieBox.style.outline = `3px solid ${COLORS[turn]}`;
      if (over) return;
      ctx.status((msg ? msg + ' · ' : '') + (modeSel.value === 'ai' && turn === 0 ? 'Sizning navbatingiz — zar tashlang' : 'Navbat: ' + who(turn) + (isHuman(turn) ? ' — zar tashlang' : '')));
    }
    function humanRoll() { if (over || busy || !isHuman(turn)) return; roll(); }
    function roll() {
      busy = true; upd();
      let flick = 0;
      const spin = () => {
        dieBox.textContent = U.DIE[U.randInt(1, 6)];
        if (++flick < 6) { ctx.after(spin, 60); return; }
        const d = U.randInt(1, 6); dieBox.textContent = U.DIE[d];
        const k = turn, from = pos[k];
        if (from + d > 100) { msg = `${who(k)}: ${d} — 100 dan oshib ketadi, joyida qoladi`; ctx.after(() => next(), 600); return; }
        const pts = []; for (let s = from + 1; s <= from + d; s++) pts.push({ p: tokXY(s, k), dur: 0.14 });
        let to = from + d; msg = `${who(k)}: ${d}`;
        if (JUMPS[to]) {
          const t2 = JUMPS[to];
          msg += t2 > to ? ` — narvon! ${to} → ${t2} 🪜` : ` — ilon! ${to} → ${t2} 🐍`;
          pts.push({ p: tokXY(t2, k), dur: 0.6, pause: 0.15 }); to = t2;
        }
        pos[k] = to;
        anim = { k, pts, i: 0, t: 0, from: disp[k].slice(), done: () => {
          if (to === 100) { over = true; busy = false; upd(); ctx.status(modeSel.value === 'ai' ? (k === 0 ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz — ' + NAMES[k] + ' birinchi yetdi') : NAMES[k] + ' yutdi! 🎉'); return; }
          next();
        } };
        upd();
      };
      spin();
    }
    function next() { turn = (turn + 1) % n; busy = false; upd(); maybeAI(); }
    function maybeAI() { if (!over && !isHuman(turn)) { busy = true; upd(); ctx.after(() => roll(), 700); } }
    canvas.addEventListener('pointerdown', e => { e.preventDefault(); humanRoll(); });

    ctx.loop(dt => {
      if (anim) {
        const a = anim, seg = a.pts[a.i];
        if (seg.pause && a.t < seg.pause) { a.t += dt; }
        else {
          a.t += dt;
          const t = Math.min(1, (a.t - (seg.pause || 0)) / seg.dur);
          const e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          disp[a.k] = [a.from[0] + (seg.p[0] - a.from[0]) * e, a.from[1] + (seg.p[1] - a.from[1]) * e - (seg.dur < 0.3 ? Math.sin(t * Math.PI) * 10 : 0)];
          if (t >= 1) { a.from = seg.p.slice(); a.i++; a.t = 0; if (a.i >= a.pts.length) { anim = null; disp[a.k] = seg.p.slice(); a.done(); } }
        }
      }
      draw();
    });
    function drawBoard() {
      for (let sq = 1; sq <= 100; sq++) {
        const [x, y] = xy(sq);
        const rb = Math.floor((sq - 1) / 10);
        g.fillStyle = (rb + (sq - 1) % 10) % 2 ? '#2a3156' : '#343c69';
        g.fillRect(x - S / 2, y - S / 2, S, S);
        g.fillStyle = '#9aa0c3'; g.font = '11px system-ui'; g.textAlign = 'left'; g.textBaseline = 'top';
        g.fillText(sq, x - S / 2 + 3, y - S / 2 + 2);
      }
      const [fx, fy] = xy(100); g.fillStyle = 'rgba(255,181,71,.35)'; g.fillRect(fx - S / 2, fy - S / 2, S, S);
      g.font = '22px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('🏁', fx, fy + 4);
      for (const [a, b] of Object.entries(JUMPS)) {
        const [x1, y1] = xy(+a), [x2, y2] = xy(b);
        if (b > a) ladder(x1, y1, x2, y2); else snake(x1, y1, x2, y2, +a);
      }
      g.fillStyle = '#181c2f'; g.fillRect(0, W, W, H - W);
      g.fillStyle = '#9aa0c3'; g.font = '13px system-ui'; g.textAlign = 'right'; g.textBaseline = 'middle'; g.fillText('Start', W - 10, W + 22);
    }
    function ladder(x1, y1, x2, y2) {
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * 8, ny = dx / L * 8;
      g.strokeStyle = '#c98a3c'; g.lineWidth = 4; g.lineCap = 'round';
      for (const s of [1, -1]) { g.beginPath(); g.moveTo(x1 + nx * s, y1 + ny * s); g.lineTo(x2 + nx * s, y2 + ny * s); g.stroke(); }
      g.lineWidth = 3;
      for (let d = 12; d < L - 6; d += 16) { const t = d / L; g.beginPath(); g.moveTo(x1 + dx * t + nx, y1 + dy * t + ny); g.lineTo(x1 + dx * t - nx, y1 + dy * t - ny); g.stroke(); }
    }
    function snake(x1, y1, x2, y2, seed) {
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
      const col = ['#5ad16a', '#e05c9a', '#b07cff', '#f08a3c'][seed % 4];
      const waves = Math.max(2, Math.round(L / 70));
      g.strokeStyle = col; g.lineCap = 'round';
      const pts = [];
      for (let i = 0; i <= 40; i++) { const t = i / 40, w = Math.sin(t * Math.PI * waves) * 12 * (1 - t * 0.5); pts.push([x1 + dx * t + nx * w, y1 + dy * t + ny * w, t]); }
      for (let i = 1; i < pts.length; i++) { g.lineWidth = 9 - pts[i][2] * 6; g.beginPath(); g.moveTo(pts[i - 1][0], pts[i - 1][1]); g.lineTo(pts[i][0], pts[i][1]); g.stroke(); }
      g.fillStyle = col; g.beginPath(); g.arc(x1, y1, 8, 0, 7); g.fill();
      g.fillStyle = '#111'; g.beginPath(); g.arc(x1 - 3, y1 - 2, 1.8, 0, 7); g.arc(x1 + 3, y1 - 2, 1.8, 0, 7); g.fill();
    }
    function draw() {
      drawBoard();
      for (let k = 0; k < n; k++) {
        const [x, y] = disp[k];
        g.fillStyle = 'rgba(0,0,0,.45)'; g.beginPath(); g.arc(x + 2, y + 3, 11, 0, 7); g.fill();
        g.fillStyle = COLORS[k]; g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill();
        g.strokeStyle = k === turn && !over ? '#fff' : 'rgba(255,255,255,.5)'; g.lineWidth = k === turn && !over ? 3 : 1.5; g.stroke();
      }
    }
    reset();
  },
});
