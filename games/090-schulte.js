GAMES.register({
  n: 90,
  id: 'schulte',
  name: 'Shulte jadvali',
  cat: 'aql',
  icon: '👁️',
  players: '1 kishi',
  desc: "1 dan 25 gacha sonlarni tartib bilan imkon qadar tez bosing.",
  rules: "5×5 jadvalda 1 dan 25 gacha sonlar aralash joylashgan.\nSonlarni tartib bilan bosing: 1, 2, 3 … 25. Birinchi bosishda vaqt boshlanadi.\nNoto'g'ri bosish +2 soniya jarima.\n\"Yordam\" yoqilsa, topilgan sonlar xiralashadi. O'chirilsa — qiyinroq.\nRekord — eng tez vaqt.",
  start(root, ctx) {
    let order, next, t0, running, done, penalty, fade = true;
    const top = U.el('div', { class: 'row', style: 'gap:18px;font-size:17px' });
    const board = U.el('div', { class: 'board', style: 'grid-template-columns:repeat(5,minmax(0,72px));width:100%;max-width:392px' });
    const fadeB = U.el('button', { class: 'btn', onclick: () => { fade = !fade; fadeB.textContent = `Yordam: ${fade ? 'yoqilgan' : "o'chirilgan"}`; reset(); } }, 'Yordam: yoqilgan');
    root.append(top, board, U.el('div', { class: 'row' }, [fadeB, U.el('button', { class: 'btn primary', text: 'Yangi jadval', onclick: reset })]));
    const timeEl = U.el('span'), nextEl = U.el('span', { style: 'color:#ffb547' }), bestEl = U.el('span', { class: 'muted' });
    top.append(nextEl, timeEl, bestEl);
    const fmt = s => s.toFixed(1) + ' s';
    const elapsed = () => (performance.now() - t0) / 1000 + penalty;
    function reset() {
      order = U.shuffle(Array.from({ length: 25 }, (_, i) => i + 1));
      next = 1; running = false; done = false; penalty = 0;
      board.innerHTML = '';
      const colors = ['#e8eaf6', '#ffb547', '#5ad1a6', '#8fb3ff', '#ff9ec0'];
      for (const n of order) {
        const c = U.el('div', { class: 'cell', style: `aspect-ratio:1;font-size:28px;color:${U.pick(colors)};transition:opacity .2s,background .2s` }, String(n));
        c.addEventListener('pointerdown', e => { e.preventDefault(); hit(n, c); });
        board.append(c);
      }
      timeEl.textContent = '⏱ 0.0 s'; nextEl.textContent = 'Keyingi: 1';
      const b = U.best('schulte' + (fade ? '' : '-hard'), null);
      bestEl.textContent = `Rekord: ${b == null ? '—' : fmt(b)}`;
      ctx.status('1 ni bosing — vaqt boshlanadi');
    }
    function hit(n, c) {
      if (done) return;
      if (n === next) {
        if (!running) { running = true; t0 = performance.now(); }
        if (fade) { c.style.opacity = '0.25'; }
        c.style.background = '#2c4a40';
        ctx.after(() => { if (!fade) c.style.background = ''; }, 150);
        next++;
        if (next > 25) {
          done = true; running = false;
          const t = Math.round(elapsed() * 10) / 10;
          const old = U.best('schulte' + (fade ? '' : '-hard'), null);
          const b = U.best('schulte' + (fade ? '' : '-hard'), t, false);
          timeEl.textContent = '⏱ ' + fmt(t); nextEl.textContent = '✔';
          bestEl.textContent = `Rekord: ${fmt(b)}`;
          ctx.status(`Tayyor! 🎉 Vaqtingiz: ${fmt(t)}${old == null || t < old ? ' — yangi rekord!' : ''}`);
          return;
        }
        nextEl.textContent = `Keyingi: ${next}`;
        ctx.status(`Keyingi son: ${next}`);
      } else if (n > next) {
        if (running) penalty += 2;
        c.style.background = '#5a2430';
        ctx.after(() => { c.style.background = ''; }, 250);
        ctx.status(`Xato! ${next} ni qidiring${running ? ' (+2 s)' : ''}`);
      }
    }
    ctx.loop(() => { if (running) timeEl.textContent = '⏱ ' + fmt(elapsed()); });
    reset();
  },
});
