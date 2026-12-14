// Reference game: shows the full game-file contract and the shared UI components.
GAMES.register({
  n: 1,
  id: 'tictactoe',
  name: 'X va O',
  cat: 'stol',
  icon: 'gi:tic-tac-toe',
  players: '1–2 kishi',
  desc: '3×3 taxtada uchtasini bir qatorga tering.',
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="tictactoe-bg" cx="50%" cy="40%" r="75%"><stop offset="0" stop-color="#3a2b4f"/><stop offset="1" stop-color="#0f1226"/></radialGradient>
<linearGradient id="tictactoe-x" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd38a"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient>
<linearGradient id="tictactoe-o" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a6f3d8"/><stop offset="1" stop-color="#2fa37d"/></linearGradient>
<filter id="tictactoe-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<rect width="320" height="200" fill="url(#tictactoe-bg)"/>
<g opacity=".18" stroke="#fff" stroke-width="1">${Array.from({length:12},(_,i)=>`<path d="M${i*30-20} 200L${i*30+60} 0"/>`).join('')}</g>
<g transform="translate(160 104) skewX(-12) rotate(-6)">
<g stroke="#c9cdf0" stroke-width="7" stroke-linecap="round" opacity=".9"><path d="M-27 -78V78M27 -78V78M-80 -26H80M-80 26H80"/></g>
<g filter="url(#tictactoe-glow)" stroke-linecap="round" fill="none" stroke-width="12">
<path d="M-70 -68L-38 -36M-38 -68L-70 -36" stroke="url(#tictactoe-x)"/>
<path d="M-16 -16L16 16M16 -16L-16 16" stroke="url(#tictactoe-x)"/>
<circle cx="54" cy="-52" r="17" stroke="url(#tictactoe-o)"/>
<circle cx="-54" cy="52" r="17" stroke="url(#tictactoe-o)"/>
<path d="M38 36L70 68M70 36L38 68" stroke="url(#tictactoe-x)" opacity=".35"/>
</g>
<path d="M-62 -60L62 62" stroke="#fff6dc" stroke-width="5" stroke-linecap="round" stroke-dasharray="6 10" opacity=".85"/>
</g>
</svg>`,
  rules: 'Navbatma-navbat bo\'sh kataklarga belgi qo\'yasiz. Birinchi bo\'lib X yuradi.\nGorizontal, vertikal yoki diagonal bo\'yicha 3 ta belgini birinchi bo\'lib tergan yutadi.\nHamma kataklar to\'lib, hech kim tera olmasa — durang.\n«Kompyuter» rejimida siz X bilan o\'ynaysiz; «Mukammal» darajadagi kompyuter hech qachon xato qilmaydi — durangga erishish ham yutuq! «Oson» darajada u ba\'zan tasodifiy yuradi.\n«Ikki kishi» rejimida bitta qurilmada navbat bilan o\'ynaysiz. Hisob seriya davomida saqlanadi.',
  start(root, ctx) {
    const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    const COL = { X: 'var(--p1)', O: 'var(--p2)' };
    let b, turn, over, vsAI = true, winLine = null, gid = 0, level = 'hard';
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
    const mode = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { vsAI = v === 'ai'; tally.X = tally.O = tally.D = 0; reset(); });
    const diff = U.seg([['easy', 'Oson'], ['hard', 'Mukammal']], 'hard', v => { level = v; tally.X = tally.O = tally.D = 0; reset(); });
    const sb = U.scoreboard();
    const board = U.el('div', { class: 'board', style: 'grid-template-columns:repeat(3,min(26vw,104px));gap:6px;padding:8px' });
    root.append(U.el('div', { class: 'toolbar' }, [mode, diff, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, board);

    // SVG marks look crisper than letters
    const mark = (p, anim) => p === 'X'
      ? `<svg viewBox="0 0 100 100" width="62%" class="${anim ? 'pop' : ''}"><path d="M22 22L78 78M78 22L22 78" stroke="${COL.X}" stroke-width="13" stroke-linecap="round" fill="none" style="filter:drop-shadow(0 3px 6px rgba(255,181,71,.45))"/></svg>`
      : `<svg viewBox="0 0 100 100" width="62%" class="${anim ? 'pop' : ''}"><circle cx="50" cy="50" r="30" stroke="${COL.O}" stroke-width="12" fill="none" style="filter:drop-shadow(0 3px 6px rgba(90,209,166,.45))"/></svg>`;

    let lastMove = -1;
    function reset() { gid++; b = Array(9).fill(null); turn = 'X'; over = false; winLine = null; lastMove = -1; diff.style.display = vsAI ? '' : 'none'; draw(); ctx.status(vsAI ? 'Sizning navbatingiz (X) — bo\'sh katakni bosing' : 'Navbat: X'); }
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
      if (r.w === 'draw') { tally.D++; ctx.draw(vsAI && level === 'hard' ? 'Durang — mukammal kompyuterga qarshi bu ham yutuq!' : 'Durang! Yana bir bor?'); }
      else {
        winLine = r.l; tally[r.w]++;
        if (vsAI) r.w === 'X' ? ctx.win('Siz yutdingiz!') : ctx.lose('Kompyuter yutdi. Yana urinib ko\'ring!');
        else ctx.win(`${r.w} yutdi!`);
      }
      draw(); return true;
    }
    function play(i) {
      if (over || b[i] || (vsAI && turn === 'O')) return;
      b[i] = turn; lastMove = i; ctx.sound('place'); turn = turn === 'X' ? 'O' : 'X'; draw();
      if (finish()) return;
      if (vsAI && turn === 'O') {
        ctx.status('Kompyuter o\'ylayapti…');
        const my = gid; ctx.after(() => { if (my !== gid) return; const free = b.map((v, k) => v ? -1 : k).filter(k => k >= 0); const m = level === 'easy' && Math.random() < .45 ? { i: U.pick(free) } : minimax(b.slice(), 'O'); b[m.i] = 'O'; lastMove = m.i; ctx.sound('move'); turn = 'X'; draw(); if (!finish()) ctx.status('Sizning navbatingiz (X)'); }, 420);
      } else ctx.status(`Navbat: ${turn}`);
    }
    reset();
    // Optional: return a cleanup function. Listeners/timers made via ctx are cleaned automatically.
  },
});
