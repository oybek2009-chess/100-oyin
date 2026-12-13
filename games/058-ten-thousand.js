// O'n ming — Farkle-style dice game to 10000 vs computer
GAMES.register({
  n: 58, id: 'ten-thousand', name: 'O\'n ming', cat: 'karta', icon: '🎰', players: '1 kishi',
  desc: '6 ta zar bilan ochko yig\'ing, tavakkal qiling va birinchi bo\'lib 10 000 ga yeting.',
  rules: 'Navbatingizda 6 ta zarni tashlaysiz va ochko beradigan zarlarning kamida bittasini ajratasiz.\n' +
    'Ochkolar: har bir 1 — 100, har bir 5 — 50. Uchta bir xil: 1 lar — 1000, boshqalari — son × 100 (masalan, uchta 4 — 400).\n' +
    'To\'rtta bir xil — uchlik ochkosining 2 barobari, beshta — 4 barobari, oltita — 8 barobari.\n' +
    '1-2-3-4-5-6 (strit) — 1500. Uchta juft (6 zar bilan) — 750.\n' +
    'Ajratgandan keyin qolgan zarlarni qayta tashlashingiz yoki ochkolarni saqlashingiz mumkin. Hamma 6 zar ochko bersa — 6 tasini yana tashlaysiz.\n' +
    'Tashlashda bironta ham ochkoli zar chiqmasa — "Kuydi!": shu navbat ochkolari yo\'qoladi.\n' +
    'Birinchi bo\'lib 10 000 ochkoga yetgan yutadi (soddalashtirilgan: oxirgi qo\'shimcha navbat yo\'q).\n' +
    'Boshqaruv: zarlarni bosib tanlang, keyin "Ajratib, tashlash" yoki "Ajratib, saqlash".',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.tt{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:500px}
.tt .pl{display:flex;gap:12px;width:100%}
.tt .p{flex:1;padding:10px;border-radius:12px;background:var(--panel);text-align:center;border:2px solid transparent}
.tt .p.on{border-color:var(--accent)}
.tt .p b{font-size:26px;display:block}
.tt .bar{height:6px;border-radius:3px;background:var(--panel2);overflow:hidden;margin-top:4px}
.tt .bar i{display:block;height:100%;background:var(--accent2);transition:width .3s}
.tt .die.sel{outline:3px solid var(--accent);transform:translateY(-6px)}
.tt .die.roll{animation:ttr .35s ease-out}
.tt .die.kept{width:38px;height:38px;font-size:28px;border-radius:8px;opacity:.85;cursor:default}
@keyframes ttr{0%{transform:rotate(-160deg) scale(.6)}}
.tt .btn:disabled{opacity:.4}
.tt .sm{font-size:14px;color:var(--muted)}
` }));
    const wrap = U.el('div', { class: 'tt' });
    const plEl = U.el('div', { class: 'pl' }), keptEl = U.el('div', { class: 'row', style: 'min-height:40px' });
    const diceEl = U.el('div', { class: 'row', style: 'min-height:62px' }), infoEl = U.el('div'), ctl = U.el('div', { class: 'row' });
    wrap.append(plEl, keptEl, diceEl, infoEl, ctl);
    root.append(U.el('div', { class: 'row' }, [U.el('button', { class: 'btn', onclick: reset }, 'Yangi o\'yin')]), wrap);
    const GOAL = 10000;
    function scoreSet(d) {
      if (!d.length) return 0;
      const c = [0, 0, 0, 0, 0, 0, 0]; d.forEach(x => c[x]++);
      if (d.length === 6 && c.slice(1).every(x => x === 1)) return 1500;
      if (d.length === 6 && c.slice(1).filter(x => x === 2).length === 3) return 750;
      let s = 0;
      for (let f = 1; f <= 6; f++) {
        const n = c[f];
        if (n >= 3) s += (f === 1 ? 1000 : f * 100) * Math.pow(2, n - 3);
        else if (f === 1) s += 100 * n;
        else if (f === 5) s += 50 * n;
        else if (n > 0) return 0;
      }
      return s;
    }
    function bestSubset(d, preferKeep) {
      let best = { s: 0, idx: [], v: -1 };
      for (let m = 1; m < (1 << d.length); m++) {
        const idx = []; for (let i = 0; i < d.length; i++) if (m & (1 << i)) idx.push(i);
        const s = scoreSet(idx.map(i => d[i]));
        if (!s) continue;
        const rest = d.length - idx.length;
        const v = s + (preferKeep && rest ? rest * 45 : 0);
        if (v > best.v) best = { s, idx, v };
      }
      return best;
    }
    let score, cur, turnPts, dice, kept, sel, phase, over, anim, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    const NAMES = ['Siz', 'Kompyuter'];
    function reset() { gen++; score = [0, 0]; cur = 0; over = false; newTurn(); }
    function newTurn() {
      turnPts = 0; dice = []; kept = []; sel = new Set(); phase = 'start';
      render();
      if (cur === 1) { ctx.status('Kompyuter o\'ynayapti...'); later(aiRoll, 800); }
      else ctx.status('Sizning navbatingiz: zarlarni tashlang.');
    }
    function rollDice() {
      const n = dice.length && phase !== 'start' ? dice.length : 6;
      dice = Array.from({ length: n }, () => U.randInt(1, 6)); sel = new Set(); anim = true; phase = 'pick';
      if (!bestSubset(dice).s) {
        phase = 'farkle'; render();
        ctx.status(`${NAMES[cur]}: kuydi! 💥 ${turnPts} ochko yo'qoldi.`);
        later(() => { cur = 1 - cur; newTurn(); }, 1600);
        return false;
      }
      render(); return true;
    }
    const selVals = () => [...sel].map(i => dice[i]);
    function setAside(idx) {
      const pts = scoreSet(idx.map(i => dice[i]));
      turnPts += pts;
      kept.push(...idx.map(i => dice[i]));
      dice = dice.filter((_, i) => !idx.includes(i));
      if (!dice.length) { kept = []; dice = [0, 0, 0, 0, 0, 0]; } // hot dice: all six again
      sel = new Set();
      return pts;
    }
    function bank() {
      score[cur] += turnPts;
      if (score[cur] >= GOAL) {
        over = true; phase = 'over'; render();
        if (cur === 0) { U.best('ten-thousand', 1, true); ctx.status(`Siz yutdingiz! 🎉 ${score[0]} : ${score[1]}`); }
        else ctx.status(`Kompyuter yutdi. Yutqazdingiz. ${score[0]} : ${score[1]}`);
        return;
      }
      ctx.status(`${NAMES[cur]} ${turnPts} ochkoni saqladi.`);
      cur = 1 - cur;
      later(newTurn, cur === 1 ? 600 : 900);
      phase = 'wait'; render();
    }
    // player actions
    function pRoll() {
      if (over || cur !== 0) return;
      if (phase === 'start') { rollDice() && ctx.status('Ochkoli zarlarni tanlang.'); return; }
      if (phase !== 'pick') return;
      const s = scoreSet(selVals());
      if (!s) { ctx.status('Tanlangan zarlarning hammasi ochko berishi kerak.'); return; }
      const hot = sel.size === dice.length;
      setAside([...sel]);
      phase = 'reroll';
      if (rollDice()) ctx.status((hot ? 'Hamma zar ochkoli — 6 tasi yana! ' : '') + `Navbat ochkosi: ${turnPts}. Ochkoli zarlarni tanlang.`);
    }
    function pBank() {
      if (over || cur !== 0 || phase !== 'pick') return;
      const s = scoreSet(selVals());
      if (!s) { ctx.status('Avval ochkoli zarlarni tanlang.'); return; }
      setAside([...sel]); bank();
    }
    function toggle(i) {
      if (over || cur !== 0 || phase !== 'pick') return;
      sel.has(i) ? sel.delete(i) : sel.add(i);
      render();
      const s = scoreSet(selVals());
      ctx.status(sel.size ? (s ? `Tanlov: +${s} (navbat jami: ${turnPts + s})` : 'Bu tanlov ochko bermaydi — har bir zar ochkoli bo\'lishi kerak.') : 'Ochkoli zarlarni tanlang.');
    }
    // AI
    function aiRoll() { if (over) return; if (rollDice()) { ctx.status('Kompyuter tanlayapti...'); later(aiPick, 900); } }
    function aiPick() {
      if (over) return;
      const b = bestSubset(dice, true);
      b.idx.forEach(i => sel.add(i)); render();
      later(() => {
        const pts = setAside(b.idx);
        const left = dice.length, T = turnPts;
        const hot = dice.every(x => x === 0);
        const stop = !hot && (score[1] + T >= GOAL || T >= 1000 || (T >= 300 && left <= 2) || (T >= 450 && left <= 3) || (score[1] + T >= GOAL - 100));
        render();
        if (stop) { bank(); return; }
        ctx.status(`Kompyuter +${pts} ajratdi (navbat: ${T}) va yana tashlaydi...`);
        phase = 'reroll';
        later(aiRoll, 800);
      }, 700);
    }
    function render() {
      plEl.innerHTML = '';
      [0, 1].forEach(i => plEl.append(U.el('div', { class: 'p' + (cur === i && !over ? ' on' : '') }, [
        U.el('span', { text: NAMES[i] }), U.el('b', { text: String(score[i]) }),
        U.el('div', { class: 'bar' }, [U.el('i', { style: `width:${Math.min(100, score[i] / GOAL * 100)}%` })])])));
      keptEl.innerHTML = '';
      if (kept.length) { keptEl.append(U.el('span', { class: 'sm', text: 'Ajratilgan:' })); kept.forEach(k => keptEl.append(U.dieEl(k, { class: 'die kept' }))); }
      diceEl.innerHTML = '';
      dice.forEach((d, i) => {
        const e = U.dieEl(d, { class: 'die' + (sel.has(i) ? ' sel' : '') + (anim ? ' roll' : ''), onclick: () => toggle(i) });
        if (!d) { e.textContent = '🎲'; e.style.background = 'var(--panel2)'; }
        diceEl.append(e);
      });
      anim = false;
      infoEl.innerHTML = '';
      infoEl.append('Navbat ochkosi: ', U.el('b', { style: 'color:var(--accent)', text: String(turnPts) }));
      ctl.innerHTML = '';
      if (cur !== 0 || over) return;
      if (phase === 'start') ctl.append(U.el('button', { class: 'btn primary', onclick: pRoll }, '🎲 Tashlash'));
      else if (phase === 'pick') {
        const ok = scoreSet(selVals()) > 0;
        const r = U.el('button', { class: 'btn primary', onclick: pRoll }, sel.size === dice.length ? '🎲 Ajratib, 6 tasini tashlash' : `🎲 Ajratib, ${dice.length - sel.size} tasini tashlash`);
        const b = U.el('button', { class: 'btn', onclick: pBank }, '💾 Ajratib, saqlash');
        if (!ok) { r.disabled = true; b.disabled = true; }
        ctl.append(r, b);
      }
    }
    reset();
  },
});
