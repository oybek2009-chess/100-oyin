// Juftini top — memory pairs with emoji
GAMES.register({
  n: 45, id: 'memory', name: 'Juftini top', cat: 'karta', icon: '🧠', players: '1 kishi',
  desc: 'Yopiq kartalarni ochib, bir xil rasmli juftlarni toping.',
  rules: 'Barcha kartalar yopiq. Bir yurishda ikkita kartani ochasiz.\n' +
    'Rasmlari bir xil bo\'lsa — ular ochiq qoladi. Aks holda bir zumda yana yopiladi.\n' +
    'Barcha juftlarni iloji boricha kam yurishda va tez toping.\n' +
    'O\'lcham: 4×4 (8 juft) yoki 6×6 (18 juft). Har bir o\'lcham uchun eng kam yurish saqlanadi.\n' +
    'Boshqaruv: kartani bosing yoki barmoq bilan teging.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.mem{display:grid;gap:8px;justify-content:center}
.mem .t{perspective:600px;cursor:pointer}
.mem .in{position:relative;width:100%;height:100%;transition:transform .35s;transform-style:preserve-3d}
.mem .t.open .in{transform:rotateY(180deg)}
.mem .f,.mem .bk{position:absolute;inset:0;border-radius:10px;display:flex;align-items:center;justify-content:center;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.mem .bk{background:repeating-linear-gradient(45deg,#3b4a9e 0 6px,#2c387d 6px 12px);border:2px solid #5866b8}
.mem .f{background:#f3f4fb;transform:rotateY(180deg)}
.mem .t.done .f{background:#c9f2e2}
` }));
    const EMO = ['🍎', '🍌', '🍇', '🍉', '🍒', '🍋', '🥝', '🍑', '🐱', '🐶', '🦊', '🐼', '🐸', '🦁', '🐵', '🐧', '🚗', '⚽', '🎈', '🌙', '⭐', '🌵', '🍄', '🎵'];
    let size = 4, tiles, open, moves, found, secs, started, lock, over;
    const sel = U.el('select', { onchange: e => { size = +e.target.value; reset(); } }, [
      U.el('option', { value: '4', text: '4 × 4' }), U.el('option', { value: '6', text: '6 × 6' })]);
    const board = U.el('div', { class: 'mem' });
    root.append(U.el('div', { class: 'row' }, [sel, U.el('button', { class: 'btn primary', onclick: reset }, 'Yangi o\'yin')]), board);
    ctx.every(() => { if (started && !over) { secs++; info(); } }, 1000);

    function reset() {
      const n = size * size / 2;
      const pick = U.shuffle(EMO.slice()).slice(0, n);
      tiles = U.shuffle([...pick, ...pick]).map(e => ({ e, open: false, done: false, el: null }));
      open = []; moves = 0; found = 0; secs = 0; started = false; lock = false; over = false;
      const px = size === 4 ? 'min(80px,calc((100vw - 60px)/4))' : 'min(64px,calc((100vw - 70px)/6))';
      board.style.gridTemplateColumns = `repeat(${size},${px})`;
      board.innerHTML = '';
      tiles.forEach((t, i) => {
        t.el = U.el('div', { class: 't', style: `height:${px};font-size:calc(${px}*.55)`, onclick: () => flip(i) },
          [U.el('div', { class: 'in' }, [U.el('div', { class: 'bk' }), U.el('div', { class: 'f', text: t.e })])]);
        board.append(t.el);
      });
      info();
    }
    function info() {
      const b = U.best('memory-' + size, null);
      ctx.status(over ? '' : `Yurishlar: ${moves} · Vaqt: ${secs} s · Juftlar: ${found}/${tiles.length / 2}` + (b != null ? ` · Rekord: ${b}` : ''));
    }
    function flip(i) {
      const t = tiles[i];
      if (lock || over || t.open || t.done) return;
      started = true;
      t.open = true; t.el.classList.add('open'); open.push(i);
      if (open.length < 2) return;
      moves++;
      const [a, b] = open.map(k => tiles[k]);
      if (a.e === b.e) {
        a.done = b.done = true; open = []; found++;
        ctx.after(() => { a.el.classList.add('done'); b.el.classList.add('done'); }, 300);
        if (found === tiles.length / 2) {
          over = true;
          const best = U.best('memory-' + size, moves, false);
          ctx.status(`Siz yutdingiz! 🎉 ${moves} yurish, ${secs} soniya. Rekord: ${best} yurish`);
          return;
        }
      } else {
        lock = true;
        ctx.after(() => { a.open = b.open = false; a.el.classList.remove('open'); b.el.classList.remove('open'); open = []; lock = false; }, 800);
      }
      info();
    }
    reset();
  },
});
