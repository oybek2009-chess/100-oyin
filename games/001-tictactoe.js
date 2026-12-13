// Reference game: shows the full game-file contract.
GAMES.register({
  n: 1,
  id: 'tictactoe',
  name: 'X va O',
  cat: 'stol',
  icon: '❌',
  players: '1–2 kishi',
  desc: '3×3 taxtada uchtasini bir qatorga tering.',
  rules: 'Navbatma-navbat bo\'sh kataklarga belgi qo\'yasiz.\nGorizontal, vertikal yoki diagonal bo\'yicha 3 ta belgini birinchi bo\'lib tergan yutadi.\nRejim: kompyuterga qarshi yoki ikki kishi bitta qurilmada.',
  start(root, ctx) {
    const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    let b, turn, over, vsAI = true;
    const winner = s => { for (const [a,c,d] of LINES) if (s[a] && s[a] === s[c] && s[a] === s[d]) return s[a]; return s.every(Boolean) ? 'draw' : null; };
    function minimax(s, p) {
      const w = winner(s);
      if (w === 'O') return { score: 1 }; if (w === 'X') return { score: -1 }; if (w === 'draw') return { score: 0 };
      let best = { score: p === 'O' ? -2 : 2 };
      s.forEach((v, i) => { if (v) return; s[i] = p; const r = minimax(s, p === 'O' ? 'X' : 'O'); s[i] = null;
        if (p === 'O' ? r.score > best.score : r.score < best.score) best = { score: r.score, i }; });
      return best;
    }
    const mode = U.el('select', { onchange: e => { vsAI = e.target.value === 'ai'; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    const board = U.el('div', { class: 'board', style: 'grid-template-columns:repeat(3,90px)' });
    root.append(U.el('div', { class: 'row' }, [mode]), board);

    function reset() { b = Array(9).fill(null); turn = 'X'; over = false; draw(); }
    function draw() {
      board.innerHTML = '';
      b.forEach((v, i) => board.append(U.el('div', { class: 'cell', style: `height:90px;font-size:48px;color:${v === 'X' ? '#ffb547' : '#5ad1a6'}`, onclick: () => play(i) }, v || '')));
      const w = winner(b);
      if (w === 'draw') ctx.status('Durang!');
      else if (w) ctx.status(`${w} yutdi! 🎉`);
      else ctx.status(`Navbat: ${turn}`);
      over = !!w;
    }
    function play(i) {
      if (over || b[i] || (vsAI && turn === 'O')) return;
      b[i] = turn; turn = turn === 'X' ? 'O' : 'X'; draw();
      if (vsAI && !over && turn === 'O') ctx.after(() => { const m = minimax(b.slice(), 'O'); b[m.i] = 'O'; turn = 'X'; draw(); }, 300);
    }
    reset();
    // Optional: return a cleanup function. Listeners/timers made via ctx are cleaned automatically.
  },
});
