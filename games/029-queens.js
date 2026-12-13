GAMES.register({
  n: 29,
  id: 'queens',
  name: '8 farzin',
  cat: 'boshqotirma',
  icon: '👑',
  players: '1 kishi',
  desc: `N ta farzinni bir-birini urmaydigan qilib taxtaga joylashtiring.`,
  rules: `N×N shaxmat taxtasiga N ta farzin qo'ying.
Hech bir farzin boshqasini urmasligi kerak: bir qator, ustun yoki diagonalda ikkita farzin bo'lmasin.
Katakni bosing — farzin qo'yiladi yoki olib tashlanadi. Bir-birini urayotgan farzinlar qizil bo'ladi.
"Hujum zonasi" yoqilsa, urilayotgan kataklar xiralashtiriladi. Taxta o'lchami: 4 dan 10 gacha.`,
  start(root, ctx) {
    let N = 8, q, done, showAtk = false, moves;
    const nSel = U.el('select', { onchange: e => { N = +e.target.value; reset(); } },
      [4, 5, 6, 7, 8, 9, 10].map(n => U.el('option', { value: n, text: `${n}×${n}`, selected: n === 8 })));
    const atkBtn = U.el('button', { class: 'btn', onclick: () => { showAtk = !showAtk; draw(); } }, '');
    root.append(U.el('div', { class: 'row' }, [nSel, U.el('button', { class: 'btn primary', onclick: reset }, 'Tozalash'), atkBtn]));
    const board = U.el('div', { style: 'display:grid;border:3px solid #59609a;border-radius:6px;overflow:hidden;touch-action:manipulation' });
    root.append(board);
    function reset() { q = Array.from({ length: N }, () => Array(N).fill(false)); done = false; moves = 0; draw(); }
    const attacks = (r1, c1, r2, c2) => r1 === r2 || c1 === c2 || Math.abs(r1 - r2) === Math.abs(c1 - c2);
    function draw() {
      atkBtn.textContent = '🎯 Hujum zonasi: ' + (showAtk ? 'yoqiq' : 'o\'chiq');
      const cs = Math.floor(Math.min(window.innerWidth - 30, 480) / N);
      board.style.gridTemplateColumns = `repeat(${N},${cs}px)`;
      board.style.gridTemplateRows = `repeat(${N},${cs}px)`;
      board.innerHTML = '';
      const qs = []; for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (q[r][c]) qs.push([r, c]);
      const bad = new Set();
      for (let i = 0; i < qs.length; i++) for (let j = i + 1; j < qs.length; j++) if (attacks(...qs[i], ...qs[j])) { bad.add(i); bad.add(j); }
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const light = (r + c) % 2 === 0;
        const qi = qs.findIndex(([a, b]) => a === r && b === c);
        const atk = showAtk && qi < 0 && qs.some(([a, b]) => attacks(a, b, r, c));
        let bg = light ? '#d9c7a3' : '#8a6a47';
        if (atk) bg = light ? '#6e6352' : '#4a3a28';
        board.append(U.el('div', { style: `background:${bg};display:flex;align-items:center;justify-content:center;font-size:${Math.floor(cs * 0.7)}px;cursor:pointer;line-height:1;${qi >= 0 && bad.has(qi) ? 'box-shadow:inset 0 0 0 3px #ff3b3b;background:#e06060;' : ''}${qi >= 0 && done ? 'background:#5ad1a6;' : ''}`,
          onclick: () => toggle(r, c) }, qi >= 0 ? U.el('span', { style: `color:${bad.has(qi) ? '#5a0000' : '#1b1b2f'};text-shadow:0 1px 0 rgba(255,255,255,.4)` }, '♛') : ''));
      }
      if (done) return;
      const b = U.best('queens-' + N);
      ctx.status(`Farzinlar: ${qs.length}/${N}` + (bad.size ? ` · To'qnashuvlar bor!` : '') + (b != null ? ` · Rekord: ${b} bosish` : ''));
      if (qs.length === N && !bad.size) {
        done = true; draw();
        const nb = U.best('queens-' + N, moves, false);
        ctx.status(`Siz yutdingiz! 🎉 ${N} ta farzin xavfsiz joylashdi (${moves} bosish)` + (nb === moves ? ' · Yangi rekord!' : ''));
      }
    }
    function toggle(r, c) {
      if (done) return;
      if (!q[r][c] && q.flat().filter(Boolean).length >= N) { ctx.status(`Ko'pi bilan ${N} ta farzin qo'yish mumkin`); return; }
      q[r][c] = !q[r][c]; moves++; draw();
    }
    reset();
  },
});
