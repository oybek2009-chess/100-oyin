GAMES.register({
  n: 37,
  id: 'water-sort',
  name: 'Suv saralash',
  cat: 'boshqotirma',
  icon: '🧪',
  players: '1 kishi',
  desc: `Rangli suvlarni probirkalarga quyib, har birida bitta rang qoldiring.`,
  rules: `Probirkani bosing, so'ng boshqa probirkani bosing — yuqoridagi suv qatlami o'sha yerga quyiladi.
Quyish faqat bo'sh probirkaga yoki yuqori qatlami bir xil rangli probirkaga mumkin, va joy bo'lishi kerak.
Bir xil rangdagi ustma-ust qatlamlar sig'guncha birga quyiladi. Har bir probirka 4 qatlam sig'diradi.
Maqsad: har bir probirkada faqat bitta rang (to'la) yoki bo'sh bo'lsin.
↶ — yurishni bekor qilish. Har bir daraja kompyuter tomonidan yechilishi tekshirilgan.`,
  start(root, ctx) {
    const CAP = 4;
    const COLORS = ['#ff6b6b', '#ffb547', '#ffe066', '#5ad1a6', '#5aa9ff', '#b48cff', '#ff8ad8', '#8f6b4a'];
    let K = 5, tubes, startTubes, sel, hist, moves, done;
    const lvSel = U.el('select', { onchange: e => { K = +e.target.value; newGame(); } },
      [[4, 'Oson (4 rang)'], [5, `O'rta (5 rang)`], [7, 'Qiyin (7 rang)'], [8, 'Juda qiyin (8 rang)']].map(([v, t]) => U.el('option', { value: v, text: t, selected: v === 5 })));
    root.append(U.el('div', { class: 'row' }, [lvSel, U.el('button', { class: 'btn primary', onclick: newGame }, 'Yangi'),
      U.el('button', { class: 'btn', onclick: undo }, '↶ Orqaga'),
      U.el('button', { class: 'btn', onclick: () => { tubes = startTubes.map(t => t.slice()); hist = []; moves = 0; sel = -1; done = false; draw(); } }, '↻ Boshidan')]));
    const area = U.el('div', { style: 'display:flex;flex-wrap:wrap;gap:10px;justify-content:center;max-width:560px;touch-action:manipulation;padding:10px 0' });
    root.append(area);

    const topRun = t => { if (!t.length) return 0; let k = 1; while (k < t.length && t[t.length - 1 - k] === t[t.length - 1]) k++; return k; };
    const canPour = (a, b) => a !== b && a.length && b.length < CAP && (!b.length || b[b.length - 1] === a[a.length - 1]);
    function pour(T, i, j) { const a = T[i], b = T[j]; const n = Math.min(topRun(a), CAP - b.length); for (let k = 0; k < n; k++) b.push(a.pop()); return n; }
    const solvedState = T => T.every(t => !t.length || (t.length === CAP && t.every(x => x === t[0])));
    function solvable(T0) {
      const seen = new Set(); let nodes = 0;
      const key = T => T.map(t => t.join('')).sort().join('|');
      function dfs(T) {
        if (solvedState(T)) return true;
        if (++nodes > 60000) return null;
        const k = key(T); if (seen.has(k)) return false; seen.add(k);
        for (let i = 0; i < T.length; i++) for (let j = 0; j < T.length; j++) {
          if (!canPour(T[i], T[j])) continue;
          const a = T[i];
          if (!T[j].length && topRun(a) === a.length) continue; // pointless move of a uniform tube into empty
          const U2 = T.map(t => t.slice()); pour(U2, i, j);
          const r = dfs(U2); if (r) return true; if (r === null) return null;
        }
        return false;
      }
      return dfs(T0.map(t => t.slice())) === true;
    }
    function newGame() {
      tubes = null;
      for (let attempt = 0; attempt < 50; attempt++) {
        const pool = U.shuffle([].concat(...[...Array(K).keys()].map(c => Array(CAP).fill(c))));
        const T = [];
        for (let i = 0; i < K; i++) T.push(pool.slice(i * CAP, i * CAP + CAP));
        T.push([], []);
        if (T.some(t => t.length === CAP && t.every(x => x === t[0]))) continue;
        if (solvable(T)) { tubes = T; break; }
      }
      if (!tubes) { // fallback (should not happen): reverse-scramble from solved
        tubes = [...Array(K).keys()].map(c => Array(CAP).fill(c)).concat([[], []]);
      }
      startTubes = tubes.map(t => t.slice()); hist = []; moves = 0; sel = -1; done = false;
      draw();
    }
    function draw() {
      area.innerHTML = '';
      const n = tubes.length;
      const perRow = n > 7 ? Math.ceil(n / 2) : n;
      const tw = Math.max(36, Math.min(56, Math.floor((Math.min(window.innerWidth - 24, 560) - perRow * 10) / perRow)));
      const lh = Math.floor(tw * 0.85);
      tubes.forEach((t, i) => {
        const full = t.length === CAP && t.every(x => x === t[0]);
        const tube = U.el('div', { style: `position:relative;width:${tw}px;height:${lh * CAP + 12}px;border:3px solid ${i === sel ? '#ffb547' : full ? '#5ad1a6' : '#59609a'};border-top:none;border-radius:0 0 ${tw / 2}px ${tw / 2}px;background:rgba(255,255,255,.04);overflow:hidden;cursor:pointer;transform:${i === sel ? 'translateY(-12px)' : 'none'};transition:transform .12s;display:flex;flex-direction:column-reverse`,
          onclick: () => click(i) });
        t.forEach(c => tube.append(U.el('div', { style: `height:${lh}px;flex:none;background:${COLORS[c]};border-top:1px solid rgba(0,0,0,.15)` })));
        area.append(tube);
        if (perRow !== n && i === perRow - 1) area.append(U.el('div', { style: 'flex-basis:100%;height:0' }));
      });
      if (!done) ctx.status(sel < 0 ? `Yurishlar: ${moves} · Probirkani tanlang` : `Yurishlar: ${moves} · Qaysi probirkaga quyasiz?`);
    }
    function click(i) {
      if (done) return;
      if (sel < 0) { if (tubes[i].length) { sel = i; draw(); } return; }
      if (sel === i) { sel = -1; draw(); return; }
      if (!canPour(tubes[sel], tubes[i])) { if (tubes[i].length) sel = i; else sel = -1; draw(); return; }
      hist.push(tubes.map(t => t.slice()));
      pour(tubes, sel, i); moves++; sel = -1;
      if (solvedState(tubes)) {
        done = true; draw();
        const b = U.best('water-sort-' + K, moves, false);
        ctx.status(`Siz yutdingiz! 🎉 ${moves} yurishda saralandi` + (b === moves ? ' · Yangi rekord!' : ` · Rekord: ${b}`));
        return;
      }
      draw();
      // detect dead end
      let any = false;
      for (let a = 0; a < tubes.length && !any; a++) for (let b = 0; b < tubes.length; b++) if (canPour(tubes[a], tubes[b]) && !(!tubes[b].length && topRun(tubes[a]) === tubes[a].length)) { any = true; break; }
      if (!any) ctx.status('Yurish qolmadi! ↶ bilan orqaga qayting yoki boshidan boshlang.');
    }
    function undo() { if (!hist.length || done) return; tubes = hist.pop(); sel = -1; draw(); }
    newGame();
  },
});
