GAMES.register({
  n: 30,
  id: 'knight-tour',
  name: 'Ot yurishi',
  cat: 'boshqotirma',
  icon: 'gi:mounted-knight',
  players: '1 kishi',
  desc: `Ot bilan taxtaning har bir katagiga faqat bir martadan kiring.`,
  rules: `Istalgan katakni bosib otni qo'ying.
So'ng ot yurishi bilan («G» harfi shaklida) yashil nuqtali kataklarga o'ting.
Har bir katakka faqat bir marta kirish mumkin. Maqsad — barcha kataklarni aylanib chiqish.
Kataklardagi raqamlar yurish tartibini, chiziq esa otning yo'lini ko'rsatadi.
Yashil nuqta ichidagi kichik son — o'sha katakdan keyin nechta yo'l qolishini bildiradi (eng kichigini tanlash odatda yaxshi).
Yordam joriy holatdan to'liq aylanishga olib boradigan keyingi yurishni ko'rsatadi; agar bu holatdan yechim qolmagan bo'lsa, shuni aytadi.
«Bekor» — oxirgi yurishni bekor qilish (Ctrl+Z ham), H — yordam.
Taxta: 5×5 dan 8×8 gacha. 5×5 va 7×7 da burchakdan boshlash ishonchli (bu taxtalarda har katakdan ham yechim bo'lavermaydi).
Rekord — eng ko'p aylanilgan kataklar soni; to'liq aylanishda esa eng tez vaqt (yordamsiz).`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="knight-tour-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1d2556"/><stop offset="1" stop-color="#0a0c1c"/></linearGradient><linearGradient id="knight-tour-k" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3d1"/><stop offset=".55" stop-color="#ffb547"/><stop offset="1" stop-color="#b8700f"/></linearGradient><radialGradient id="knight-tour-gl"><stop offset="0" stop-color="#ffb547" stop-opacity=".5"/><stop offset="1" stop-color="#ffb547" stop-opacity="0"/></radialGradient></defs><rect width="320" height="200" fill="url(#knight-tour-bg)"/><g transform="translate(160 100) rotate(-6) translate(-78 -78)"><rect x="-7" y="-7" width="170" height="170" rx="10" fill="#151a38" stroke="#3a4374" stroke-width="2"/><rect width="156" height="156" fill="#2a3160"/><path d="M26 0h26v26h-26zM78 0h26v26h-26zM130 0h26v26h-26zM0 26h26v26h-26zM52 26h26v26h-26zM104 26h26v26h-26zM26 52h26v26h-26zM78 52h26v26h-26zM130 52h26v26h-26zM0 78h26v26h-26zM52 78h26v26h-26zM104 78h26v26h-26zM26 104h26v26h-26zM78 104h26v26h-26zM130 104h26v26h-26zM0 130h26v26h-26zM52 130h26v26h-26zM104 130h26v26h-26z" fill="#20264c"/><polyline points="13,13 39,65 65,117 117,143 143,91 117,39 65,13" fill="none" stroke="#ffb547" stroke-opacity=".75" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="13" cy="13" r="7.5" fill="#38457c" stroke="#ffb547" stroke-opacity=".6"/><text x="13" y="16.5" font-size="10" font-weight="800" fill="#e9ecff" text-anchor="middle" font-family="Segoe UI,Arial">1</text><circle cx="39" cy="65" r="7.5" fill="#38457c" stroke="#ffb547" stroke-opacity=".6"/><text x="39" y="68.5" font-size="10" font-weight="800" fill="#e9ecff" text-anchor="middle" font-family="Segoe UI,Arial">2</text><circle cx="65" cy="117" r="7.5" fill="#38457c" stroke="#ffb547" stroke-opacity=".6"/><text x="65" y="120.5" font-size="10" font-weight="800" fill="#e9ecff" text-anchor="middle" font-family="Segoe UI,Arial">3</text><circle cx="117" cy="143" r="7.5" fill="#38457c" stroke="#ffb547" stroke-opacity=".6"/><text x="117" y="146.5" font-size="10" font-weight="800" fill="#e9ecff" text-anchor="middle" font-family="Segoe UI,Arial">4</text><circle cx="143" cy="91" r="7.5" fill="#38457c" stroke="#ffb547" stroke-opacity=".6"/><text x="143" y="94.5" font-size="10" font-weight="800" fill="#e9ecff" text-anchor="middle" font-family="Segoe UI,Arial">5</text><circle cx="117" cy="39" r="7.5" fill="#38457c" stroke="#ffb547" stroke-opacity=".6"/><text x="117" y="42.5" font-size="10" font-weight="800" fill="#e9ecff" text-anchor="middle" font-family="Segoe UI,Arial">6</text><g fill="#5ad1a6"><circle cx="13" cy="39" r="6"/><circle cx="13" cy="39" r="10" opacity=".25"/><circle cx="91" cy="65" r="6"/><circle cx="91" cy="65" r="10" opacity=".25"/><circle cx="143" cy="39" r="6"/><circle cx="143" cy="39" r="10" opacity=".25"/></g><circle cx="65" cy="13" r="30" fill="url(#knight-tour-gl)"/><g transform="translate(43 -17) scale(1.1)"><ellipse cx="20" cy="37" rx="12" ry="3" fill="#000" opacity=".4"/><path d="M11 35h20l-1.5-4.5c0-5-1.5-9-.5-13 1.5-6-2.5-11-9-12l-1-2.5-2 3-3 1.5-4.5 7 1.5 3 3.5-1.2 3-1.2c.8 3-5 6.2-7.5 11.4z" fill="url(#knight-tour-k)" stroke="#5c3405" stroke-width="1.5" stroke-linejoin="round"/><circle cx="17.5" cy="11.5" r="1.5" fill="#3a2003"/><rect x="9" y="33.5" width="24" height="4" rx="2" fill="url(#knight-tour-k)" stroke="#5c3405" stroke-width="1.5"/></g></g></svg>`,
  start(root, ctx) {
    let N = 6, order, path, over, tip = -1, hints = 0, secs = 0, gid = 0;
    const KM = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
    const KNIGHT = '<svg viewBox="0 0 40 40" width="80%" height="80%"><defs><linearGradient id="knight-tour-kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff3d1"/><stop offset=".55" stop-color="#ffb547"/><stop offset="1" stop-color="#b8700f"/></linearGradient></defs><path d="M11 35h20l-1.5-4.5c0-5-1.5-9-.5-13 1.5-6-2.5-11-9-12l-1-2.5-2 3-3 1.5-4.5 7 1.5 3 3.5-1.2 3-1.2c.8 3-5 6.2-7.5 11.4z" fill="url(#knight-tour-kg)" stroke="#5c3405" stroke-width="1.5" stroke-linejoin="round"/><circle cx="17.5" cy="11.5" r="1.5" fill="#3a2003"/><rect x="9" y="33.5" width="24" height="4" rx="2" fill="url(#knight-tour-kg)" stroke="#5c3405" stroke-width="1.5"/></svg>';
    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .kt-wrap{padding:10px;border-radius:16px;background:linear-gradient(160deg,#2c335e,#171b38);border:1px solid var(--line2);box-shadow:var(--sh-2)}
      .kt{--cs:56px;position:relative;display:grid;border-radius:6px;overflow:hidden;touch-action:manipulation}
      .kt-c{position:relative;width:var(--cs);height:var(--cs);display:flex;align-items:center;justify-content:center;cursor:pointer;background:#2a3160;font-weight:800;font-size:calc(var(--cs)*.3);color:#c6cbf0;transition:background .2s}
      .kt-c.d{background:#20264c}
      .kt-c.v{background:#38457c}.kt-c.v.d{background:#2f3b6d}
      .kt-c.v span{position:relative;z-index:2;min-width:1.6em;text-align:center;padding:1px 3px;border-radius:7px;background:#38457c;box-shadow:0 0 0 1px rgba(255,181,71,.35)}
      .kt-c.v.d span{background:#2f3b6d}
      .kt-c.p::after,.kt-c.tip::after{content:attr(data-n);display:flex;align-items:center;justify-content:center;width:38%;height:38%;border-radius:50%;background:radial-gradient(circle,#8af0c8,#3fb98d);color:#0b3326;font-size:calc(var(--cs)*.2);box-shadow:0 0 10px rgba(90,209,166,.7);z-index:1}
      .kt-c.p:hover::after{transform:scale(1.15)}
      .kt-c.tip::after{background:radial-gradient(circle,#ffe1a3,#ffb547);box-shadow:0 0 14px #ffb547;animation:pulse .8s ease-in-out infinite}
      .kt-c.cur{z-index:3}.kt-c.cur svg{position:relative;z-index:3}
      .kt-c.cur svg{filter:drop-shadow(0 4px 3px rgba(0,0,0,.5));animation:ktHop .3s cubic-bezier(.3,1.5,.5,1)}
      @keyframes ktHop{0%{transform:translateY(-30%) scale(.8)}}
      .kt-c.win{animation:ktWin .6s ease both}
      @keyframes ktWin{40%{background:#5ad1a6;color:#06261b}}
      .kt-svg{position:absolute;inset:0;pointer-events:none;z-index:1}
      .kt.stuck .kt-c.cur{background:rgba(255,107,107,.35)}
      @media (max-width:520px){.kt-sb{gap:6px}.kt-sb .score{min-width:0;flex:1;padding:6px 8px}.kt-sb .score b{font-size:20px}.kt-tb .lbl{display:none}.kt-tb{gap:5px;padding:6px}.kt-tb .sep{display:none}.kt-wrap{padding:6px}}
    ` }));
    const seg = U.seg([5, 6, 7, 8].map(n => [n, `${n}×${n}`]), N, v => { N = v; reset(); });
    const lbl = (i, t) => [i, U.el('span', { class: 'lbl', text: ' ' + t })];
    root.append(U.el('div', { class: 'toolbar kt-tb' }, [seg, U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish' }, lbl(U.icon('lu:undo-2'), 'Bekor')),
      U.el('button', { class: 'btn sm', onclick: showHint, title: 'Yordam (H)' }, lbl(U.icon('lu:lightbulb'), 'Yordam')),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); }, title: 'Qaytadan' }, lbl(U.icon('lu:refresh-cw'), 'Qaytadan'))]));
    const sb = U.scoreboard(); sb.classList.add('kt-sb'); root.append(sb);
    const board = U.el('div', { class: 'kt' });
    root.append(U.el('div', { class: 'kt-wrap' }, [board]), U.el('div', { class: 'hint-text', text: 'Nuqtadagi son — o\'sha katakdan keyingi yo\'llar soni' }));
    ctx.every(() => { if (path && path.length && !over) { secs++; drawScore(); } }, 1000);
    let cells = [], svg;

    function reset() {
      order = Array(N * N).fill(0); path = []; over = false; tip = -1; hints = 0; secs = 0; gid++;
      const avail = Math.min((root.clientWidth || innerWidth - 30), 500) - 24;
      const cs = Math.min(64, Math.floor(avail / N));
      board.style.setProperty('--cs', cs + 'px');
      board.style.gridTemplateColumns = `repeat(${N},var(--cs))`;
      board.className = 'kt'; board.innerHTML = ''; cells = [];
      for (let i = 0; i < N * N; i++) {
        const el = U.el('div', { class: 'kt-c' + (((i / N | 0) + i % N) % 2 ? ' d' : ''), onclick: () => click(i) });
        el.dataset.cls = el.className; cells.push(el); board.append(el);
      }
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'kt-svg'); svg.setAttribute('viewBox', `0 0 ${N} ${N}`);
      board.append(svg);
      draw();
      ctx.status('Otni qo\'yish uchun istalgan katakni bosing');
    }
    function moves(i) {
      const r = i / N | 0, c = i % N, out = [];
      for (const [dr, dc] of KM) { const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < N && cc >= 0 && cc < N && !order[rr * N + cc]) out.push(rr * N + cc); }
      return out;
    }
    function onward(m) { order[m] = -1; const d = moves(m).length; order[m] = 0; return d; }
    function draw() {
      const cur = path.length ? path[path.length - 1] : -1;
      const poss = cur >= 0 ? moves(cur) : [];
      for (let i = 0; i < N * N; i++) {
        const el = cells[i];
        let cls = el.dataset.cls;
        if (order[i]) cls += ' v';
        if (poss.includes(i)) { cls += ' p'; el.dataset.n = onward(i); }
        if (i === tip) cls += ' tip';
        if (i === cur) cls += ' cur';
        el.className = cls;
        if (i === cur) { if (!el.querySelector('svg')) el.innerHTML = KNIGHT; }
        else el.innerHTML = order[i] ? `<span>${order[i]}</span>` : '';
      }
      const pts = path.map(i => `${i % N + .5},${(i / N | 0) + .5}`).join(' ');
      svg.innerHTML = path.length > 1 ? `<polyline points="${pts}" fill="none" stroke="#ffb547" stroke-opacity=".55" stroke-width=".07" stroke-linejoin="round" stroke-linecap="round"/>` +
        path.slice(0, -1).map(i => `<circle cx="${i % N + .5}" cy="${(i / N | 0) + .5}" r=".05" fill="#ffd28a"/>`).join('') : '';
      drawScore();
    }
    function drawScore() {
      const b = U.best('knight-' + N), bt = U.best('knight-t-' + N);
      sb.set([
        { label: 'Kataklar', value: `${path.length}/${N * N}`, cls: 'p1' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:lightbulb'), ' Yordam']), value: hints },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: bt != null ? U.fmtTime(bt) : b != null ? `${b}/${N * N}` : '–', cls: 'best' },
      ]);
    }
    function click(i) {
      if (over) return;
      if (!path.length) { path.push(i); order[i] = 1; tip = -1; ctx.sound('place'); draw(); ctx.status('Yashil nuqtalarga yuring'); return; }
      if (!moves(path[path.length - 1]).includes(i)) { if (!order[i]) ctx.sound('error'); return; }
      path.push(i); order[i] = path.length; tip = -1; ctx.sound('move'); draw();
      checkEnd();
    }
    function checkEnd() {
      const cur = path[path.length - 1];
      const old = U.best('knight-' + N);
      if (path.length === N * N) {
        over = true;
        U.best('knight-' + N, path.length, true);
        const oldT = U.best('knight-t-' + N), bt = hints ? oldT : U.best('knight-t-' + N, secs, false);
        path.forEach((i, k) => { cells[i].style.animationDelay = k * 25 + 'ms'; cells[i].classList.add('win'); });
        const my = gid;
        ctx.after(() => {
          if (my !== gid || !over) return;
          drawScore(); ctx.win(`Barcha ${N * N} katak aylanib chiqildi! ${U.fmtTime(secs)}` + (hints ? ` · ${hints} ta yordam` : ''));
          if (old !== N * N || (!hints && bt === secs && oldT !== secs)) ctx.toast('Yangi rekord!');
        }, Math.min(N * N * 25, 1200));
      } else if (!moves(cur).length) {
        over = true; board.classList.add('stuck');
        const nb = U.best('knight-' + N, path.length, true);
        drawScore();
        ctx.lose(`Yurish qolmadi: ${path.length}/${N * N}. «Bekor» bilan qayting yoki qaytadan boshlang`);
        if (nb === path.length && old !== nb) ctx.toast('Yangi rekord!');
      } else ctx.status(`Kataklar: ${path.length}/${N * N}`);
    }
    function undo() {
      if (!path.length) return;
      order[path.pop()] = 0; over = false; tip = -1; board.classList.remove('stuck');
      cells.forEach(c => { c.classList.remove('win'); c.style.animationDelay = ''; });
      ctx.sound('click'); draw(); ctx.status(path.length ? `Kataklar: ${path.length}/${N * N}` : 'Otni qo\'yish uchun istalgan katakni bosing');
    }
    // Backtracking search (Warnsdorff order) for a full tour that continues the current path.
    // Returns the next square, null if no tour exists from here, undefined if the search gave up.
    function solveNext(limit) {
      const ord = order.slice(), total = N * N; let steps = 0, first;
      // odd boards: a knight alternates colours, so a full tour must start on the majority colour
      if (N % 2 && ((path[0] / N | 0) + path[0] % N) % 2) return null;
      const nb = i => { const r = i / N | 0, c = i % N, out = []; for (const [dr, dc] of KM) { const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < N && cc >= 0 && cc < N && !ord[rr * N + cc]) out.push(rr * N + cc); } return out; };
      const rec = (cur, k) => {
        if (k === total) return true;
        if (++steps > limit) throw 0;
        const ms = nb(cur).map(m => { ord[m] = 1; const d = nb(m).length; ord[m] = 0; return [d, m]; }).sort((a, b) => a[0] - b[0]);
        for (const [, m] of ms) { ord[m] = k + 1; if (rec(m, k + 1)) { if (k === path.length) first = m; return true; } ord[m] = 0; }
        return false;
      };
      try { return rec(path[path.length - 1], path.length) ? first : null; } catch (e) { return undefined; }
    }
    function showHint() {
      if (over) return;
      if (!path.length) { tip = 0; cells[0].dataset.n = ''; hints++; draw(); ctx.sound('coin'); ctx.status('Yordam: burchakdan boshlang'); return; }
      const ms = moves(path[path.length - 1]);
      if (!ms.length) return;
      const sure = solveNext(N <= 6 ? 400000 : 150000);
      if (sure === null) { tip = -1; hints++; draw(); ctx.sound('error'); ctx.status('Bu holatdan barcha kataklarni aylanib bo\'lmaydi — «Bekor» bilan bir necha yurish ortga qayting'); return; }
      if (sure != null) { tip = sure; hints++; ctx.sound('coin'); draw(); ctx.status('Yordam: to\'q sariq nuqtali katakka yuring'); return; }
      let best = null, bd = 99;
      for (const m of U.shuffle(ms.slice())) { const d = onward(m); if (d < bd || (d === bd && d === 0 && path.length + 1 === N * N)) { bd = d; best = m; } }
      // avoid dead ends unless it is the final square
      if (bd === 0 && path.length + 1 < N * N) { const alt = ms.find(m => onward(m) > 0); if (alt != null) best = alt; }
      tip = best; hints++; ctx.sound('coin'); draw(); ctx.status('Yordam: to\'q sariq nuqtali katak — eng kam davomli yo\'l');
    }
    ctx.on(window, 'keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return; }
      if (!e.ctrlKey && !e.metaKey && !e.altKey && (e.key === 'h' || e.key === 'H')) showHint();
    });
    reset();
  },
});
