// Yarim tun — Midnight (1-4-24) dice game vs computer
GAMES.register({
  n: 59, id: 'midnight', name: 'Yarim tun', cat: 'karta', icon: '🌙', players: '1 kishi',
  desc: '6 zardan 1 va 4 ni toping, qolgan to\'rttasi bilan 24 ga yaqin ochko yig\'ing.',
  rules: 'Navbatingizda 6 ta zar tashlaysiz. Har tashlashdan keyin kamida bitta zarni ajratib qo\'yishingiz shart, qolganlarini qayta tashlaysiz.\n' +
    'Barcha 6 zar ajratilgach navbat tugaydi.\n' +
    'Ochko olish uchun ajratilgan zarlar orasida 1 va 4 bo\'lishi kerak ("malaka"). Shunda ochko — qolgan 4 zarning yig\'indisi (eng ko\'pi 24).\n' +
    '1 yoki 4 bo\'lmasa — 0 ochko.\n' +
    'O\'yin 5 raund: har raundda avval siz, keyin kompyuter. Jami ochkosi ko\'p bo\'lgan yutadi.\n' +
    'Boshqaruv: zarlarni bosib tanlang, so\'ng "Ajratib, tashlash".',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.mn{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:480px}
.mn .die.sel{outline:3px solid var(--accent);transform:translateY(-6px)}
.mn .die.roll{animation:mnr .35s ease-out}
.mn .die.kept{width:44px;height:44px;font-size:32px;border-radius:9px;cursor:default}
.mn .die.q{background:#c9f2e2}
@keyframes mnr{0%{transform:rotate(-160deg) scale(.6)}}
.mn table{border-collapse:collapse;font-size:14px}
.mn td,.mn th{padding:3px 10px;border-bottom:1px solid var(--line);text-align:center}
.mn .btn:disabled{opacity:.4}
` }));
    const wrap = U.el('div', { class: 'mn' });
    const head = U.el('div', { style: 'font-size:18px' }), keptEl = U.el('div', { class: 'row', style: 'min-height:48px' });
    const diceEl = U.el('div', { class: 'row', style: 'min-height:62px' }), info = U.el('div'), ctl = U.el('div', { class: 'row' }), tbl = U.el('table');
    wrap.append(head, U.el('div', { class: 'muted', style: 'font-size:13px', text: 'Ajratilgan zarlar:' }), keptEl, diceEl, info, ctl, tbl);
    root.append(wrap);
    const ROUNDS = 5;
    let round, cur, res, kept, dice, sel, phase, over, anim, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    function reset() { gen++; round = 1; cur = 0; res = [[], []]; over = false; newTurn(); }
    function newTurn() {
      kept = []; dice = []; sel = new Set(); phase = 'start'; render();
      if (cur === 1) { ctx.status('Kompyuter o\'ynayapti...'); later(aiRoll, 800); }
      else ctx.status(`${round}-raund: zarlarni tashlang.`);
    }
    function evalKept(k) {
      const a = k.slice(); const i1 = a.indexOf(1); if (i1 < 0) return { q: false, s: 0 };
      a.splice(i1, 1); const i4 = a.indexOf(4); if (i4 < 0) return { q: false, s: 0 };
      a.splice(i4, 1); return { q: true, s: a.reduce((x, y) => x + y, 0) };
    }
    function rollDice() {
      const n = 6 - kept.length;
      dice = Array.from({ length: n }, () => U.randInt(1, 6)); sel = new Set(); anim = true; phase = 'pick';
      render();
    }
    function keep(idx) {
      kept.push(...idx.map(i => dice[i]));
      dice = dice.filter((_, i) => !idx.includes(i)); sel = new Set();
      if (kept.length === 6) return endTurn();
      phase = 'reroll'; render();
      return false;
    }
    function endTurn() {
      const e = evalKept(kept);
      res[cur].push(e.s); phase = 'done'; render();
      ctx.status(`${cur === 0 ? 'Siz' : 'Kompyuter'}: ${e.q ? e.s + ' ochko' : '1 va 4 yo\'q — 0 ochko'}.`);
      later(() => {
        if (cur === 0) { cur = 1; newTurn(); }
        else { cur = 0; round++; if (round > ROUNDS) finish(); else newTurn(); }
      }, 1500);
      return true;
    }
    function finish() {
      over = true; render();
      const a = res[0].reduce((x, y) => x + y, 0), b = res[1].reduce((x, y) => x + y, 0);
      U.best('midnight', a, true);
      ctx.status(a > b ? `Siz yutdingiz! 🎉 ${a} : ${b}` : a < b ? `Yutqazdingiz. ${a} : ${b}` : `Durang! ${a} : ${b}`);
    }
    function pAction() {
      if (over || cur !== 0) return;
      if (phase === 'start') { rollDice(); ctx.status('Kamida bitta zarni ajrating.'); return; }
      if (phase !== 'pick') return;
      if (!sel.size) { ctx.status('Kamida bitta zarni tanlang.'); return; }
      if (!keep([...sel])) { rollDice(); ctx.status(`Yana ${dice.length} zar tashlandi. Kamida bittasini ajrating.`); }
    }
    function toggle(i) { if (over || cur !== 0 || phase !== 'pick') return; sel.has(i) ? sel.delete(i) : sel.add(i); render(); }
    function aiRoll() { if (over) return; rollDice(); later(aiPick, 900); }
    function aiPick() {
      if (over) return;
      const n = dice.length, pick = new Set();
      const take = v => { const i = dice.findIndex((d, k) => d === v && !pick.has(k)); if (i >= 0) pick.add(i); };
      if (!kept.includes(1)) take(1);
      if (!kept.includes(4)) take(4);
      dice.forEach((d, i) => { if (d === 6) pick.add(i); });
      if (n <= 3) dice.forEach((d, i) => { if (d === 5) pick.add(i); });
      if (!pick.size) { let bi = 0; dice.forEach((d, i) => { if (d > dice[bi]) bi = i; }); pick.add(bi); }
      pick.forEach(i => sel.add(i)); render();
      later(() => { if (!keep([...pick])) later(aiRoll, 600); }, 700);
    }
    function render() {
      const q = evalKept(kept).q;
      head.textContent = over ? 'O\'yin tugadi' : `${Math.min(round, ROUNDS)}/${ROUNDS}-raund · ${cur === 0 ? 'Sizning navbatingiz' : 'Kompyuter'}`;
      keptEl.innerHTML = '';
      let mark1 = false, mark4 = false;
      kept.forEach(k => {
        let cls = 'die kept';
        if (k === 1 && !mark1) { mark1 = true; cls += ' q'; } else if (k === 4 && !mark4) { mark4 = true; cls += ' q'; }
        keptEl.append(U.dieEl(k, { class: cls }));
      });
      diceEl.innerHTML = '';
      dice.forEach((d, i) => diceEl.append(U.dieEl(d, { class: 'die' + (sel.has(i) ? ' sel' : '') + (anim ? ' roll' : ''), onclick: () => toggle(i) })));
      anim = false;
      const e = evalKept(kept);
      info.innerHTML = '';
      info.append(`1: ${kept.includes(1) ? '✅' : '❌'}  4: ${kept.includes(4) ? '✅' : '❌'}  ·  `, U.el('b', { style: 'color:var(--accent)', text: q ? `Ochko: ${e.s}` : 'Hali malaka yo\'q' }));
      ctl.innerHTML = '';
      if (cur === 0 && !over && (phase === 'start' || phase === 'pick')) {
        const last = phase === 'pick' && sel.size === dice.length;
        const b = U.el('button', { class: 'btn primary', onclick: pAction }, phase === 'start' ? '🎲 Tashlash' : last ? '✅ Ajratib, tugatish' : `🎲 Ajratib, ${dice.length - sel.size} tasini tashlash`);
        if (phase === 'pick' && !sel.size) b.disabled = true;
        ctl.append(b);
        if (phase === 'pick' && dice.length > 1) ctl.append(U.el('button', { class: 'btn', onclick: () => { dice.forEach((_, i) => sel.add(i)); render(); } }, 'Hammasini tanlash'));
      }
      ctl.append(U.el('button', { class: 'btn', onclick: reset }, 'Yangi o\'yin'));
      tbl.innerHTML = '';
      const hd = U.el('tr', {}, [U.el('th', { text: '' })]);
      for (let i = 1; i <= ROUNDS; i++) hd.append(U.el('th', { text: String(i) }));
      hd.append(U.el('th', { text: 'Jami' })); tbl.append(hd);
      ['Siz', 'Kompyuter'].forEach((n, p) => {
        const tr = U.el('tr', {}, [U.el('td', { text: n })]);
        for (let i = 0; i < ROUNDS; i++) tr.append(U.el('td', { text: res[p][i] != null ? String(res[p][i]) : '' }));
        tr.append(U.el('td', { style: 'font-weight:700', text: String(res[p].reduce((x, y) => x + y, 0)) }));
        tbl.append(tr);
      });
    }
    reset();
  },
});
