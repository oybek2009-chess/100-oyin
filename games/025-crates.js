GAMES.register({
  n: 25,
  id: 'crates',
  name: 'Quti itarish',
  cat: 'boshqotirma',
  icon: 'gi:wooden-crate',
  players: '1 kishi',
  desc: `Omborchi bo'lib, barcha qutilarni belgilangan joylarga itaring.`,
  rules: `Siz qutilarni faqat itara olasiz (tortib bo'lmaydi) va bir vaqtda faqat bitta qutini.
Barcha qutilarni yashil nuqtali joylarga qo'ying — daraja tugaydi. Joyiga tushgan quti yashil bo'lib yonadi.
Boshqaruv: strelkalar yoki WASD, ekrandagi tugmalar, maydonda barmoq bilan surish (swipe) yoki qo'shni katakni bosish.
Z yoki «Bekor» — yurishni bekor qilish, R — darajani qaytadan boshlash.
Har daraja uchun eng kam yurish soni ko'rsatiladi: shunga erishsangiz — uch yulduz.
10 ta original daraja, har biri yechiladi. Yangi daraja oldingisini yechgach ochiladi.`,
  cover: `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"> <defs><linearGradient id="crates-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e3254"/><stop offset="1" stop-color="#1c1f38"/></linearGradient> <linearGradient id="crates-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a7fc4"/><stop offset="1" stop-color="#4f3d78"/></linearGradient> <linearGradient id="crates-c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0b468"/><stop offset="1" stop-color="#a8641f"/></linearGradient> <radialGradient id="crates-goal" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#b8f5df"/><stop offset=".5" stop-color="#5ad1a6"/><stop offset="1" stop-color="#5ad1a6" stop-opacity="0"/></radialGradient> <pattern id="crates-br" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="url(#crates-w)"/><path d="M0 19.5h40M20 0v10M0 10h40M10 10v10M30 10v10" stroke="#2e2150" stroke-width="1.5"/></pattern> <g id="crates-box"><rect x="2" y="6" width="44" height="44" rx="5" fill="#000" opacity=".35"/><rect width="44" height="44" rx="5" fill="url(#crates-c)" stroke="#5e3a10" stroke-width="3"/><rect x="7" y="7" width="30" height="30" fill="none" stroke="#5e3a10" stroke-width="2"/><path d="M7 7l30 30M37 7L7 37" stroke="#5e3a10" stroke-width="4"/><path d="M4 3h36" stroke="#fff" stroke-opacity=".4" stroke-width="2"/></g></defs> <rect width="320" height="200" fill="url(#crates-fl)"/> <g stroke="#000" stroke-opacity=".18"><path d="M0 50h320M0 100h320M0 150h320M53 0v200M106 0v200M160 0v200M213 0v200M266 0v200"/></g> <rect x="0" y="0" width="320" height="34" fill="url(#crates-br)"/><rect x="0" y="0" width="34" height="200" fill="url(#crates-br)"/><rect x="286" y="0" width="34" height="200" fill="url(#crates-br)"/> <rect x="160" y="96" width="40" height="40" fill="url(#crates-br)" rx="3"/> <circle cx="250" cy="72" r="22" fill="url(#crates-goal)"/><circle cx="250" cy="160" r="22" fill="url(#crates-goal)"/> <g transform="translate(70 120)"><use href="#crates-box"/></g> <g transform="translate(228 138)"><use href="#crates-box"/><rect width="44" height="44" rx="5" fill="#5ad1a6" opacity=".45"/></g> <g transform="translate(110 54)"><use href="#crates-box"/></g> <g transform="translate(160 44)"><ellipse cx="22" cy="54" rx="16" ry="4" fill="#000" opacity=".35"/><rect x="9" y="24" width="26" height="24" rx="9" fill="#3f7be0"/><rect x="9" y="33" width="26" height="4" fill="#2a5bb0"/><circle cx="22" cy="18" r="13" fill="#ffd9a8"/><path d="M8.5 15a13.5 13.5 0 0 1 27 0z" fill="#ffb547"/><rect x="6" y="13" width="32" height="4" rx="2" fill="#e0952a"/><circle cx="17.5" cy="21" r="2" fill="#2a1d10"/><circle cx="26.5" cy="21" r="2" fill="#2a1d10"/><path d="M18 26q4 3 8 0" stroke="#a0522d" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M8 34l-10 -2" stroke="#ffd9a8" stroke-width="5" stroke-linecap="round"/></g> <path d="M150 84l-14 -2" stroke="#ffd28a" stroke-width="2" stroke-dasharray="3 3" opacity=".6"/> </svg>`,
  start(root, ctx) {
    const LEVELS = [
      ['#####', '#@  #', '# $ #', '#  .#', '#####'],
      ['######', '#    #', '# $$ #', '# .. #', '#  @ #', '######'],
      ['  ####', '###  #', '#  $ #', '# #. #', '# @  ##', '#  $. #', '#######'],
      ['  ######', '  #    #', '###$$$ #', '#@ ... #', '#   ####', '#####'],
      [' ######', '##    #', '# $## #', '# .$. #', '# #$  #', '#  .@ #', '#######'],
      ['#########', '#   #   #', '# $   $ #', '##  #  ##', '#  .@.  #', '#   $  .#', '#########'],
      ['#######', '#.  # #', '# $   #', '# #$# #', '#.  @ #', '#######'],
      [' #####', ' #   ###', '##$#   #', '# @ $  #', '# ..#  #', '#####  #', '    ####'],
      ['########', '#   #  #', '# $  $ #', '#.##  .#', '# $  # #', '#.  @  #', '########'],
      ['#######', '#  .  #', '# $#$ #', '#. @ .#', '# $#$ #', '#  .  #', '#######'],
    ];
    const CRATE = '<svg viewBox="0 0 40 40" width="100%" height="100%"><rect x="1.5" y="1.5" width="37" height="37" rx="4" fill="var(--cr1)" stroke="var(--cr3)" stroke-width="3"/><rect x="6" y="6" width="28" height="28" fill="var(--cr2)"/><path d="M6 6L34 34M34 6L6 34" stroke="var(--cr1)" stroke-width="5"/><path d="M6 6L34 34M34 6L6 34" stroke="var(--cr3)" stroke-width="1" opacity=".5"/><rect x="6" y="6" width="28" height="28" fill="none" stroke="var(--cr3)" stroke-width="2"/><g fill="var(--cr3)"><circle cx="5" cy="5" r="1.4"/><circle cx="35" cy="5" r="1.4"/><circle cx="5" cy="35" r="1.4"/><circle cx="35" cy="35" r="1.4"/></g><path d="M3 3h34" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/></svg>';
    const HERO = '<svg viewBox="0 0 40 40" width="100%" height="100%"><ellipse cx="20" cy="36" rx="11" ry="3" fill="#000" opacity=".3"/><rect x="11" y="18" width="18" height="15" rx="6" fill="#3f7be0"/><rect x="11" y="24" width="18" height="3" fill="#2a5bb0"/><circle cx="20" cy="14" r="9" fill="#ffd9a8"/><path d="M10.5 12a9.5 9.5 0 0 1 19 0z" fill="#ffb547"/><rect x="9" y="11" width="22" height="3" rx="1.5" fill="#e0952a"/><g class="eyes" fill="#2a1d10"><circle cx="16.5" cy="16" r="1.5"/><circle cx="23.5" cy="16" r="1.5"/></g><path d="M17 19.5q3 2 6 0" stroke="#a0522d" stroke-width="1.3" fill="none" stroke-linecap="round"/></svg>';
    let lvl = 0, W, H, wall, goal, inside, boxes, p, hist, moves, pushes, won, best, dir = 1;
    const unlocked = () => Math.min(LEVELS.length, Math.max(1, U.best('crates-open') || 1));

    root.append(U.el('style', { text: `
      .sbl{display:inline-flex;align-items:center;gap:3px}.sbl .icon{opacity:.85}.score small:has(.sbl)>i{display:none}.score.p1 .sbl .icon{color:var(--p1)}.score.p2 .sbl .icon{color:var(--p2)}.score.p3 .sbl .icon{color:var(--p3)}.score.p4 .sbl .icon{color:var(--p4)}.score.best .sbl .icon{color:#ffd166}@media (max-width:520px){.sbl .icon{display:none}}
      .cr-lv{display:inline-flex;align-items:center;gap:4px}
      .cr-lv b{min-width:92px;text-align:center;font-size:14px}
      .cr-wrap{position:relative;padding:10px;border-radius:18px;background:linear-gradient(160deg,#1d2240,#121528);border:1px solid var(--line2);box-shadow:var(--sh-2);touch-action:none}
      .cr{--cs:48px;position:relative;display:grid}
      .cr-f{width:var(--cs);height:var(--cs);background:
        linear-gradient(135deg,rgba(255,255,255,.035) 25%,transparent 25% 50%,rgba(255,255,255,.035) 50% 75%,transparent 75%) 0 0/calc(var(--cs)/2) calc(var(--cs)/2),
        linear-gradient(180deg,#2b2f4d,#242842);box-shadow:inset 0 0 0 1px rgba(0,0,0,.25);cursor:pointer}
      .cr-w{width:var(--cs);height:var(--cs);border-radius:4px;background:
        linear-gradient(rgba(0,0,0,.28) 2px,transparent 2px) 0 0/100% calc(var(--cs)/3),
        linear-gradient(90deg,rgba(0,0,0,.28) 2px,transparent 2px) 0 0/calc(var(--cs)/2) calc(var(--cs)/1.5),
        linear-gradient(90deg,rgba(0,0,0,.28) 2px,transparent 2px) calc(var(--cs)/4) calc(var(--cs)/3)/calc(var(--cs)/2) calc(var(--cs)/1.5),
        linear-gradient(160deg,#8a6fb0,#5d4a86);box-shadow:inset 0 2px 0 rgba(255,255,255,.25),inset 0 -3px 0 rgba(0,0,0,.3)}
      .cr-g{position:relative}
      .cr-g::after{content:"";position:absolute;inset:30%;border-radius:50%;background:radial-gradient(circle,#b8f5df,#5ad1a6 60%,rgba(90,209,166,0) 72%);box-shadow:0 0 12px rgba(90,209,166,.7);animation:pulse 1.6s ease-in-out infinite}
      .cr-o{position:absolute;left:0;top:0;width:var(--cs);height:var(--cs);transition:transform .13s ease-out;pointer-events:none}
      .cr-b{--cr1:#d99a4a;--cr2:#b8742c;--cr3:#6e4214;padding:2px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.45))}
      .cr-b.on{--cr1:#6fe0b6;--cr2:#3fb98d;--cr3:#1d6e52;filter:drop-shadow(0 0 8px rgba(90,209,166,.8))}
      .cr-b.win{animation:crWin .6s ease both}
      @keyframes crWin{50%{transform:var(--t) scale(1.18)}}
      .cr-p{padding:3px;z-index:2}
      .cr-p svg{transition:transform .13s}
      .cr-p.l svg{transform:scaleX(-1)}
      .cr-p.bump{animation:crBump .18s ease}
      @keyframes crBump{50%{filter:brightness(1.4) drop-shadow(0 0 6px #ff6b6b)}}
      .cr-pad{display:grid;grid-template-columns:repeat(3,58px);grid-template-rows:repeat(2,50px);gap:6px}
      .cr-pad button{border-radius:13px;border:1px solid var(--line2);border-bottom-width:3px;background:linear-gradient(180deg,var(--panel3),var(--panel2));color:var(--text);font-size:20px;cursor:pointer;touch-action:manipulation}
      .cr-pad button:active{transform:translateY(2px);border-bottom-width:1px}
      .cr-pad .u{grid-column:2}.cr-pad .l{grid-column:1;grid-row:2}.cr-pad .d{grid-column:2;grid-row:2}.cr-pad .r{grid-column:3;grid-row:2}
      @media (max-width:520px){.cr-sb{gap:6px}.cr-sb .score{min-width:0;flex:1;padding:6px 6px}.cr-sb .score b{font-size:19px}.cr-tb .lbl{display:none}.cr-tb{gap:5px;padding:6px}.cr-tb .sep{display:none}.cr-lv b{min-width:76px}}
    ` }));

    const lvLabel = U.el('b');
    const prevB = U.el('button', { class: 'btn sm', onclick: () => { if (lvl > 0) { lvl--; ctx.sound('click'); load(); } }, 'aria-label': 'Oldingi daraja' }, U.icon('lu:chevron-left'));
    const nextB = U.el('button', { class: 'btn sm', onclick: () => { if (lvl + 1 < unlocked()) { lvl++; ctx.sound('click'); load(); } }, 'aria-label': 'Keyingi daraja' }, U.icon('lu:chevron-right'));
    const nextBig = U.el('button', { class: 'btn primary', style: 'display:none', onclick: () => { lvl = Math.min(LEVELS.length - 1, lvl + 1); load(); } }, ['Keyingi daraja ', U.icon('lu:arrow-right')]);
    root.append(U.el('div', { class: 'toolbar cr-tb' }, [U.el('div', { class: 'cr-lv' }, [prevB, lvLabel, nextB]), U.el('span', { class: 'sep' }),
      U.el('button', { class: 'btn sm', onclick: undo, title: 'Bekor qilish (Z)' }, [U.icon('lu:undo-2'), U.el('span', { class: 'lbl', text: ' Bekor' })]),
      U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); load(); }, title: 'Boshidan (R)' }, [U.icon('lu:rotate-ccw'), U.el('span', { class: 'lbl', text: ' Boshidan' })])]));
    const sb = U.scoreboard(); sb.classList.add('cr-sb'); root.append(sb);
    const board = U.el('div', { class: 'cr' });
    const wrap = U.el('div', { class: 'cr-wrap' }, [board]);
    root.append(wrap, nextBig);
    const pad = U.el('div', { class: 'cr-pad' }, [
      U.el('button', { class: 'u', onclick: () => move(-1, 0), 'aria-label': 'Yuqoriga' }, U.icon('lu:chevron-up')),
      U.el('button', { class: 'l', onclick: () => move(0, -1), 'aria-label': 'Chapga' }, U.icon('lu:chevron-left')),
      U.el('button', { class: 'd', onclick: () => move(1, 0), 'aria-label': 'Pastga' }, U.icon('lu:chevron-down')),
      U.el('button', { class: 'r', onclick: () => move(0, 1), 'aria-label': 'O\'ngga' }, U.icon('lu:chevron-right'))]);
    root.append(pad);

    // BFS for the minimum number of moves (levels are small)
    function optimal() {
      const key = (q, b) => q + ':' + b.slice().sort((x, y) => x - y).join(',');
      const b0 = [...boxes], seen = new Set([key(p, b0)]);
      let fr = [[p, b0]], d = 0;
      while (fr.length && d < 200) {
        d++; const nf = [];
        for (const [q, b] of fr) for (const dd of [-1, 1, -W, W]) {
          const n = q + dd; if (wall[n]) continue;
          let nb = b; const bi = b.indexOf(n);
          if (bi >= 0) { const m = n + dd; if (wall[m] || b.includes(m)) continue; nb = b.slice(); nb[bi] = m; }
          if (nb.every(x => goal[x])) return d;
          const k = key(n, nb); if (seen.has(k)) continue; seen.add(k); nf.push([n, nb]);
        }
        fr = nf; if (seen.size > 400000) return null;
      }
      return null;
    }
    let cs, boxEls = new Map(), heroEl;
    function load() {
      const rows = LEVELS[lvl]; H = rows.length; W = Math.max(...rows.map(r => r.length));
      wall = []; goal = []; boxes = new Set(); p = -1;
      for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
        const ch = rows[r][c] || ' ', i = r * W + c;
        wall[i] = ch === '#'; goal[i] = '.*+'.includes(ch);
        if ('$*'.includes(ch)) boxes.add(i); if ('@+'.includes(ch)) p = i;
      }
      inside = Array(W * H).fill(false); const st = [p];
      while (st.length) { const i = st.pop(); if (i < 0 || i >= W * H || inside[i] || wall[i]) continue; inside[i] = true;
        const r = i / W | 0, c = i % W; if (r > 0) st.push(i - W); if (r < H - 1) st.push(i + W); if (c > 0) st.push(i - 1); if (c < W - 1) st.push(i + 1); }
      hist = []; moves = 0; pushes = 0; won = false; dir = 1;
      best = optimal();
      const avail = Math.min((root.clientWidth || innerWidth - 30), 560) - 24;
      cs = Math.max(28, Math.min(56, Math.floor(avail / W)));
      board.style.setProperty('--cs', cs + 'px');
      board.style.gridTemplateColumns = `repeat(${W},var(--cs))`;
      nextBig.style.display = 'none';
      build(); draw();
      ctx.status(`${lvl + 1}-daraja: qutilarni yashil nuqtalarga itaring`);
    }
    function hasInsideNeighbor(i) {
      const r = i / W | 0, c = i % W;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < H && cc >= 0 && cc < W && inside[rr * W + cc]) return true;
      }
      return false;
    }
    const xy = i => `translate(${(i % W) * cs}px,${(i / W | 0) * cs}px)`;
    function build() {
      board.innerHTML = ''; boxEls = new Map();
      for (let i = 0; i < W * H; i++) {
        let cls = '';
        if (wall[i] && hasInsideNeighbor(i)) cls = 'cr-w';
        else if (inside[i]) cls = 'cr-f' + (goal[i] ? ' cr-g' : '');
        board.append(U.el('div', { class: cls, style: cls ? '' : `width:${cs}px;height:${cs}px`, onclick: () => tapCell(i) }));
      }
      let k = 0;
      for (const b of boxes) { const el = U.el('div', { class: 'cr-o cr-b', html: CRATE }); el.dataset.id = k++; boxEls.set(b, el); board.append(el); }
      heroEl = U.el('div', { class: 'cr-o cr-p', html: HERO }); board.append(heroEl);
    }
    function draw() {
      for (const [i, el] of boxEls) { el.style.transform = xy(i); el.style.setProperty('--t', xy(i)); el.classList.toggle('on', !!goal[i]); }
      heroEl.style.transform = xy(p); heroEl.classList.toggle('l', dir < 0);
      const u = unlocked();
      lvLabel.textContent = `${lvl + 1}-daraja`;
      prevB.disabled = lvl === 0; nextB.disabled = lvl + 1 >= u;
      nextB.innerHTML = U.iconSVG(lvl + 1 >= u && lvl + 1 < LEVELS.length ? 'lu:lock' : 'lu:chevron-right');
      const onG = [...boxes].filter(b => goal[b]).length;
      const rec = U.best('crates-' + lvl);
      sb.set([
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:footprints'), ' Yurish']), value: moves, cls: 'p1' },
        { label: 'Itarish', value: pushes },
        { label: 'Joyida', value: `${onG}/${boxes.size}`, cls: 'p2', active: onG === boxes.size },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:target'), ' Maqsad']), value: best ?? '–', cls: 'p3' },
        { label: U.el('span', { class: 'sbl' }, [U.icon('lu:trophy'), ' Rekord']), value: rec != null ? rec : '–', cls: 'best' },
      ]);
    }
    function bump() { heroEl.classList.remove('bump'); void heroEl.offsetWidth; heroEl.classList.add('bump'); }
    function move(dr, dc) {
      if (won) return;
      if (dc) dir = dc;
      const pr = p / W | 0, pc = p % W, nr = pr + dr, nc = pc + dc;
      if (nr < 0 || nr >= H || nc < 0 || nc >= W) return;
      const n = nr * W + nc; if (wall[n]) { bump(); draw(); return; }
      if (boxes.has(n)) {
        const mr = nr + dr, mc = nc + dc; if (mr < 0 || mr >= H || mc < 0 || mc >= W) return;
        const m = mr * W + mc; if (wall[m] || boxes.has(m)) { bump(); ctx.sound('error'); draw(); return; }
        hist.push({ p, boxes: new Set(boxes), moves, pushes });
        boxes.delete(n); boxes.add(m); pushes++;
        const el = boxEls.get(n); boxEls.delete(n); boxEls.set(m, el);
        ctx.sound(goal[m] ? 'coin' : 'place');
      } else { hist.push({ p, boxes: new Set(boxes), moves, pushes }); ctx.sound('tick'); }
      p = n; moves++;
      draw();
      if ([...boxes].every(b => goal[b])) {
        won = true;
        for (const el of boxEls.values()) el.classList.add('win');
        U.best('crates-open', Math.min(LEVELS.length, lvl + 2), true);
        const old = U.best('crates-' + lvl);
        const rec = U.best('crates-' + lvl, moves, false);
        const stars = best == null || moves <= best ? '★★★' : moves <= best * 1.5 ? '★★☆' : '★☆☆';
        const wonLvl = lvl;
        ctx.after(() => {
          if (!won || lvl !== wonLvl) return; // level was reloaded/undone in the meantime
          draw();
          if (lvl < LEVELS.length - 1) { nextBig.style.display = ''; ctx.win(`${lvl + 1}-daraja yechildi! ${stars} ${moves} yurish, ${pushes} itarish` + (best != null ? ` (eng qisqa: ${best})` : '')); }
          else ctx.win(`Barcha 10 daraja yechildi! ${stars} ${moves} yurish` + (best != null ? ` (eng qisqa: ${best})` : ''));
          if (rec === moves && old !== moves) ctx.toast('Yangi rekord!');
        }, 300);
      }
    }
    function undo() {
      if (!hist.length) return;
      const h = hist.pop();
      // move the box element back if this step was a push
      const moved = [...boxes].find(b => !h.boxes.has(b));
      if (moved != null) { const back = [...h.boxes].find(b => !boxes.has(b)); const el = boxEls.get(moved); boxEls.delete(moved); boxEls.set(back, el); }
      p = h.p; boxes = h.boxes; moves = h.moves; pushes = h.pushes;
      if (won) { won = false; nextBig.style.display = 'none'; for (const el of boxEls.values()) el.classList.remove('win'); ctx.status(`${lvl + 1}-daraja`); }
      ctx.sound('move'); draw();
    }
    let swiped = false;
    function tapCell(i) {
      if (swiped) { swiped = false; return; }
      const r = i / W | 0, c = i % W, pr = p / W | 0, pc = p % W;
      if (Math.abs(r - pr) + Math.abs(c - pc) === 1) move(r - pr, c - pc);
      else if (r === pr && c !== pc) move(0, Math.sign(c - pc));
      else if (c === pc && r !== pr) move(Math.sign(r - pr), 0);
    }
    let sx = null, sy = null;
    wrap.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    wrap.addEventListener('pointerup', e => {
      if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) { swiped = false; return; }
      swiped = true; ctx.after(() => { swiped = false; }, 350);
      if (Math.abs(dx) > Math.abs(dy)) move(0, dx > 0 ? 1 : -1); else move(dy > 0 ? 1 : -1, 0);
    });
    ctx.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); } return; }
      const k = e.key.toLowerCase();
      const m = { arrowup: [-1, 0], w: [-1, 0], arrowdown: [1, 0], s: [1, 0], arrowleft: [0, -1], a: [0, -1], arrowright: [0, 1], d: [0, 1] }[k];
      if (m) { e.preventDefault(); move(m[0], m[1]); }
      else if (k === 'z' || k === 'u' || k === 'backspace') undo();
      else if (k === 'r') load();
      else if (k === 'enter' && won && lvl < LEVELS.length - 1) { lvl++; load(); }
    });
    lvl = Math.min(unlocked() - 1, LEVELS.length - 1);
    load();
  },
});
