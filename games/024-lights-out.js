GAMES.register({
  n: 24,
  id: 'lights-out',
  name: `Chiroqlarni o'chir`,
  cat: 'boshqotirma',
  icon: 'gi:light-bulb',
  players: '1 kishi',
  desc: `Barcha chiroqlarni o'chiring — har bosish qo'shnilarni ham almashtiradi.`,
  rules: `Maydonda ba'zi chiroqlar yoniq.
Chiroqni bossangiz, u va uning yuqori, pastki, chap va o'ng qo'shnilari holatini almashtiradi (yoniq / o'chiq).
Maqsad: barcha chiroqlarni o'chirish. Har bir boshlang'ich holat albatta yechiladi.
Sichqonchani chiroq ustiga olib borsangiz, qaysi chiroqlar almashishi ko'rsatiladi.
Yordam — bosish kerak bo'lgan chiroqlardan birini ko'rsatadi. «Bekor» — oxirgi bosishni bekor qilish.
Boshidan — shu jumboqni qaytadan boshlash. O'lcham: 4×4, 5×5 yoki 6×6. Rekord — eng kam yurish (yordamsiz yechilganda hisoblanadi).`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"> <defs><radialGradient id="lights-out-bg" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#232a56"/><stop offset="1" stop-color="#070914"/></radialGradient> <radialGradient id="lights-out-on" cx="40%" cy="35%" r="65%"><stop offset="0" stop-color="#fffbe6"/><stop offset=".35" stop-color="#ffd36b"/><stop offset=".75" stop-color="#ffb547"/><stop offset="1" stop-color="#b8731a"/></radialGradient> <radialGradient id="lights-out-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffc861" stop-opacity=".55"/><stop offset="1" stop-color="#ffc861" stop-opacity="0"/></radialGradient> <radialGradient id="lights-out-off" cx="40%" cy="35%" r="65%"><stop offset="0" stop-color="#3d4578"/><stop offset="1" stop-color="#151935"/></radialGradient> <g id="lights-out-o"><circle r="15" fill="url(#lights-out-off)"/><circle r="9" fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="1.5"/></g> <g id="lights-out-l"><circle r="34" fill="url(#lights-out-glow)"/><circle r="15" fill="url(#lights-out-on)"/><circle r="9" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/></g></defs> <rect width="320" height="200" fill="url(#lights-out-bg)"/> <g transform="translate(160 100) scale(.86) translate(-80 -80)"> <use href="#lights-out-o" x="0" y="0"/><use href="#lights-out-o" x="40" y="0"/><use href="#lights-out-o" x="120" y="0"/><use href="#lights-out-o" x="160" y="0"/> <use href="#lights-out-o" x="0" y="40"/><use href="#lights-out-o" x="120" y="40"/><use href="#lights-out-o" x="160" y="40"/> <use href="#lights-out-o" x="80" y="80"/><use href="#lights-out-o" x="0" y="80"/> <use href="#lights-out-o" x="0" y="120"/><use href="#lights-out-o" x="40" y="120"/><use href="#lights-out-o" x="80" y="120"/><use href="#lights-out-o" x="160" y="120"/> <use href="#lights-out-o" x="0" y="160"/><use href="#lights-out-o" x="80" y="160"/><use href="#lights-out-o" x="120" y="160"/><use href="#lights-out-o" x="160" y="160"/> <use href="#lights-out-l" x="80" y="0"/><use href="#lights-out-l" x="40" y="40"/><use href="#lights-out-l" x="80" y="40"/><use href="#lights-out-l" x="40" y="80"/><use href="#lights-out-l" x="120" y="80"/><use href="#lights-out-l" x="160" y="80"/><use href="#lights-out-l" x="120" y="120"/><use href="#lights-out-l" x="40" y="160"/> <g transform="translate(132 132) rotate(-25)"><path d="M0 0l0 30 8-7 6 13 6-3-6-12 11-1z" fill="#f4f5fb" stroke="#1a1d2e" stroke-width="2" stroke-linejoin="round"/></g> </g></svg>`,
  start(root, ctx) {
    let N = 5, on, startOn, gen, user, moves, done, hist, hints;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .lo{--cs:64px;display:grid;gap:8px;padding:12px;border-radius:20px;background:radial-gradient(circle at 50% 30%,#232a52,#12152c);border:1px solid var(--line2);box-shadow:var(--sh-2),inset 0 2px 14px rgba(0,0,0,.5);touch-action:manipulation}
      .lo-c{position:relative;width:var(--cs);height:var(--cs);border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;
        background:radial-gradient(circle at 40% 35%,#3a4170,#1d2140 60%,#14172e);box-shadow:inset 0 -3px 6px rgba(0,0,0,.5),inset 0 2px 3px rgba(255,255,255,.08),0 3px 6px rgba(0,0,0,.45);transition:background .22s,box-shadow .22s,transform .1s}
      .lo-c::before{content:"";position:absolute;inset:18%;border-radius:50%;border:2px solid rgba(255,255,255,.06)}
      .lo-c.on{background:radial-gradient(circle at 40% 35%,#fff6d0,#ffd36b 35%,#ffb547 60%,#c9831f);box-shadow:0 0 calc(var(--cs)*.35) rgba(255,190,80,.75),0 0 4px #fff3c4,inset 0 -4px 8px rgba(150,80,0,.4)}
      .lo-c.on::before{border-color:rgba(255,255,255,.55);inset:22%}
      .lo-c:active{transform:scale(.92)}
      .lo-c.pv{outline:2px dashed rgba(110,168,255,.7);outline-offset:3px}
      .lo-c.tip::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:3px solid #5ad1a6;animation:loTip 1s ease-in-out infinite}
      @keyframes loTip{50%{transform:scale(1.12);opacity:.5}}
      .lo-c.flip{animation:loFlip .3s ease}
      @keyframes loFlip{50%{transform:scale(.82)}}
      .lo-c.win{animation:loWin .9s ease both}
      @keyframes loWin{35%{background:radial-gradient(circle,#cffff0,#5ad1a6 60%,#2a8f6b);box-shadow:0 0 22px #5ad1a6}}
      @media (max-width:520px){.lo-sb{gap:6px}.lo-sb .score{min-width:0;flex:1;padding:6px 8px}.lo-sb .score b{font-size:20px}.lo-tb .lbl{display:none}.lo-tb{gap:5px;padding:6px}.lo-tb .sep{display:none}.lo-tb .seg button{padding:6px 10px}}
    ` }));
    const seg = U.seg([[4, '4×4'], [5, '5×5'], [6, '6×6']], N, v => { N = v; newGame(); });
    const lbl = (i, t) => [i, U.el('span', { class: 'lbl', text: ' ' + t })];
    root.append(U.el('div', { class: 'toolbar lo-tb' }, [seg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish' }, lbl(U.icon('lu:undo-2'), 'Bekor')),
      U.el('button', { class: 'btn sm', onclick: hint, title: 'Yordam' }, lbl(U.icon('lu:lightbulb'), 'Yordam')),
      U.el('button', { class: 'btn sm', onclick: restartSame, title: 'Boshidan' }, lbl(U.icon('lu:rotate-ccw'), 'Boshidan')),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); newGame(); }, title: 'Yangi' }, lbl(U.icon('lu:refresh-cw'), 'Yangi'))]));
    const sb = U.scoreboard(); sb.classList.add('lo-sb'); root.append(sb);
    const board = U.el('div', { class: 'lo' });
    root.append(board, U.el('div', { class: 'hint-text', text: 'Har bosish chiroqni va uning 4 qo\'shnisini almashtiradi' }));
    let cells = [];

    const nbrs = i => { const r = i / N | 0, c = i % N, o = [i];
      if (r > 0) o.push(i - N); if (r < N - 1) o.push(i + N); if (c > 0) o.push(i - 1); if (c < N - 1) o.push(i + 1); return o; };
    function toggle(arr, i) { for (const j of nbrs(i)) arr[j] ^= 1; }
    function newGame() {
      do {
        on = Array(N * N).fill(0); gen = Array(N * N).fill(0);
        for (let i = 0; i < N * N; i++) if (Math.random() < 0.4) { toggle(on, i); gen[i] = 1; }
      } while (on.filter(Boolean).length < N + 1);
      startOn = on.slice(); restartSame(true);
    }
    function restartSame(silent) {
      on = startOn.slice(); user = Array(N * N).fill(0); moves = 0; hints = 0; done = false; hist = [];
      if (silent !== true) ctx.sound('click');
      build(); draw();
      ctx.status('Barcha chiroqlarni o\'chiring');
    }
    function build() {
      const W = Math.min((root.clientWidth || innerWidth - 30), 460) - 32;
      const cs = Math.min(76, Math.floor((W - 8 * (N - 1)) / N));
      board.style.setProperty('--cs', cs + 'px');
      board.style.gridTemplateColumns = `repeat(${N},var(--cs))`;
      board.innerHTML = '';
      cells = on.map((_, i) => {
        const el = U.el('div', { class: 'lo-c', role: 'button', onclick: () => press(i),
          onmouseenter: () => nbrs(i).forEach(j => cells[j].classList.add('pv')), onmouseleave: () => cells.forEach(c => c.classList.remove('pv')) });
        board.append(el); return el;
      });
    }
    function draw(changed) {
      cells.forEach((el, i) => {
        el.classList.toggle('on', !!on[i]);
        el.setAttribute('aria-label', on[i] ? 'yoniq' : 'o\'chiq');
        if (changed && changed.includes(i)) { el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip'); }
      });
      const b = U.best('lights-out-' + N);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:footprints'), ' Yurish']), value: moves, cls: 'p1' },
        { label: 'Yoniq', value: on.filter(Boolean).length, cls: 'p1', active: !done },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:lightbulb'), ' Yordam']), value: hints },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? b : '–', cls: 'best' },
      ]);
    }
    function clearTip() { cells.forEach(c => c.classList.remove('tip')); }
    function press(i, fromUndo) {
      if (done) return;
      clearTip();
      toggle(on, i); user[i] ^= 1;
      if (!fromUndo) { moves++; hist.push(i); }
      ctx.sound(on[i] ? 'pop' : 'flip');
      draw(nbrs(i));
      if (on.every(v => !v)) {
        done = true;
        cells.forEach((el, j) => { el.style.animationDelay = Math.hypot((j / N | 0) - (i / N | 0), j % N - i % N) * 70 + 'ms'; el.classList.add('win'); });
        const old = U.best('lights-out-' + N);
        const b = hints ? old : U.best('lights-out-' + N, moves, false);
        ctx.after(() => {
          if (!done) return; // a new puzzle was started in the meantime
          draw();
          if (hints) ctx.done(`Hammasi o'chdi: ${moves} yurish, ${hints} ta yordam bilan (rekordga hisoblanmaydi)`, 'lu:lightbulb');
          else ctx.win(`Hammasi o'chdi! ${moves} yurishda` + (b === moves && old !== moves ? ' — yangi rekord!' : old != null ? ` (rekord: ${old})` : ''));
          if (!hints && b === moves && old !== moves) ctx.toast('Yangi rekord!');
        }, 500);
      }
    }
    function undo() {
      if (done || !hist.length) return;
      const i = hist.pop(); moves--; press(i, true); ctx.sound('move');
    }
    function hint() {
      if (done) return;
      // presses commute and cancel in pairs: remaining solution = generator XOR user presses
      const need = [];
      for (let i = 0; i < N * N; i++) if (gen[i] ^ user[i]) need.push(i);
      if (!need.length) return;
      clearTip(); hints++;
      const i = U.pick(need); cells[i].classList.add('tip'); ctx.sound('coin');
      draw();
      ctx.status(`Yordam: belgilangan chiroqni bosing · yana ${need.length} ta bosish kerak`);
    }
    newGame();
  },
});
