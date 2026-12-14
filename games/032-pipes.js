GAMES.register({
  n: 32,
  id: 'pipes',
  name: 'Quvurlar',
  cat: 'boshqotirma',
  icon: 'gi:pipes',
  players: '1 kishi',
  desc: `Quvur bo'laklarini aylantirib, hammasini markaziy manbaga ulang.`,
  rules: `Markazdagi nasosdan suv oqadi.
Quvur bo'lagini bosing — u soat yo'nalishida 90° ga aylanadi (o'ng tugma — teskari tomonga).
Manbaga ulangan quvurlarda suv oqadi va ular ko'k rangda yonadi.
Maqsad: barcha bo'laklarni manbaga ulash — ochiq uchlar qolmasin, hamma uylar suvga ega bo'lsin.
«Bekor» (Ctrl+Z) — oxirgi aylantirishni qaytaradi. «Maslahat» — bitta noto'g'ri bo'lakni to'g'ri holatga buradi (yashil ramka).
Har bir jumboq yechiladi. O'lcham: 5×5, 7×7 yoki 9×9. Rekord — eng kam aylantirish (maslahatsiz).`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="pipes-bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#203060"/><stop offset="1" stop-color="#080b18"/></radialGradient><linearGradient id="pipes-p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9e6ff"/><stop offset="1" stop-color="#6b7ab8"/></linearGradient><linearGradient id="pipes-w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fe0ff"/><stop offset="1" stop-color="#2f8de0"/></linearGradient><filter id="pipes-s" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#000" flood-opacity=".5"/></filter></defs><rect width="320" height="200" fill="url(#pipes-bg)"/><rect x="62" y="22" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="102" y="22" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="142" y="22" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="182" y="22" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="222" y="22" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="62" y="62" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="102" y="62" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="142" y="62" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="182" y="62" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="222" y="62" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="62" y="102" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="102" y="102" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="142" y="102" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="182" y="102" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="222" y="102" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="62" y="142" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="102" y="142" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="142" y="142" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="182" y="142" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/><rect x="222" y="142" width="36" height="36" rx="7" fill="#1a2140" stroke="#2c3566"/> <g filter="url(#pipes-s)"><path d="M80 40l0 -20M80 40l20 0M120 40l20 0M120 40l-20 0M160 40l0 20M160 40l-20 0M120 80l0 -20M120 80l0 20M160 80l0 -20M160 80l0 20M80 120l20 0M80 120l0 20M120 120l0 -20M120 120l-20 0M160 120l0 -20M160 120l0 20M200 120l20 0M200 120l0 20M80 160l0 -20M80 160l-20 0M120 160l20 0M120 160l-20 0M160 160l0 -20M160 160l-20 0M200 160l0 -20M200 160l-20 0" stroke="#3a4374" stroke-width="16" stroke-linecap="round"/><path d="M80 40l0 -20M80 40l20 0M120 40l20 0M120 40l-20 0M160 40l0 20M160 40l-20 0M120 80l0 -20M120 80l0 20M160 80l0 -20M160 80l0 20M80 120l20 0M80 120l0 20M120 120l0 -20M120 120l-20 0M160 120l0 -20M160 120l0 20M200 120l20 0M200 120l0 20M80 160l0 -20M80 160l-20 0M120 160l20 0M120 160l-20 0M160 160l0 -20M160 160l-20 0M200 160l0 -20M200 160l-20 0" stroke="url(#pipes-w)" stroke-width="11" stroke-linecap="round"/><path d="M80 40l0 -20M80 40l20 0M120 40l20 0M120 40l-20 0M160 40l0 20M160 40l-20 0M120 80l0 -20M120 80l0 20M160 80l0 -20M160 80l0 20M80 120l20 0M80 120l0 20M120 120l0 -20M120 120l-20 0M160 120l0 -20M160 120l0 20M200 120l20 0M200 120l0 20M80 160l0 -20M80 160l-20 0M120 160l20 0M120 160l-20 0M160 160l0 -20M160 160l-20 0M200 160l0 -20M200 160l-20 0" stroke="#e6f7ff" stroke-width="3" stroke-dasharray="4 7" stroke-linecap="round" opacity=".8"/></g> <rect x="224" y="104" width="32" height="32" rx="8" fill="#ffb547" stroke="#fff0c8" stroke-width="2"/><path d="M240 111c6 8 7 11 0 15c-7-4-6-7 0-15z" fill="#2f8de0" stroke="#d8f2ff"/> <g><rect x="68" y="34" width="24" height="18" fill="#c46a4a"/><path d="M65 35l15-12 15 12z" fill="#ff8a6a"/><rect x="75" y="40" width="10" height="7" fill="#ffe27a"/></g> <g><rect x="188" y="154" width="24" height="18" fill="#4a7ac4"/><path d="M185 155l15-12 15 12z" fill="#7aa8ff"/><rect x="195" y="160" width="10" height="7" fill="#ffe27a"/></g></svg>`,
  start(root, ctx) {
    let N = 5, tile, sol, src, lit, moves, done, secs, started, ang, litT, flash, hist = [], hints = 0, gid = 0, doneT = 0;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}@media (max-width:520px){.pp-l{display:none}.pp-sb{gap:6px}.pp-sb .score{min-width:0;flex:1;padding:6px 8px}.pp-sb .score b{font-size:20px}}` }));
    const seg = U.seg([[5, '5×5'], [7, '7×7'], [9, '9×9']], N, v => { N = v; reset(); });
    root.append(U.el('div', { class: 'toolbar' }, [seg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish (Ctrl+Z)' }, [U.icon('lu:undo-2'), U.el('span', { class: 'pp-l', text: ' Bekor' })]),
      U.el('button', { class: 'btn sm', onclick: hint, title: 'Maslahat' }, [U.icon('lu:lightbulb'), U.el('span', { class: 'pp-l', text: ' Maslahat' })]),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); }, title: 'Yangi jumboq' }, [U.icon('lu:refresh-cw'), U.el('span', { class: 'pp-l', text: ' Yangi' })])]));
    const sb = U.scoreboard(); sb.classList.add('pp-sb'); root.append(sb);
    const S = 480;
    const cv = U.canvas(root, S, S); const g = cv.ctx;
    cv.canvas.style.width = 'min(480px, 100%)';
    cv.canvas.style.cursor = 'pointer';
    root.append(U.el('div', { class: 'hint-text', text: 'Bosish — aylantirish · o\'ng tugma — teskari aylantirish' }));
    ctx.every(() => { if (started && !done) { secs++; drawScore(); } }, 1000);
    const DIRS = [[0, -1, 1, 4], [1, 0, 2, 8], [0, 1, 4, 1], [-1, 0, 8, 2]];
    const rotCW = m => ((m << 1) | (m >> 3)) & 15;
    const rotCCW = m => ((m >> 1) | (m << 3)) & 15;
    const popc = m => { let c = 0; while (m) { c += m & 1; m >>= 1; } return c; };

    function reset() {
      tile = new Uint8Array(N * N);
      src = (N >> 1) * N + (N >> 1);
      const inT = new Uint8Array(N * N); inT[src] = 1;
      const frontier = [];
      const addF = i => { const x = i % N, y = i / N | 0; for (const [dx, dy, b, ob] of DIRS) { const nx = x + dx, ny = y + dy; if (nx >= 0 && nx < N && ny >= 0 && ny < N && !inT[ny * N + nx]) frontier.push([i, ny * N + nx, b, ob]); } };
      addF(src);
      while (frontier.length) {
        const k = U.rand(frontier.length), [a, b, bit, obit] = frontier[k];
        frontier[k] = frontier[frontier.length - 1]; frontier.pop();
        if (inT[b]) continue;
        if (tile[a] && popc(tile[a] | bit) === 4 && Math.random() < 0.85 && frontier.some(f => !inT[f[1]] && f[1] === b && f[0] !== a)) continue;
        tile[a] |= bit; tile[b] |= obit; inT[b] = 1; addF(b);
      }
      sol = tile.slice();
      do {
        for (let i = 0; i < N * N; i++) { const r = U.rand(4); for (let k = 0; k < r; k++) tile[i] = rotCW(tile[i]); }
        computeLit();
      } while (lit.every(Boolean));
      ang = new Float32Array(N * N); litT = new Float32Array(N * N); flash = new Float32Array(N * N); hist = []; hints = 0; gid++;
      for (let i = 0; i < N * N; i++) litT[i] = lit[i] ? 1 : 0;
      moves = 0; done = false; secs = 0; started = false; doneT = 0;
      drawScore();
      ctx.status('Barcha quvurlarni nasosga ulang');
    }
    function computeLit() {
      lit = Array(N * N).fill(false); lit[src] = true; const st = [src];
      while (st.length) {
        const i = st.pop(), x = i % N, y = i / N | 0;
        for (const [dx, dy, b, ob] of DIRS) {
          if (!(tile[i] & b)) continue;
          const nx = x + dx, ny = y + dy; if (nx < 0 || nx >= N || ny < 0 || ny >= N) continue;
          const j = ny * N + nx; if (!lit[j] && (tile[j] & ob)) { lit[j] = true; st.push(j); }
        }
      }
    }
    function drawScore() {
      const n = lit ? lit.filter(Boolean).length : 0, b = U.best('pipes-' + N);
      sb.set([
        { label: 'Ulangan', value: `${n}/${N * N}`, cls: 'p3', active: !done },
        { label: 'Aylantirish', value: moves },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:lightbulb'), ' Maslahat']), value: hints },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? b : '–', cls: 'best' },
      ]);
    }
    let t = 0;
    ctx.loop(dt => {
      t += dt; if (done) doneT += dt;
      for (let i = 0; i < N * N; i++) {
        ang[i] *= Math.max(0, 1 - dt * 16); if (Math.abs(ang[i]) < 0.01) ang[i] = 0;
        const target = lit[i] ? 1 : 0; litT[i] += (target - litT[i]) * Math.min(1, dt * 8);
        if (flash[i] > 0) flash[i] = Math.max(0, flash[i] - dt * 0.6);
      }
      draw();
    });
    function mix(a, b, k) { return a.map((v, i) => Math.round(v + (b[i] - v) * k)); }
    function draw() {
      const cs = S / N;
      const bg = g.createLinearGradient(0, 0, 0, S); bg.addColorStop(0, '#1b2140'); bg.addColorStop(1, '#11142a');
      g.fillStyle = bg; g.fillRect(0, 0, S, S);
      for (let i = 0; i < N * N; i++) {
        const x = (i % N) * cs, y = (i / N | 0) * cs, cx = x + cs / 2, cy = y + cs / 2;
        const wave = done ? Math.max(0, 1 - Math.abs(doneT * 6 - ((i % N) + (i / N | 0)) * 0.6)) : 0;
        g.fillStyle = (i % N + (i / N | 0)) % 2 ? '#1a1f3c' : '#1e2445';
        U.roundRect(g, x + 2, y + 2, cs - 4, cs - 4, cs * 0.12); g.fill();
        if (wave > 0) { g.fillStyle = `rgba(110,200,255,${wave * 0.35})`; U.roundRect(g, x + 2, y + 2, cs - 4, cs - 4, cs * 0.12); g.fill(); }
        const k = litT[i];
        if (flash[i] > 0) { g.strokeStyle = `rgba(90,209,166,${Math.min(1, flash[i] * 1.5)})`; g.lineWidth = 3; U.roundRect(g, x + 3, y + 3, cs - 6, cs - 6, cs * 0.12); g.stroke(); }
        g.save(); g.translate(cx, cy); g.rotate(ang[i]);
        const arms = DIRS.filter(d => tile[i] & d[2]);
        const path = () => { g.beginPath(); for (const [dx, dy] of arms) { g.moveTo(0, 0); g.lineTo(dx * cs / 2, dy * cs / 2); } };
        g.lineCap = 'butt'; g.lineJoin = 'round';
        // outer shell
        g.strokeStyle = '#0b0d1c'; g.lineWidth = cs * 0.34; path(); g.stroke();
        const [r1, g1, b1] = mix([92, 100, 150], [70, 150, 255], k);
        g.strokeStyle = `rgb(${r1},${g1},${b1})`; g.lineWidth = cs * 0.26; path(); g.stroke();
        // highlight stripe
        g.strokeStyle = `rgba(255,255,255,${0.18 + k * 0.12})`; g.lineWidth = cs * 0.06; path(); g.stroke();
        // flowing water
        if (k > 0.5) {
          g.strokeStyle = `rgba(200,235,255,${0.55 * k})`; g.lineWidth = cs * 0.08; g.setLineDash([cs * 0.08, cs * 0.12]);
          g.lineDashOffset = -t * cs * 0.9; path(); g.stroke(); g.setLineDash([]);
        }
        // joint ring
        g.fillStyle = '#0b0d1c'; g.beginPath(); g.arc(0, 0, cs * 0.17, 0, Math.PI * 2); g.fill();
        g.fillStyle = `rgb(${r1},${g1},${b1})`; g.beginPath(); g.arc(0, 0, cs * 0.13, 0, Math.PI * 2); g.fill();
        // flanges at tile edges
        for (const [dx, dy] of arms) {
          g.fillStyle = '#2b315a';
          if (dx) g.fillRect(dx * cs / 2 - (dx > 0 ? cs * 0.07 : 0), -cs * 0.19, cs * 0.07, cs * 0.38);
          else g.fillRect(-cs * 0.19, dy * cs / 2 - (dy > 0 ? cs * 0.07 : 0), cs * 0.38, cs * 0.07);
        }
        g.restore();
        if (i === src) {
          const pg = g.createRadialGradient(cx - cs * .08, cy - cs * .08, 0, cx, cy, cs * 0.3);
          pg.addColorStop(0, '#fff1c4'); pg.addColorStop(.5, '#ffb547'); pg.addColorStop(1, '#b8700f');
          g.shadowColor = 'rgba(255,181,71,.7)'; g.shadowBlur = 14;
          g.fillStyle = pg; g.beginPath(); g.arc(cx, cy, cs * 0.27, 0, Math.PI * 2); g.fill();
          g.shadowBlur = 0;
          g.fillStyle = '#3a78e0'; g.beginPath();
          const d = cs * 0.13; g.moveTo(cx, cy - d * 1.3); g.bezierCurveTo(cx + d, cy - d * 0.1, cx + d, cy + d, cx, cy + d); g.bezierCurveTo(cx - d, cy + d, cx - d, cy - d * 0.1, cx, cy - d * 1.3); g.fill();
        } else if (popc(tile[i]) === 1) {
          // house at the end of a pipe
          const s = cs * 0.22, hx = cx, hy = cy + s * 0.15;
          g.fillStyle = k > 0.5 ? '#fff1c4' : '#3a4170'; g.strokeStyle = '#0b0d1c'; g.lineWidth = 2;
          g.beginPath(); g.rect(hx - s, hy - s * 0.4, s * 2, s * 1.3); g.fill(); g.stroke();
          g.fillStyle = k > 0.5 ? '#ff6b6b' : '#59609a';
          g.beginPath(); g.moveTo(hx - s * 1.3, hy - s * 0.35); g.lineTo(hx, hy - s * 1.4); g.lineTo(hx + s * 1.3, hy - s * 0.35); g.closePath(); g.fill(); g.stroke();
          g.fillStyle = k > 0.5 ? '#ffd166' : '#1b2140'; g.fillRect(hx - s * 0.35, hy, s * 0.7, s * 0.55);
          if (k > 0.5) { g.shadowColor = '#ffd166'; g.shadowBlur = 10; g.fillRect(hx - s * 0.35, hy, s * 0.7, s * 0.55); g.shadowBlur = 0; }
        }
      }
    }
    function click(e, ccw) {
      if (done) return;
      const p = U.pos(cv.canvas, e, S, S), cs = S / N;
      const x = Math.floor(p.x / cs), y = Math.floor(p.y / cs);
      if (x < 0 || x >= N || y < 0 || y >= N) return;
      const i = y * N + x;
      hist.push([i, tile[i], 1]);
      tile[i] = ccw ? rotCCW(tile[i]) : rotCW(tile[i]);
      ang[i] += ccw ? Math.PI / 2 : -Math.PI / 2;
      moves++; started = true;
      afterChange(true);
    }
    function afterChange(snd) {
      const before = lit.filter(Boolean).length;
      computeLit();
      const after = lit.filter(Boolean).length;
      if (snd) ctx.sound(after > before ? 'pop' : 'tick');
      drawScore();
      if (lit.every(Boolean)) {
        done = true;
        const my = gid, key = 'pipes-' + N, old = U.best(key), b = hints ? old : U.best(key, moves, false);
        ctx.after(() => {
          if (my !== gid) return; // a new puzzle was started in the meantime
          drawScore();
          ctx.win(`Hamma uylar suvga ulandi! ${moves} aylantirish, ${U.fmtTime(secs)}` + (hints ? ` · ${hints} ta maslahat (rekord hisoblanmaydi)` : ''));
          if (!hints && b === moves && old !== moves) ctx.toast('Yangi rekord!');
        }, 450);
      } else ctx.status(`Ulangan: ${after}/${N * N}`);
    }
    function undo() {
      if (done || !hist.length) { if (!done) ctx.sound('error'); return; }
      const [i, m, mv] = hist.pop();
      const wasCW = rotCW(m) === tile[i];
      tile[i] = m; ang[i] += wasCW ? Math.PI / 2 : -Math.PI / 2;
      moves = Math.max(0, moves - mv);
      ctx.sound('move'); afterChange(false);
    }
    function hint() {
      if (done || !tile) return;
      const wrong = []; for (let i = 0; i < N * N; i++) if (tile[i] !== sol[i]) wrong.push(i);
      if (!wrong.length) return;
      // prefer a wrong tile that touches the watered area
      const near = wrong.filter(i => { const x = i % N, y = i / N | 0; return i === src || lit[i] || DIRS.some(([dx, dy]) => { const nx = x + dx, ny = y + dy; return nx >= 0 && nx < N && ny >= 0 && ny < N && lit[ny * N + nx]; }); });
      const i = U.pick(near.length ? near : wrong);
      hist.push([i, tile[i], 0]);
      tile[i] = sol[i]; ang[i] += Math.PI; flash[i] = 1;
      hints++; started = true;
      ctx.sound('coin'); afterChange(false);
    }
    ctx.on(window, 'keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); } });
    cv.canvas.addEventListener('click', e => click(e, false));
    cv.canvas.addEventListener('contextmenu', e => { e.preventDefault(); click(e, true); });
    reset();
  },
});
