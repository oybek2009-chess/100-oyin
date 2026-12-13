GAMES.register({
  n: 25,
  id: 'crates',
  name: 'Quti itarish',
  cat: 'boshqotirma',
  icon: '📦',
  players: '1 kishi',
  desc: `Omborchi bo'lib, barcha qutilarni belgilangan joylarga itaring.`,
  rules: `Siz qutilarni faqat itara olasiz (tortib bo'lmaydi), bir vaqtda faqat bitta qutini.
Barcha qutilarni yashil doirachali joylarga qo'ying — daraja tugaydi.
Boshqaruv: strelkalar yoki WASD, ekrandagi tugmalar, maydonda barmoq bilan surish (swipe) yoki qo'shni katakni bosish.
Z yoki ↶ — yurishni bekor qilish, R — darajani qaytadan boshlash.
10 ta original daraja, har biri yechiladi.`,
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
    let lvl = 0, W, H, wall, goal, inside, boxes, p, hist, moves, pushes, won;
    const unlocked = () => Math.max(1, U.best('crates-open') || 1);
    const lvlSel = U.el('select', { onchange: e => { lvl = +e.target.value; load(); } });
    const info = U.el('span', { class: 'muted' });
    const nextBtn = U.el('button', { class: 'btn primary', style: 'display:none', onclick: () => { lvl = Math.min(LEVELS.length - 1, lvl + 1); load(); } }, 'Keyingi daraja ▶');
    root.append(U.el('div', { class: 'row' }, [lvlSel,
      U.el('button', { class: 'btn', onclick: undo }, '↶ Orqaga'),
      U.el('button', { class: 'btn', onclick: () => load() }, '↻ Boshidan'), nextBtn]), info);
    const board = U.el('div', { style: 'display:grid;background:transparent;touch-action:none;gap:0' });
    root.append(board);
    const bstyle = 'width:56px;height:48px;justify-content:center;font-size:22px';
    root.append(U.el('div', { style: 'display:grid;grid-template-columns:repeat(3,58px);gap:6px;justify-content:center' }, [
      U.el('span'), U.el('button', { class: 'btn', style: bstyle, onclick: () => move(-1, 0) }, '▲'), U.el('span'),
      U.el('button', { class: 'btn', style: bstyle, onclick: () => move(0, -1) }, '◀'),
      U.el('button', { class: 'btn', style: bstyle, onclick: () => move(1, 0) }, '▼'),
      U.el('button', { class: 'btn', style: bstyle, onclick: () => move(0, 1) }, '▶')]));

    function fillSel() {
      lvlSel.innerHTML = '';
      const u = unlocked();
      LEVELS.forEach((_, i) => { if (i < u) lvlSel.append(U.el('option', { value: i, text: `${i + 1}-daraja`, selected: i === lvl })); });
      lvlSel.value = lvl;
    }
    let cs;
    function load() {
      const rows = LEVELS[lvl]; H = rows.length; W = Math.max(...rows.map(r => r.length));
      wall = []; goal = []; boxes = new Set(); p = -1;
      for (let r = 0; r < H; r++) for (let c = 0; c < W; c++) {
        const ch = rows[r][c] || ' ', i = r * W + c;
        wall[i] = ch === '#'; goal[i] = '.*+'.includes(ch);
        if ('$*'.includes(ch)) boxes.add(i); if ('@+'.includes(ch)) p = i;
      }
      // floor reachable from player = inside
      inside = Array(W * H).fill(false); const st = [p];
      while (st.length) { const i = st.pop(); if (i < 0 || i >= W * H || inside[i] || wall[i]) continue; inside[i] = true;
        const r = i / W | 0, c = i % W; if (r > 0) st.push(i - W); if (r < H - 1) st.push(i + W); if (c > 0) st.push(i - 1); if (c < W - 1) st.push(i + 1); }
      hist = []; moves = 0; pushes = 0; won = false;
      cs = Math.max(28, Math.min(52, Math.floor((Math.min(window.innerWidth - 24, 520)) / W)));
      board.style.gridTemplateColumns = `repeat(${W},${cs}px)`;
      board.style.gridTemplateRows = `repeat(${H},${cs}px)`;
      nextBtn.style.display = 'none';
      fillSel(); draw();
    }
    function draw() {
      board.innerHTML = '';
      for (let i = 0; i < W * H; i++) {
        let st = `width:${cs}px;height:${cs}px;display:flex;align-items:center;justify-content:center;position:relative;`;
        const isWall = wall[i] && hasInsideNeighbor(i);
        if (isWall) st += 'background:#3d4576;box-shadow:inset 0 0 0 2px #2c335a, inset 3px 3px 0 #59609a;border-radius:4px;';
        else if (inside[i]) st += 'background:#1a1f36;';
        const cell = U.el('div', { style: st, onclick: () => tapCell(i) });
        if (inside[i] && goal[i] && !boxes.has(i)) cell.append(U.el('div', { style: `width:${cs * 0.32}px;height:${cs * 0.32}px;border-radius:50%;border:3px solid #5ad1a6` }));
        if (boxes.has(i)) {
          const on = goal[i];
          cell.append(U.el('div', { style: `width:${cs * 0.82}px;height:${cs * 0.82}px;border-radius:6px;background:${on ? '#3fae86' : '#c98a3a'};border:3px solid ${on ? '#7ff0c6' : '#8c5a1f'};box-shadow:inset 0 0 0 3px rgba(0,0,0,.15);display:flex;align-items:center;justify-content:center;color:rgba(0,0,0,.35);font-weight:900;font-size:${cs * 0.4}px` }, on ? '✓' : '✕'));
        }
        if (i === p) cell.append(U.el('div', { style: `width:${cs * 0.7}px;height:${cs * 0.7}px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffe1a3,#ffb547 55%,#c47f12);display:flex;align-items:center;justify-content:center;font-size:${cs * 0.4}px` }, '🙂'));
        board.append(cell);
      }
      const onG = [...boxes].filter(b => goal[b]).length;
      const b = U.best('crates-' + lvl);
      info.textContent = `${lvl + 1}-daraja · Yurish: ${moves} · Itarish: ${pushes} · Joyida: ${onG}/${boxes.size}` + (b != null ? ` · Rekord: ${b}` : '');
      if (!won) ctx.status(`${lvl + 1}-daraja: qutilarni joyiga itaring`);
    }
    function hasInsideNeighbor(i) {
      const r = i / W | 0, c = i % W;
      for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
        const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < H && cc >= 0 && cc < W && inside[rr * W + cc]) return true;
      }
      return false;
    }
    function move(dr, dc) {
      if (won) return;
      const pr = p / W | 0, pc = p % W, nr = pr + dr, nc = pc + dc;
      if (nr < 0 || nr >= H || nc < 0 || nc >= W) return;
      const n = nr * W + nc; if (wall[n]) return;
      let pushed = false;
      if (boxes.has(n)) {
        const mr = nr + dr, mc = nc + dc; if (mr < 0 || mr >= H || mc < 0 || mc >= W) return;
        const m = mr * W + mc; if (wall[m] || boxes.has(m)) return;
        hist.push({ p, boxes: new Set(boxes), moves, pushes });
        boxes.delete(n); boxes.add(m); pushed = true; pushes++;
      } else hist.push({ p, boxes: new Set(boxes), moves, pushes });
      p = n; moves++;
      if ([...boxes].every(b => goal[b])) {
        won = true; draw();
        U.best('crates-open', Math.min(LEVELS.length, lvl + 2), true);
        const b = U.best('crates-' + lvl, moves, false);
        fillSel();
        if (lvl < LEVELS.length - 1) { nextBtn.style.display = ''; ctx.status(`Daraja yechildi! 🎉 ${moves} yurish` + (b === moves ? ' · Yangi rekord!' : '')); }
        else ctx.status(`Oxirgi, 10-daraja yechildi! Siz yutdingiz! 🎉`);
      } else draw();
      return pushed;
    }
    function undo() {
      if (!hist.length) return;
      const h = hist.pop(); p = h.p; boxes = h.boxes; moves = h.moves; pushes = h.pushes;
      if (won) { won = false; nextBtn.style.display = 'none'; }
      draw();
    }
    let swiped = false;
    function tapCell(i) {
      if (swiped) { swiped = false; return; }
      const r = i / W | 0, c = i % W, pr = p / W | 0, pc = p % W;
      if (Math.abs(r - pr) + Math.abs(c - pc) === 1) move(r - pr, c - pc);
    }
    // swipe on board
    let sx = null, sy = null;
    board.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    board.addEventListener('pointerup', e => {
      if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) { swiped = false; return; }
      swiped = true; ctx.after(() => { swiped = false; }, 350);
      if (Math.abs(dx) > Math.abs(dy)) move(0, dx > 0 ? 1 : -1); else move(dy > 0 ? 1 : -1, 0);
    });
    ctx.on(window, 'keydown', e => {
      const k = e.key.toLowerCase();
      const m = { arrowup: [-1, 0], w: [-1, 0], arrowdown: [1, 0], s: [1, 0], arrowleft: [0, -1], a: [0, -1], arrowright: [0, 1], d: [0, 1] }[k];
      if (m) { e.preventDefault(); move(m[0], m[1]); }
      else if (k === 'z' || k === 'u') undo();
      else if (k === 'r') load();
    });
    lvl = Math.min(unlocked() - 1, LEVELS.length - 1);
    load();
  },
});
