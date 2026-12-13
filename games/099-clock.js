GAMES.register({
  n: 99,
  id: 'clock',
  name: "Soatni o'qi",
  cat: 'aql',
  icon: '🕰️',
  players: '1 kishi',
  desc: "Mexanik soat qancha vaqtni ko'rsatyapti? To'g'ri javobni tanlang.",
  rules: "Ekranda strelkali soat chiziladi. Qisqa yo'g'on strelka — soat, uzun strelka — daqiqa.\n4 ta variantdan soat ko'rsatayotgan vaqtni tanlang (sichqoncha/barmoq yoki klaviatura 1–4).\n10 ta savol: avval chorak soatlar, keyin 5 daqiqalik, oxirida istalgan daqiqa.\nVaqt 12 soatlik formatda yoziladi (masalan 3:25).\nRekord — eng ko'p to'g'ri javob.",
  start(root, ctx) {
    const ROUNDS = 10;
    let qi, score, answered, cur;
    const top = U.el('div', { class: 'row', style: 'gap:18px' });
    root.append(top);
    const W = 300;
    const { ctx: g } = U.canvas(root, W, W);
    const opts = U.el('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;max-width:420px' });
    const nextB = U.el('button', { class: 'btn primary', text: 'Keyingi ➜', onclick: e => { e.currentTarget.blur(); next(); } });
    root.append(opts, nextB);
    ctx.on(window, 'keydown', e => {
      if (!answered && /^[1-4]$/.test(e.key)) { const b = opts.children[+e.key - 1]; if (b) b.click(); }
      else if (e.key === 'Enter' && answered) { e.preventDefault(); next(); }
    });
    const fmt = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
    function drawClock(h, m) {
      const c = W / 2, R = 135;
      g.clearRect(0, 0, W, W);
      g.fillStyle = '#0b0e1a'; g.fillRect(0, 0, W, W);
      g.beginPath(); g.arc(c, c, R, 0, Math.PI * 2); g.fillStyle = '#f4f1e8'; g.fill();
      g.lineWidth = 6; g.strokeStyle = '#ffb547'; g.stroke();
      for (let i = 0; i < 60; i++) {
        const a = i / 60 * Math.PI * 2, big = i % 5 === 0;
        const r1 = R - (big ? 16 : 8), r2 = R - 4;
        g.beginPath(); g.moveTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1); g.lineTo(c + Math.sin(a) * r2, c - Math.cos(a) * r2);
        g.lineWidth = big ? 3 : 1; g.strokeStyle = '#333'; g.stroke();
      }
      g.fillStyle = '#222'; g.font = 'bold 22px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; g.fillText(String(i), c + Math.sin(a) * (R - 34), c - Math.cos(a) * (R - 34)); }
      const hand = (ang, len, w, col) => { g.beginPath(); g.moveTo(c - Math.sin(ang) * 14, c + Math.cos(ang) * 14); g.lineTo(c + Math.sin(ang) * len, c - Math.cos(ang) * len); g.lineWidth = w; g.lineCap = 'round'; g.strokeStyle = col; g.stroke(); };
      hand(((h % 12) + m / 60) / 12 * Math.PI * 2, R * 0.5, 8, '#1b1b1b');
      hand(m / 60 * Math.PI * 2, R * 0.8, 4, '#2c387d');
      g.beginPath(); g.arc(c, c, 7, 0, Math.PI * 2); g.fillStyle = '#d9577f'; g.fill();
    }
    function reset() { qi = -1; score = 0; answered = true; nextB.textContent = 'Keyingi ➜'; next(); }
    function next() {
      if (qi >= ROUNDS) { reset(); return; }
      if (!answered) return;
      if (qi === ROUNDS - 1) {
        qi = ROUNDS;
        const b = U.best('clock', score);
        top.innerHTML = ''; opts.innerHTML = '';
        g.clearRect(0, 0, W, W); g.fillStyle = '#0b0e1a'; g.fillRect(0, 0, W, W);
        g.fillStyle = '#e8eaf6'; g.font = 'bold 30px system-ui, sans-serif'; g.textAlign = 'center';
        g.fillText(`${score} / ${ROUNDS}`, W / 2, W / 2 - 10);
        g.font = '48px system-ui, sans-serif'; g.fillText(score >= 8 ? '🏆' : score >= 5 ? '👍' : '⏰', W / 2, W / 2 + 50);
        nextB.textContent = "Yana o'ynash";
        ctx.status(`O'yin tugadi! ${score} / ${ROUNDS} to'g'ri. Rekord: ${b}`);
        return;
      }
      qi++; answered = false;
      const step = qi < 3 ? 15 : qi < 7 ? 5 : 1;
      const h = U.randInt(1, 12), m = U.rand(60 / step) * step;
      cur = fmt(h, m);
      const wrap = x => ((x - 1) % 12 + 12) % 12 + 1;
      const cand = new Set();
      // classic confusions: swapped hands, off by an hour, off by 5/15 minutes, mirror
      const swH = m === 0 ? 12 : Math.round(m / 5) === 0 ? 12 : Math.round(m / 5) > 12 ? 12 : Math.round(m / 5);
      cand.add(fmt(swH, (h % 12) * 5));
      cand.add(fmt(wrap(h + 1), m)); cand.add(fmt(wrap(h - 1), m));
      cand.add(fmt(h, (m + 30) % 60));
      cand.add(fmt(h, (60 - m) % 60));
      cand.add(fmt(h, (m + 5) % 60)); cand.add(fmt(h, (m + 55) % 60));
      cand.add(fmt(wrap(12 - h), m));
      cand.delete(cur);
      const wrong = U.shuffle([...cand]).slice(0, 3);
      const choices = U.shuffle([cur, ...wrong]);
      drawClock(h, m);
      top.innerHTML = '';
      top.append(U.el('span', { text: `Savol ${qi + 1} / ${ROUNDS}` }), U.el('span', { style: 'color:#5ad1a6', text: `Ball: ${score}` }), U.el('span', { class: 'muted', text: `Rekord: ${U.best('clock') ?? 0}` }));
      opts.innerHTML = '';
      choices.forEach((c, i) => {
        const b = U.el('button', { class: 'btn', style: 'justify-content:center;padding:14px 8px;font-size:22px;font-variant-numeric:tabular-nums' }, [U.el('span', { class: 'muted', style: 'font-size:13px', text: `${i + 1}.` }), c]);
        b.onclick = () => {
          b.blur(); if (answered) return; answered = true;
          const ok = c === cur; if (ok) score++;
          [...opts.children].forEach((x, j) => {
            if (choices[j] === cur) { x.style.background = '#5ad1a6'; x.style.color = '#10231c'; x.style.borderColor = '#5ad1a6'; }
            else if (x === b) { x.style.background = '#5a2430'; x.style.borderColor = '#ff6b6b'; }
          });
          top.children[1].textContent = `Ball: ${score}`;
          nextB.style.visibility = '';
          nextB.textContent = qi === ROUNDS - 1 ? 'Natija ➜' : 'Keyingi ➜';
          ctx.status(ok ? "To'g'ri! ✔" : `Noto'g'ri. Soat ${cur} ni ko'rsatyapti`);
        };
        opts.append(b);
      });
      nextB.style.visibility = 'hidden';
      ctx.status('Soat nechchi?');
    }
    reset();
  },
});
