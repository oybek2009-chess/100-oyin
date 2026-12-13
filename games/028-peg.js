GAMES.register({
  n: 28,
  id: 'peg',
  name: 'Shpilka',
  cat: 'boshqotirma',
  icon: '📍',
  players: '1 kishi',
  desc: `Shpilkalarni bir-biridan sakratib, oxirida faqat bittasini qoldiring.`,
  rules: `Xoch shaklidagi taxtada 32 ta shpilka bor, markaz bo'sh.
Yurish: shpilka qo'shni shpilka ustidan (gorizontal yoki vertikal) bo'sh teshikka sakraydi, ustidan sakralgan shpilka olib tashlanadi.
Shpilkani bosing — mumkin bo'lgan joylar yashil bilan ko'rsatiladi, so'ng o'sha joyni bosing.
Maqsad: faqat 1 ta shpilka qoldirish (markazda qolsa — mukammal!). ↶ — yurishni bekor qilish.`,
  start(root, ctx) {
    const N = 7;
    const valid = (r, c) => r >= 0 && r < N && c >= 0 && c < N && ((r >= 2 && r <= 4) || (c >= 2 && c <= 4));
    let peg, sel, hist, over;
    const info = U.el('span', { class: 'muted' });
    root.append(U.el('div', { class: 'row' }, [
      U.el('button', { class: 'btn primary', onclick: reset }, 'Qaytadan'),
      U.el('button', { class: 'btn', onclick: undo }, '↶ Orqaga'), info]));
    const cs = Math.floor(Math.min(window.innerWidth - 24, 460) / N);
    const board = U.el('div', { style: `display:grid;grid-template-columns:repeat(${N},${cs}px);grid-template-rows:repeat(${N},${cs}px);background:#3a2a1c;padding:10px;border:3px solid #5c4027;touch-action:manipulation;box-sizing:content-box;border-radius:24px` });
    root.append(board);
    const DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]];

    function reset() {
      peg = Array.from({ length: N }, (_, r) => Array.from({ length: N }, (_, c) => valid(r, c) && !(r === 3 && c === 3)));
      sel = null; hist = []; over = false; draw(); ctx.status("Shpilkani tanlang");
    }
    function targets(r, c) {
      const out = [];
      if (!peg[r][c]) return out;
      for (const [dr, dc] of DIRS) {
        const mr = r + dr, mc = c + dc, tr = r + 2 * dr, tc = c + 2 * dc;
        if (valid(tr, tc) && peg[mr][mc] && !peg[tr][tc]) out.push([tr, tc]);
      }
      return out;
    }
    function anyMove() { for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (valid(r, c) && targets(r, c).length) return true; return false; }
    const count = () => peg.flat().filter(Boolean).length;
    function draw() {
      board.innerHTML = '';
      const tg = sel ? targets(sel[0], sel[1]) : [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        if (!valid(r, c)) { board.append(U.el('div')); continue; }
        const isSel = sel && sel[0] === r && sel[1] === c;
        const isT = tg.some(([a, b]) => a === r && b === c);
        const cell = U.el('div', { style: 'display:flex;align-items:center;justify-content:center;cursor:pointer', onclick: () => click(r, c) });
        const s = Math.floor(cs * 0.7);
        if (peg[r][c]) cell.append(U.el('div', { style: `width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff2c9,${isSel ? '#5ad1a6' : '#ffb547'} 45%,${isSel ? '#2d8466' : '#b06d0c'});box-shadow:0 3px 4px rgba(0,0,0,.5)${isSel ? ',0 0 0 3px #fff' : ''}` }));
        else cell.append(U.el('div', { style: `width:${s * 0.6}px;height:${s * 0.6}px;border-radius:50%;background:${isT ? '#5ad1a6' : '#1d140c'};box-shadow:inset 0 2px 4px rgba(0,0,0,.7)${isT ? ',0 0 10px #5ad1a6' : ''}` }));
        board.append(cell);
      }
      const b = U.best('peg');
      info.textContent = `Shpilkalar: ${count()}` + (b != null ? ` · Rekord: ${b}` : '');
    }
    function click(r, c) {
      if (over) return;
      if (peg[r][c]) { sel = sel && sel[0] === r && sel[1] === c ? null : [r, c]; draw(); return; }
      if (!sel) return;
      const t = targets(sel[0], sel[1]).find(([a, b]) => a === r && b === c);
      if (!t) { sel = null; draw(); return; }
      hist.push(peg.map(row => row.slice()));
      const [sr, sc] = sel;
      peg[sr][sc] = false; peg[(sr + r) / 2][(sc + c) / 2] = false; peg[r][c] = true;
      // keep the jumped peg selected if it can continue
      sel = targets(r, c).length ? [r, c] : null;
      draw(); checkEnd();
    }
    function checkEnd() {
      if (anyMove()) { ctx.status(`Qolgan shpilkalar: ${count()}`); return; }
      over = true; sel = null; draw();
      const n = count(); U.best('peg', n, false);
      if (n === 1) ctx.status(peg[3][3] ? 'Mukammal! Oxirgi shpilka markazda! Siz yutdingiz! 🎉' : 'Siz yutdingiz! 🎉 Faqat 1 ta shpilka qoldi.');
      else ctx.status(`Yurish qolmadi. Qolgan shpilkalar: ${n}. Yana urinib ko'ring!`);
    }
    function undo() {
      if (!hist.length) return;
      peg = hist.pop(); sel = null; over = false; draw(); ctx.status(`Qolgan shpilkalar: ${count()}`);
    }
    reset();
  },
});
