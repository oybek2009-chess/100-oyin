GAMES.register({
  n: 22,
  id: 'mines',
  name: 'Minalar',
  cat: 'boshqotirma',
  icon: 'gi:land-mine',
  players: '1 kishi',
  desc: `Minalarni bosib olmasdan barcha xavfsiz kataklarni oching.`,
  rules: `Katakni bosib oching. Raqam atrofdagi 8 ta katakda nechta mina borligini ko'rsatadi.
Birinchi bosish har doim xavfsiz va atrofi bo'sh bo'ladi.
Bayroq qo'yish: sichqonchaning o'ng tugmasi, telefonda katakni bosib turish yoki «Bayroq» rejimini yoqib bosish.
Ochilgan raqamni bossangiz va atrofida shuncha bayroq bo'lsa, qolgan qo'shni kataklar birdaniga ochiladi.
Barcha minasiz kataklarni ochsangiz — yutasiz. Minani ochsangiz — portlash va yutqazasiz.
Rekord — har bir o'lcham uchun eng tez vaqt. Klaviatura: F — bayroq rejimi, R — yangi o'yin.`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"> <defs> <linearGradient id="mines-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d2350"/><stop offset="1" stop-color="#0a0c1c"/></linearGradient> <linearGradient id="mines-t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b67ad"/><stop offset="1" stop-color="#2c356a"/></linearGradient> <radialGradient id="mines-x" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff2b0"/><stop offset=".35" stop-color="#ffb547"/><stop offset=".7" stop-color="#ff5b4a" stop-opacity=".7"/><stop offset="1" stop-color="#ff5b4a" stop-opacity="0"/></radialGradient> <g id="mines-tile"><rect width="36" height="36" rx="6" fill="url(#mines-t)"/><path d="M6 2h24a4 4 0 0 1 4 4" stroke="#fff" stroke-opacity=".3" stroke-width="2" fill="none"/><rect y="31" width="36" height="5" rx="3" fill="#000" opacity=".25"/></g> </defs> <rect width="320" height="200" fill="url(#mines-bg)"/> <g transform="translate(160 100) scale(.82) rotate(6) translate(-118 -98)"> <use href="#mines-tile" x="0" y="0"/><use href="#mines-tile" x="40" y="0"/><use href="#mines-tile" x="80" y="0"/><use href="#mines-tile" x="120" y="0"/><use href="#mines-tile" x="160" y="0"/><use href="#mines-tile" x="200" y="0"/> <use href="#mines-tile" x="0" y="40"/><use href="#mines-tile" x="160" y="40"/><use href="#mines-tile" x="200" y="40"/> <use href="#mines-tile" x="0" y="80"/><use href="#mines-tile" x="200" y="80"/> <use href="#mines-tile" x="0" y="120"/><use href="#mines-tile" x="40" y="120"/><use href="#mines-tile" x="160" y="120"/><use href="#mines-tile" x="200" y="120"/> <use href="#mines-tile" x="0" y="160"/><use href="#mines-tile" x="40" y="160"/><use href="#mines-tile" x="80" y="160"/><use href="#mines-tile" x="120" y="160"/><use href="#mines-tile" x="160" y="160"/><use href="#mines-tile" x="200" y="160"/> <g fill="#10142b"><rect x="40" y="40" width="36" height="36" rx="6"/><rect x="80" y="40" width="36" height="36" rx="6"/><rect x="120" y="40" width="36" height="36" rx="6"/><rect x="40" y="80" width="36" height="36" rx="6"/><rect x="80" y="80" width="36" height="36" rx="6"/><rect x="120" y="80" width="36" height="36" rx="6"/><rect x="160" y="80" width="36" height="36" rx="6"/><rect x="80" y="120" width="36" height="36" rx="6"/><rect x="120" y="120" width="36" height="36" rx="6"/></g> <g font-family="Segoe UI,Arial,sans-serif" font-weight="900" font-size="22" text-anchor="middle"><text x="58" y="66" fill="#6ea8ff">1</text><text x="138" y="66" fill="#5ad1a6">2</text><text x="58" y="106" fill="#5ad1a6">2</text><text x="178" y="106" fill="#ff6b6b">3</text><text x="98" y="146" fill="#6ea8ff">1</text><text x="138" y="146" fill="#6ea8ff">1</text></g> <g transform="translate(169 8)"><path d="M6 4v22" stroke="#e8eaf6" stroke-width="2.5" stroke-linecap="round"/><path d="M7 5h13l-4 5 4 5H7z" fill="#ff5b6b"/><path d="M2 27h9" stroke="#c9cde6" stroke-width="2.5" stroke-linecap="round"/></g> <g transform="translate(9 128)"><path d="M6 4v22" stroke="#e8eaf6" stroke-width="2.5" stroke-linecap="round"/><path d="M7 5h13l-4 5 4 5H7z" fill="#ff5b6b"/><path d="M2 27h9" stroke="#c9cde6" stroke-width="2.5" stroke-linecap="round"/></g> <circle cx="218" cy="138" r="40" fill="url(#mines-x)"/> <g transform="translate(218 138)"><g stroke="#1a1d2e" stroke-width="3.5" stroke-linecap="round"><path d="M0-15v30M-15 0h30M-10-10l20 20M10-10l-20 20"/></g><circle r="10" fill="#1a1d2e"/><circle cx="-3.5" cy="-3.5" r="3" fill="#fff" opacity=".85"/></g> </g> </svg>`,
  start(root, ctx) {
    const SIZES = { kichik: [9, 9, 10], orta: [12, 12, 24], katta: [16, 16, 40] };
    const NUMC = ['', '#6ea8ff', '#5ad1a6', '#ff6b6b', '#c39bff', '#ffb547', '#4fd6e0', '#f2f4ff', '#9aa0c3'];
    const FLAG = '<svg viewBox="0 0 24 24" width="66%"><path d="M7 3v18" stroke="#e8eaf6" stroke-width="2.2" stroke-linecap="round"/><path d="M8 4h10l-3 4 3 4H8z" fill="#ff5b6b" stroke="#ff9aa5" stroke-width=".8" stroke-linejoin="round"/><path d="M4.5 21h7" stroke="#c9cde6" stroke-width="2.2" stroke-linecap="round"/></svg>';
    const MINE = '<svg viewBox="0 0 24 24" width="70%"><g stroke="#1a1d2e" stroke-width="2.2" stroke-linecap="round"><path d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3L5.3 18.7"/></g><circle cx="12" cy="12" r="6.3" fill="#1a1d2e"/><circle cx="9.8" cy="9.8" r="1.9" fill="#fff" opacity=".8"/></svg>';
    let size = 'kichik', R, C, M, mine, open, flag, cnt, first, over, secs, flagMode = false, cells, gid = 0;
    const later = (fn, ms) => { const my = gid; ctx.after(() => { if (my === gid) fn(); }, ms); };

    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}
      .mn-scroll{max-width:100%;overflow-x:auto;padding:2px 2px 6px;-webkit-overflow-scrolling:touch}
      .mn{--cs:30px;display:grid;gap:2px;padding:6px;border-radius:14px;background:linear-gradient(145deg,#2c335e,#1a1f3d);border:1px solid var(--line2);box-shadow:var(--sh-2),inset 0 1px 0 rgba(255,255,255,.06);touch-action:manipulation;width:max-content;margin:0 auto}
      .mn-c{width:var(--cs);height:var(--cs);display:flex;align-items:center;justify-content:center;border-radius:calc(var(--cs)*.16);font-weight:850;font-size:calc(var(--cs)*.58);cursor:pointer;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;line-height:1;font-variant-numeric:tabular-nums;
        background:linear-gradient(160deg,#4a5594,#353f78 55%,#2c356a);box-shadow:inset 0 2px 0 rgba(255,255,255,.22),inset 0 -3px 0 rgba(0,0,0,.28),0 1px 2px rgba(0,0,0,.4);transition:filter .1s,transform .08s}
      .mn-c:hover{filter:brightness(1.18)}
      .mn-c:active{transform:scale(.92)}
      .mn-c.o{background:#11152b;box-shadow:inset 0 1px 3px rgba(0,0,0,.6);cursor:default;transform:none;filter:none}
      .mn-c.o.n{cursor:pointer}
      .mn-c.o.rev{animation:mnRev .22s ease both}
      @keyframes mnRev{from{background:#3a447e;transform:scale(.85)}}
      .mn-c.f svg{animation:mnFlag .25s cubic-bezier(.3,1.6,.6,1) both}
      @keyframes mnFlag{from{transform:translateY(-40%) scale(.4);opacity:0}}
      .mn-c.boom{background:radial-gradient(circle,#ffd36b 0,#ff6b4a 45%,#b0202f 80%);animation:mnBoom .5s ease both;box-shadow:0 0 18px #ff6b4a}
      @keyframes mnBoom{0%{transform:scale(.6)}40%{transform:scale(1.35)}100%{transform:none}}
      .mn-c.mine{background:linear-gradient(160deg,#e9c6d2,#b98aa0);box-shadow:inset 0 1px 3px rgba(0,0,0,.4)}
      .mn-c.mine svg{animation:pop .3s var(--ease) both}
      .mn-c.wrong{background:linear-gradient(160deg,#3a3f5a,#2a2e45)}
      .mn-c.wrong::after{content:"✕";position:absolute;color:#ff6b6b;font-size:calc(var(--cs)*.8);font-weight:900}
      .mn-c{position:relative}
      .mn-c.win{animation:mnWin .6s ease both}
      @keyframes mnWin{40%{background:#5ad1a6;transform:scale(1.12)}}
      .mn.shake{animation:shake .4s ease}
      .mn-tb .btn.on{background:linear-gradient(180deg,#ffcf7a,#ffb547);color:#241800;border-color:#ffb547}
      @media (max-width:520px){.mn-sb{gap:6px}.mn-sb .score{min-width:0;flex:1;padding:6px 8px}.mn-sb .score b{font-size:20px}.mn-tb .lbl{display:none}.mn-tb{gap:5px;padding:6px}.mn-tb .sep{display:none}.mn-tb .seg button{padding:6px 10px}}
    ` }));

    const seg = U.seg([['kichik', '9×9'], ['orta', '12×12'], ['katta', '16×16']], size, v => { size = v; reset(); });
    const flagBtn = U.el('button', { class: 'btn sm', onclick: () => { flagMode = !flagMode; ctx.sound('click'); paintFlagBtn(); } });
    root.append(U.el('div', { class: 'toolbar mn-tb' }, [seg, U.el('span', { class: 'sep' }), flagBtn,
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:refresh-cw'), U.el('span', { class: 'lbl', text: ' Yangi' })])]));
    const sb = U.scoreboard(); sb.classList.add('mn-sb'); root.append(sb);
    const board = U.el('div', { class: 'mn' });
    root.append(U.el('div', { class: 'mn-scroll' }, [board]),
      U.el('div', { class: 'hint-text', text: 'O\'ng tugma yoki bosib turish — bayroq · raqamni bosish — atrofini ochish · F — bayroq rejimi, R — yangi o\'yin' }));
    board.addEventListener('contextmenu', e => e.preventDefault());

    function paintFlagBtn() {
      flagBtn.className = 'btn sm' + (flagMode ? ' on' : '');
      flagBtn.innerHTML = (flagMode ? U.iconSVG('lu:flag', { color: '#ff6b6b' }) + '<span class="lbl"> Bayroq qo\'yish</span>' : U.iconSVG('lu:pickaxe') + '<span class="lbl"> Ochish</span>');
      if (!over && !first) ctx.status(flagMode ? 'Bayroq rejimi: bosilgan katakka bayroq qo\'yiladi' : 'Kataklarni oching · minalardan ehtiyot bo\'ling');
    }
    const nb = i => { const r = i / C | 0, c = i % C, out = [];
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { if (!dr && !dc) continue; const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < R && cc >= 0 && cc < C) out.push(rr * C + cc); }
      return out; };
    ctx.every(() => { if (!first && !over) { secs++; drawScore(); } }, 1000);

    function reset() {
      [R, C, M] = SIZES[size];
      mine = Array(R * C).fill(false); open = Array(R * C).fill(false); flag = Array(R * C).fill(false); cnt = Array(R * C).fill(0);
      first = true; over = false; secs = 0; gid++;
      const avail = Math.min((root.clientWidth || window.innerWidth - 30), 620) - 16;
      const gap = C > 12 ? 1 : 2;
      const cs = Math.max(18, Math.min(40, Math.floor((avail - 14 - gap * (C - 1)) / C)));
      board.style.gap = gap + 'px';
      board.style.setProperty('--cs', cs + 'px');
      board.style.gridTemplateColumns = `repeat(${C},var(--cs))`;
      board.innerHTML = ''; cells = [];
      for (let i = 0; i < R * C; i++) {
        const el = U.el('div', { class: 'mn-c', role: 'button' });
        let lp = null, long = false;
        el.addEventListener('pointerdown', e => {
          if (e.pointerType === 'mouse') return;
          long = false; clearTimeout(lp);
          const myG = gid; lp = setTimeout(() => { if (myG !== gid || !ctx.alive) return; long = true; if (navigator.vibrate) navigator.vibrate(25); act(i, true, true); }, 380);
        });
        const cancel = () => clearTimeout(lp);
        el.addEventListener('pointerup', cancel); el.addEventListener('pointerleave', cancel); el.addEventListener('pointercancel', cancel);
        el.addEventListener('click', () => { if (long) { long = false; return; } act(i, flagMode); });
        el.addEventListener('contextmenu', e => { e.preventDefault(); if (e.pointerType && e.pointerType !== 'mouse') return; if (!long) act(i, true, true); });
        cells.push(el); board.append(el);
      }
      paintFlagBtn(); drawAll();
      ctx.status('Istalgan katakni bosing — birinchi bosish xavfsiz');
    }
    function drawScore() {
      const b = U.best('mines-' + size);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:bomb'), ' Minalar']), value: M - flag.filter(Boolean).length, cls: 'p4' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:timer'), ' Vaqt']), value: U.fmtTime(secs) },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: b != null ? U.fmtTime(b) : '–', cls: 'best' },
      ]);
    }
    function drawCell(i, anim) {
      const el = cells[i];
      if (open[i] && !mine[i]) {
        el.className = 'mn-c o' + (cnt[i] ? ' n' : '') + (anim ? ' rev' : '');
        el.style.color = NUMC[cnt[i]] || '';
        el.textContent = cnt[i] || '';
      } else if (flag[i]) {
        el.className = 'mn-c f' + (over && !mine[i] ? ' wrong' : '');
        if (!el.querySelector('svg')) el.innerHTML = FLAG;
      } else {
        el.className = 'mn-c'; el.innerHTML = '';
      }
      el.setAttribute('aria-label', open[i] ? (cnt[i] ? cnt[i] + ' mina yonida' : 'bo\'sh') : flag[i] ? 'bayroq' : 'yopiq');
    }
    function drawAll() { for (let i = 0; i < R * C; i++) drawCell(i); drawScore(); }
    function place(safe) {
      const banned = new Set([safe, ...nb(safe)]);
      const pool = U.shuffle([...Array(R * C).keys()].filter(i => !banned.has(i)));
      for (let k = 0; k < M; k++) mine[pool[k]] = true;
      for (let i = 0; i < R * C; i++) cnt[i] = nb(i).filter(j => mine[j]).length;
    }
    function reveal(i) {
      const stack = [i]; let n = 0;
      while (stack.length) {
        const j = stack.pop();
        if (open[j] || flag[j]) continue;
        open[j] = true; n++;
        if (!mine[j]) { drawCell(j, true); cells[j].style.animationDelay = Math.min(n * 6, 300) + 'ms'; }
        if (!mine[j] && cnt[j] === 0) for (const k of nb(j)) if (!open[k]) stack.push(k);
      }
      return n;
    }
    function act(i, asFlag, forceFlag) {
      if (over) return;
      if (asFlag && !open[i]) {
        flag[i] = !flag[i]; ctx.sound(flag[i] ? 'place' : 'click'); drawCell(i); drawScore(); return;
      }
      if (asFlag && open[i] && forceFlag) return;
      if (flag[i]) return;
      if (first) { place(i); first = false; paintFlagBtn(); }
      const boom = [];
      let opened = 0;
      if (open[i]) { // chord
        if (!cnt[i]) return;
        const ns = nb(i);
        if (ns.filter(j => flag[j]).length !== cnt[i]) { ctx.sound('error'); return; }
        for (const j of ns) if (!open[j] && !flag[j]) { if (mine[j]) boom.push(j); opened += reveal(j); }
        if (!opened) return;
      } else { if (mine[i]) boom.push(i); opened = reveal(i); }
      if (boom.length) return explode(boom);
      ctx.sound(opened > 3 ? 'flip' : 'tick');
      let left = 0; for (let j = 0; j < R * C; j++) if (!open[j] && !mine[j]) left++;
      if (!left) winGame(); else drawScore();
    }
    function explode(boom) {
      over = true;
      ctx.sound('capture');
      for (const j of boom) { cells[j].className = 'mn-c boom'; cells[j].innerHTML = MINE; }
      board.classList.remove('shake'); void board.offsetWidth; board.classList.add('shake');
      const rest = [];
      for (let j = 0; j < R * C; j++) if (mine[j] && !boom.includes(j) && !flag[j]) rest.push(j);
      const b0 = boom[0], br = b0 / C | 0, bc = b0 % C;
      rest.sort((a, b) => Math.hypot((a / C | 0) - br, a % C - bc) - Math.hypot((b / C | 0) - br, b % C - bc));
      rest.forEach((j, k) => later(() => { cells[j].className = 'mn-c mine'; cells[j].innerHTML = MINE; if (k % 4 === 0) ctx.sound('tick'); }, 120 + k * 40));
      for (let j = 0; j < R * C; j++) if (flag[j] && !mine[j]) drawCell(j);
      drawScore();
      let safeOpen = 0; for (let j = 0; j < R * C; j++) if (open[j] && !mine[j]) safeOpen++;
      const pct = Math.floor(safeOpen / (R * C - M) * 100);
      later(() => ctx.lose(`Mina portladi! ${pct}% maydon ochilgan edi (${U.fmtTime(secs)}). Yana urinib ko'ring`), 250 + Math.min(rest.length * 40, 900));
    }
    function winGame() {
      over = true;
      for (let j = 0; j < R * C; j++) if (mine[j] && !flag[j]) { flag[j] = true; drawCell(j); }
      drawScore();
      cells.forEach((el, j) => { if (open[j]) { el.style.animationDelay = ((j / C | 0) + j % C) * 25 + 'ms'; el.classList.remove('rev'); el.classList.add('win'); } });
      const old = U.best('mines-' + size);
      const b = U.best('mines-' + size, secs, false);
      later(() => {
        drawScore();
        ctx.win(`Barcha minalar topildi! Vaqt: ${U.fmtTime(secs)}` + (b === secs && old !== secs ? ' — yangi rekord!' : ''));
        if (b === secs && old !== secs) ctx.toast('Yangi rekord!');
      }, 500);
    }
    ctx.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'f' || e.key === 'F') { flagMode = !flagMode; paintFlagBtn(); }
      else if (e.key === 'r' || e.key === 'R') reset();
    });
    reset();
  },
});
