GAMES.register({
  n: 66,
  id: 'whack',
  name: "Ko'rsichqonni ur",
  cat: 'arkada',
  icon: '🔨',
  players: '1 kishi',
  desc: "Inlardan chiqqan ko'rsichqonlarni 30 soniya ichida tez urib qoling.",
  rules: "9 ta in bor. Ko'rsichqon chiqqanda uni tezda bosing: +1 ochko.\nOltin ko'rsichqon — +3 ochko. Bombani bossangiz −2 ochko!\nVaqt o'tgan sari ular tezroq yashirinadi. O'yin 30 soniya davom etadi.\nBoshqaruv: sichqoncha yoki barmoq bilan bosing; klaviaturada 1–9 raqamlari (telefon tugmalari tartibida: 7-8-9 yuqori qator).",
  start(root, ctx) {
    const DUR = 30;
    let state = 'idle', score, left, holes, spawnT, best = U.best('whack'), overAt = 0;
    const board = U.el('div', { class: 'board', style: 'grid-template-columns:repeat(3,min(29vw,110px));gap:8px;padding:10px;background:#3b2f1f;border-radius:16px' });
    const info = U.el('div', { style: 'font-size:18px;color:#e8eaf6' });
    const startBtn = U.el('button', { class: 'btn primary', onclick: () => (state === 'pause' ? resume() : begin()) }, 'Boshlash uchun bosing');
    root.append(info, board, startBtn);
    const cells = [];
    for (let i = 0; i < 9; i++) {
      const face = U.el('div', { style: 'font-size:min(13vw,54px);transition:transform .09s;transform:translateY(110%)' }, '');
      const c = U.el('div', { class: 'cell', style: 'height:min(29vw,110px);position:relative;overflow:hidden;background:radial-gradient(ellipse at 50% 85%,#1a120a 0 38%,#5c4630 40% 100%);touch-action:manipulation' }, [face]);
      c.addEventListener('pointerdown', e => { e.preventDefault(); whack(i); });
      board.append(c); cells.push({ c, face });
    }
    function begin() {
      if (state === 'play') return;
      if (state === 'over' && performance.now() - overAt < 500) return;
      score = 0; left = DUR; spawnT = 0.4; holes = Array.from({ length: 9 }, () => ({ kind: null, t: 0, hit: false }));
      state = 'play'; startBtn.style.visibility = 'hidden'; render();
    }
    function whack(i) {
      if (state !== 'play') { if (state === 'pause') resume(); else begin(); return; }
      const h = holes[i];
      if (!h.kind || h.hit) return;
      h.hit = true; h.t = Math.min(h.t, 0.25);
      if (h.kind === 'mole') score += 1; else if (h.kind === 'gold') score += 3; else score = Math.max(0, score - 2);
      render();
    }
    function render() {
      info.textContent = state === 'idle' ? `${DUR} soniya. Tayyormisiz?` : `⏱ ${Math.ceil(left)} s   ·   Ochko: ${score}`;
      if (holes) holes.forEach((h, i) => {
        const f = cells[i].face;
        f.textContent = h.hit ? (h.kind === 'bomb' ? '💥' : '💫') : h.kind === 'mole' ? '🐹' : h.kind === 'gold' ? '🌟' : h.kind === 'bomb' ? '💣' : '';
        f.style.transform = h.kind ? 'translateY(0)' : 'translateY(110%)';
      });
      if (state === 'play') ctx.status(`Ochko: ${score} · Qolgan vaqt: ${Math.ceil(left)} s` + (best != null ? ` · Rekord: ${best}` : ''));
    }
    function end() {
      state = 'over'; overAt = performance.now(); best = U.best('whack', score);
      holes.forEach(h => { h.kind = null; });
      render(); info.textContent = `Vaqt tugadi! Ochko: ${score}`;
      ctx.status(`Vaqt tugadi! Ochko: ${score} · Rekord: ${best}` + (score >= best && score > 0 ? ' 🎉' : ''));
      startBtn.textContent = 'Qayta boshlash uchun bosing'; startBtn.style.visibility = 'visible';
    }
    ctx.on(window, 'keydown', e => {
      const map = { '7': 0, '8': 1, '9': 2, '4': 3, '5': 4, '6': 5, '1': 6, '2': 7, '3': 8 };
      if (map[e.key] != null) { e.preventDefault(); whack(map[e.key]); }
      else if ((e.key === ' ' || e.key === 'Enter') && state !== 'play') { e.preventDefault(); state === 'pause' ? resume() : begin(); }
    });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') { state = 'pause'; startBtn.textContent = 'Davom etish'; startBtn.style.visibility = 'visible'; } });
    function resume() { if (state === 'pause') { state = 'play'; startBtn.style.visibility = 'hidden'; } }
    ctx.loop(dt => {
      if (state !== 'play') return;
      left -= dt;
      if (left <= 0) { left = 0; end(); return; }
      const prog = 1 - left / DUR;
      let changed = false;
      for (const h of holes) if (h.kind) { h.t -= dt; if (h.t <= 0) { h.kind = null; h.hit = false; changed = true; } }
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = 0.75 - prog * 0.4 + Math.random() * 0.2;
        const free = holes.map((h, i) => h.kind ? -1 : i).filter(i => i >= 0);
        const nSpawn = prog > 0.5 && Math.random() < 0.4 ? 2 : 1;
        for (let k = 0; k < nSpawn && free.length; k++) {
          const i = free.splice(U.rand(free.length), 1)[0], r = Math.random();
          holes[i] = { kind: r < 0.12 ? 'bomb' : r < 0.2 ? 'gold' : 'mole', t: (1.15 - prog * 0.5) * (r >= 0.12 && r < 0.2 ? 0.7 : 1), hit: false };
        }
        changed = true;
      }
      if (changed || Math.ceil(left) !== Math.ceil(left + dt)) render();
    });
    render();
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best}` : ''));
  },
});
