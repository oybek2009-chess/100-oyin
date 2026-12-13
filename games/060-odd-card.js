// Juftsiz karta — Old Maid style, vs 2 computer players
GAMES.register({
  n: 60, id: 'odd-card', name: 'Juftsiz karta', cat: 'karta', icon: '👸', players: '1 kishi',
  desc: 'Juftlarni tashlang va oxirida juftsiz malika bilan qolib ketmang!',
  rules: 'Dastadan bitta malika (Q♣) olib tashlanadi — shuning uchun bitta Q juftsiz qoladi.\n' +
    'Barcha kartalar siz va 2 ta kompyuterga tarqatiladi. Hamma bir xil qiymatdagi juftlarni (masalan, ikkita 7) darhol tashlaydi.\n' +
    'Navbat bilan har kim keyingi o\'yinchining yopiq kartalaridan bittasini tortib oladi (siz — 1-kompyuterdan). Juft hosil bo\'lsa, tashlanadi.\n' +
    'Kartasi tugagan o\'yinchi o\'yindan chiqadi (xavfsiz).\n' +
    'Oxirida juftsiz malika bilan qolgan yutqazadi.\n' +
    'Boshqaruv: navbatingizda raqibning yopiq kartalaridan birini bosing. "Aralashtirish" — o\'z kartalaringizni aralashtiradi.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.om{--cw:min(56px,calc((100vw - 50px)/8));display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:600px}
.om .pcard{width:var(--cw);height:calc(var(--cw)*1.4375);font-size:calc(var(--cw)*.27);padding:calc(var(--cw)*.05) calc(var(--cw)*.08);transition:transform .15s}
.om .pcard span:nth-child(2){font-size:calc(var(--cw)*.42)!important}
.om .opp{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 10px;border-radius:12px;background:var(--panel);border:2px solid transparent;width:100%}
.om .opp.on{border-color:var(--accent)}
.om .opp.out{opacity:.45}
.om .fan{display:flex;justify-content:center;padding-left:calc(var(--cw)*.55);flex-wrap:nowrap}
.om .fan .pcard{margin-left:calc(var(--cw)*-.55);cursor:default}
.om .fan.pick .pcard{cursor:pointer}
.om .fan.pick .pcard:hover{transform:translateY(-10px)}
.om .hand{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}
.om .pcard.new{animation:omn .5s ease-out;box-shadow:0 0 0 3px var(--accent2)}
@keyframes omn{from{transform:translateY(-30px);opacity:0}}
.om .log{font-size:13px;color:var(--muted);text-align:center;min-height:40px}
` }));
    const wrap = U.el('div', { class: 'om' });
    const oppEl = U.el('div', { style: 'display:flex;flex-direction:column;gap:8px;width:100%' });
    const logEl = U.el('div', { class: 'log' }), handEl = U.el('div', { class: 'hand' }), meLbl = U.el('div', { class: 'muted' });
    wrap.append(oppEl, logEl, meLbl, handEl);
    root.append(U.el('div', { class: 'row' }, [
      U.el('button', { class: 'btn primary', onclick: newGame }, 'Yangi o\'yin'),
      U.el('button', { class: 'btn', onclick: () => { U.shuffle(hands[0]); render(); } }, '🔀 Aralashtirish')]), wrap);
    const NAMES = ['Siz', 'Kompyuter 1', 'Kompyuter 2'];
    let hands, turn, over, logs, fresh, busy, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    const active = p => hands[p].length > 0;
    const nextActive = p => { for (let k = 1; k <= 2; k++) { const q = (p + k) % 3; if (active(q)) return q; } return -1; };
    function log(t) { logs.unshift(t); logs = logs.slice(0, 3); }
    function discardPairs(p) {
      const by = {}; hands[p].forEach(c => (by[c.rank] = by[c.rank] || []).push(c));
      let n = 0; const out = new Set();
      for (const r in by) { const a = by[r]; for (let i = 0; i + 1 < a.length; i += 2) { out.add(a[i]); out.add(a[i + 1]); n++; } }
      hands[p] = hands[p].filter(c => !out.has(c));
      return n;
    }
    function newGame() {
      gen++;
      const d = U.shuffle(U.deck().filter(c => !(c.rank === 12 && c.suit === 3)));
      hands = [[], [], []]; d.forEach((c, i) => hands[i % 3].push(c));
      [0, 1, 2].forEach(discardPairs);
      U.shuffle(hands[1]); U.shuffle(hands[2]);
      turn = 0; over = false; logs = ['Juftlar tashlandi. Siz boshlaysiz.']; fresh = null; busy = false;
      startTurn();
    }
    function startTurn() {
      const living = [0, 1, 2].filter(active);
      if (living.length <= 1) return finish(living[0]);
      while (!active(turn)) turn = (turn + 1) % 3;
      render();
      if (turn === 0) { busy = false; ctx.status(`Sizning navbatingiz: ${NAMES[nextActive(0)]}ning kartasidan birini tanlang.`); render(); }
      else { busy = true; ctx.status(`${NAMES[turn]} karta tortmoqda...`); later(aiTurn, 1000); }
    }
    function take(p, from, idx) {
      const c = hands[from].splice(idx, 1)[0];
      hands[p].push(c);
      const before = hands[p].length;
      discardPairs(p);
      const paired = hands[p].length < before;
      return { c, paired };
    }
    function playerPick(i) {
      if (over || busy || turn !== 0) return;
      const from = nextActive(0);
      busy = true;
      const { c, paired } = take(0, from, i);
      fresh = paired ? null : c;
      log(`Siz ${NAMES[from]}dan ${U.cardLabel(c)} oldingiz` + (paired ? ` — juft bo'ldi, tashlandi ✅` : ''));
      if (!active(from)) log(`${NAMES[from]} kartalarini tugatdi — o'yindan chiqdi.`);
      if (!active(0)) log('Kartalaringiz tugadi — siz xavfsizsiz!');
      turn = 1; render();
      later(startTurn, 700);
    }
    function aiTurn() {
      if (over) return;
      const p = turn, from = nextActive(p);
      if (from < 0) return finish(p);
      const idx = U.rand(hands[from].length);
      const { c, paired } = take(p, from, idx);
      if (from === 0) log(`${NAMES[p]} sizdan ${U.cardLabel(c)} oldi` + (paired ? ' va juftini tashladi.' : '.'));
      else log(`${NAMES[p]} ${NAMES[from]}dan karta oldi` + (paired ? ' va juft tashladi.' : '.'));
      if (!active(from)) log(`${NAMES[from]} kartalarini tugatdi — o'yindan chiqdi.`);
      if (!active(p)) log(`${NAMES[p]} kartalarini tugatdi — o'yindan chiqdi.`);
      U.shuffle(hands[p]);
      turn = (p + 1) % 3;
      startTurn();
    }
    function finish(loser) {
      over = true; busy = true; render();
      if (loser === 0) ctx.status('Juftsiz malika sizda qoldi — yutqazdingiz 👸');
      else { const w = (U.best('odd-card') || 0) + 1; U.best('odd-card', w); ctx.status(`Siz yutdingiz! 🎉 Juftsiz malika ${NAMES[loser]}da qoldi.`); }
    }
    function render() {
      oppEl.innerHTML = '';
      const target = !over && turn === 0 && !busy ? nextActive(0) : -1;
      for (const p of [1, 2]) {
        const fan = U.el('div', { class: 'fan' + (p === target ? ' pick' : '') });
        hands[p].forEach((c, i) => fan.append(over ? U.cardEl(c, true) : U.cardEl(null, false, { onclick: p === target ? () => playerPick(i) : null })));
        oppEl.append(U.el('div', { class: 'opp' + (turn === p && !over ? ' on' : '') + (active(p) ? '' : ' out') }, [
          U.el('span', { text: `${NAMES[p]} · ${active(p) ? hands[p].length + ' karta' : 'chiqdi ✔'}` + (p === target ? ' — bittasini tanlang 👇' : '') }), fan]));
      }
      logEl.innerHTML = ''; logs.forEach(t => logEl.append(U.el('div', { text: t })));
      meLbl.textContent = `Sizning kartalaringiz: ${hands[0].length}`;
      handEl.innerHTML = '';
      hands[0].forEach(c => { const e = U.cardEl(c, true); e.style.cursor = 'default'; if (c === fresh) e.classList.add('new'); handEl.append(e); });
    }
    newGame();
  },
});
