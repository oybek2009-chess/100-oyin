// Qutini yop — Shut the Box
GAMES.register({
  n: 56, id: 'shut-box', name: 'Qutini yop', cat: 'karta', icon: '📦', players: '1 kishi',
  desc: 'Zar yig\'indisiga teng plitkalarni yopib, 1–9 gacha hammasini yopishga harakat qiling.',
  rules: '1 dan 9 gacha 9 ta ochiq plitka bor. Ikki zar tashlanadi.\n' +
    'Ochiq plitkalardan yig\'indisi zarlar yig\'indisiga teng bo\'lganlarini tanlab yoping (masalan, 8 uchun: 8, yoki 5+3, yoki 1+2+5).\n' +
    'Tanlangan plitkalar yig\'indisi tushgan songa yetganda ular avtomatik yopiladi.\n' +
    'Ochiq plitkalar yig\'indisi 6 yoki undan kam bo\'lsa, bitta zar tashlanadi.\n' +
    'Mos kombinatsiya bo\'lmasa o\'yin tugaydi; hisob — ochiq qolgan plitkalar yig\'indisi (kamroq — yaxshiroq). Hammasini yopsangiz — 0, "Qutini yopdingiz!".\n' +
    'Boshqaruv: "Tashlash", so\'ng plitkalarni bosing. Tanlovni bekor qilish uchun plitkani qayta bosing.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.stb{display:flex;flex-direction:column;gap:16px;align-items:center;width:100%;max-width:520px}
.stb .tiles{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:5px;width:100%;padding:10px;background:#5a3a1e;border-radius:12px;border:3px solid #3d2612}
.stb .t{height:72px;border-radius:6px;background:#f1dfb8;color:#3b2a14;font-weight:800;font-size:26px;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:transform .25s,background .2s,box-shadow .2s;transform-origin:bottom}
.stb .t.sel{background:#ffb547;box-shadow:0 0 0 3px #fff}
.stb .t.shut{transform:perspective(200px) rotateX(70deg);background:#8a6a42;color:transparent;cursor:default}
.stb .die.roll{animation:sbr .4s ease-out}
@keyframes sbr{0%{transform:rotate(-180deg) scale(.6)}}
.stb .btn:disabled{opacity:.4}
` }));
    const wrap = U.el('div', { class: 'stb' });
    const tilesEl = U.el('div', { class: 'tiles' }), diceEl = U.el('div', { class: 'row', style: 'min-height:56px' }), ctl = U.el('div', { class: 'row' });
    wrap.append(tilesEl, diceEl, ctl);
    root.append(wrap);
    let open, sel, roll, dice, over, anim;
    function reset() { open = Array(10).fill(true); open[0] = false; sel = new Set(); roll = 0; dice = []; over = false; render(); ctx.status('Zarlarni tashlang.' + bestTxt()); }
    const bestTxt = () => { const b = U.best('shut-box'); return b != null ? ` (Rekord: ${b})` : ''; };
    const openList = () => [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(i => open[i]);
    const openSum = () => openList().reduce((a, b) => a + b, 0);
    function canMake(target, list) {
      // subset sum on distinct tiles
      let reach = new Set([0]);
      for (const x of list) { const nx = new Set(reach); reach.forEach(s => { if (s + x <= target) nx.add(s + x); }); reach = nx; }
      return reach.has(target);
    }
    function doRoll() {
      if (over || roll) return;
      const n = openSum() <= 6 ? 1 : 2;
      dice = Array.from({ length: n }, () => U.randInt(1, 6));
      roll = dice.reduce((a, b) => a + b, 0); sel = new Set(); anim = true;
      if (!canMake(roll, openList())) {
        over = true; render();
        const sc = openSum(); const b = U.best('shut-box', sc, false);
        ctx.status(`Tushdi ${roll} — mos plitkalar yo'q. O'yin tugadi. Hisob: ${sc} (kamroq — yaxshi). Rekord: ${b}`);
        return;
      }
      render(); ctx.status(`Tushdi: ${roll}. Yig'indisi ${roll} bo'lgan plitkalarni tanlang.`);
    }
    function clickTile(i) {
      if (over || !roll || !open[i]) return;
      if (sel.has(i)) sel.delete(i); else sel.add(i);
      const s = [...sel].reduce((a, b) => a + b, 0);
      if (s === roll) {
        sel.forEach(k => open[k] = false); sel = new Set(); roll = 0;
        if (!openList().length) {
          over = true; render(); U.best('shut-box', 0, false);
          ctx.status('Qutini yopdingiz! 🎉 Mukammal natija: 0');
          return;
        }
        render(); ctx.status(`Yopildi. Ochiq plitkalar yig'indisi: ${openSum()}. Yana tashlang.`);
        return;
      }
      render();
      ctx.status(s > roll ? `Tanlov yig'indisi ${s} > ${roll}. Biror plitkani bekor qiling.` : `Tanlandi: ${s} / ${roll}`);
    }
    function render() {
      tilesEl.innerHTML = '';
      for (let i = 1; i <= 9; i++) tilesEl.append(U.el('div', { class: 't' + (open[i] ? '' : ' shut') + (sel.has(i) ? ' sel' : ''), onclick: () => clickTile(i) }, String(i)));
      diceEl.innerHTML = '';
      dice.forEach(d => diceEl.append(U.dieEl(d, { class: 'die' + (anim ? ' roll' : ''), style: 'cursor:default' })));
      anim = false;
      ctl.innerHTML = '';
      const r = U.el('button', { class: 'btn primary', onclick: doRoll }, openSum() <= 6 ? '🎲 Tashlash (1 zar)' : '🎲 Tashlash');
      if (over || roll) r.disabled = true;
      ctl.append(r, U.el('button', { class: 'btn', onclick: reset }, 'Yangi o\'yin'));
    }
    ctx.on(window, 'keydown', e => {
      if (e.key === ' ') { e.preventDefault(); doRoll(); }
      if (e.key >= '1' && e.key <= '9') clickTile(+e.key);
    });
    reset();
  },
});
