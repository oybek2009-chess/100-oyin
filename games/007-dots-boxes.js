GAMES.register({
  n: 7,
  id: 'dots-boxes',
  name: 'Nuqta va qutilar',
  cat: 'stol',
  icon: 'gi:divided-square',
  players: '1–2 kishi',
  desc: 'Nuqtalarni tutashtirib, ko\'proq quti yoping.',
  rules: 'Daftar varag\'ida nuqtalar to\'ri bor (3×3, 4×4 yoki 5×5 quti).\nNavbat bilan ikki qo\'shni nuqta orasiga bitta chiziq chizasiz (gorizontal yoki vertikal).\nQutining to\'rtinchi tomonini chizgan o\'yinchi qutini oladi va yana bir marta yuradi.\nBarcha chiziqlar chizilgach, ko\'proq quti olgan yutadi.\nBoshqaruv: ikki nuqta orasidagi bo\'sh joyni bosing yoki teging; sichqoncha bilan bo\'lajak chiziq oldindan ko\'rinadi.\nMaslahat: qutining uchinchi tomonini chizmang — raqib uni darhol oladi. Oxirida qutilar zanjiri kimga qolishini o\'ylang.\nRejim: kompyuterga qarshi yoki ikki kishi. Seriya hisobi saqlanadi.',
  cover: '<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="dots-boxes-pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf6e9"/><stop offset="1" stop-color="#e7dcc2"/></linearGradient><pattern id="dots-boxes-gr" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#9fc3e8" stroke-width=".6" opacity=".6"/></pattern><radialGradient id="dots-boxes-dt" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#8b93b8"/><stop offset="1" stop-color="#1c2140"/></radialGradient><linearGradient id="dots-boxes-pn" x1="0" x2="1"><stop offset="0" stop-color="#2f62b8"/><stop offset=".5" stop-color="#6ea8ff"/><stop offset="1" stop-color="#2f62b8"/></linearGradient><linearGradient id="dots-boxes-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b2140"/><stop offset="1" stop-color="#0b0e1a"/></linearGradient></defs><rect width="320" height="200" fill="url(#dots-boxes-bg)"/><g transform="translate(160 104) rotate(-7) translate(-120 -86)"><rect x="6" y="8" width="240" height="176" rx="6" fill="#000" opacity=".4"/><rect width="240" height="172" rx="6" fill="url(#dots-boxes-pp)"/><rect width="240" height="172" rx="6" fill="url(#dots-boxes-gr)"/><path d="M26 0V172" stroke="#ff6b6b" stroke-width="1.4" opacity=".6"/><g transform="translate(46 22)"><rect x="2" y="2" width="40" height="40" fill="#ffb547" opacity=".45"/><rect x="42" y="2" width="40" height="40" fill="#ffb547" opacity=".45"/><rect x="2" y="42" width="40" height="40" fill="#5ad1a6" opacity=".5"/><rect x="82" y="82" width="40" height="40" fill="#5ad1a6" opacity=".5"/><g stroke-linecap="round" stroke-width="5" fill="none"><path d="M0 0H80V40H0Z" stroke="#e8922a"/><path d="M40 0V40" stroke="#e8922a"/><path d="M0 40V80H40V40" stroke="#2fa57d"/><path d="M80 80H120V120H80Z" stroke="#2fa57d"/><path d="M120 0H160V40" stroke="#e8922a"/><path d="M40 80V120" stroke="#2fa57d"/><path d="M80 40V80" stroke="#e8922a"/><path d="M120 40V80" stroke="#6ea8ff" stroke-dasharray="4 6" opacity=".8"/></g><g fill="url(#dots-boxes-dt)"><circle r="5"/><circle cx="40" r="5"/><circle cx="80" r="5"/><circle cx="120" r="5"/><circle cx="160" r="5"/><circle cy="40" r="5"/><circle cx="40" cy="40" r="5"/><circle cx="80" cy="40" r="5"/><circle cx="120" cy="40" r="5"/><circle cx="160" cy="40" r="5"/><circle cy="80" r="5"/><circle cx="40" cy="80" r="5"/><circle cx="80" cy="80" r="5"/><circle cx="120" cy="80" r="5"/><circle cx="160" cy="80" r="5"/><circle cy="120" r="5"/><circle cx="40" cy="120" r="5"/><circle cx="80" cy="120" r="5"/><circle cx="120" cy="120" r="5"/><circle cx="160" cy="120" r="5"/></g></g></g><g transform="translate(250 40) rotate(38)"><rect x="-5" y="0" width="10" height="92" rx="3" fill="url(#dots-boxes-pn)"/><rect x="-5" y="0" width="10" height="16" rx="3" fill="#cfe0ff"/><path d="M-5 92L0 108L5 92Z" fill="#e8d4b0"/><path d="M-1.6 102L0 108L1.6 102Z" fill="#1c2140"/></g></svg>',
  start(root, ctx) {
    const COL = ['#e8922a', '#2fa57d'], FILL = ['rgba(255,181,71,.42)', 'rgba(90,209,166,.45)'];
    const GAP = 60, M = 28;
    let B = 4, N = 5, W, H, V, own, turn, over, vsAI = true, busy = false, lastLine = null, score, lines, newBoxes = [], gid = 0;
    const wins = [0, 0];
    const css = U.el('style', { text: `
.g-dots{display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}
.g-dots .paper{position:relative;padding:10px;border-radius:18px;background:linear-gradient(145deg,#8a5a2b,#5b3814);box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,220,170,.25)}
.g-dots .paper>svg{display:block;width:min(calc(100vw - 60px),440px);height:auto;border-radius:10px;touch-action:manipulation;
  background:linear-gradient(90deg,transparent 18px,rgba(255,107,107,.35) 18px 19.5px,transparent 19.5px),
  repeating-linear-gradient(0deg,rgba(110,168,255,.22) 0 1px,transparent 1px 15px),repeating-linear-gradient(90deg,rgba(110,168,255,.16) 0 1px,transparent 1px 15px),
  linear-gradient(160deg,#fdf9ee,#eee3c9);box-shadow:inset 0 0 30px rgba(120,90,40,.25)}
.g-dots .hit{fill:transparent;cursor:pointer}
.g-dots.dis .hit{cursor:default}
.g-dots .ln{stroke-linecap:round;stroke-width:7}
.g-dots .ln.new{animation:dbDraw .35s var(--ease) both}
.g-dots .ln.last{filter:drop-shadow(0 0 5px rgba(110,168,255,.95))}
.g-dots .pv{stroke-linecap:round;stroke-width:7;stroke-dasharray:3 10;opacity:.55;pointer-events:none}
.g-dots .bx{transform-box:fill-box;transform-origin:center}
.g-dots .bx.new{animation:dbBox .4s cubic-bezier(.3,1.5,.6,1) both}
.g-dots .bx text{font:900 26px var(--font);text-anchor:middle;dominant-baseline:central}
.g-dots .danger{fill:rgba(255,107,107,.12)}
@keyframes dbDraw{from{stroke-dasharray:0 80}to{stroke-dasharray:80 0}}
@keyframes dbBox{from{transform:scale(.2);opacity:0}}
` });
    const wrap = U.el('div', { class: 'g-dots' });
    const modeSeg = U.seg([['ai', [U.icon('lu:cpu'), ' Kompyuter']], ['pvp', [U.icon('lu:users'), ' Ikki kishi']]], 'ai', v => { vsAI = v === 'ai'; wins[0] = wins[1] = 0; reset(); });
    const sizeSeg = U.seg([['3', [U.icon('lu:grid-2x2'), ' 3×3']], ['4', [U.icon('lu:grid-3x3'), ' 4×4']], ['5', [U.icon('lu:layout-grid'), ' 5×5']]], '4', v => { B = +v; reset(); });
    const sb = U.scoreboard();
    const paper = U.el('div', { class: 'paper' });
    const hint = U.el('div', { class: 'hint-text' });
    wrap.append(U.el('div', { class: 'toolbar' }, [modeSeg, sizeSeg, U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, paper, hint);
    root.append(css, wrap);
    const NS = 'http://www.w3.org/2000/svg';
    const S = (tag, a = {}) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); return e; };
    let svg, gBox, gLine, gDot, gHit, pv = null;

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
    const P = (r, c) => [M + c * GAP, M + r * GAP];
    function build() {
      N = B + 1; W = M * 2 + GAP * B;
      lines = [];
      for (let r = 0; r < N; r++) for (let c = 0; c < N - 1; c++) lines.push({ t: 'h', r, c });
      for (let r = 0; r < N - 1; r++) for (let c = 0; c < N; c++) lines.push({ t: 'v', r, c });
      paper.innerHTML = '';
      svg = S('svg', { viewBox: `0 0 ${W} ${W}` });
      const defs = S('defs');
      const rg = S('radialGradient', { id: 'dots-boxes-gdot', cx: '35%', cy: '30%', r: '70%' });
      rg.append(S('stop', { offset: '0', 'stop-color': '#9aa2c8' }), S('stop', { offset: '.6', 'stop-color': '#2a3158' }), S('stop', { offset: '1', 'stop-color': '#0e1226' }));
      defs.append(rg); svg.append(defs);
      gBox = S('g'); gLine = S('g'); gDot = S('g'); gHit = S('g');
      svg.append(gBox, gLine, gDot, gHit);
      for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
        const [x, y] = P(r, c);
        gDot.append(S('circle', { cx: x + 1, cy: y + 2, r: 7, fill: 'rgba(60,40,10,.25)' }), S('circle', { cx: x, cy: y, r: 7, fill: 'url(#dots-boxes-gdot)' }));
      }
      // diamond hit areas: two dots + two neighbouring box centres → tiles the whole board
      for (const l of lines) {
        const [x1, y1] = P(l.r, l.c), [x2, y2] = l.t === 'h' ? [x1 + GAP, y1] : [x1, y1 + GAP];
        const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, h = GAP / 2;
        const pts = l.t === 'h' ? [[x1, y1], [mx, my - h], [x2, y2], [mx, my + h]] : [[x1, y1], [mx + h, my], [x2, y2], [mx - h, my]];
        const poly = S('polygon', { class: 'hit', points: pts.map(p => p.join(',')).join(' ') });
        poly.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') preview(l); });
        poly.addEventListener('pointerleave', () => preview(null));
        poly.addEventListener('click', () => { if (!canPlay() || drawn({ H, V }, l)) return; preview(null); play(l); });
        gHit.append(poly);
      }
      paper.append(svg);
    }
    const canPlay = () => !over && !busy && !(vsAI && turn === 1);
    function preview(l) {
      if (pv) { pv.remove(); pv = null; }
      if (!l || !canPlay() || drawn({ H, V }, l)) return;
      const [x1, y1] = P(l.r, l.c);
      pv = S('line', { class: 'pv', x1, y1, x2: x1 + (l.t === 'h' ? GAP : 0), y2: y1 + (l.t === 'v' ? GAP : 0), stroke: COL[turn] });
      gLine.append(pv);
    }
    function reset() {
      gid++;
      build();
      H = Array.from({ length: N }, () => Array(N - 1).fill(0));
      V = Array.from({ length: N - 1 }, () => Array(N).fill(0));
      own = Array.from({ length: N - 1 }, () => Array(N - 1).fill(-1));
      turn = 0; over = false; busy = false; lastLine = null; score = [0, 0]; newBoxes = [];
      draw(); upd();
    }
    const nm = t => vsAI ? (t === 0 ? 'Siz' : 'Kompyuter') : (t + 1) + '-o\'yinchi';
    function upd() {
      const left = B * B - score[0] - score[1];
      sb.set([
        { label: nm(0), value: score[0], cls: 'p1', active: !over && turn === 0 },
        { label: 'Qolgan', value: left },
        { label: nm(1), value: score[1], cls: 'p2', active: !over && turn === 1 },
      ]);
      hint.replaceChildren(U.icon('lu:trophy'), ` Seriya: ${nm(0)} ${wins[0]} — ${wins[1]} ${nm(1)}` + (over ? '' : ' · Qutini yopgan yana yuradi'));
      wrap.classList.toggle('dis', !canPlay());
      if (over) return;
      ctx.status(vsAI ? (turn === 0 ? 'Sizning navbatingiz — chiziq chizing' : 'Kompyuter o\'ylayapti…') : 'Navbat: ' + nm(turn));
    }
    function finish() {
      over = true;
      const [a, b] = score;
      if (a !== b) wins[a > b ? 0 : 1]++;
      upd();
      const sc = ` (${a} : ${b})`;
      if (a === b) ctx.draw('Durang!' + sc);
      else if (vsAI) a > b ? ctx.win('Siz yutdingiz!' + sc) : ctx.lose('Kompyuter yutdi.' + sc);
      else ctx.win((a > b ? '1' : '2') + '-o\'yinchi yutdi!' + sc);
    }
    function play(l) {
      const st = { H, V };
      setLine(st, l, turn + 1); lastLine = l; newBoxes = [];
      let got = 0;
      for (const [r, c] of adjBoxes(l)) if (sides(st, r, c) === 4 && own[r][c] < 0) { own[r][c] = turn; got++; newBoxes.push(r * 100 + c); }
      score[turn] += got;
      ctx.sound(got ? 'coin' : 'place');
      if (got && !(vsAI && turn === 1) && score[0] + score[1] < B * B) ctx.toast(`+${got} quti — yana yurasiz!`, 1100, 'lu:check');
      draw();
      if (score[0] + score[1] === B * B) return finish();
      if (!got) turn = 1 - turn;
      upd();
      if (vsAI && turn === 1) { busy = true; upd(); const my = gid; ctx.after(() => { if (my !== gid) return; busy = false; play(aiLine()); }, got ? 380 : 520); }
    }
    function draw() {
      gBox.innerHTML = ''; gLine.innerHTML = ''; pv = null;
      for (let r = 0; r < N - 1; r++) for (let c = 0; c < N - 1; c++) {
        const [x, y] = P(r, c);
        if (own[r][c] >= 0) {
          const g = S('g', { class: 'bx' + (newBoxes.includes(r * 100 + c) ? ' new' : '') });
          g.append(S('rect', { x: x + 5, y: y + 5, width: GAP - 10, height: GAP - 10, rx: 6, fill: FILL[own[r][c]] }));
          const t = S('text', { x: x + GAP / 2, y: y + GAP / 2 + 1, fill: COL[own[r][c]] });
          t.textContent = vsAI ? (own[r][c] === 0 ? 'S' : 'K') : String(own[r][c] + 1);
          g.append(t); gBox.append(g);
        } else if (!over && sides({ H, V }, r, c) === 3) gBox.append(S('rect', { class: 'danger', x: x + 5, y: y + 5, width: GAP - 10, height: GAP - 10, rx: 6 }));
      }
      for (const l of lines) {
        const v = drawn({ H, V }, l); if (!v) continue;
        const [x1, y1] = P(l.r, l.c);
        const isLast = l === lastLine;
        gLine.append(S('line', { class: 'ln' + (isLast ? ' last new' : ''), x1, y1, x2: x1 + (l.t === 'h' ? GAP : 0), y2: y1 + (l.t === 'v' ? GAP : 0), stroke: COL[v - 1] }));
      }
    }
    reset();
  },
});
