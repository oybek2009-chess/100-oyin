// Kapitan va ekipaj — Ship, Captain and Crew (6-5-4) vs computer
GAMES.register({
  n: 55, id: 'ship-captain', name: 'Kapitan va ekipaj', cat: 'karta', icon: '🚢', players: '1 kishi',
  desc: 'Avval kema (6), kapitan (5) va ekipaj (4) ni toping, keyin yukni ko\'paytiring.',
  rules: 'Har navbatda 5 ta zarni 3 martagacha tashlaysiz.\n' +
    'Tartib bilan yig\'ish kerak: avval 6 (kema), keyin 5 (kapitan), keyin 4 (ekipaj). Ular avtomatik chetga qo\'yiladi (bitta tashlashda bir nechtasi ham chiqishi mumkin, lekin faqat tartib bilan).\n' +
    'Uchalasi yig\'ilgach, qolgan 2 zar — "yuk", ularning yig\'indisi — sizning ochkoingiz (2–12).\n' +
    'Tashlash qolgan bo\'lsa, yukni qayta tashlashingiz yoki "To\'xtash" mumkin.\n' +
    '3 tashlashda 6-5-4 yig\'ilmasa — 0 ochko.\n' +
    'O\'yin 5 raund: har raundda siz, keyin kompyuter o\'ynaydi. Jami ochkosi ko\'p bo\'lgan yutadi.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.scc{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:480px}
.scc .slots{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
.scc .sl{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:12px;color:var(--muted)}
.scc .sl .die{cursor:default}
.scc .die.empty{background:var(--panel2);color:var(--muted);font-size:22px}
.scc .die.roll{animation:scr .35s ease-out}
@keyframes scr{0%{transform:rotate(-160deg) scale(.6)}}
.scc .cargo .die{background:#ffe9b8}
.scc table{border-collapse:collapse;font-size:14px}
.scc td,.scc th{padding:3px 10px;border-bottom:1px solid var(--line);text-align:center}
.scc .btn:disabled{opacity:.4}
` }));
    const wrap = U.el('div', { class: 'scc' });
    const who = U.el('div', { style: 'font-size:18px' }), slots = U.el('div', { class: 'slots' }), rollEl = U.el('div', { class: 'row' });
    const ctl = U.el('div', { class: 'row' }), tbl = U.el('table');
    wrap.append(who, slots, rollEl, ctl, tbl);
    root.append(wrap);
    const ROUNDS = 5;
    let round, player, t, res, over, busy, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    function reset() {
      gen++; round = 1; player = 0; res = [[], []]; over = false; busy = false; newTurn();
      ctx.status('1-raund: zarlarni tashlang.');
    }
    function newTurn() { t = { s: false, c: false, w: false, left: 3, dice: [], cargo: null, anim: false }; render(); }
    const qual = () => t.s && t.c && t.w;
    function doRoll() {
      const n = qual() ? 2 : 5 - (t.s + t.c + t.w);
      t.dice = Array.from({ length: n }, () => U.randInt(1, 6));
      t.left--; t.anim = true;
      const take = v => { const i = t.dice.indexOf(v); if (i >= 0) { t.dice.splice(i, 1); return true; } return false; };
      if (!t.s) t.s = take(6);
      if (t.s && !t.c) t.c = take(5);
      if (t.c && !t.w) t.w = take(4);
      if (qual()) t.cargo = t.dice.slice(0, 2);
    }
    const cargoSum = () => qual() ? t.cargo.reduce((a, b) => a + b, 0) : 0;
    function roll() {
      if (over || busy || player !== 0 || t.left <= 0) return;
      doRoll();
      if (!t.left || (qual() && cargoSum() === 12)) return endTurn();
      render();
      ctx.status(qual() ? `Yuk: ${cargoSum()}. Yana tashlaysizmi (${t.left} qoldi) yoki to'xtaysizmi?` : `${t.left} ta tashlash qoldi.`);
    }
    function stop() { if (over || busy || player !== 0 || !qual()) return; endTurn(); }
    function endTurn() {
      const sc = cargoSum();
      res[player].push(sc);
      busy = true; render();
      ctx.status(`${player === 0 ? 'Siz' : 'Kompyuter'}: ${qual() ? 'yuk ' + sc + ' ochko' : '6-5-4 yig\'ilmadi — 0 ochko'}.`);
      later(() => {
        if (player === 0) { player = 1; newTurn(); busy = true; later(aiStep, 700); ctx.status('Kompyuter o\'ynayapti...'); }
        else {
          player = 0; round++;
          if (round > ROUNDS) return finish();
          busy = false; newTurn(); ctx.status(`${round}-raund: zarlarni tashlang.`);
        }
      }, 1300);
    }
    function aiStep() {
      if (over) return;
      doRoll(); render();
      if (!t.left || (qual() && cargoSum() >= 8)) { later(endTurn, 700); return; }
      ctx.status(qual() ? `Kompyuter: yuk ${cargoSum()}, qayta tashlaydi...` : 'Kompyuter tashlayapti...');
      later(aiStep, 900);
    }
    function finish() {
      over = true; busy = true; render();
      const a = res[0].reduce((x, y) => x + y, 0), b = res[1].reduce((x, y) => x + y, 0);
      U.best('ship-captain', a, true);
      ctx.status(a > b ? `Siz yutdingiz! 🎉 ${a} : ${b}` : a < b ? `Yutqazdingiz. ${a} : ${b}` : `Durang! ${a} : ${b}`);
    }
    function render() {
      who.textContent = over ? 'O\'yin tugadi' : `${Math.min(round, ROUNDS)}/${ROUNDS}-raund · ${player === 0 ? 'Sizning navbatingiz' : 'Kompyuter'} · tashlash: ${t.left}`;
      slots.innerHTML = '';
      const slot = (ok, n, lbl) => U.el('div', { class: 'sl' }, [ok ? U.dieEl(n) : Object.assign(U.dieEl(0, { class: 'die empty' }), { textContent: lbl.split(' ')[0] }), U.el('span', { text: lbl.split(' ')[1] })]);
      slots.append(slot(t.s, 6, '🚢 Kema'), slot(t.c, 5, '🧑‍✈️ Kapitan'), slot(t.w, 4, '👥 Ekipaj'));
      rollEl.innerHTML = '';
      if (t.dice.length) {
        const box = U.el('div', { class: 'row' + (qual() ? ' cargo' : '') });
        t.dice.forEach(d => box.append(U.dieEl(d, { class: 'die' + (t.anim ? ' roll' : ''), style: 'cursor:default' })));
        rollEl.append(box); if (qual()) rollEl.append(U.el('span', { text: `Yuk: ${cargoSum()}` }));
      }
      t.anim = false;
      ctl.innerHTML = '';
      const mine = !over && !busy && player === 0;
      const r = U.el('button', { class: 'btn primary', onclick: roll }, qual() ? '🎲 Yukni qayta tashlash' : '🎲 Tashlash');
      const s = U.el('button', { class: 'btn', onclick: stop }, '✋ To\'xtash');
      if (!mine || t.left <= 0) r.disabled = true;
      if (!mine || !qual()) s.disabled = true;
      ctl.append(r, s, U.el('button', { class: 'btn', onclick: reset }, 'Yangi o\'yin'));
      tbl.innerHTML = '';
      const hd = U.el('tr', {}, [U.el('th', { text: '' })]);
      for (let i = 1; i <= ROUNDS; i++) hd.append(U.el('th', { text: String(i) }));
      hd.append(U.el('th', { text: 'Jami' })); tbl.append(hd);
      ['Siz', 'Kompyuter'].forEach((n, p) => {
        const tr = U.el('tr', {}, [U.el('td', { text: n })]);
        for (let i = 0; i < ROUNDS; i++) tr.append(U.el('td', { text: res[p][i] != null ? String(res[p][i]) : '' }));
        tr.append(U.el('td', { text: String(res[p].reduce((x, y) => x + y, 0)), style: 'font-weight:700' }));
        tbl.append(tr);
      });
    }
    reset();
  },
});
