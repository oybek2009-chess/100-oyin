GAMES.register({
  n: 98,
  id: 'grid-memory',
  name: 'Panjara xotirasi',
  cat: 'aql',
  icon: '🟩',
  players: '1 kishi',
  desc: "Yonib o'chgan kataklarni eslab qoling va ularni qayta bosing.",
  rules: "Panjarada bir nechta katak qisqa vaqt yonadi, so'ng o'chadi.\nYongan kataklarni xotiradan bosing (tartib muhim emas).\nHammasini topsangiz — keyingi daraja: kataklar soni ortadi, panjara kattalashadi.\nNoto'g'ri katak bosilsa — bitta jon ketadi va daraja qaytadan boshlanadi. 3 ta jon bor.\nRekord — erishilgan eng yuqori daraja.",
  start(root, ctx) {
    let level, lives, size, targets, found, phase, rid = 0;
    const top = U.el('div', { class: 'row', style: 'gap:18px;font-size:17px' });
    const board = U.el('div', { style: 'display:grid;gap:6px;width:min(92vw,400px);aspect-ratio:1;background:#181c2f;padding:8px;border-radius:12px;border:1px solid #2f3555' });
    const startB = U.el('button', { class: 'btn primary', text: 'Boshlash', onclick: reset });
    root.append(top, board, startB);
    function drawTop() {
      top.innerHTML = '';
      top.append(U.el('span', { text: `Daraja: ${level}` }), U.el('span', { text: '❤️'.repeat(lives) + '🖤'.repeat(3 - lives) }), U.el('span', { class: 'muted', text: `Rekord: ${U.best('grid-memory') ?? 0}` }));
    }
    const cells = [];
    function build() {
      size = level <= 2 ? 3 : level <= 5 ? 4 : level <= 9 ? 5 : 6;
      board.style.gridTemplateColumns = board.style.gridTemplateRows = `repeat(${size},1fr)`;
      board.innerHTML = ''; cells.length = 0;
      for (let i = 0; i < size * size; i++) {
        const c = U.el('div', { style: 'border-radius:8px;background:#22273f;cursor:pointer;transition:background .15s,transform .15s' });
        c.addEventListener('pointerdown', e => { e.preventDefault(); tap(i); });
        cells.push(c); board.append(c);
      }
    }
    function reset() { level = 1; lives = 3; startB.textContent = 'Qaytadan'; round(); }
    function round() {
      const my = ++rid;
      build(); drawTop();
      const count = Math.min(size * size - 2, level + 2);
      targets = new Set(U.shuffle([...Array(size * size).keys()]).slice(0, count));
      found = new Set(); phase = 'show';
      ctx.status(`Eslab qoling: ${count} ta katak`);
      ctx.after(() => { if (my !== rid) return; targets.forEach(i => { cells[i].style.background = '#ffb547'; }); }, 400);
      ctx.after(() => {
        if (my !== rid) return;
        targets.forEach(i => { cells[i].style.background = '#22273f'; });
        phase = 'input'; ctx.status(`Endi bosing! (${count} ta)`);
      }, 400 + 900 + count * 120);
    }
    function tap(i) {
      if (phase !== 'input' || found.has(i)) return;
      if (targets.has(i)) {
        found.add(i); cells[i].style.background = '#5ad1a6';
        if (found.size === targets.size) {
          phase = 'wait'; U.best('grid-memory', level);
          ctx.status(`Barakalla! ✔ ${level}-daraja o'tildi`);
          level++; const my = rid; ctx.after(() => { if (my === rid) round(); }, 900);
        }
      } else {
        phase = 'wait'; lives--;
        cells[i].style.background = '#ff6b6b';
        targets.forEach(t => { if (!found.has(t)) cells[t].style.background = 'rgba(255,181,71,.45)'; });
        drawTop();
        if (lives <= 0) {
          phase = 'over';
          ctx.status(`O'yin tugadi! O'tilgan darajalar: ${level - 1}. Rekord: ${U.best('grid-memory') ?? 0}`);
          startB.textContent = "Yana o'ynash";
        } else {
          ctx.status(`Xato! Jon qoldi: ${lives}`);
          const my = rid; ctx.after(() => { if (my === rid) round(); }, 1400);
        }
      }
    }
    level = 1; lives = 3; build(); drawTop(); phase = 'idle';
    ctx.status('"Boshlash" ni bosing');
  },
});
