GAMES.register({
  n: 75,
  id: 'stroop',
  name: "Rang-so'z",
  cat: 'arkada',
  icon: '🎨',
  players: '1 kishi',
  desc: "So'z qaysi rangda yozilganini tanlang — ma'nosiga aldanmang!",
  rules: "Ekranda rang nomi chiqadi, lekin u boshqa rangda bo'yalgan bo'lishi mumkin.\nSo'zning MA'NOSINI emas, uning qaysi RANGDA yozilganini tanlang.\nTo'g'ri javob +1, xato −1 (ochko 0 dan pastga tushmaydi). O'yin 30 soniya davom etadi.\nBoshqaruv: tugmalarni bosing yoki klaviaturada 1–5 raqamlari.",
  start(root, ctx) {
    const DUR = 30;
    const C = [
      { n: 'QIZIL', c: '#ff4d4d' }, { n: 'YASHIL', c: '#3fcf6e' }, { n: "KO'K", c: '#4d8dff' },
      { n: 'SARIQ', c: '#ffd93d' }, { n: 'BINAFSHA', c: '#b46bff' }];
    let state = 'idle', score, right, wrong, left, cur, overAt = 0, best = U.best('stroop'), flashT = 0;
    const timer = U.el('div', { style: 'font-size:18px;color:#9aa0c3' });
    const word = U.el('div', { style: 'font-size:min(14vw,64px);font-weight:800;letter-spacing:2px;min-height:90px;display:flex;align-items:center;justify-content:center;cursor:pointer;user-select:none' });
    const panel = U.el('div', { style: 'width:min(92vw,520px);background:#181c2f;border:1px solid #2f3555;border-radius:16px;padding:18px;display:flex;flex-direction:column;align-items:center;gap:8px;transition:box-shadow .15s' }, [timer, word]);
    const btns = U.el('div', { class: 'row', style: 'max-width:520px' });
    root.append(panel, btns);
    C.forEach((c, i) => btns.append(U.el('button', { class: 'btn', style: 'min-width:96px;justify-content:center;font-weight:700;font-size:15px;padding:12px 10px;touch-action:manipulation', onclick: () => answer(i) }, `${i + 1}. ${c.n}`)));
    word.addEventListener('click', () => { if (state !== 'play') begin(); });

    function next() {
      let w = U.rand(C.length), ink = U.rand(C.length);
      if (Math.random() < 0.8) while (ink === w) ink = U.rand(C.length);
      if (cur && ink === cur.ink && w === cur.w) w = (w + 1 + U.rand(C.length - 1)) % C.length;
      cur = { w, ink };
      word.textContent = C[w].n; word.style.color = C[ink].c;
    }
    function begin() {
      if (state === 'over' && performance.now() - overAt < 700) return;
      if (state === 'pause') { state = 'play'; next(); upd(); return; }
      score = 0; right = 0; wrong = 0; left = DUR; cur = null; state = 'play'; next(); upd();
    }
    function upd() { timer.textContent = `⏱ ${Math.ceil(left)} s · Ochko: ${score}`; ctx.status(`Ochko: ${score} · To'g'ri: ${right} · Xato: ${wrong}` + (best != null ? ` · Rekord: ${best}` : '')); }
    function answer(i) {
      if (state !== 'play') { begin(); return; }
      if (i === cur.ink) { score++; right++; panel.style.boxShadow = '0 0 0 3px #5ad1a6'; }
      else { score = Math.max(0, score - 1); wrong++; panel.style.boxShadow = '0 0 0 3px #ff6b6b'; }
      flashT = 0.2; next(); upd();
    }
    function end() {
      state = 'over'; overAt = performance.now(); best = U.best('stroop', score);
      word.textContent = 'Vaqt tugadi!'; word.style.color = '#ffb547';
      timer.textContent = `Ochko: ${score} · To'g'ri: ${right} · Xato: ${wrong} · Qayta boshlash uchun bosing`;
      ctx.status(`Vaqt tugadi! Ochko: ${score} · Rekord: ${best}`);
    }
    ctx.on(window, 'keydown', e => {
      const k = +e.key;
      if (k >= 1 && k <= C.length) { e.preventDefault(); answer(k - 1); }
      else if ((e.key === ' ' || e.key === 'Enter') && state !== 'play') { e.preventDefault(); begin(); }
    });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && state === 'play') { state = 'pause'; word.textContent = 'Pauza'; word.style.color = '#e8eaf6'; timer.textContent = 'Davom etish uchun bosing'; } });
    ctx.loop(dt => {
      if (flashT > 0) { flashT -= dt; if (flashT <= 0) panel.style.boxShadow = 'none'; }
      if (state !== 'play') return;
      const prev = Math.ceil(left); left -= dt;
      if (left <= 0) { left = 0; end(); return; }
      if (Math.ceil(left) !== prev) upd();
    });
    word.textContent = "Rang-so'z"; word.style.color = '#ffb547';
    timer.textContent = 'Boshlash uchun bosing';
    ctx.status('Boshlash uchun bosing' + (best != null ? ` · Rekord: ${best}` : ''));
  },
});
