GAMES.register({
  n: 91,
  id: 'odd-color',
  name: 'Boshqa rang',
  cat: 'aql',
  icon: '🎨',
  players: '1 kishi',
  desc: "Bir xil rangdagi kataklar orasidan biroz farq qiluvchisini toping.",
  rules: "Barcha kataklar bir xil rangda, faqat bittasi biroz boshqacha.\nO'sha katakni bosing! Har bir to'g'ri topilganda 1 ball, panjara kattalashadi va farq kichrayadi.\nVaqt: 60 soniya. Noto'g'ri bosish −3 soniya.\nRekord — eng ko'p ball.",
  start(root, ctx) {
    const TIME = 60;
    let score, left, running, odd, n;
    const top = U.el('div', { class: 'row', style: 'gap:18px;font-size:17px' });
    const board = U.el('div', { style: 'display:grid;gap:5px;width:min(92vw,420px);aspect-ratio:1;background:#181c2f;padding:6px;border-radius:12px;border:1px solid #2f3555' });
    const startB = U.el('button', { class: 'btn primary', text: 'Boshlash', onclick: begin });
    root.append(top, board, startB);
    const tEl = U.el('span'), sEl = U.el('span', { style: 'color:#5ad1a6' }), bEl = U.el('span', { class: 'muted' });
    top.append(tEl, sEl, bEl);
    function drawTop() { tEl.textContent = `⏱ ${Math.ceil(left)}`; tEl.style.color = left <= 10 ? '#ff6b6b' : ''; sEl.textContent = `Ball: ${score}`; bEl.textContent = `Rekord: ${U.best('odd-color') ?? 0}`; }
    function begin() { score = 0; left = TIME; running = true; startB.textContent = 'Qaytadan'; level(); ctx.status('Boshqacha katakni toping!'); }
    function level() {
      n = Math.min(8, 2 + Math.floor(score / 3));
      const diff = Math.max(4, 26 - score * 0.9); // lightness difference in %
      const h = U.rand(360), s = U.randInt(45, 80), l = U.randInt(38, 58);
      const lOdd = Math.max(12, Math.min(88, l + (Math.random() < 0.5 ? diff : -diff)));
      odd = U.rand(n * n);
      board.style.gridTemplateColumns = board.style.gridTemplateRows = `repeat(${n},1fr)`;
      board.innerHTML = '';
      for (let i = 0; i < n * n; i++) {
        const c = U.el('div', { style: `border-radius:${n > 6 ? 5 : 9}px;cursor:pointer;background:hsl(${h},${s}%,${i === odd ? lOdd : l}%)` });
        c.addEventListener('pointerdown', e => { e.preventDefault(); hit(i, c); });
        board.append(c);
      }
      drawTop();
    }
    function hit(i, c) {
      if (!running) return;
      if (i === odd) { score++; level(); }
      else {
        left = Math.max(0, left - 3);
        c.style.outline = '3px solid #ff6b6b';
        ctx.after(() => { if (c.isConnected) c.style.outline = ''; }, 300);
        drawTop();
      }
    }
    ctx.every(() => {
      if (!running) return;
      left -= 0.1;
      if (left <= 0) {
        left = 0; running = false;
        const b = U.best('odd-color', score);
        board.children[odd].style.outline = '3px solid #ffb547';
        drawTop();
        ctx.status(`Vaqt tugadi! Natija: ${score} ball. Rekord: ${b}`);
        return;
      }
      tEl.textContent = `⏱ ${Math.ceil(left)}`; tEl.style.color = left <= 10 ? '#ff6b6b' : '';
    }, 100);
    score = 0; left = TIME; running = false; n = 3; odd = -1;
    board.style.gridTemplateColumns = board.style.gridTemplateRows = 'repeat(3,1fr)';
    for (let i = 0; i < 9; i++) board.append(U.el('div', { style: 'border-radius:9px;background:#22273f' }));
    drawTop(); ctx.status('"Boshlash" ni bosing');
  },
});
