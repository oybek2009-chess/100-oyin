GAMES.register({
  n: 31,
  id: 'maze',
  name: 'Labirint',
  cat: 'boshqotirma',
  icon: '🌀',
  players: '1 kishi',
  desc: `Labirintdan chiqish yo'lini imkon qadar tez toping.`,
  rules: `Sariq doirani yuqori chap burchakdan yashil bayroqqacha (pastki o'ng burchak) olib boring.
Klaviatura: strelkalar yoki WASD — bir katak yurish.
Telefon: labirint ustida barmoqni suring yoki pastdagi tugmalarni bosing — doira keyingi burilishgacha yuradi.
Vaqt birinchi yurishdan boshlanadi. Har safar yangi labirint yaratiladi.`,
  start(root, ctx) {
    const SIZES = { kichik: [10, 'Kichik'], orta: [16, `O'rta`], katta: [24, 'Katta'] };
    let size = 'kichik', N, cells, px, py, trail, started, done, secs;
    const sizeSel = U.el('select', { onchange: e => { size = e.target.value; reset(); } },
      Object.entries(SIZES).map(([k, v]) => U.el('option', { value: k, text: v[1] })));
    const info = U.el('span', { class: 'muted' });
    root.append(U.el('div', { class: 'row' }, [sizeSel, U.el('button', { class: 'btn primary', onclick: reset }, 'Yangi labirint'), info]));
    const S = 480;
    const cv = U.canvas(root, S, S); const g = cv.ctx;
    cv.canvas.style.width = Math.min(S, window.innerWidth - 24) + 'px';
    const bstyle = 'width:56px;height:48px;justify-content:center;font-size:22px';
    root.append(U.el('div', { style: 'display:grid;grid-template-columns:repeat(3,58px);gap:6px;justify-content:center' }, [
      U.el('span'), U.el('button', { class: 'btn', style: bstyle, onclick: () => slide(0, -1) }, '▲'), U.el('span'),
      U.el('button', { class: 'btn', style: bstyle, onclick: () => slide(-1, 0) }, '◀'),
      U.el('button', { class: 'btn', style: bstyle, onclick: () => slide(0, 1) }, '▼'),
      U.el('button', { class: 'btn', style: bstyle, onclick: () => slide(1, 0) }, '▶')]));
    const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    ctx.every(() => { if (started && !done) { secs++; upd(); } }, 1000);
    // passage bits: 1=up 2=right 4=down 8=left
    const DIRS = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]];

    function reset() {
      N = SIZES[size][0];
      cells = new Uint8Array(N * N);
      const seen = new Uint8Array(N * N), stack = [0]; seen[0] = 1;
      while (stack.length) {
        const cur = stack[stack.length - 1], x = cur % N, y = cur / N | 0;
        const opts = DIRS.filter(([dx, dy]) => { const nx = x + dx, ny = y + dy; return nx >= 0 && nx < N && ny >= 0 && ny < N && !seen[ny * N + nx]; });
        if (!opts.length) { stack.pop(); continue; }
        const [dx, dy, b, ob] = U.pick(opts), nxt = (y + dy) * N + x + dx;
        cells[cur] |= b; cells[nxt] |= ob; seen[nxt] = 1; stack.push(nxt);
      }
      px = 0; py = 0; trail = new Set([0]); started = false; done = false; secs = 0;
      draw(); upd();
    }
    function upd() {
      info.textContent = `⏱ ${fmt(secs)}`;
      if (done) return;
      const b = U.best('maze-' + size);
      ctx.status(started ? 'Chiqishga yo\'l oling!' : 'Yurish uchun strelka yoki tugmalarni bosing' + (b != null ? ` · Rekord: ${fmt(b)}` : ''));
    }
    function draw() {
      const cs = S / N, pad = 0;
      g.fillStyle = '#0b0e1a'; g.fillRect(0, 0, S, S);
      g.fillStyle = 'rgba(255,181,71,0.16)';
      for (const t of trail) g.fillRect((t % N) * cs, (t / N | 0) * cs, cs, cs);
      // exit
      g.fillStyle = 'rgba(90,209,166,0.35)'; g.fillRect((N - 1) * cs, (N - 1) * cs, cs, cs);
      g.font = `${cs * 0.7}px system-ui`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('🏁', (N - 0.5) * cs, (N - 0.5) * cs);
      g.strokeStyle = '#7c84c6'; g.lineWidth = Math.max(2, cs * 0.12); g.lineCap = 'round';
      g.beginPath();
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const c = cells[y * N + x], X = x * cs + pad, Y = y * cs + pad;
        if (!(c & 1)) { g.moveTo(X, Y); g.lineTo(X + cs, Y); }
        if (!(c & 8)) { g.moveTo(X, Y); g.lineTo(X, Y + cs); }
        if (x === N - 1 && !(c & 2)) { g.moveTo(X + cs, Y); g.lineTo(X + cs, Y + cs); }
        if (y === N - 1 && !(c & 4)) { g.moveTo(X, Y + cs); g.lineTo(X + cs, Y + cs); }
      }
      g.stroke();
      g.fillStyle = '#ffb547'; g.beginPath(); g.arc((px + 0.5) * cs, (py + 0.5) * cs, cs * 0.32, 0, Math.PI * 2); g.fill();
    }
    function canGo(x, y, dx, dy) {
      const d = DIRS.find(v => v[0] === dx && v[1] === dy);
      return !!(cells[y * N + x] & d[2]);
    }
    function step(dx, dy) {
      if (done || !canGo(px, py, dx, dy)) return false;
      px += dx; py += dy; trail.add(py * N + px);
      if (!started) { started = true; upd(); }
      return true;
    }
    function finishCheck() {
      draw();
      if (px === N - 1 && py === N - 1) {
        done = true; upd();
        const b = U.best('maze-' + size, secs, false);
        ctx.status(`Siz yutdingiz! 🎉 Vaqt: ${fmt(secs)}` + (b === secs ? ' · Yangi rekord!' : ` · Rekord: ${fmt(b)}`));
      }
    }
    function slide(dx, dy) {
      if (!step(dx, dy)) return;
      // keep going while in a corridor (exactly one way forward besides back) and not at exit
      for (let k = 0; k < N * N; k++) {
        if (px === N - 1 && py === N - 1) break;
        const c = cells[py * N + px];
        const exits = DIRS.filter(([ex, ey, b]) => (c & b) && !(ex === -dx && ey === -dy));
        if (exits.length !== 1) break;
        [dx, dy] = exits[0]; step(dx, dy);
      }
      finishCheck();
    }
    ctx.on(window, 'keydown', e => {
      const m = { ArrowUp: [0, -1], w: [0, -1], W: [0, -1], ArrowDown: [0, 1], s: [0, 1], S: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0], ArrowRight: [1, 0], d: [1, 0], D: [1, 0] }[e.key];
      if (!m) return; e.preventDefault();
      if (step(m[0], m[1])) finishCheck();
    });
    let sx = null, sy = null;
    cv.canvas.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; e.preventDefault(); });
    cv.canvas.addEventListener('pointerup', e => {
      if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
      if (Math.abs(dx) > Math.abs(dy)) slide(dx > 0 ? 1 : -1, 0); else slide(0, dy > 0 ? 1 : -1);
    });
    reset();
  },
});
