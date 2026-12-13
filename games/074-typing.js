GAMES.register({
  n: 74,
  id: 'typing',
  name: 'Tez yozish',
  cat: 'arkada',
  icon: '⌨️',
  players: '1 kishi',
  desc: "Tushayotgan o'zbekcha so'zlarni pastga yetmasdan tez va to'g'ri yozing.",
  rules: "Yuqoridan o'zbekcha so'zlar tushadi. So'zni maydonga yozing — to'liq to'g'ri yozilganda u yo'qoladi.\nSo'z pastga yetib kelsa bitta jon yo'qotasiz (3 ta jon). Vaqt o'tgan sari so'zlar tezlashadi.\nO'ning tutuq belgisini ' (apostrof) bilan yozing: o'quvchi, g'alaba. Katta-kichik harf farqi yo'q.\nEnter yoki bo'sh joy — maydonni tozalash.\nOxirida: so'zlar soni, tezlik (so'z/daqiqa, WPM) va aniqlik (%).",
  start(root, ctx) {
    const W = 480, H = 420;
    const WORDS = ("olma kitob maktab daraxt quyosh yulduz shamol yomg'ir bahor kuz qish daryo tog' dengiz osmon bulut gul non suv choy uy eshik deraza stol qalam daftar o'qituvchi o'quvchi do'st oila ona ota aka opa uka singil bola shahar qishloq ko'cha bozor mashina poyezd samolyot velosiped futbol o'yin musiqa qo'shiq rasm til so'z javob savol vaqt soat kun tun ertalab kechqurun bugun ertaga yaxshi chiroyli katta kichik tez sekin issiq sovuq yangi eski baxt bilim mehnat g'alaba yo'l ko'prik bog' meva uzum anor qovun tarvuz sabzi piyoz palov somsa lag'mon Toshkent Samarqand Buxoro Xiva Farg'ona Navoiy kompyuter telefon gazeta jurnal kutubxona bayram tabiat hayvon qush baliq ot sigir qo'y echki tulki bo'ri ayiq sher").split(' ');
    const norm = s => s.toLowerCase().replace(/[ʻʼ’‘`´]/g, "'").trim();
    const { canvas: cv, ctx: g } = U.canvas(root, W, H);
    const input = U.el('input', { type: 'text', placeholder: "Bu yerga yozing…", autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', style: 'width:min(92vw,480px);font-size:20px;text-align:center' });
    root.append(input);
    let state = 'idle', words, score, lives, spawnT, t, typed, correct, chars, overAt = 0, fx = [], prevLen = 0;
    let best = U.best('typing');

    function newGame() {
      words = []; fx = []; score = 0; lives = 3; spawnT = 0; t = 0; typed = 0; correct = 0; chars = 0; prevLen = 0;
      input.value = ''; state = 'play'; input.focus(); upd();
    }
    const wpm = () => t > 3 ? Math.round(chars / 5 / (t / 60)) : 0;
    const acc = () => typed ? Math.round(correct / typed * 100) : 100;
    function upd() { ctx.status(`So'zlar: ${score} · ${wpm()} WPM · Aniqlik: ${acc()}% · Jon: ${'❤️'.repeat(Math.max(0, lives))}` + (best != null ? ` · Rekord: ${best}` : '')); }
    function spawn() {
      const used = new Set(words.map(w => norm(w.text)));
      let w; do { w = U.pick(WORDS); } while (used.has(norm(w)));
      g.font = 'bold 20px system-ui,sans-serif';
      const tw = g.measureText(w).width;
      const lvl = Math.min(t, 120);
      words.push({ text: w, n: norm(w), x: 10 + Math.random() * (W - tw - 20), y: -10, w: tw, vy: 28 + lvl * 0.45 + Math.random() * 12 });
    }
    function end() {
      state = 'over'; overAt = performance.now(); best = U.best('typing', score); input.blur();
      ctx.status(`O'yin tugadi! So'zlar: ${score} · ${wpm()} WPM · Aniqlik: ${acc()}% · Rekord: ${best}`);
    }
    function onInput() {
      if (state === 'idle' || (state === 'over' && performance.now() - overAt > 800)) { const v = input.value; newGame(); input.value = v; }
      if (state === 'pause') state = 'play';
      if (state !== 'play') { input.value = ''; return; }
      const v = norm(input.value);
      if (input.value.length > prevLen) {
        const added = input.value.length - prevLen; typed += added;
        if (v && words.some(w => w.n.startsWith(v))) correct += added;
      }
      if (/\s$/.test(input.value)) { input.value = ''; prevLen = 0; return; }
      prevLen = input.value.length;
      const i = words.findIndex(w => w.n === v);
      if (i >= 0) {
        const w = words.splice(i, 1)[0]; score++; chars += w.n.length + 1;
        fx.push({ x: w.x + w.w / 2, y: w.y, t: 0.6, txt: w.text });
        input.value = ''; prevLen = 0; upd();
      }
    }
    input.addEventListener('input', onInput);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); input.value = ''; prevLen = 0; if (state !== 'play') onInput(); } });
    function update(dt) {
      t += dt; spawnT -= dt;
      if (spawnT <= 0 || words.length === 0) { spawn(); spawnT = Math.max(1.1, 3 - t * 0.02); }
      for (const w of words) w.y += w.vy * dt;
      for (let i = words.length - 1; i >= 0; i--) if (words[i].y > H - 14) {
        const w = words.splice(i, 1)[0]; lives--; fx.push({ x: w.x + w.w / 2, y: H - 30, t: 0.6, txt: '✕ ' + w.text, bad: true }); upd();
        if (lives <= 0) return end();
      }
      if (Math.floor(t) !== Math.floor(t - dt)) upd();
    }
    function overlay(tt, s, s2) {
      g.fillStyle = 'rgba(11,14,26,.8)'; g.fillRect(0, 0, W, H);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = '#ffb547'; g.font = 'bold 30px system-ui,sans-serif'; g.fillText(tt, W / 2, H / 2 - 30);
      g.fillStyle = '#e8eaf6'; g.font = '17px system-ui,sans-serif'; g.fillText(s, W / 2, H / 2 + 8);
      if (s2) g.fillText(s2, W / 2, H / 2 + 36);
    }
    function draw(dt) {
      g.fillStyle = '#0b0e1a'; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,107,107,.15)'; g.fillRect(0, H - 14, W, 14);
      if (words) {
        const v = norm(input.value);
        g.textAlign = 'left'; g.textBaseline = 'middle'; g.font = 'bold 20px system-ui,sans-serif';
        for (const w of words) {
          const match = v && w.n.startsWith(v);
          g.fillStyle = 'rgba(34,39,63,.85)'; g.fillRect(w.x - 6, w.y - 14, w.w + 12, 28);
          g.fillStyle = w.y > H * 0.7 ? '#ff9b9b' : '#e8eaf6'; g.fillText(w.text, w.x, w.y);
          if (match) { g.fillStyle = '#5ad1a6'; g.fillText(w.text.slice(0, v.length), w.x, w.y); }
        }
        g.textAlign = 'center'; g.font = 'bold 18px system-ui,sans-serif';
        for (const f of fx) { if (state === 'play') { f.t -= dt; f.y -= 40 * dt; } g.globalAlpha = Math.max(0, f.t / 0.6); g.fillStyle = f.bad ? '#ff6b6b' : '#5ad1a6'; g.fillText(f.txt, f.x, f.y); }
        g.globalAlpha = 1; fx = fx.filter(f => f.t > 0);
        g.fillStyle = '#9aa0c3'; g.font = '15px system-ui,sans-serif'; g.textAlign = 'left'; g.textBaseline = 'top';
        g.fillText(`So'zlar ${score}   ${wpm()} WPM   ${acc()}%`, 10, 8); g.textAlign = 'right'; g.fillText('❤️'.repeat(Math.max(0, lives)), W - 10, 8);
      }
      if (state === 'idle') overlay('Tez yozish', 'Boshlash uchun bosing', "yoki maydonga yozishni boshlang");
      else if (state === 'pause') overlay('Pauza', 'Davom etish uchun bosing');
      else if (state === 'over') overlay("O'yin tugadi", `So'zlar: ${score} · ${wpm()} WPM · Aniqlik: ${acc()}%`, 'Qayta boshlash uchun bosing');
    }
    ctx.on(cv, 'pointerdown', e => {
      e.preventDefault();
      if (state === 'idle' || (state === 'over' && performance.now() - overAt > 600)) newGame();
      else if (state === 'pause') state = 'play';
      input.focus();
    });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') state = 'pause'; });
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best} so'z` : ''));
    ctx.loop(dt => { if (state === 'play') update(dt); draw(dt); });
  },
});
