GAMES.register({
  n: 2,
  id: 'gomoku',
  name: 'Besh qator',
  cat: 'stol',
  icon: '⚫',
  players: '1–2 kishi',
  desc: '15×15 taxtada beshta toshni bir qatorga tering.',
  rules: 'Qora tosh birinchi yuradi, so\'ng navbatma-navbat bo\'sh kesishmalarga tosh qo\'yiladi.\nGorizontal, vertikal yoki diagonal bo\'yicha 5 (yoki undan ko\'p) toshni ketma-ket birinchi bo\'lib tergan yutadi.\nTaxta to\'lib qolsa — durang.\nBoshqaruv: kesishmani bosing yoki barmoq bilan teging.\nRejim: kompyuterga qarshi (siz qora) yoki ikki kishi bitta qurilmada.',
  start(root, ctx) {
    const N = 15, CELL = 36, PAD = 18, W = PAD * 2 + CELL * (N - 1);
    let b, turn, over, vsAI = true, last = null, winLine = null, moves = 0, hover = null;
    const DIRS = [[1, 0], [0, 1], [1, 1], [1, -1]];
    const at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N) ? -1 : b[y * N + x];

    const mode = U.el('select', { onchange: e => { vsAI = e.target.value === 'ai'; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    root.append(U.el('div', { class: 'row' }, [mode, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const { canvas, ctx: g } = U.canvas(root, W, W);

    function lineAt(x, y, p) {
      for (const [dx, dy] of DIRS) {
        const cells = [[x, y]];
        let i = 1; while (at(x + dx * i, y + dy * i) === p) { cells.push([x + dx * i, y + dy * i]); i++; }
        i = 1; while (at(x - dx * i, y - dy * i) === p) { cells.unshift([x - dx * i, y - dy * i]); i++; }
        if (cells.length >= 5) return cells;
      }
      return null;
    }
    // Heuristic value of placing p at (x,y)
    function pointScore(x, y, p) {
      let total = 0;
      for (const [dx, dy] of DIRS) {
        let cnt = 1, open = 0, i = 1;
        while (at(x + dx * i, y + dy * i) === p) { cnt++; i++; }
        if (at(x + dx * i, y + dy * i) === 0) { open++; if (at(x + dx * (i + 1), y + dy * (i + 1)) === p) cnt += 0.5; }
        i = 1;
        while (at(x - dx * i, y - dy * i) === p) { cnt++; i++; }
        if (at(x - dx * i, y - dy * i) === 0) { open++; if (at(x - dx * (i + 1), y - dy * (i + 1)) === p) cnt += 0.5; }
        const c = Math.floor(cnt);
        if (c >= 5) total += 1e6;
        else if (c === 4) total += open === 2 ? 1e5 : open === 1 ? 1e4 : 0;
        else if (c === 3) total += open === 2 ? (cnt > c ? 8000 : 5000) : open === 1 ? 500 : 0;
        else if (c === 2) total += open === 2 ? (cnt > c ? 600 : 300) : open === 1 ? 40 : 0;
        else total += open === 2 ? 10 : open === 1 ? 2 : 0;
      }
      return total;
    }
    function aiMove(p) {
      if (moves === 0) return [7, 7];
      const o = p === 1 ? 2 : 1;
      let best = -1, list = [];
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        if (b[y * N + x]) continue;
        let near = false;
        for (let dy = -2; dy <= 2 && !near; dy++) for (let dx = -2; dx <= 2; dx++) { const v = at(x + dx, y + dy); if (v > 0) { near = true; break; } }
        if (!near) continue;
        const s = pointScore(x, y, p) * 1.1 + pointScore(x, y, o) + (7 - Math.max(Math.abs(x - 7), Math.abs(y - 7))) * 0.5;
        if (s > best + 1e-9) { best = s; list = [[x, y]]; } else if (Math.abs(s - best) < 1e-9) list.push([x, y]);
      }
      return U.pick(list);
    }
    function reset() { b = new Array(N * N).fill(0); turn = 1; over = false; last = null; winLine = null; moves = 0; draw(); upd(); }
    function upd() {
      if (winLine) {
        const who = b[winLine[0][1] * N + winLine[0][0]];
        ctx.status(vsAI ? (who === 1 ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz — kompyuter yutdi') : (who === 1 ? 'Qora yutdi! 🎉' : 'Oq yutdi! 🎉'));
      } else if (over) ctx.status('Durang!');
      else if (vsAI) ctx.status(turn === 1 ? 'Sizning navbatingiz (qora ⚫)' : 'Kompyuter o\'ylayapti…');
      else ctx.status('Navbat: ' + (turn === 1 ? 'Qora ⚫' : 'Oq ⚪'));
    }
    function place(x, y) {
      b[y * N + x] = turn; last = [x, y]; moves++;
      const l = lineAt(x, y, turn);
      if (l) { winLine = l; over = true; }
      else if (moves === N * N) over = true;
      turn = turn === 1 ? 2 : 1;
      draw(); upd();
      if (!over && vsAI && turn === 2) ctx.after(() => { const m = aiMove(2); place(m[0], m[1]); }, 250);
    }
    function cellFrom(e) {
      const p = U.pos(canvas, e, W, W);
      const x = Math.round((p.x - PAD) / CELL), y = Math.round((p.y - PAD) / CELL);
      return (x < 0 || y < 0 || x >= N || y >= N) ? null : [x, y];
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || (vsAI && turn === 2)) return;
      const c = cellFrom(e); if (!c || b[c[1] * N + c[0]]) return;
      place(c[0], c[1]);
    });
    canvas.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; hover = cellFrom(e); draw(); });
    canvas.addEventListener('pointerleave', () => { hover = null; draw(); });

    function draw() {
      g.fillStyle = '#c9a063'; g.fillRect(0, 0, W, W);
      g.strokeStyle = '#5a4020'; g.lineWidth = 1;
      for (let i = 0; i < N; i++) {
        g.beginPath(); g.moveTo(PAD, PAD + i * CELL); g.lineTo(PAD + (N - 1) * CELL, PAD + i * CELL); g.stroke();
        g.beginPath(); g.moveTo(PAD + i * CELL, PAD); g.lineTo(PAD + i * CELL, PAD + (N - 1) * CELL); g.stroke();
      }
      g.fillStyle = '#5a4020';
      for (const [x, y] of [[3, 3], [11, 3], [7, 7], [3, 11], [11, 11]]) { g.beginPath(); g.arc(PAD + x * CELL, PAD + y * CELL, 4, 0, 7); g.fill(); }
      if (hover && !over && !b[hover[1] * N + hover[0]] && !(vsAI && turn === 2)) {
        g.globalAlpha = 0.4; stone(hover[0], hover[1], turn); g.globalAlpha = 1;
      }
      for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (b[y * N + x]) stone(x, y, b[y * N + x]);
      if (last) { g.fillStyle = '#ff6b6b'; g.beginPath(); g.arc(PAD + last[0] * CELL, PAD + last[1] * CELL, 4, 0, 7); g.fill(); }
      if (winLine) {
        const a = winLine[0], z = winLine[winLine.length - 1];
        g.strokeStyle = '#ffb547'; g.lineWidth = 5; g.lineCap = 'round';
        g.beginPath(); g.moveTo(PAD + a[0] * CELL, PAD + a[1] * CELL); g.lineTo(PAD + z[0] * CELL, PAD + z[1] * CELL); g.stroke();
      }
    }
    function stone(x, y, p) {
      const cx = PAD + x * CELL, cy = PAD + y * CELL, r = CELL * 0.44;
      const gr = g.createRadialGradient(cx - r / 3, cy - r / 3, 2, cx, cy, r);
      if (p === 1) { gr.addColorStop(0, '#666'); gr.addColorStop(1, '#111'); } else { gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#bbb'); }
      g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill();
    }
    reset();
  },
});
