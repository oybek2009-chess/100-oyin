GAMES.register({
  n: 74,
  id: 'typing',
  name: 'Tez yozish',
  cat: 'arkada',
  icon: 'gi:keyboard',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="typing-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1440"/><stop offset="1" stop-color="#0c1a33"/></linearGradient><linearGradient id="typing-beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#5ad1a6" stop-opacity="0"/><stop offset="1" stop-color="#9ff0cf"/></linearGradient><filter id="typing-gl" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="4"/></filter><linearGradient id="typing-key" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4270"/><stop offset="1" stop-color="#232a52"/></linearGradient></defs><rect width="320" height="200" fill="url(#typing-bg)"/><g fill="#fff"><circle cx="20" cy="20" r="1"/><circle cx="80" cy="12" r="1.3"/><circle cx="140" cy="30" r=".9"/><circle cx="300" cy="18" r="1.2"/><circle cx="250" cy="50" r="1"/><circle cx="36" cy="80" r="1"/><circle cx="296" cy="96" r=".9"/></g><g stroke="#6ea8ff" stroke-opacity=".25" stroke-width="2"><path d="M60 8v18M232 10v24M264 60v16"/></g><rect x="30" y="34" width="86" height="24" rx="12" fill="#1e2652" stroke="#6ea8ff" stroke-opacity=".6"/><g fill="#cfe0ff"><rect x="44" y="42" width="10" height="8" rx="2"/><rect x="58" y="42" width="8" height="8" rx="2"/><rect x="70" y="42" width="12" height="8" rx="2"/><rect x="86" y="42" width="16" height="8" rx="2"/></g><rect x="196" y="58" width="96" height="24" rx="12" fill="#2a1e48" stroke="#ff6b9a" stroke-opacity=".6"/><g fill="#ffd0e0"><rect x="210" y="66" width="14" height="8" rx="2"/><rect x="228" y="66" width="8" height="8" rx="2"/><rect x="240" y="66" width="12" height="8" rx="2"/><rect x="256" y="66" width="22" height="8" rx="2"/></g><rect x="96" y="80" width="124" height="34" rx="17" fill="#5ad1a6" filter="url(#typing-gl)" opacity=".7"/><rect x="96" y="80" width="124" height="34" rx="17" fill="#123a32" stroke="#5ad1a6" stroke-width="2"/><g fill="#9ff0cf"><rect x="112" y="90" width="14" height="14" rx="3"/><rect x="130" y="90" width="14" height="14" rx="3"/><rect x="148" y="90" width="14" height="14" rx="3"/></g><g fill="#4a5a7a"><rect x="166" y="90" width="14" height="14" rx="3"/><rect x="184" y="90" width="14" height="14" rx="3"/></g><rect x="164" y="88" width="2" height="18" fill="#fff"/><path d="M152 116l6 44 6-44Z" fill="url(#typing-beam)"/><g fill="#9ff0cf"><circle cx="118" cy="80" r="2"/><circle cx="210" cy="84" r="2.5"/><circle cx="196" cy="76" r="1.5"/></g><path d="M0 146h320" stroke="#ff6b6b" stroke-width="2" stroke-dasharray="8 6" opacity=".7"/><g fill="url(#typing-key)" stroke="#4a5590"><rect x="14" y="160" width="30" height="26" rx="6"/><rect x="50" y="160" width="30" height="26" rx="6"/><rect x="86" y="160" width="30" height="26" rx="6"/><rect x="122" y="160" width="30" height="26" rx="6"/><rect x="194" y="160" width="30" height="26" rx="6"/><rect x="230" y="160" width="30" height="26" rx="6"/><rect x="266" y="160" width="40" height="26" rx="6"/></g><rect x="158" y="162" width="30" height="26" rx="6" fill="#3fb98d" stroke="#9ff0cf"/><path d="M165 175h16" stroke="#e8fff6" stroke-width="3" stroke-linecap="round"/></svg>`,
  players: '1 kishi',
  desc: "Tushayotgan o'zbekcha so'zlarni pastga yetmasdan tez va to'g'ri yozing.",
  rules: "Yuqoridan o'zbekcha so'zlar tushadi — ularni pastga yetmasdan yozing.\nSo'zni pastdagi maydonga yozing: to'liq to'g'ri yozilganda u portlab yo'qoladi.\nSo'z pastdagi qizil chiziqqa yetsa bitta jon yo'qotasiz (jami 3 ta jon).\nVaqt o'tgan sari so'zlar tezroq va tez-tez tushadi.\nO' va G' ning tutuq belgisini ' (apostrof) bilan yozing: o'quvchi, g'alaba. Katta-kichik harf farqi yo'q.\nEnter yoki bo'sh joy — maydonni tozalash.\nTelefonda maydonni bosing — ekran klaviaturasi ochiladi.\nOxirida: so'zlar soni, tezlik (so'z/daqiqa, WPM) va aniqlik (%).",
  start(root, ctx) {
    const W = 480, H = 420;
    const WORDS = ("olma kitob maktab daraxt quyosh yulduz shamol yomg'ir bahor kuz qish daryo tog' dengiz osmon bulut gul non suv choy uy eshik deraza stol qalam daftar o'qituvchi o'quvchi do'st oila ona ota aka opa uka singil bola shahar qishloq ko'cha bozor mashina poyezd samolyot velosiped futbol o'yin musiqa qo'shiq rasm til so'z javob savol vaqt soat kun tun ertalab kechqurun bugun ertaga yaxshi chiroyli katta kichik tez sekin issiq sovuq yangi eski baxt bilim mehnat g'alaba yo'l ko'prik bog' meva uzum anor qovun tarvuz sabzi piyoz palov somsa lag'mon Toshkent Samarqand Buxoro Xiva Farg'ona Navoiy kompyuter telefon gazeta jurnal kutubxona bayram tabiat hayvon qush baliq ot sigir qo'y echki tulki bo'ri ayiq sher").split(' ');
    const norm = s => s.toLowerCase().replace(/[ʻʼ’‘`´]/g, "'").trim();
    let state = 'idle', words = [], score = 0, lives = 3, spawnT = 0, t = 0, typed = 0, correct = 0, chars = 0, prevLen = 0;
    let parts = [], pops = [], beams = [], shake = 0, recordToast = false, best = U.best('typing'), tt = 0, gen = 0, missedW = 0, longest = '';

    const sb = U.scoreboard(); sb.classList.add('sb4');
    root.append(U.el('style', { text: '.sblbl{display:inline-flex;align-items:center;gap:5px}.sb4 .score.p4 b{display:flex;gap:3px;align-items:center;min-height:28px}.sb4 .score.p4 b .icon:not(.off) svg *{fill:currentColor}@media (max-width:640px){.sb4 .sblbl .icon{display:none}.sb4 .score.p4 b{gap:1px}}.sb4 .score.p4 b .icon{color:#ff6b9a;filter:drop-shadow(0 0 5px rgba(255,107,154,.6))}.sb4 .score.p4 b .icon.off{color:#4a4f70;filter:none}@media (max-width:640px){.sb4{gap:6px}.sb4 .score{min-width:72px;padding:6px 10px}.sb4 .score b{font-size:20px}}' }));
    const pauseBtn = U.el('button', { class: 'btn sm', onclick: () => togglePause() }, [U.icon('lu:pause'), ' Pauza']);
    const setPause = p => pauseBtn.replaceChildren(U.icon(p ? 'lu:play' : 'lu:pause'), p ? ' Davom' : ' Pauza');
    const lab = (i, t) => U.el('span', { class: 'sblbl' }, [U.icon(i), ' ' + t]);
    const ovl = (o, ic, col) => { const ov = U.overlay(wrap, o); ov.prepend(U.icon(ic, { size: 54, color: col })); return ov; };
    root.append(U.el('div', { class: 'toolbar' }, [pauseBtn, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb);
    const cv = U.canvas(root, W, H), g = cv.ctx, wrap = U.wrapCanvas(cv);
    const input = U.el('input', { type: 'text', placeholder: "Bu yerga yozing…", autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done',
      style: 'width:min(92vw,480px);font-size:22px;font-weight:700;text-align:center;letter-spacing:.02em;min-height:54px;border-radius:16px;border:2px solid var(--line2);background:linear-gradient(180deg,var(--panel2),var(--panel));box-shadow:inset 0 2px 8px rgba(0,0,0,.35)' });
    const hint = U.el('div', { class: 'hint-text', text: "Apostrof: o' g' · Enter / bo'sh joy — tozalash" });
    root.append(input, hint);

    const stars = Array.from({ length: 70 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + .3, s: Math.random() * 12 + 4 }));
    const wpm = () => t > 3 ? Math.round(chars / 5 / (t / 60)) : 0;
    const acc = () => typed ? Math.round(correct / typed * 100) : 100;
    function board() {
      sb.set([
        { label: lab('lu:check', "So'zlar"), value: score, cls: 'p2', active: state === 'play' },
        { label: lab('lu:gauge', 'WPM'), value: wpm() },
        { label: 'Jon', value: '', cls: 'p4' },
        { label: lab('lu:trophy', 'Rekord'), value: best ?? '—', cls: 'p1' },
      ]);
      const hb = sb.querySelector('.score.p4 b');
      for (let i = 0; i < 3; i++) hb.append(U.icon('lu:heart', { size: 17, cls: i < lives ? '' : 'off' }));
    }
    function newGame() {
      gen++; missedW = 0; longest = ''; words = []; parts = []; pops = []; beams = []; score = 0; lives = 3; spawnT = 0; t = 0; typed = 0; correct = 0; chars = 0; prevLen = 0; recordToast = false;
      input.value = ''; state = 'play'; setPause(false);
      wrap.querySelectorAll('.overlay').forEach(o => o.remove());
      input.focus(); ctx.status("Yozing! So'zlar pastga yetmasin."); board();
    }
    function togglePause() {
      if (state === 'play') {
        state = 'pause'; setPause(true);
        ovl({ title: 'Pauza', text: 'Davom etish uchun tugmani bosing yoki yozishni boshlang.', button: 'Davom etish', onClick: () => togglePause() }, 'lu:pause', '#6ea8ff');
      } else if (state === 'pause') {
        state = 'play'; setPause(false); wrap.querySelectorAll('.overlay').forEach(o => o.remove()); input.focus();
      }
    }
    function spawn() {
      const used = new Set(words.map(w => w.n));
      let w; do { w = U.pick(WORDS); } while (used.has(norm(w)));
      g.font = '700 20px system-ui,sans-serif';
      const tw = g.measureText(w).width;
      const lvl = Math.min(t, 120);
      words.push({ text: w, n: norm(w), x: 14 + Math.random() * (W - tw - 28), y: -12, w: tw, vy: 28 + lvl * 0.45 + Math.random() * 12, hue: U.pick([200, 160, 280, 35]) });
    }
    function burst(x, y, col, n, sp) {
      for (let i = 0; i < n && parts.length < 180; i++) { const a = Math.random() * 6.28, v = sp * (.3 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .6 + Math.random() * .4, c: col, r: 1.5 + Math.random() * 2.5 }); }
    }
    function end() {
      state = 'over'; input.blur(); shake = 12;
      const old = best; if (score > 0) best = U.best('typing', score);
      const rec = old != null && score > old, my = gen;
      const stats = `${wpm()} WPM · aniqlik ${acc()}% · vaqt ${U.fmtTime(t)}${longest ? ' · eng uzun so\'z: ' + longest : ''}`;
      board();
      if (rec) ctx.win(`Yangi rekord: ${score} so'z! ${stats}`); else ctx.done(`O'yin tugadi! ${score} so'z · ${stats}`, 'lu:keyboard');
      ctx.after(() => my === gen && state === 'over' && ovl({ title: rec ? 'Yangi rekord!' : "O'yin tugadi", big: score + " so'z", text: `${stats} · Rekord: ${best ?? '—'}`, button: "Qayta o'ynash", onClick: newGame }, rec ? 'gi:trophy' : 'gi:keyboard', rec ? '#ffd166' : '#6ea8ff'), 500);
    }
    function onInput() {
      if (state === 'idle') { const v = input.value; newGame(); input.value = v; }
      if (state === 'pause') togglePause();
      if (state !== 'play') { input.value = ''; return; }
      const v = norm(input.value);
      if (input.value.length > prevLen) {
        const added = input.value.length - prevLen; typed += added;
        if (v && words.some(w => w.n.startsWith(v))) { correct += added; }
        else if (v) { ctx.sound('tick'); input.classList.remove('shake'); void input.offsetWidth; input.classList.add('shake'); }
      }
      if (/\s$/.test(input.value)) { input.value = ''; prevLen = 0; colorInput(); return; }
      prevLen = input.value.length;
      const i = words.findIndex(w => w.n === v);
      if (i >= 0) {
        const w = words.splice(i, 1)[0]; score++; chars += w.n.length + 1; if (w.text.length > longest.length) longest = w.text;
        const cx = w.x + w.w / 2;
        beams.push({ x: cx, y: w.y, life: .25 });
        burst(cx, w.y, `hsl(${w.hue},90%,70%)`, 22, 170);
        pops.push({ x: cx, y: w.y - 6, txt: '+1', life: 1 });
        ctx.sound('pop');
        if (best != null && score > best && !recordToast) { recordToast = true; ctx.toast('Yangi rekord!'); }
        input.value = ''; prevLen = 0; board();
      }
      colorInput();
    }
    function colorInput() {
      const v = norm(input.value);
      const ok = !v || words.some(w => w.n.startsWith(v));
      input.style.borderColor = !v ? 'var(--line2)' : ok ? '#5ad1a6' : '#ff6b6b';
      input.style.color = ok ? '' : '#ffb3b3';
    }
    input.addEventListener('input', onInput);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); input.value = ''; prevLen = 0; colorInput(); if (state === 'over') newGame(); } });

    function update(dt) {
      t += dt; spawnT -= dt;
      if (spawnT <= 0 || words.length === 0) { spawn(); spawnT = Math.max(1.1, 3 - t * 0.02); }
      for (const w of words) w.y += w.vy * dt;
      for (let i = words.length - 1; i >= 0; i--) if (words[i].y > H - 18) {
        const w = words.splice(i, 1)[0]; lives--; shake = 10;
        burst(w.x + w.w / 2, H - 18, '#ff6b6b', 26, 200);
        pops.push({ x: w.x + w.w / 2, y: H - 40, txt: '✕ ' + w.text, life: 1, bad: true });
        ctx.sound('error'); board();
        if (lives <= 0) return end();
      }
      if (Math.floor(t) !== Math.floor(t - dt)) board();
    }
    function draw() {
      g.save();
      if (shake > 0) g.translate((Math.random() - .5) * shake, (Math.random() - .5) * shake);
      const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0f1638'); bg.addColorStop(.6, '#1a1640'); bg.addColorStop(1, '#2a1330');
      g.fillStyle = bg; g.fillRect(-10, -10, W + 20, H + 20);
      for (const s of stars) { g.globalAlpha = .35 + .35 * Math.sin(tt * 2 + s.x); g.fillStyle = '#cfe0ff'; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      // danger zone
      const dz = g.createLinearGradient(0, H - 70, 0, H); dz.addColorStop(0, 'rgba(255,107,107,0)'); dz.addColorStop(1, 'rgba(255,107,107,.28)');
      g.fillStyle = dz; g.fillRect(0, H - 70, W, 70);
      g.save(); g.shadowColor = '#ff6b6b'; g.shadowBlur = 12; g.strokeStyle = 'rgba(255,107,107,.85)'; g.lineWidth = 2; g.setLineDash([10, 8]); g.lineDashOffset = -tt * 30;
      g.beginPath(); g.moveTo(0, H - 18); g.lineTo(W, H - 18); g.stroke(); g.restore();
      // beams
      for (const b of beams) { g.globalAlpha = b.life / .25; const lg = g.createLinearGradient(0, H, 0, b.y); lg.addColorStop(0, 'rgba(90,209,166,0)'); lg.addColorStop(1, '#b8f5df'); g.strokeStyle = lg; g.lineWidth = 4; g.beginPath(); g.moveTo(W / 2, H); g.lineTo(b.x, b.y); g.stroke(); }
      g.globalAlpha = 1;
      // words
      const v = norm(input.value);
      g.textBaseline = 'middle'; g.font = '700 20px system-ui,sans-serif';
      for (const w of words) {
        const match = v && w.n.startsWith(v), danger = w.y > H * .68;
        const x = w.x - 10, y = w.y - 16, bw = w.w + 20;
        g.save();
        g.shadowColor = match ? '#5ad1a6' : danger ? '#ff6b6b' : `hsla(${w.hue},90%,65%,.6)`; g.shadowBlur = match ? 18 : 10;
        const pg = g.createLinearGradient(0, y, 0, y + 32);
        pg.addColorStop(0, danger ? '#5a2238' : `hsl(${w.hue},45%,28%)`); pg.addColorStop(1, danger ? '#3a1426' : `hsl(${w.hue},45%,18%)`);
        g.fillStyle = pg; U.roundRect(g, x, y, bw, 32, 16); g.fill(); g.restore();
        g.strokeStyle = match ? '#5ad1a6' : danger ? 'rgba(255,107,107,.7)' : `hsla(${w.hue},80%,70%,.45)`; g.lineWidth = match ? 2 : 1;
        U.roundRect(g, x + .5, y + .5, bw - 1, 31, 15.5); g.stroke();
        g.textAlign = 'left';
        g.fillStyle = danger ? '#ffc2c2' : '#eef0ff'; g.fillText(w.text, w.x, w.y);
        if (match) { g.fillStyle = '#5ad1a6'; g.fillText(w.text.slice(0, v.length), w.x, w.y); }
      }
      // particles & popups
      for (const p of parts) { g.globalAlpha = Math.max(0, p.life); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1; g.textAlign = 'center'; g.font = '800 18px system-ui,sans-serif';
      for (const p of pops) { g.globalAlpha = Math.min(1, p.life * 1.5); g.fillStyle = p.bad ? '#ff6b6b' : '#5ad1a6'; g.fillText(p.txt, p.x, p.y); }
      g.globalAlpha = 1;
      g.restore();
    }
    ctx.on(cv.canvas, 'pointerdown', e => { e.preventDefault(); if (state === 'play') input.focus(); });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') togglePause(); });
    ctx.loop(dt => {
      tt += dt;
      if (state === 'play') update(dt);
      if (state !== 'pause') {
        for (const p of parts) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 120 * dt; p.vx *= .97; p.life -= dt; }
        parts = parts.filter(p => p.life > 0);
        for (const p of pops) { p.y -= 40 * dt; p.life -= dt; }
        pops = pops.filter(p => p.life > 0);
        for (const b of beams) b.life -= dt; beams = beams.filter(b => b.life > 0);
        shake = Math.max(0, shake - dt * 40);
        for (const s of stars) { s.y += s.s * dt; if (s.y > H) { s.y = 0; s.x = Math.random() * W; } }
      }
      draw();
    });
    board();
    ovl({ title: 'Tez yozish', text: "So'zlarni pastga yetmasdan yozing. Boshlash uchun tugmani bosing yoki darhol yozishni boshlang.", big: best != null ? 'Rekord: ' + best : null, button: 'Boshlash', onClick: newGame }, 'gi:keyboard', '#6ea8ff');
    ctx.status('Boshlash uchun «Boshlash» ni bosing');
  },
});
