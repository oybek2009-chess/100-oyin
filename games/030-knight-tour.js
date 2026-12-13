GAMES.register({
  n: 30,
  id: 'knight-tour',
  name: 'Ot yurishi',
  cat: 'boshqotirma',
  icon: '♞',
  players: '1 kishi',
  desc: `Ot bilan taxtaning har bir katagiga faqat bir martadan kiring.`,
  rules: `Istalgan katakni bosib otni qo'ying. So'ng ot yurishi bilan ("G" harfi shaklida) yashil belgilangan kataklarga o'ting.
Har bir katakka faqat bir marta kirish mumkin. Maqsad — barcha kataklarni aylanib chiqish.
Kataklardagi raqamlar yurish tartibini ko'rsatadi. ↶ — oxirgi yurishni bekor qilish.
💡 Maslahat — keyingi yaxshi yurishni ko'rsatadi (kam chiqish yo'li bor katakka yurish qoidasi).
Taxta o'lchami: 5×5 dan 8×8 gacha (5×5 va 7×7 da to'liq aylanish faqat burchak bilan bir xil rangdagi kataklardan boshlansa mumkin — burchakdan boshlash ishonchli).`,
  start(root, ctx) {
    let N = 6, order, path, over, hint = -1;
    const KM = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
    const nSel = U.el('select', { onchange: e => { N = +e.target.value; reset(); } },
      [5, 6, 7, 8].map(n => U.el('option', { value: n, text: `${n}×${n}`, selected: n === 6 })));
    root.append(U.el('div', { class: 'row' }, [nSel,
      U.el('button', { class: 'btn primary', onclick: reset }, 'Qaytadan'),
      U.el('button', { class: 'btn', onclick: undo }, '↶ Orqaga'),
      U.el('button', { class: 'btn', onclick: showHint }, '💡 Maslahat')]));
    const board = U.el('div', { style: 'display:grid;border:3px solid #59609a;border-radius:6px;overflow:hidden;touch-action:manipulation' });
    root.append(board);
    function reset() { order = Array(N * N).fill(0); path = []; over = false; hint = -1; draw(); }
    function moves(i) {
      const r = i / N | 0, c = i % N, out = [];
      for (const [dr, dc] of KM) { const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < N && cc >= 0 && cc < N && !order[rr * N + cc]) out.push(rr * N + cc); }
      return out;
    }
    function draw() {
      const cs = Math.floor(Math.min(window.innerWidth - 30, 480) / N);
      board.style.gridTemplateColumns = `repeat(${N},${cs}px)`;
      board.style.gridTemplateRows = `repeat(${N},${cs}px)`;
      board.innerHTML = '';
      const cur = path.length ? path[path.length - 1] : -1;
      const poss = cur >= 0 ? moves(cur) : [];
      for (let i = 0; i < N * N; i++) {
        const r = i / N | 0, c = i % N, light = (r + c) % 2 === 0;
        let bg = light ? '#2b3156' : '#1f2442', content = '', color = '#9aa0c3';
        if (order[i]) { bg = light ? '#3b4a7a' : '#33406c'; content = String(order[i]); color = '#cfd3f2'; }
        if (poss.includes(i)) { bg = i === hint ? '#ffb547' : '#2f7a62'; }
        if (i === cur) { bg = '#ffb547'; content = '♞'; color = '#1b1b1b'; }
        board.append(U.el('div', { style: `background:${bg};color:${color};display:flex;align-items:center;justify-content:center;cursor:pointer;font-weight:700;font-size:${i === cur ? cs * 0.65 : cs * 0.32}px;line-height:1`, onclick: () => click(i) }, content));
      }
      if (over) return;
      if (!path.length) { ctx.status('Otni qo\'yish uchun istalgan katakni bosing'); return; }
      const b = U.best('knight-' + N);
      if (path.length === N * N) {
        over = true; U.best('knight-' + N, path.length, true);
        ctx.status(`Siz yutdingiz! 🎉 Barcha ${N * N} katak aylanib chiqildi!`);
      } else if (!poss.length) {
        over = true; const nb = U.best('knight-' + N, path.length, true);
        ctx.status(`Yurish qolmadi! ${path.length}/${N * N} katak. ↶ bilan orqaga qayting yoki qaytadan boshlang. Rekord: ${nb}`);
      } else ctx.status(`Kataklar: ${path.length}/${N * N}` + (b != null ? ` · Rekord: ${b}` : ''));
    }
    function click(i) {
      if (over) return;
      if (!path.length) { path.push(i); order[i] = 1; hint = -1; draw(); return; }
      if (!moves(path[path.length - 1]).includes(i)) return;
      path.push(i); order[i] = path.length; hint = -1; draw();
    }
    function undo() {
      if (!path.length) return;
      order[path.pop()] = 0; over = false; hint = -1; draw();
    }
    function showHint() {
      if (over || !path.length) return;
      const ms = moves(path[path.length - 1]);
      if (!ms.length) return;
      // Warnsdorff: fewest onward moves; break ties randomly
      let best = null, bd = 99;
      for (const m of U.shuffle(ms.slice())) { order[m] = -1; const d = moves(m).length; order[m] = 0; if (d < bd) { bd = d; best = m; } }
      hint = best; draw();
    }
    reset();
  },
});
