// Cho'chqa — Pig dice game vs computer
GAMES.register({
  n: 54, id: 'pig', name: 'Cho\'chqa', cat: 'karta', icon: '🐷', players: '1–2 kishi',
  desc: 'Zarni tashlang, ochko yig\'ing — lekin 1 chiqsa hammasi kuyadi. 100 gacha!',
  rules: 'Navbatingizda zarni xohlagancha tashlaysiz; chiqqan sonlar shu navbat ochkosiga qo\'shiladi.\n' +
    'Agar 1 chiqsa — shu navbatda yig\'ilgan ochkolar kuyadi va navbat raqibga o\'tadi.\n' +
    '"Saqlash" — navbat ochkolarini umumiy hisobga qo\'shib, navbatni beradi.\n' +
    'Birinchi bo\'lib 100 ochkoga yetgan yutadi.\n' +
    'Rejim: kompyuterga qarshi yoki ikki kishi bitta qurilmada.\n' +
    'Boshqaruv: tugmalar yoki klaviatura — Bo\'shliq (tashlash), Enter (saqlash).',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.pig{display:flex;flex-direction:column;gap:14px;align-items:center;width:100%;max-width:460px}
.pig .pl{display:flex;gap:12px;width:100%}
.pig .p{flex:1;padding:12px;border-radius:12px;background:var(--panel);text-align:center;border:2px solid transparent}
.pig .p.on{border-color:var(--accent)}
.pig .p b{font-size:30px;display:block}
.pig .bar{height:8px;border-radius:4px;background:var(--panel2);overflow:hidden;margin-top:6px}
.pig .bar i{display:block;height:100%;background:var(--accent2);transition:width .3s}
.pig .die{width:80px;height:80px;font-size:60px}
.pig .die.roll{animation:pgr .35s ease-out}
.pig .die.bad{background:#ffc9c9}
@keyframes pgr{0%{transform:rotate(-200deg) scale(.6)}}
.pig .turn{font-size:20px}
.pig .btn:disabled{opacity:.4}
` }));
    const wrap = U.el('div', { class: 'pig' });
    const mode = U.el('select', { onchange: reset }, [U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    const plEl = U.el('div', { class: 'pl' }), dieBox = U.el('div'), turnEl = U.el('div', { class: 'turn' }), ctl = U.el('div', { class: 'row' });
    wrap.append(plEl, dieBox, turnEl, ctl);
    root.append(U.el('div', { class: 'row' }, [mode, U.el('button', { class: 'btn', onclick: reset }, 'Yangi o\'yin')]), wrap);
    let score, cur, tot, over, last, ai, busy, names, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    function reset() {
      gen++;
      ai = mode.value === 'ai'; names = ai ? ['Siz', 'Kompyuter'] : ['1-o\'yinchi', '2-o\'yinchi'];
      score = [0, 0]; cur = 0; tot = 0; over = false; last = 0; busy = false;
      render(false); ctx.status(`${names[0]}: zarni tashlang.`);
    }
    function render(anim) {
      plEl.innerHTML = '';
      [0, 1].forEach(i => plEl.append(U.el('div', { class: 'p' + (cur === i && !over ? ' on' : '') }, [
        U.el('span', { text: names[i] }), U.el('b', { text: String(score[i]) }),
        U.el('div', { class: 'bar' }, [U.el('i', { style: `width:${Math.min(100, score[i])}%` })])])));
      dieBox.innerHTML = '';
      const d = U.dieEl(last || 0, { class: 'die' + (anim ? ' roll' : '') + (last === 1 ? ' bad' : '') });
      if (!last) d.textContent = '🎲';
      dieBox.append(d);
      turnEl.innerHTML = ''; turnEl.append('Navbat ochkosi: ', U.el('b', { style: 'color:var(--accent)', text: String(tot) }));
      ctl.innerHTML = '';
      const myTurn = !over && !busy && !(ai && cur === 1);
      const r = U.el('button', { class: 'btn primary', onclick: roll }, '🎲 Tashlash');
      const h = U.el('button', { class: 'btn', onclick: hold }, '💾 Saqlash');
      if (!myTurn) r.disabled = true;
      if (!myTurn || !tot) h.disabled = true;
      ctl.append(r, h);
    }
    function doRoll() {
      last = U.randInt(1, 6);
      if (last === 1) { tot = 0; render(true); return false; }
      tot += last; render(true); return true;
    }
    function roll() {
      if (over || busy || (ai && cur === 1)) return;
      if (!doRoll()) { ctx.status(`1 chiqdi! ${names[cur]} navbat ochkolarini yo'qotdi.`); busy = true; later(() => { busy = false; switchTurn(); }, 900); return; }
      if (score[cur] + tot >= 100) { hold(); return; }
      ctx.status(`${names[cur]}: ${tot} ochko yig'ildi. Yana tashlaysizmi yoki saqlaysizmi?`);
    }
    function hold() {
      if (over || !tot) return;
      score[cur] += tot; tot = 0;
      if (score[cur] >= 100) {
        over = true; render(false);
        ctx.status(ai ? (cur === 0 ? 'Siz yutdingiz! 🎉' : 'Kompyuter yutdi. Yutqazdingiz') : `${names[cur]} yutdi! 🎉`);
        return;
      }
      switchTurn();
    }
    function switchTurn() {
      cur = 1 - cur; tot = 0; last = 0; render(false);
      if (ai && cur === 1) { ctx.status('Kompyuter o\'ynayapti...'); busy = true; later(aiStep, 800); }
      else ctx.status(`${names[cur]}: zarni tashlang.`);
    }
    function aiStep() {
      if (over) return;
      const goal = score[0] >= 75 ? 30 : score[1] < score[0] - 20 ? 25 : 20;
      if (tot >= goal || score[1] + tot >= 100) {
        busy = false; ctx.status(`Kompyuter ${tot} ochkoni saqladi.`); hold();
        if (!over && cur === 0) ctx.status(`Kompyuter saqladi. ${names[0]}: zarni tashlang.`);
        return;
      }
      if (!doRoll()) { ctx.status('Kompyuterga 1 chiqdi — ochkolari kuydi!'); later(() => { busy = false; switchTurn(); ctx.status('Kompyuterga 1 chiqdi. Sizning navbatingiz.'); }, 1000); return; }
      ctx.status(`Kompyuter: navbat ochkosi ${tot}...`);
      later(aiStep, 750);
    }
    ctx.on(window, 'keydown', e => {
      if (e.key === ' ') { e.preventDefault(); roll(); }
      if (e.key === 'Enter') { e.preventDefault(); if (!busy && !(ai && cur === 1)) hold(); }
    });
    reset();
  },
});
