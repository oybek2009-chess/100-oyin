GAMES.register({
  n: 88,
  id: 'make-24',
  name: "24 o'yini",
  cat: 'aql',
  icon: '🧮',
  players: '1 kishi',
  desc: "To'rtta sondan +, −, ×, ÷ yordamida 24 hosil qiling.",
  rules: "Sizga 1 dan 9 gacha 4 ta son beriladi (har doim yechimi bor).\nHar bir sondan aynan bir marta foydalanib, +, −, ×, ÷ amallari bilan 24 hosil qiling.\nQanday o'ynash: son tanlang → amal tanlang → ikkinchi sonni tanlang. Ikki son natija bilan almashtiriladi (kasr ham bo'lishi mumkin). Oxirida bitta son qolsa va u 24 bo'lsa — yutdingiz!\n\"Orqaga\" — oxirgi qadamni bekor qiladi, \"Qaytadan\" — boshlang'ich sonlarga qaytaradi.\n\"Taslim\" — bitta yechimni ko'rsatadi (seriya uziladi).\nRekord — ketma-ket yechilgan masalalar soni.",
  start(root, ctx) {
    const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
    const F = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return { n: n / g, d: d / g }; };
    const add = (a, b) => F(a.n * b.d + b.n * a.d, a.d * b.d);
    const sub = (a, b) => F(a.n * b.d - b.n * a.d, a.d * b.d);
    const mul = (a, b) => F(a.n * b.n, a.d * b.d);
    const div = (a, b) => b.n === 0 ? null : F(a.n * b.d, a.d * b.n);
    const OPS = { '+': add, '−': sub, '×': mul, '÷': div };
    const fstr = f => f.d === 1 ? String(f.n) : `${f.n}/${f.d}`;

    // Solver: returns an expression string or null
    function solve(items) {
      if (items.length === 1) return items[0].v.n === 24 && items[0].v.d === 1 ? items[0].e : null;
      for (let i = 0; i < items.length; i++) for (let j = 0; j < items.length; j++) {
        if (i === j) continue;
        const rest = items.filter((_, k) => k !== i && k !== j);
        const a = items[i], b = items[j];
        for (const op of ['+', '−', '×', '÷']) {
          if ((op === '+' || op === '×') && i > j) continue;
          const v = OPS[op](a.v, b.v); if (!v) continue;
          const r = solve(rest.concat([{ v, e: `(${a.e} ${op} ${b.e})` }]));
          if (r) return r;
        }
      }
      return null;
    }
    const strip = s => s.replace(/^\((.*)\)$/, '$1');

    let nums, tiles, history, sel, selOp, streak = 0, solution, over, startT;
    const top = U.el('div', { class: 'row', style: 'gap:18px' });
    const tileRow = U.el('div', { style: 'display:flex;gap:12px;justify-content:center;flex-wrap:wrap;min-height:96px' });
    const opRow = U.el('div', { class: 'row', style: 'gap:10px' });
    const steps = U.el('div', { class: 'muted', style: 'min-height:60px;text-align:center;font-size:15px' });
    const ctrl = U.el('div', { class: 'row' });
    root.append(top, tileRow, opRow, steps, ctrl);
    const opBtns = {};
    for (const op of ['+', '−', '×', '÷']) {
      const b = U.el('button', { class: 'btn', style: 'width:64px;height:56px;justify-content:center;font-size:28px', text: op, onclick: e => { e.currentTarget.blur(); chooseOp(op); } });
      opBtns[op] = b; opRow.append(b);
    }
    ctrl.append(
      U.el('button', { class: 'btn', text: '↶ Orqaga', onclick: undo }),
      U.el('button', { class: 'btn', text: '↺ Qaytadan', onclick: () => { if (over) return; tiles = nums.map((n, i) => ({ v: F(n), id: i })); history = []; sel = null; selOp = null; draw(); } }),
      U.el('button', { class: 'btn', text: '🏳 Taslim', onclick: giveUp }),
      U.el('button', { class: 'btn primary', text: 'Yangi masala', onclick: () => { if (!over) streak = 0; newPuzzle(); } }));

    let nextId = 10;
    function newPuzzle() {
      do { nums = [0, 0, 0, 0].map(() => U.randInt(1, 9)); solution = solve(nums.map(n => ({ v: F(n), e: String(n) }))); } while (!solution);
      tiles = nums.map((n, i) => ({ v: F(n), id: i })); history = []; sel = null; selOp = null; over = false; startT = Date.now();
      draw(); ctx.status('Sonni tanlang');
    }
    function draw() {
      top.innerHTML = '';
      top.append(U.el('span', { text: `Seriya: ${streak}` }), U.el('span', { class: 'muted', text: `Rekord: ${U.best('make-24') ?? 0}` }));
      tileRow.innerHTML = '';
      for (const t of tiles) {
        const on = sel === t.id;
        const txt = fstr(t.v);
        tileRow.append(U.el('div', { style: `width:84px;height:92px;display:flex;align-items:center;justify-content:center;border-radius:14px;font-size:${txt.length > 4 ? 22 : txt.length > 2 ? 30 : 40}px;font-weight:700;cursor:pointer;background:${on ? '#ffb547' : '#22273f'};color:${on ? '#1b1b1b' : (over && tiles.length === 1 ? '#5ad1a6' : '#e8eaf6')};border:2px solid ${on ? '#ffb547' : '#2f3555'};transition:background .15s`, onclick: () => pickTile(t) }, txt));
      }
      for (const op in opBtns) { opBtns[op].style.background = selOp === op ? '#5ad1a6' : ''; opBtns[op].style.color = selOp === op ? '#10231c' : ''; }
      steps.innerHTML = '';
      history.forEach(h => steps.append(U.el('div', { text: h.txt })));
      if (over && solution && history.length === 0) steps.append(U.el('div', { style: 'color:#ffb547;font-size:20px', text: `Yechim: ${strip(solution)} = 24` }));
    }
    function pickTile(t) {
      if (over) return;
      if (sel == null || selOp == null) { sel = sel === t.id ? null : t.id; draw(); ctx.status(sel == null ? 'Sonni tanlang' : 'Amalni tanlang'); return; }
      if (t.id === sel) { sel = null; selOp = null; draw(); return; }
      const a = tiles.find(x => x.id === sel);
      const v = OPS[selOp](a.v, t.v);
      if (!v) { ctx.status("Nolga bo'lib bo'lmaydi!"); return; }
      history.push({ tiles: tiles.slice(), txt: `${fstr(a.v)} ${selOp} ${fstr(t.v)} = ${fstr(v)}` });
      const nt = { v, id: nextId++ };
      tiles = tiles.filter(x => x !== a && x !== t);
      const idx = 0; tiles.splice(idx, 0, nt);
      sel = null; selOp = null;
      if (tiles.length === 1) {
        if (v.n === 24 && v.d === 1) {
          over = true; streak++; U.best('make-24', streak);
          const sec = Math.round((Date.now() - startT) / 1000);
          draw(); ctx.status(`24! Siz yechdingiz! 🎉 (${sec} soniya). Seriya: ${streak}`); return;
        }
        draw(); ctx.status(`Natija ${fstr(v)} — 24 emas. "Orqaga" yoki "Qaytadan" bosing.`); return;
      }
      sel = nt.id; draw(); ctx.status('Amalni tanlang yoki boshqa son tanlang');
    }
    function chooseOp(op) {
      if (over) return;
      if (sel == null) { ctx.status('Avval sonni tanlang'); return; }
      selOp = selOp === op ? null : op; draw(); ctx.status(selOp ? 'Ikkinchi sonni tanlang' : 'Amalni tanlang');
    }
    function undo() {
      if (over || !history.length) return;
      tiles = history.pop().tiles; sel = null; selOp = null; draw(); ctx.status('Sonni tanlang');
    }
    function giveUp() {
      if (over) return;
      over = true; streak = 0;
      tiles = nums.map((n, i) => ({ v: F(n), id: i })); history = []; sel = null; selOp = null;
      draw(); ctx.status(`Yechim: ${strip(solution)} = 24. "Yangi masala" ni bosing.`);
    }
    newPuzzle();
  },
});
