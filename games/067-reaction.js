GAMES.register({
  n: 67,
  id: 'reaction',
  name: 'Reaksiya',
  cat: 'arkada',
  icon: '⚡',
  players: '1 kishi',
  desc: "Ekran yashil bo'lishi bilan bosing — reaksiyangizni millisekundlarda o'lchang.",
  rules: "Panelni bosing — u qizil bo'ladi. Kuting!\nPanel yashil bo'lishi bilan iloji boricha tez bosing.\nYashildan oldin bossangiz — \"Juda erta!\" va o'sha urinish qaytadan boshlanadi.\n5 ta urinishning o'rtachasi hisoblanadi. Kamroq — yaxshiroq.\nBoshqaruv: sichqoncha, barmoq yoki Space/Enter.",
  start(root, ctx) {
    const ROUNDS = 5;
    let state = 'idle', times = [], goAt = 0, token = 0, best = U.best('reaction', null);
    const big = U.el('div', { style: 'font-size:30px;font-weight:700' });
    const small = U.el('div', { style: 'font-size:17px;margin-top:8px;opacity:.9' });
    const panel = U.el('div', { style: 'width:min(92vw,520px);height:320px;border-radius:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;cursor:pointer;padding:16px;touch-action:manipulation;transition:background .08s' }, [big, small]);
    const list = U.el('div', { class: 'row' });
    root.append(panel, list);
    const COL = { idle: '#22273f', wait: '#b83a3a', go: '#2fae6f', early: '#7a4a12', shown: '#2a3a6a', done: '#22273f' };

    function show(st, a, b) { state = st; panel.style.background = COL[st]; big.textContent = a; small.textContent = b || ''; }
    function renderList() {
      list.innerHTML = '';
      for (let i = 0; i < ROUNDS; i++) list.append(U.el('div', { class: 'btn', style: 'cursor:default;min-width:76px;justify-content:center' + (times[i] != null ? '' : ';opacity:.4') }, times[i] != null ? times[i] + ' ms' : `${i + 1}`));
    }
    function arm() {
      const my = ++token;
      show('wait', 'Kuting…', 'Yashil bo\'lganda bosing'); ctx.status(`Urinish ${times.length + 1}/${ROUNDS}: kuting…`);
      ctx.after(() => { if (my !== token || state !== 'wait') return; goAt = performance.now(); show('go', 'BOSING!', ''); }, 1200 + Math.random() * 2800);
    }
    function press() {
      if (state === 'done' && performance.now() - goAt < 800) return;
      if (state === 'idle' || state === 'done') { times = []; renderList(); arm(); return; }
      if (state === 'wait') { token++; show('early', 'Juda erta! ✋', 'Qayta urinish uchun bosing'); ctx.status('Juda erta! Yashilni kuting.'); return; }
      if (state === 'early') { arm(); return; }
      if (state === 'go') {
        const ms = Math.round(performance.now() - goAt);
        times.push(ms); renderList();
        if (times.length >= ROUNDS) {
          const avg = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
          best = U.best('reaction', avg, false);
          show('done', `O'rtacha: ${avg} ms`, `Rekord: ${best} ms · Qayta boshlash uchun bosing`);
          ctx.status(`Natija: ${avg} ms` + (avg <= best ? ' — yangi rekord! 🎉' : '') + ` · Rekord: ${best} ms`);
        } else {
          show('shown', `${ms} ms`, `${times.length}/${ROUNDS} · Keyingisi uchun bosing`);
          ctx.status(`Urinish ${times.length}/${ROUNDS}: ${ms} ms`);
        }
        return;
      }
      if (state === 'shown') arm();
    }
    panel.addEventListener('pointerdown', e => { e.preventDefault(); press(); });
    ctx.on(window, 'keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); press(); } });
    ctx.on(document, 'visibilitychange', () => { if (document.hidden && (state === 'wait' || state === 'go')) { token++; show('early', 'Pauza', 'Davom etish uchun bosing'); } });
    show('idle', 'Reaksiya testi', 'Boshlash uchun bosing');
    renderList();
    ctx.status(best != null ? `Rekord: ${best} ms` : 'Boshlash uchun bosing');
  },
});
