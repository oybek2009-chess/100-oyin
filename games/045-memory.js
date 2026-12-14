// Juftini top — memory pairs with game-icons
GAMES.register({
  n: 45, id: 'memory', name: 'Juftini top', cat: 'karta', icon: 'gi:brain', players: '1 kishi',
  desc: 'Yopiq kartalarni ochib, bir xil rasmli juftlarni toping.',
  cover: (() => {
    const P = 'memory-';
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a1b5e"/><stop offset="1" stop-color="#0d1430"/></linearGradient><linearGradient id="${P}k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a5cff"/><stop offset="1" stop-color="#3b2a9e"/></linearGradient><pattern id="${P}p" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4" height="8" fill="#fff" opacity=".08"/></pattern><filter id="${P}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy="3" stdDeviation="2.5" flood-opacity=".5"/></filter><filter id="${P}g" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow stdDeviation="5" flood-color="#5ad1a6" flood-opacity=".9"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    const E = { 1: ['gi:fox-head', '#ff6a1a'], 4: ['gi:cherry', '#e0203a'], 6: ['gi:fox-head', '#ff6a1a'], 9: ['gi:moon', '#e0a800'], 11: ['gi:cherry', '#e0203a'] };
    const ic = (n, col, x, y, sz) => { const d = (typeof window !== 'undefined' && window.ICONS || {})[n]; return d ? `<svg x="${x}" y="${y}" width="${sz}" height="${sz}" viewBox="0 0 ${d.w} ${d.h}" style="color:${col}" fill="${col}">${d.b}</svg>` : `<circle cx="${x + sz / 2}" cy="${y + sz / 2}" r="${sz / 3}" fill="${col}"/>`; };
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      const i = r * 5 + c, x = 22 + c * 57, y = 14 + r * 60, e = E[i], m = i === 1 || i === 6;
      s += e ? `<g filter="url(#${m ? P + 'g' : P + 's'})"><rect x="${x}" y="${y}" width="48" height="52" rx="9" fill="${m ? '#d8f7ea' : '#f3f4fb'}"/>${ic(e[0], e[1], x + 8, y + 10, 32)}</g>`
        : `<g filter="url(#${P}s)"><rect x="${x}" y="${y}" width="48" height="52" rx="9" fill="url(#${P}k)"/><rect x="${x}" y="${y}" width="48" height="52" rx="9" fill="url(#${P}p)" stroke="#a996ff" stroke-width="1.5"/><text x="${x + 24}" y="${y + 34}" font-size="18" font-weight="900" font-family="Arial" text-anchor="middle" fill="#fff" opacity=".55">?</text></g>`;
    }
    return s + `</svg>`;
  })(),
  rules: 'Barcha kartalar yopiq. Bir yurishda ikkita kartani ochasiz.\n' +
    'Rasmlari bir xil bo\'lsa — ular ochiq qoladi. Aks holda bir zumda yana yopiladi.\n' +
    'Barcha juftlarni iloji boricha kam yurishda va tez toping. Ketma-ket topilgan juftlar — «kombo».\n' +
    'O\'lcham: 4×4 (8 juft), 5×4 (10 juft) yoki 6×6 (18 juft). Mavzu: aralash, mevalar yoki hayvonlar.\n' +
    'Har bir o\'lcham uchun eng kam yurishlar soni rekord sifatida saqlanadi. «Aniqlik» — topilgan juftlarning yurishlarga nisbati.\n' +
    'Vaqt birinchi karta ochilganda boshlanadi. Hamma juftlarni topsangiz — g\'alaba.\n' +
    'Boshqaruv: kartani bosing yoki barmoq bilan teging.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.mem{display:grid;gap:min(10px,2vw);justify-content:center;padding:min(16px,3vw);border-radius:20px;background:radial-gradient(ellipse at 50% 20%,#2c2466,#181540 70%,#120f30);border:1px solid #3a3378;box-shadow:inset 0 2px 30px rgba(0,0,0,.45),var(--sh-2)}
.mem .t{perspective:700px;cursor:pointer;aspect-ratio:1/1.12}
.mem .t.deal{animation:pop .35s var(--ease) both}
.mem .in{position:relative;width:100%;height:100%;transition:transform .4s var(--ease);transform-style:preserve-3d}
.mem .t.open .in{transform:rotateY(180deg)}
.mem .t:not(.open):hover .in{transform:translateY(-3px)}
.mem .f,.mem .bk{position:absolute;inset:0;border-radius:12px;display:flex;align-items:center;justify-content:center;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.mem .bk{background:repeating-linear-gradient(45deg,rgba(255,255,255,.08) 0 5px,transparent 5px 10px),linear-gradient(145deg,#7a5cff,#3b2a9e);border:2px solid #a996ff;box-shadow:0 3px 0 #2a1d75,0 6px 12px rgba(0,0,0,.45);color:rgba(255,255,255,.5);font-weight:900;font-size:40%}
.mem .f{background:linear-gradient(160deg,#ffffff,#eceef7);transform:rotateY(180deg);box-shadow:0 3px 0 #c9ccd9,0 6px 12px rgba(0,0,0,.45)}
.mem .t.done .f{background:linear-gradient(160deg,#e3fbf1,#b9efd9);box-shadow:0 0 0 3px var(--accent2),0 0 16px rgba(90,209,166,.6)}
.mem .t.done .f .icon{animation:pop .4s var(--ease) both}
.mem .t.bad .f{background:linear-gradient(160deg,#ffe4e4,#ffc4c4);box-shadow:0 0 0 3px var(--bad)}
.mem .t.bad{animation:shake .35s ease}
@media (max-width:640px){.mem-sb{gap:6px}.mem-sb .score{min-width:70px;padding:6px 8px}.mem-sb .score b{font-size:20px}}
` }));
    const FRUIT = [['gi:shiny-apple', '#ff4d5e'], ['gi:banana', '#ffd23f'], ['gi:grapes', '#9b5cff'], ['gi:watermelon', '#3fbf6a'], ['gi:cherry', '#e0203a'], ['gi:lemon', '#f5d000'], ['gi:kiwi-fruit', '#7cb83a'], ['gi:peach', '#ff9a6b'], ['gi:pear', '#a8c93a'], ['gi:pineapple', '#e8a820'], ['gi:strawberry', '#ff3b5c'], ['gi:orange', '#ff8c1a'], ['gi:coconuts', '#8a5a3a'], ['gi:carrot', '#ff7a1a'], ['gi:corn', '#f0c020'], ['gi:avocado', '#4e8a2a'], ['gi:tomato', '#e83a2a'], ['gi:plum', '#7a3aa8'], ['gi:raspberry', '#d81e5b'], ['gi:pumpkin', '#ff8a1a']];
    const ANIMAL = [['gi:cat', '#ff9a3c'], ['gi:sitting-dog', '#a0683a'], ['gi:fox-head', '#ff6a1a'], ['gi:panda', '#2a2d3a'], ['gi:frog', '#3fbf4a'], ['gi:lion', '#e0a020'], ['gi:monkey', '#8a5a2a'], ['gi:penguin', '#1e2a4a'], ['gi:tiger-head', '#ff8a00'], ['gi:koala', '#7a8aa0'], ['gi:rabbit', '#c07ad0'], ['gi:bear-face', '#7a4a2a'], ['gi:cow', '#4a4a5a'], ['gi:pig-face', '#ff7aa8'], ['gi:chicken', '#e04a2a'], ['gi:owl', '#9a6a3a'], ['gi:turtle', '#2a9a5a'], ['gi:octopus', '#e0408a'], ['gi:butterfly', '#3a8aff'], ['gi:elephant-head', '#6a7a9a']];
    const MIX = [['gi:shiny-apple', '#ff4d5e'], ['gi:banana', '#ffd23f'], ['gi:grapes', '#9b5cff'], ['gi:cherry', '#e0203a'], ['gi:cat', '#ff9a3c'], ['gi:fox-head', '#ff6a1a'], ['gi:panda', '#2a2d3a'], ['gi:frog', '#3fbf4a'], ['gi:penguin', '#1e2a4a'], ['gi:soccer-ball', '#2a2d3a'], ['gi:balloons', '#ff3b7a'], ['gi:moon', '#e0a800'], ['gi:cactus', '#2a9a4a'], ['gi:mushroom', '#d83a3a'], ['gi:musical-notes', '#5a4aff'], ['gi:rocket', '#3a6aff'], ['gi:anchor', '#1e5a9a'], ['gi:crown', '#e0a020'], ['gi:key', '#c08a10'], ['gi:umbrella', '#e03a8a'], ['gi:guitar', '#b0602a'], ['gi:sailboat', '#2a7ad0'], ['gi:paper-plane', '#3aa0e0'], ['gi:snail', '#a06a3a']];
    const THEMES = { mix: MIX, fruit: FRUIT, animal: ANIMAL };
    let size = '4x4', theme = 'mix', tiles, open, moves, found, secs, started, lock, over, combo, maxCombo, misses, gameNo = 0;
    const later = (fn, ms) => { const g = gameNo; return ctx.after(() => { if (g === gameNo) fn(); }, ms); };
    const dims = () => size.split('x').map(Number);
    const sb = U.scoreboard(); sb.classList.add('mem-sb');
    const board = U.el('div', { class: 'mem' });
    root.append(U.el('div', { class: 'toolbar' }, [
      U.seg([['4x4', '4×4'], ['5x4', '5×4'], ['6x6', '6×6']], size, v => { size = v; reset(); }),
      U.seg([['mix', U.icon('gi:perspective-dice-six-faces-random', { size: 18, title: 'Aralash' })], ['fruit', U.icon('gi:shiny-apple', { size: 18, title: 'Mevalar' })], ['animal', U.icon('gi:panda', { size: 18, title: 'Hayvonlar' })]], theme, v => { theme = v; reset(); }),
      U.el('button', { class: 'btn sm primary', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi']),
    ]), sb, board, U.el('div', { class: 'hint-text' }, 'Ikkita kartani oching — bir xil bo\'lsa, ular ochiq qoladi'));
    ctx.every(() => { if (started && !over) { secs++; info(); } }, 1000);

    function reset() {
      const [cols, rows] = dims(), n = cols * rows / 2;
      const pick = U.shuffle(THEMES[theme].slice()).slice(0, n);
      tiles = U.shuffle([...pick, ...pick]).map(e => ({ e, open: false, done: false, el: null }));
      gameNo++;
      open = []; moves = 0; found = 0; secs = 0; started = false; lock = false; over = false; combo = 0; maxCombo = 0; misses = 0;
      const px = cols === 6 ? 'min(70px,calc((100vw - 100px)/6))' : cols === 5 ? 'min(84px,calc((100vw - 96px)/5))' : 'min(96px,calc((100vw - 90px)/4))';
      board.style.gridTemplateColumns = `repeat(${cols},${px})`;
      board.innerHTML = '';
      tiles.forEach((t, i) => {
        t.el = U.el('div', { class: 't deal', style: `font-size:calc(${px}*.56);animation-delay:${i * 18}ms`, onclick: () => flip(i), 'aria-label': 'yopiq karta' },
          [U.el('div', { class: 'in' }, [U.el('div', { class: 'bk' }, '?'), U.el('div', { class: 'f' }, [U.icon(t.e[0], { color: t.e[1] })])])]);
        board.append(t.el);
      });
      later(() => tiles.forEach(t => t.el.classList.remove('deal')), 1300);
      ctx.sound('flip');
      ctx.status('Ikkita kartani oching. Omad!');
      info();
    }
    function info() {
      const b = U.best('memory-' + size);
      sb.set([
        { label: 'Yurishlar', value: moves, cls: 'p1', active: !over },
        { label: 'Vaqt', value: U.fmtTime(secs) },
        { label: 'Juftlar', value: found + '/' + tiles.length / 2, cls: 'p2' },
        { label: 'Aniqlik', value: moves ? Math.round(found / moves * 100) + '%' : '—' },
        { label: 'Rekord', value: b == null ? '—' : b, cls: 'best' },
      ]);
    }
    function flip(i) {
      const t = tiles[i];
      if (lock || over || t.open || t.done) return;
      started = true;
      t.open = true; t.el.classList.add('open'); open.push(i); ctx.sound('flip');
      if (open.length < 2) return;
      moves++;
      const [a, b] = open.map(k => tiles[k]);
      if (a.e[0] === b.e[0]) {
        a.done = b.done = true; open = []; found++; combo++; maxCombo = Math.max(maxCombo, combo);
        later(() => { a.el.classList.add('done'); b.el.classList.add('done'); ctx.sound('coin'); }, 300);
        if (combo >= 2) ctx.status(`Kombo ×${combo}!`); else ctx.status('Juft topildi!');
        if (found === tiles.length / 2) {
          over = true;
          const old = U.best('memory-' + size), best = U.best('memory-' + size, moves, false);
          const rec = old != null && moves < old;
          if (rec) ctx.toast(`Yangi rekord! ${old} → ${moves} yurish`);
          info();
          const perfect = moves === tiles.length / 2;
          later(() => ctx.win(`${perfect ? 'Mukammal! ' : ''}Barcha juftlar topildi: ${moves} yurish, ${U.fmtTime(secs)}, aniqlik ${Math.round(found / moves * 100)}%, eng uzun kombo ×${maxCombo}. Rekord: ${best}`), 450);
          return;
        }
      } else {
        lock = true; combo = 0; misses++;
        later(() => { a.el.classList.add('bad'); b.el.classList.add('bad'); ctx.sound('error'); }, 380);
        later(() => { a.open = b.open = false; for (const x of [a, b]) x.el.classList.remove('open', 'bad'); open = []; lock = false; }, 950);
        ctx.status('Juft emas — eslab qoling!');
      }
      info();
    }
    reset();
  },
});
