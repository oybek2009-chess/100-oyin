// Reference game: shows the full game-file contract and the shared UI components.
GAMES.register({
  n: 1,
  id: 'tictactoe',
  name: 'X va O',
  cat: 'stol',
  icon: '❌',
  players: '1–2 kishi',
  desc: '3×3 taxtada uchtasini bir qatorga tering.',
  rules: 'Navbatma-navbat bo\'sh kataklarga belgi qo\'yasiz. Birinchi bo\'lib X yuradi.\nGorizontal, vertikal yoki diagonal bo\'yicha 3 ta belgini birinchi bo\'lib tergan yutadi.\nHamma kataklar to\'lib, hech kim tera olmasa — durang.\n«Kompyuter» rejimida siz X bilan o\'ynaysiz; kompyuter hech qachon xato qilmaydi — durangga erishish ham yutuq!\n«Ikki kishi» rejimida bitta qurilmada navbat bilan o\'ynaysiz. Hisob seriya davomida saqlanadi.',
  start(root, ctx) {
    const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const COL = { X: 'var(--p1)', O: 'var(--p2)' };
    let b, turn, over, vsAI = true, winLine = null;
    const tally = { X: 0, O: 0, D: 0 };
    const winner = s => { for (const l of LINES) { const [a,c,d] = l; if (s[a] && s[a] === s[c] && s[a] === s[d]) return { w: s[a], l }; } return s.every(Boolean) ? { w: 'draw' } : null; };
    function minimax(s, p, depth = 0) {
      const r = winner(s);
      if (r) return { score: r.w === 'O' ? 10 - depth : r.w === 'X' ? depth - 10 : 0 };
      let best = { score: p === 'O' ? -99 : 99 };
      s.forEach((v, i) => { if (v) return; s[i] = p; const x = minimax(s, p === 'O' ? 'X' : 'O', depth + 1); s[i] = null;
        if (p === 'O' ? x.score > best.score : x.score < best.score) best = { score: x.score, i }; });
      return best;
    }

    // --- UI: toolbar (mode) → scoreboard → board
    const mode = U.seg([['ai', '🤖 Kompyuter'], ['pvp', '👥 Ikki kishi']], 'ai', v => { vsAI = v === 'ai'; tally.X = tally.O = tally.D = 0; reset(); });
    const sb = U.scoreboard();
    const board = U.el('div', { class: 'board', style: 'grid-template-columns:repeat(3,min(26vw,104px));gap:6px;padding:8px' });
    root.append(U.el('div', { class: 'toolbar' }, [mode, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, '↻ Yangi o\'yin')]), sb, board);

    // SVG marks look crisper than letters
    const mark = (p, anim) => p === 'X'
      ? `<svg viewBox="0 0 100 100" width="62%" class="${anim ? 'pop' : ''}"><path d="M22 22L78 78M78 22L22 78" stroke="${COL.X}" stroke-width="13" stroke-linecap="round" fill="none" style="filter:drop-shadow(0 3px 6px rgba(255,181,71,.45))"/></svg>`
      : `<svg viewBox="0 0 100 100" width="62%" class="${anim ? 'pop' : ''}"><circle cx="50" cy="50" r="30" stroke="${COL.O}" stroke-width="12" fill="none" style="filter:drop-shadow(0 3px 6px rgba(90,209,166,.45))"/></svg>`;

    let lastMove = -1;
    function reset() { b = Array(9).fill(null); turn = 'X'; over = false; winLine = null; lastMove = -1; draw(); }
    function drawScore() {
      sb.set([
        { label: vsAI ? 'Siz (X)' : 'X', value: tally.X, cls: 'p1', active: !over && turn === 'X' },
        { label: 'Durang', value: tally.D },
        { label: vsAI ? 'Kompyuter (O)' : 'O', value: tally.O, cls: 'p2', active: !over && turn === 'O' },
      ]);
    }
    function draw() {
      board.innerHTML = '';
      b.forEach((v, i) => {
        const c = U.el('div', { class: 'cell' + (winLine && winLine.includes(i) ? ' win' : '') + (over || v ? ' disabled' : ''), style: 'aspect-ratio:1;border-radius:12px', onclick: () => play(i), 'aria-label': v || 'bo\'sh' });
        if (v) c.innerHTML = mark(v, i === lastMove);
        board.append(c);
      });
      drawScore();
    }
    function finish() {
      const r = winner(b); if (!r) return false;
      over = true;
      if (r.w === 'draw') { tally.D++; ctx.draw('Durang! 🤝 Yana bir bor?'); }
      else {
        winLine = r.l; tally[r.w]++;
        if (vsAI) r.w === 'X' ? ctx.win('Siz yutdingiz! 🎉') : ctx.lose('Kompyuter yutdi. Yana urinib ko\'ring!');
        else ctx.win(`${r.w} yutdi! 🎉`);
      }
      draw(); return true;
    }
    function play(i) {
      if (over || b[i] || (vsAI && turn === 'O')) return;
      b[i] = turn; lastMove = i; ctx.sound('place'); turn = turn === 'X' ? 'O' : 'X'; draw();
      if (finish()) return;
      if (vsAI && turn === 'O') {
        ctx.status('Kompyuter o\'ylayapti…');
        ctx.after(() => { const m = minimax(b.slice(), 'O'); b[m.i] = 'O'; lastMove = m.i; ctx.sound('move'); turn = 'X'; draw(); if (!finish()) ctx.status('Sizning navbatingiz (X)'); }, 420);
      } else ctx.status(`Navbat: ${turn}`);
    }
    reset();
    ctx.status(vsAI ? 'Sizning navbatingiz (X)' : 'Navbat: X');
    // Optional: return a cleanup function. Listeners/timers made via ctx are cleaned automatically.
  },
});
