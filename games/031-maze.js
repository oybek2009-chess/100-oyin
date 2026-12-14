GAMES.register({
  n: 31,
  id: 'maze',
  name: 'Labirint',
  cat: 'boshqotirma',
  icon: 'gi:maze',
  players: '1 kishi',
  desc: `Labirintdan chiqish yo'lini imkon qadar tez toping.`,
  rules: `Sariq yulduzchani yuqori chap burchakdan yashil bayroqqacha (pastki o'ng burchak) olib boring.
Klaviatura: strelkalar yoki WASD — bir katak yurish.
Telefon: labirint ustida barmoqni suring yoki pastdagi tugmalarni bosing — yulduzcha keyingi burilishgacha o'zi yuradi.
Bosib o'tilgan yo'l oltin iz bilan ko'rsatiladi.
Tuman rejimida faqat atrofingizdagi kataklar ko'rinadi — qiyinroq!
Vaqt birinchi yurishdan boshlanadi. Har safar yangi labirint yaratiladi. Rekord — har o'lcham uchun eng tez vaqt.
G'alabadan so'ng bosib o'tilgan qadamlar eng qisqa yo'l bilan solishtiriladi.
«Yechim» tugmasi chiqish yo'lini ko'rsatadi va raundni tugatadi (rekord saqlanmaydi).`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="maze-bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#1d3a4a"/><stop offset="1" stop-color="#070b16"/></radialGradient><linearGradient id="maze-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fe7ff"/><stop offset="1" stop-color="#3a7fb0"/></linearGradient><radialGradient id="maze-gl" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#ffb547"/></radialGradient><filter id="maze-s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity=".5"/></filter></defs><rect width="320" height="200" fill="url(#maze-bg)"/> <rect x="79" y="19" width="162" height="162" rx="6" fill="#0e1a2c" stroke="url(#maze-w)" stroke-width="4" filter="url(#maze-s)"/> <path d="M115 19v18M169 19v18M223 19v18M79 37h18M97 37v18M115 37h18M151 37v18M169 37v18M187 37h18M205 37v18M223 37v18M97 55h18M115 55h18M133 55h18M133 55v18M169 55h18M169 55v18M205 55v18M97 73h18M115 73v18M151 73h18M151 73v18M187 73h18M187 73v18M205 73h18M79 91h18M115 91h18M115 91v18M133 91h18M169 91v18M187 91h18M187 91v18M205 91h18M223 91h18M97 109h18M97 109v18M133 109h18M151 109h18M169 109h18M169 109v18M205 109h18M205 109v18M223 109v18M97 127h18M115 127h18M115 127v18M133 127h18M151 127v18M169 127v18M187 127h18M205 127v18M223 127v18M79 145h18M97 145v18M115 145v18M133 145v18M151 145v18M169 145h18M223 145v18M133 163v18M151 163h18M169 163h18M187 163h18M205 163h18" stroke="#000" stroke-opacity=".45" stroke-width="5" stroke-linecap="round" transform="translate(1 2)"/><path d="M115 19v18M169 19v18M223 19v18M79 37h18M97 37v18M115 37h18M151 37v18M169 37v18M187 37h18M205 37v18M223 37v18M97 55h18M115 55h18M133 55h18M133 55v18M169 55h18M169 55v18M205 55v18M97 73h18M115 73v18M151 73h18M151 73v18M187 73h18M187 73v18M205 73h18M79 91h18M115 91h18M115 91v18M133 91h18M169 91v18M187 91h18M187 91v18M205 91h18M223 91h18M97 109h18M97 109v18M133 109h18M151 109h18M169 109h18M169 109v18M205 109h18M205 109v18M223 109v18M97 127h18M115 127h18M115 127v18M133 127h18M151 127v18M169 127v18M187 127h18M205 127v18M223 127v18M79 145h18M97 145v18M115 145v18M133 145v18M151 145v18M169 145h18M223 145v18M133 163v18M151 163h18M169 163h18M187 163h18M205 163h18" stroke="url(#maze-w)" stroke-width="3.5" stroke-linecap="round"/> <circle cx="232" cy="172" r="11" fill="#5ad1a6" opacity=".35"/><path d="M229 178v-13l9 4-9 4" fill="#5ad1a6" stroke="#d8fff0" stroke-width="1"/> <circle cx="88" cy="28" r="12" fill="url(#maze-gl)" opacity=".35"/><circle cx="88" cy="28" r="6" fill="url(#maze-gl)" stroke="#fff6d0"/></svg>`,
  start(root, ctx) {
    const SIZES = { kichik: 10, orta: 16, katta: 24 };
    let size = 'kichik', fog = false, N, cells, px, py, ax, ay, trail, path, started, done, secs, steps, winT = -1, sol = [], showSol = false;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .mz-tb .btn.on{border-color:var(--accent);color:var(--accent);box-shadow:var(--sh-glow)}
      @media (max-width:520px){.mz-sb{gap:6px}.mz-sb .score{min-width:0;flex:1;padding:6px 8px}.mz-sb .score b{font-size:20px}.mz-tb .lbl{display:none}.mz-tb{gap:5px;padding:6px}.mz-tb .sep{display:none}}
    ` }));
    const seg = U.seg([['kichik', 'Kichik'], ['orta', `O'rta`], ['katta', 'Katta']], size, v => { size = v; reset(); });
    const fogBtn = U.el('button', { class: 'btn sm', onclick: () => { fog = !fog; fogBtn.classList.toggle('on', fog); ctx.sound('click'); reset(); }, title: 'Tuman rejimi' }, [U.icon('lu:flashlight'), U.el('span', { class: 'lbl', text: ' Tuman' })]);
    root.append(U.el('div', { class: 'toolbar mz-tb' }, [seg, U.el('span', { class: 'sep' }), fogBtn,
      U.el('button', { class: 'btn sm', onclick: giveUp, title: 'Yechimni ko\'rsatish' }, [U.icon('lu:route'), U.el('span', { class: 'lbl', text: ' Yechim' })]),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); }, title: 'Yangi labirint' }, [U.icon('lu:refresh-cw'), U.el('span', { class: 'lbl', text: ' Yangi labirint' })])]));
    const sb = U.scoreboard(); sb.classList.add('mz-sb'); root.append(sb);
    const S = 480;
    const cv = U.canvas(root, S, S); const g = cv.ctx;
    cv.canvas.style.width = 'min(480px, 100%)'; cv.canvas.style.touchAction = 'none';
    const pad = U.el('div', { class: 'dpad' }, [
      U.el('button', { class: 'up', onclick: () => slide(0, -1), 'aria-label': 'Yuqoriga' }, U.icon('lu:chevron-up')),
      U.el('button', { class: 'left', onclick: () => slide(-1, 0), 'aria-label': 'Chapga' }, U.icon('lu:chevron-left')),
      U.el('button', { class: 'down', onclick: () => slide(0, 1), 'aria-label': 'Pastga' }, U.icon('lu:chevron-down')),
      U.el('button', { class: 'right', onclick: () => slide(1, 0), 'aria-label': 'O\'ngga' }, U.icon('lu:chevron-right'))]);
    root.append(pad, U.el('div', { class: 'hint-text', text: 'Strelkalar / WASD · telefonda suring' }));
    ctx.every(() => { if (started && !done) { secs++; drawScore(); } }, 1000);
    const DIRS = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]];
    let seen;

    function reset() {
      N = SIZES[size];
      cells = new Uint8Array(N * N);
      const vis = new Uint8Array(N * N), stack = [0]; vis[0] = 1;
      while (stack.length) {
        const cur = stack[stack.length - 1], x = cur % N, y = cur / N | 0;
        const opts = DIRS.filter(([dx, dy]) => { const nx = x + dx, ny = y + dy; return nx >= 0 && nx < N && ny >= 0 && ny < N && !vis[ny * N + nx]; });
        if (!opts.length) { stack.pop(); continue; }
        const [dx, dy, b, ob] = U.pick(opts), nxt = (y + dy) * N + x + dx;
        cells[cur] |= b; cells[nxt] |= ob; vis[nxt] = 1; stack.push(nxt);
      }
      px = py = ax = ay = 0; trail = new Set([0]); path = [0]; started = false; done = false; secs = 0; steps = 0; winT = -1; showSol = false;
      // shortest path (perfect maze → the unique path) from start to exit
      const par = new Int32Array(N * N).fill(-1), q = [0]; par[0] = 0;
      while (q.length) { const cur = q.shift(), x = cur % N, y = cur / N | 0; for (const [dx, dy, b] of DIRS) if ((cells[cur] & b)) { const nx = (y + dy) * N + x + dx; if (par[nx] < 0) { par[nx] = cur; q.push(nx); } } }
      sol = []; for (let k = N * N - 1; k !== 0; k = par[k]) sol.push(k); sol.push(0); sol.reverse();
      seen = new Uint8Array(N * N); reveal();
      drawScore();
      ctx.status(fog ? 'Tumanda chiqishni toping!' : 'Yashil bayroqqacha yo\'l toping');
    }
    function reveal() { for (let y = py - 2; y <= py + 2; y++) for (let x = px - 2; x <= px + 2; x++) if (x >= 0 && y >= 0 && x < N && y < N && Math.abs(x - px) + Math.abs(y - py) <= 3) seen[y * N + x] = 1; }
    function drawScore() {
      const key = 'maze-' + size + (fog ? '-fog' : '');
      const b = U.best(key);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs), cls: 'p1', active: started && !done },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:footprints'), ' Qadam']), value: steps },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? U.fmtTime(b) : '–', cls: 'best' },
      ]);
    }
    let t = 0;
    ctx.loop(dt => {
      t += dt;
      const k = Math.min(1, dt * 18); ax += (px - ax) * k; ay += (py - ay) * k;
      draw();
    });
    function draw() {
      const cs = S / N, lw = Math.max(2.5, cs * 0.16);
      // floor
      const bg = g.createLinearGradient(0, 0, S, S); bg.addColorStop(0, '#1a1f3e'); bg.addColorStop(1, '#10132a');
      g.fillStyle = bg; g.fillRect(0, 0, S, S);
      g.fillStyle = 'rgba(255,255,255,.025)';
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if ((x + y) % 2) g.fillRect(x * cs, y * cs, cs, cs);
      // exit glow
      const ex = (N - 0.5) * cs, ey = (N - 0.5) * cs;
      const eg = g.createRadialGradient(ex, ey, 0, ex, ey, cs * 1.4); eg.addColorStop(0, 'rgba(90,209,166,.55)'); eg.addColorStop(1, 'rgba(90,209,166,0)');
      g.fillStyle = eg; g.fillRect(ex - cs * 1.5, ey - cs * 1.5, cs * 3, cs * 3);
      // trail as a soft path line
      if (path.length > 1) {
        g.save(); g.lineCap = g.lineJoin = 'round';
        g.lineWidth = cs * 0.28;
        g.strokeStyle = done ? `hsla(${150 + 20 * Math.sin(t * 3)},70%,60%,.55)` : 'rgba(255,181,71,.28)';
        g.beginPath(); path.forEach((p, i) => { const X = (p % N + 0.5) * cs, Y = ((p / N | 0) + 0.5) * cs; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke();
        g.restore();
      }
      // revealed solution
      if (showSol) {
        g.save(); g.lineCap = g.lineJoin = 'round'; g.setLineDash([cs * 0.18, cs * 0.22]); g.lineDashOffset = -t * cs;
        g.lineWidth = Math.max(2, cs * 0.12); g.strokeStyle = 'rgba(90,209,166,.9)';
        g.beginPath(); sol.forEach((p, i) => { const X = (p % N + 0.5) * cs, Y = ((p / N | 0) + 0.5) * cs; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke();
        g.restore();
      }
      // walls with shadow
      g.save();
      g.lineCap = 'round';
      const wall = () => {
        g.beginPath();
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
          const c = cells[y * N + x], X = x * cs, Y = y * cs;
          if (!(c & 1)) { g.moveTo(X, Y); g.lineTo(X + cs, Y); }
          if (!(c & 8)) { g.moveTo(X, Y); g.lineTo(X, Y + cs); }
          if (x === N - 1 && !(c & 2)) { g.moveTo(X + cs, Y); g.lineTo(X + cs, Y + cs); }
          if (y === N - 1 && !(c & 4)) { g.moveTo(X, Y + cs); g.lineTo(X + cs, Y + cs); }
        }
      };
      g.translate(lw * 0.35, lw * 0.5); g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = lw; wall(); g.stroke();
      g.translate(-lw * 0.35, -lw * 0.5);
      const wg = g.createLinearGradient(0, 0, S, S); wg.addColorStop(0, '#9aa6ff'); wg.addColorStop(1, '#6a63c9');
      g.strokeStyle = wg; g.lineWidth = lw; wall(); g.stroke();
      g.restore();
      // flag
      const fx = (N - 1) * cs, fy = (N - 1) * cs;
      g.strokeStyle = '#e8eaf6'; g.lineWidth = Math.max(1.5, cs * 0.07);
      g.beginPath(); g.moveTo(fx + cs * 0.32, fy + cs * 0.8); g.lineTo(fx + cs * 0.32, fy + cs * 0.2); g.stroke();
      g.fillStyle = '#5ad1a6'; g.beginPath(); g.moveTo(fx + cs * 0.34, fy + cs * 0.2); g.lineTo(fx + cs * 0.78, fy + cs * 0.32 + Math.sin(t * 5) * cs * 0.03); g.lineTo(fx + cs * 0.34, fy + cs * 0.46); g.closePath(); g.fill();
      // fog
      if (fog && !done) {
        g.fillStyle = '#070914';
        for (let i = 0; i < N * N; i++) if (!seen[i]) g.fillRect((i % N) * cs - .5, (i / N | 0) * cs - .5, cs + 1, cs + 1);
        const X = (ax + 0.5) * cs, Y = (ay + 0.5) * cs;
        const fg = g.createRadialGradient(X, Y, cs * 1.2, X, Y, cs * 3.2); fg.addColorStop(0, 'rgba(7,9,20,0)'); fg.addColorStop(1, 'rgba(7,9,20,.55)');
        g.fillStyle = fg; g.fillRect(0, 0, S, S);
      }
      // player: glowing star
      const X = (ax + 0.5) * cs, Y = (ay + 0.5) * cs, R = cs * 0.36;
      const pg = g.createRadialGradient(X, Y, 0, X, Y, R * 2.2); pg.addColorStop(0, 'rgba(255,200,90,.6)'); pg.addColorStop(1, 'rgba(255,200,90,0)');
      g.fillStyle = pg; g.fillRect(X - R * 2.2, Y - R * 2.2, R * 4.4, R * 4.4);
      g.save(); g.translate(X, Y); g.rotate(t * 1.5);
      const sg = g.createRadialGradient(-R * .3, -R * .3, 0, 0, 0, R); sg.addColorStop(0, '#fff6d6'); sg.addColorStop(.5, '#ffc24d'); sg.addColorStop(1, '#e08a1a');
      g.fillStyle = sg; g.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? R * 0.48 : R, a = i * Math.PI / 5 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      g.closePath(); g.fill(); g.restore();
    }
    function canGo(x, y, dx, dy) { const d = DIRS.find(v => v[0] === dx && v[1] === dy); return !!(cells[y * N + x] & d[2]); }
    function step(dx, dy) {
      if (done || !canGo(px, py, dx, dy)) return false;
      px += dx; py += dy; steps++;
      const id = py * N + px;
      if (path.length > 1 && path[path.length - 2] === id) path.pop(); else path.push(id);
      trail.add(id); reveal();
      if (!started) { started = true; ctx.status('Oldinga! Chiqishga yo\'l oling'); }
      return true;
    }
    function finishCheck(moved) {
      if (moved) ctx.sound('tick');
      drawScore();
      if (px === N - 1 && py === N - 1 && !done) {
        done = true;
        const key = 'maze-' + size + (fog ? '-fog' : '');
        const old = U.best(key), b = U.best(key, secs, false);
        drawScore();
        const opt = sol.length - 1;
        ctx.win(`Chiqish topildi! Vaqt: ${U.fmtTime(secs)}, ${steps} qadam` + (steps === opt ? ' — eng qisqa yo\'l!' : ` (eng qisqa yo'l: ${opt})`));
        if (b === secs && old !== secs) ctx.toast('Yangi rekord!');
      }
    }
    function giveUp() {
      if (done) return;
      done = true; showSol = true; ctx.sound('click'); drawScore();
      ctx.done(`Yechim ko'rsatildi: eng qisqa yo'l ${sol.length - 1} qadam. «Yangi labirint» bilan qayta urinib ko'ring`, 'lu:route');
    }
    function slide(dx, dy) {
      if (!step(dx, dy)) { if (!done) ctx.sound('error'); return; }
      for (let k = 0; k < N * N; k++) {
        if (px === N - 1 && py === N - 1) break;
        const c = cells[py * N + px];
        const exits = DIRS.filter(([ex, ey, b]) => (c & b) && !(ex === -dx && ey === -dy));
        if (exits.length !== 1) break;
        [dx, dy] = exits[0]; step(dx, dy);
      }
      finishCheck(true);
    }
    ctx.on(window, 'keydown', e => {
      const m = { ArrowUp: [0, -1], w: [0, -1], W: [0, -1], ArrowDown: [0, 1], s: [0, 1], S: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], A: [-1, 0], ArrowRight: [1, 0], d: [1, 0], D: [1, 0] }[e.key];
      if (!m) return; e.preventDefault();
      if (step(m[0], m[1])) finishCheck(true); else if (!done) ctx.sound('error');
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
