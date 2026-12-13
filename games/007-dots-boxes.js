GAMES.register({
  n: 7,
  id: 'dots-boxes',
  name: 'Nuqta va qutilar',
  cat: 'stol',
  icon: '🔲',
  players: '1–2 kishi',
  desc: 'Nuqtalarni tutashtirib, ko\'proq quti yoping.',
  rules: '5×5 nuqtali maydon (16 ta quti). Navbat bilan ikki qo\'shni nuqta orasiga bitta chiziq chizasiz.\nQutining to\'rtinchi tomonini chizgan o\'yinchi qutini oladi va yana bir marta yuradi.\nBarcha chiziqlar chizilgach, ko\'proq quti olgan yutadi.\nBoshqaruv: ikki nuqta orasidagi bo\'sh joyni bosing yoki teging.\nRejim: kompyuterga qarshi yoki ikki kishi.',
  start(root, ctx) {
    const N = 5, GAP = 80, M = 40, W = M * 2 + GAP * (N - 1);
    const COL = ['#ffb547', '#5ad1a6'];
    let H, V, own, turn, over, vsAI = true, busy = false, hover = null, lastLine = null, score;
    const lines = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N - 1; c++) lines.push({ t: 'h', r, c });
    for (let r = 0; r < N - 1; r++) for (let c = 0; c < N; c++) lines.push({ t: 'v', r, c });

    const mode = U.el('select', { onchange: e => { vsAI = e.target.value === 'ai'; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    root.append(U.el('div', { class: 'row' }, [mode, U.el('button', { class: 'btn', onclick: () => reset() }, 'Yangi o\'yin')]));
    const { canvas, ctx: g } = U.canvas(root, W, W);

    const drawn = (st, l) => l.t === 'h' ? st.H[l.r][l.c] : st.V[l.r][l.c];
    const sides = (st, r, c) => (st.H[r][c] ? 1 : 0) + (st.H[r + 1][c] ? 1 : 0) + (st.V[r][c] ? 1 : 0) + (st.V[r][c + 1] ? 1 : 0);
    function adjBoxes(l) {
      const out = [];
      if (l.t === 'h') { if (l.r > 0) out.push([l.r - 1, l.c]); if (l.r < N - 1) out.push([l.r, l.c]); }
      else { if (l.c > 0) out.push([l.r, l.c - 1]); if (l.c < N - 1) out.push([l.r, l.c]); }
      return out;
    }
    const setLine = (st, l, v) => { if (l.t === 'h') st.H[l.r][l.c] = v; else st.V[l.r][l.c] = v; };
    const clone = () => ({ H: H.map(a => a.slice()), V: V.map(a => a.slice()) });
    // returns number of boxes completed by drawing l in state st (mutates)
    function drawIn(st, l) { setLine(st, l, 1); return adjBoxes(l).filter(([r, c]) => sides(st, r, c) === 4).length; }
    function greedyTake(st) {
      let total = 0, found = true;
      while (found) {
        found = false;
        for (const l of lines) {
          if (drawn(st, l)) continue;
          if (adjBoxes(l).some(([r, c]) => sides(st, r, c) === 3)) { total += drawIn(st, l); found = true; }
        }
      }
      return total;
    }
    function aiLine() {
      const st = { H, V };
      const free = lines.filter(l => !drawn(st, l));
      const completing = free.filter(l => adjBoxes(l).some(([r, c]) => sides(st, r, c) === 3));
      if (completing.length) return completing[0];
      const safe = free.filter(l => adjBoxes(l).every(([r, c]) => sides(st, r, c) < 2));
      if (safe.length) return U.pick(safe);
      let best = Infinity, pick = [];
      for (const l of free) {
        const s2 = clone(); drawIn(s2, l);
        const give = greedyTake(s2);
        if (give < best) { best = give; pick = [l]; } else if (give === best) pick.push(l);
      }
      return U.pick(pick);
    }
    function reset() {
      H = Array.from({ length: N }, () => Array(N - 1).fill(0));
      V = Array.from({ length: N - 1 }, () => Array(N).fill(0));
      own = Array.from({ length: N - 1 }, () => Array(N - 1).fill(-1));
      turn = 0; over = false; busy = false; lastLine = null; score = [0, 0];
      draw(); upd();
    }
    const nm = t => vsAI ? (t === 0 ? 'Siz' : 'Kompyuter') : (t + 1) + '-o\'yinchi';
    function upd() {
      const sc = `${score[0]} : ${score[1]}`;
      if (over) {
        const res = score[0] === score[1] ? 'Durang!' : vsAI ? (score[0] > score[1] ? 'Siz yutdingiz! 🎉' : 'Yutqazdingiz') : (score[0] > score[1] ? '1-o\'yinchi yutdi! 🎉' : '2-o\'yinchi yutdi! 🎉');
        ctx.status(res + '  (' + sc + ')');
      } else ctx.status((vsAI ? (turn === 0 ? 'Sizning navbatingiz' : 'Kompyuter o\'ylayapti…') : 'Navbat: ' + nm(turn)) + '  (' + sc + ')');
    }
    function play(l) {
      const st = { H, V };
      setLine(st, l, turn + 1); lastLine = l;
      let got = 0;
      for (const [r, c] of adjBoxes(l)) if (sides(st, r, c) === 4 && own[r][c] < 0) { own[r][c] = turn; got++; }
      score[turn] += got;
      if (score[0] + score[1] === (N - 1) * (N - 1)) over = true;
      else if (!got) turn = 1 - turn;
      draw(); upd();
      if (!over && vsAI && turn === 1) { busy = true; ctx.after(() => { busy = false; play(aiLine()); }, 450); }
    }
    function lineAt(e) {
      const p = U.pos(canvas, e, W, W); let best = 22, pick = null;
      for (const l of lines) {
        if (drawn({ H, V }, l)) continue;
        const x1 = M + l.c * GAP, y1 = M + l.r * GAP, x2 = x1 + (l.t === 'h' ? GAP : 0), y2 = y1 + (l.t === 'v' ? GAP : 0);
        const cx = Math.max(Math.min(p.x, Math.max(x1, x2)), Math.min(x1, x2)), cy = Math.max(Math.min(p.y, Math.max(y1, y2)), Math.min(y1, y2));
        const d = Math.hypot(p.x - cx, p.y - cy);
        if (d < best) { best = d; pick = l; }
      }
      return pick;
    }
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (over || busy || (vsAI && turn === 1)) return;
      const l = lineAt(e); if (l) { hover = null; play(l); }
    });
    canvas.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { hover = lineAt(e); draw(); } });
    canvas.addEventListener('pointerleave', () => { hover = null; draw(); });

    function seg(l, color, w) {
      const x1 = M + l.c * GAP, y1 = M + l.r * GAP;
      g.strokeStyle = color; g.lineWidth = w; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 + (l.t === 'h' ? GAP : 0), y1 + (l.t === 'v' ? GAP : 0)); g.stroke();
    }
    function draw() {
      g.fillStyle = '#0b0e1a'; g.fillRect(0, 0, W, W);
      for (let r = 0; r < N - 1; r++) for (let c = 0; c < N - 1; c++) if (own[r][c] >= 0) {
        g.fillStyle = own[r][c] === 0 ? 'rgba(255,181,71,.25)' : 'rgba(90,209,166,.25)';
        g.fillRect(M + c * GAP + 4, M + r * GAP + 4, GAP - 8, GAP - 8);
        g.fillStyle = COL[own[r][c]]; g.font = 'bold 26px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.fillText(vsAI ? (own[r][c] === 0 ? 'S' : 'K') : String(own[r][c] + 1), M + c * GAP + GAP / 2, M + r * GAP + GAP / 2);
      }
      if (hover && !over && !(vsAI && turn === 1)) seg(hover, 'rgba(255,255,255,.25)', 6);
      for (const l of lines) {
        const v = drawn({ H, V }, l);
        if (v) seg(l, l === lastLine ? '#fff' : COL[v - 1], 6);
      }
      g.fillStyle = '#e8eaf6';
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { g.beginPath(); g.arc(M + c * GAP, M + r * GAP, 7, 0, 7); g.fill(); }
    }
    reset();
  },
});
