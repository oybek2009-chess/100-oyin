GAMES.register({
  n: 38,
  id: 'same-blocks',
  name: 'Bir xil bloklar',
  cat: 'boshqotirma',
  icon: 'gi:cubes',
  players: '1 kishi',
  desc: `Bir xil rangli blok guruhlarini olib tashlab, maksimal ochko to'plang.`,
  rules: `Kamida 2 ta bir xil rangli qo'shni bloklardan iborat guruhni bosing — guruh yo'qoladi.
Yuqoridagi bloklar pastga tushadi, bo'sh ustunlar chapga suriladi.
Ochko: (n − 2)² — n ta blokli guruh uchun. Katta guruhlar ko'proq ochko beradi!
Maydonni butunlay tozalasangiz +1000 bonus. Guruh qolmasa, o'yin tugaydi (qolgan bloklar uchun ochko ayirilmaydi). G'alaba — maydonni to'liq tozalash yoki yangi rekord.
Sichqoncha bilan guruh ustiga borsangiz u ajratib ko'rsatiladi va qancha ochko berishi yoziladi. Telefonda: birinchi bosish — guruhni tanlash, ikkinchisi — olib tashlash.
«Bekor» — oxirgi yurishni bekor qilish (bir marta). Ranglar soni: 3, 4 yoki 5. Rekord — eng ko'p ochko.`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="same-blocks-bg" cx="50%" cy="20%" r="75%"><stop offset="0" stop-color="#2a3060"/><stop offset="1" stop-color="#090b1c"/></radialGradient><linearGradient id="same-blocks-0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a9a"/><stop offset="1" stop-color="#e04050"/></linearGradient><linearGradient id="same-blocks-1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd590"/><stop offset="1" stop-color="#ee8a1a"/></linearGradient><linearGradient id="same-blocks-2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9af0c8"/><stop offset="1" stop-color="#22a874"/></linearGradient><linearGradient id="same-blocks-3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8ccff"/><stop offset="1" stop-color="#3570dc"/></linearGradient></defs><rect width="320" height="200" fill="url(#same-blocks-bg)"/><rect x="9" y="162" width="31" height="31" rx="7" fill="url(#same-blocks-1)" stroke="#fff" stroke-opacity=".25"/><rect x="9" y="128" width="31" height="31" rx="7" fill="url(#same-blocks-2)" stroke="#fff" stroke-opacity=".25"/><rect x="9" y="94" width="31" height="31" rx="7" fill="url(#same-blocks-0)" stroke="#fff" stroke-opacity=".25"/><rect x="9" y="60" width="31" height="31" rx="7" fill="url(#same-blocks-0)" stroke="#fff" stroke-opacity=".25"/><rect x="43" y="162" width="31" height="31" rx="7" fill="url(#same-blocks-1)" stroke="#fff" stroke-opacity=".25"/><rect x="43" y="128" width="31" height="31" rx="7" fill="url(#same-blocks-3)" stroke="#fff" stroke-opacity=".25"/><rect x="43" y="94" width="31" height="31" rx="7" fill="url(#same-blocks-0)" stroke="#fff" stroke-opacity=".25"/><rect x="43" y="60" width="31" height="31" rx="7" fill="url(#same-blocks-3)" stroke="#fff" stroke-opacity=".25"/><rect x="43" y="26" width="31" height="31" rx="7" fill="url(#same-blocks-3)" stroke="#fff" stroke-opacity=".25"/><rect x="77" y="162" width="31" height="31" rx="7" fill="url(#same-blocks-1)" stroke="#fff" stroke-opacity=".25"/><rect x="77" y="128" width="31" height="31" rx="7" fill="url(#same-blocks-1)" stroke="#fff" stroke-opacity=".25"/><rect x="77" y="94" width="31" height="31" rx="7" fill="url(#same-blocks-3)" stroke="#fff" stroke-opacity=".25"/><rect x="111" y="162" width="31" height="31" rx="7" fill="url(#same-blocks-3)" stroke="#fff" stroke-opacity=".25"/><rect x="111" y="128" width="31" height="31" rx="7" fill="url(#same-blocks-3)" stroke="#fff" stroke-opacity=".25"/><rect x="111" y="94" width="31" height="31" rx="7" fill="url(#same-blocks-1)" stroke="#fff" stroke-opacity=".25"/><rect x="111" y="60" width="31" height="31" rx="7" fill="url(#same-blocks-2)" stroke="#fff" stroke-opacity=".25"/><rect x="111" y="26" width="31" height="31" rx="7" fill="url(#same-blocks-0)" stroke="#fff" stroke-opacity=".25"/><rect x="145" y="162" width="31" height="31" rx="7" fill="url(#same-blocks-0)" stroke="#fff" stroke-opacity=".25"/><rect x="145" y="128" width="31" height="31" rx="7" fill="url(#same-blocks-0)" stroke="#fff" stroke-opacity=".25"/><rect x="145" y="94" width="31" height="31" rx="7" fill="url(#same-blocks-3)" stroke="#fff" stroke-opacity=".25"/><rect x="145" y="60" width="31" height="31" rx="7" fill="url(#same-blocks-3)" stroke="#fff" stroke-opacity=".25"/><rect x="213" y="162" width="31" height="31" rx="7" fill="url(#same-blocks-3)" stroke="#fff" stroke-opacity=".25"/><rect x="213" y="128" width="31" height="31" rx="7" fill="url(#same-blocks-1)" stroke="#fff" stroke-opacity=".25"/><rect x="213" y="94" width="31" height="31" rx="7" fill="url(#same-blocks-0)" stroke="#fff" stroke-opacity=".25"/><rect x="247" y="162" width="31" height="31" rx="7" fill="url(#same-blocks-0)" stroke="#fff" stroke-opacity=".25"/><rect x="247" y="128" width="31" height="31" rx="7" fill="url(#same-blocks-2)" stroke="#fff" stroke-opacity=".25"/><rect x="247" y="94" width="31" height="31" rx="7" fill="url(#same-blocks-3)" stroke="#fff" stroke-opacity=".25"/><rect x="247" y="60" width="31" height="31" rx="7" fill="url(#same-blocks-1)" stroke="#fff" stroke-opacity=".25"/><rect x="247" y="26" width="31" height="31" rx="7" fill="url(#same-blocks-2)" stroke="#fff" stroke-opacity=".25"/><rect x="281" y="162" width="31" height="31" rx="7" fill="url(#same-blocks-0)" stroke="#fff" stroke-opacity=".25"/><rect x="281" y="128" width="31" height="31" rx="7" fill="url(#same-blocks-1)" stroke="#fff" stroke-opacity=".25"/><rect x="281" y="94" width="31" height="31" rx="7" fill="url(#same-blocks-0)" stroke="#fff" stroke-opacity=".25"/><rect x="281" y="60" width="31" height="31" rx="7" fill="url(#same-blocks-0)" stroke="#fff" stroke-opacity=".25"/> <g transform="translate(170 70) rotate(-18)" opacity=".9"><rect width="24" height="24" rx="6" fill="url(#same-blocks-0)"/></g><g transform="translate(150 40) rotate(25) scale(.7)" opacity=".7"><rect width="24" height="24" rx="6" fill="url(#same-blocks-0)"/></g><g transform="translate(186 30) rotate(40) scale(.5)" opacity=".5"><rect width="24" height="24" rx="6" fill="url(#same-blocks-0)"/></g> <text x="196" y="62" font-family="Arial,sans-serif" font-weight="900" font-size="22" fill="#fff" stroke="#000" stroke-opacity=".4" stroke-width="3" paint-order="stroke">+16</text></svg>`,
  start(root, ctx) {
    const C = 15, R = 10;
    const COLORS = [['#ff9a9a', '#e04050'], ['#ffd590', '#ee8a1a'], ['#9af0c8', '#22a874'], ['#a8ccff', '#3570dc'], ['#dcc2ff', '#7d4ee0']];
    let K = 4, g, score, over, prev, hover = null, touchSel = null, moves, maxGrp = 0, gen = 0;
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.best .sbl .icon{color:#ffd166}
      .sb{--cs:34px;position:relative;display:grid;gap:3px;padding:8px;border-radius:16px;background:linear-gradient(180deg,#1a1f42,#10132b);border:1px solid var(--line2);box-shadow:var(--sh-2),inset 0 0 30px rgba(0,0,0,.4);touch-action:manipulation}
      .sb-c{width:var(--cs);height:var(--cs);border-radius:calc(var(--cs)*.24);cursor:pointer;position:relative;transition:transform .22s var(--ease),filter .15s,opacity .2s;box-shadow:inset 0 2px 0 rgba(255,255,255,.35),inset 0 -3px 0 rgba(0,0,0,.25),0 2px 3px rgba(0,0,0,.35)}
      .sb-c::after{content:"";position:absolute;left:18%;top:14%;width:30%;height:22%;border-radius:50%;background:rgba(255,255,255,.45);filter:blur(1px)}
      .sb-c.e{background:transparent!important;box-shadow:none;cursor:default}.sb-c.e::after{display:none}
      .sb-c.h{transform:scale(1.06);box-shadow:0 0 0 2px #fff,0 0 12px rgba(255,255,255,.5)}
      .sb.dim .sb-c:not(.h):not(.e){filter:brightness(.6) saturate(.8)}
      .sb-c.pop{animation:sbPop .26s ease forwards}
      @keyframes sbPop{to{transform:scale(0) rotate(25deg);opacity:0}}
      .sb-c.fall{animation:sbFall .3s cubic-bezier(.3,1.4,.6,1)}
      @keyframes sbFall{from{transform:translateY(calc(var(--d)*-1))}}
      .sb-c.win{animation:pulse .6s ease}
      .sb-pts{position:absolute;pointer-events:none;font-weight:900;font-size:20px;color:#fff;text-shadow:0 2px 6px rgba(0,0,0,.7);animation:sbPts .9s ease forwards;z-index:3}
      @keyframes sbPts{from{transform:translate(-50%,-50%) scale(.6);opacity:0}25%{opacity:1;transform:translate(-50%,-80%) scale(1.15)}to{transform:translate(-50%,-180%);opacity:0}}
      @media (max-width:520px){.sb{gap:2px;padding:5px}.sb-sb{gap:6px}.sb-sb .score{min-width:0;flex:1;padding:6px 8px}.sb-sb .score b{font-size:20px}.sb-tb .lbl{display:none}.sb-tb .sep{display:none}}
    ` }));
    const lbl = (i, t) => [U.icon(i), U.el('span', { class: 'lbl', text: ' ' + t })];
    const seg = U.seg([[3, '3 rang'], [4, '4 rang'], [5, '5 rang']], K, v => { K = v; reset(); });
    const undoBtn = U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish' }, lbl('lu:undo-2', 'Bekor'));
    root.append(U.el('div', { class: 'toolbar sb-tb' }, [seg, U.el('span', { class: 'sep' }), undoBtn,
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); }, title: 'Yangi o\'yin' }, lbl('lu:refresh-cw', 'Yangi'))]));
    const sb = U.scoreboard(); sb.classList.add('sb-sb'); root.append(sb);
    const board = U.el('div', { class: 'sb' });
    root.append(board, U.el('div', { class: 'hint-text', text: 'Katta guruhlar ko\'p ochko beradi: (n − 2)²' }));
    const avail = Math.min((root.clientWidth || innerWidth - 30), 600) - 16;
    const cs = Math.min(36, Math.floor((avail - 3 * (C - 1)) / C));
    board.style.setProperty('--cs', cs + 'px');
    board.style.gridTemplateColumns = `repeat(${C},var(--cs))`;
    const els = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      const e = U.el('div', { class: 'sb-c', onclick: ev => clickAt(r, c, ev),
        onpointerenter: ev => { if (ev.pointerType === 'mouse') { hover = [r, c]; paint(); } } });
      els.push(e); board.append(e);
    }
    board.addEventListener('pointerleave', () => { hover = null; paint(); });
    const at = (r, c) => (g[c] && g[c][R - 1 - r] != null ? g[c][R - 1 - r] : -1);
    function group(r, c) {
      const col = at(r, c); if (col < 0) return [];
      const seen = new Set([r * C + c]), st = [[r, c]], out = [];
      while (st.length) {
        const [y, x] = st.pop(); out.push([y, x]);
        for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const ny = y + dy, nx = x + dx;
          if (ny < 0 || ny >= R || nx < 0 || nx >= C || seen.has(ny * C + nx) || at(ny, nx) !== col) continue;
          seen.add(ny * C + nx); st.push([ny, nx]);
        }
      }
      return out;
    }
    function anyGroup() { for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const v = at(r, c); if (v < 0) continue; if ((c + 1 < C && at(r, c + 1) === v) || (r + 1 < R && at(r + 1, c) === v)) return true; } return false; }
    const left = () => g.reduce((a, col) => a + col.length, 0);
    function reset() {
      g = Array.from({ length: C }, () => Array.from({ length: R }, () => U.rand(K)));
      score = 0; over = false; prev = null; hover = null; touchSel = null; moves = 0; maxGrp = 0; gen++;
      paint();
      ctx.status('Bir xil rangli guruhni bosing');
    }
    function paint(fall) {
      const focus = touchSel || hover;
      const hg = focus && !over ? group(focus[0], focus[1]) : [];
      const hs = new Set(hg.length >= 2 ? hg.map(([r, c]) => r * C + c) : []);
      board.classList.toggle('dim', hs.size > 0);
      for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
        const v = at(r, c), e = els[r * C + c];
        e.className = 'sb-c' + (v < 0 ? ' e' : '') + (hs.has(r * C + c) ? ' h' : '');
        if (v >= 0) e.style.background = `linear-gradient(150deg,${COLORS[v][0]},${COLORS[v][1]})`;
        if (fall && v >= 0 && fall[r * C + c]) { e.style.setProperty('--d', fall[r * C + c] * (cs + 3) + 'px'); e.classList.add('fall'); }
      }
      undoBtn.disabled = !prev || over;
      const b = U.best('same-blocks-' + K);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:star'), ' Ochko']), value: score, cls: 'p1' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:blocks'), ' Qolgan']), value: left(), cls: 'p2' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? b : '–', cls: 'best' },
      ]);
      if (!over && hs.size) ctx.status(`Guruh: ${hs.size} ta blok → +${(hs.size - 2) ** 2} ochko`);
      else if (!over && moves) ctx.status(`Yurish: ${moves} · Ochko: ${score} · Eng katta guruh: ${maxGrp}`);
    }
    function clickAt(r, c, ev) {
      if (over) return;
      const grp = group(r, c);
      if (grp.length < 2) { if (at(r, c) >= 0) ctx.sound('error'); touchSel = null; paint(); return; }
      if (ev && ev.pointerType && ev.pointerType !== 'mouse') {
        const key = touchSel && group(touchSel[0], touchSel[1]).some(([y, x]) => y === r && x === c);
        if (!key) { touchSel = [r, c]; ctx.sound('tick'); paint(); return; }
      }
      touchSel = null;
      prev = { g: g.map(col => col.slice()), score, moves, maxGrp };
      const pts = (grp.length - 2) ** 2;
      // pop animation, then collapse
      grp.forEach(([y, x]) => els[y * C + x].classList.add('pop'));
      const br = board.getBoundingClientRect(), ce = els[r * C + c].getBoundingClientRect();
      const fl = U.el('div', { class: 'sb-pts', text: '+' + pts, style: `left:${ce.left - br.left + ce.width / 2}px;top:${ce.top - br.top}px` });
      board.append(fl); ctx.after(() => fl.remove(), 900);
      ctx.sound(grp.length >= 8 ? 'coin' : 'pop');
      over = true; // lock input during animation
      const my = gen;
      ctx.after(() => {
        if (my !== gen) return; // a new game was started during the animation
        const kill = new Set(grp.map(([y, x]) => x * R + (R - 1 - y)));
        // compute fall distances: for each column, new index vs old index
        const fall = {};
        const ng = [];
        g.forEach((col, x) => {
          const keep = []; col.forEach((v, k) => { if (!kill.has(x * R + k)) keep.push([v, k]); });
          if (keep.length) ng.push(keep);
        });
        ng.forEach((keep, nx) => keep.forEach(([, k], nk) => { if (k !== nk) fall[(R - 1 - nk) * C + nx] = k - nk; }));
        g = ng.map(keep => keep.map(([v]) => v));
        score += pts; moves++; maxGrp = Math.max(maxGrp, grp.length); over = false; hover = null;
        paint(fall);
        ctx.after(() => els.forEach(e => e.classList.remove('fall')), 320);
        if (!anyGroup()) finish();
      }, 260);
    }
    function finish() {
      over = true;
      const n = left();
      if (!n) score += 1000;
      paint();
      const key = 'same-blocks-' + K, old = U.best(key), b = U.best(key, score, true);
      const rec = old != null && score > old;
      paint();
      const sum = `Ochko: ${score} · Yurish: ${moves} · Eng katta guruh: ${maxGrp}`;
      if (!n) ctx.win(`Maydon tozalandi! +1000 bonus · ${sum}`);
      else if (rec) ctx.win(`Yangi rekord! Qolgan bloklar: ${n} · ${sum}`);
      else ctx.done(`Guruh qolmadi. Qolgan bloklar: ${n} · ${sum}`, n <= 5 ? 'lu:sparkles' : 'lu:flag');
      if (rec) ctx.toast('Yangi rekord!');
    }
    function undo() {
      if (!prev || over) return;
      g = prev.g; score = prev.score; moves = prev.moves; maxGrp = prev.maxGrp; prev = null; ctx.sound('move'); paint();
      ctx.status('Yurish bekor qilindi');
    }
    reset();
  },
});
