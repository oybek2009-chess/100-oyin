GAMES.register({
  n: 24,
  id: 'lights-out',
  name: `Chiroqlarni o'chir`,
  cat: 'boshqotirma',
  icon: '💡',
  players: '1 kishi',
  desc: `Barcha chiroqlarni o'chiring — har bosish qo'shnilarni ham almashtiradi.`,
  rules: `5×5 maydonda ba'zi chiroqlar yoniq.
Chiroqni bossangiz, u va uning yuqori, pastki, chap va o'ng qo'shnilari holatini almashtiradi (yoniq ↔ o'chiq).
Maqsad: barcha chiroqlarni o'chirish. Har bir boshlang'ich holat albatta yechiladi.
"↻ Boshidan" — shu jumboqni qaytadan boshlash, "Yangi" — yangi jumboq.`,
  start(root, ctx) {
    const N = 5;
    let on, startOn, moves, done, presses;
    const info = U.el('span', { class: 'muted' });
    root.append(U.el('div', { class: 'row' }, [
      U.el('button', { class: 'btn primary', onclick: newGame }, 'Yangi'),
      U.el('button', { class: 'btn', onclick: () => { on = startOn.slice(); moves = 0; done = false; draw(); } }, '↻ Boshidan'),
      info]));
    const cs = Math.floor(Math.min(window.innerWidth - 40, 400) / N);
    const board = U.el('div', { class: 'board', style: `grid-template-columns:repeat(${N},${cs - 4}px);gap:6px;padding:8px;touch-action:manipulation` });
    root.append(board);

    function toggle(arr, i) {
      const r = i / N | 0, c = i % N;
      arr[i] ^= 1;
      if (r > 0) arr[i - N] ^= 1; if (r < N - 1) arr[i + N] ^= 1;
      if (c > 0) arr[i - 1] ^= 1; if (c < N - 1) arr[i + 1] ^= 1;
    }
    function newGame() {
      do {
        on = Array(N * N).fill(0);
        presses = 0;
        // random presses from the all-off state => always solvable
        for (let i = 0; i < N * N; i++) if (Math.random() < 0.45) { toggle(on, i); presses++; }
      } while (on.filter(Boolean).length < 6);
      startOn = on.slice(); moves = 0; done = false; draw();
    }
    function draw() {
      board.innerHTML = '';
      on.forEach((v, i) => board.append(U.el('div', {
        class: 'cell',
        style: `height:${cs - 4}px;border-radius:12px;font-size:${Math.floor(cs * 0.4)}px;transition:background .15s;` +
          (v ? 'background:radial-gradient(circle,#ffe08a,#ffb547 60%,#c9831f);box-shadow:0 0 16px #ffb54788' : 'background:#1d2238'),
        onclick: () => press(i) }, v ? '' : '')));
      const b = U.best('lights-out');
      info.textContent = `Yurish: ${moves}` + (b != null ? ` · Rekord: ${b}` : '');
      if (!done) ctx.status(`Yoniq chiroqlar: ${on.filter(Boolean).length}`);
    }
    function press(i) {
      if (done) return;
      toggle(on, i); moves++;
      if (on.every(v => !v)) {
        done = true; draw();
        const b = U.best('lights-out', moves, false);
        ctx.status(`Siz yutdingiz! 🎉 ${moves} yurishda` + (b === moves ? ' · Yangi rekord!' : ''));
      } else draw();
    }
    newGame();
  },
});
