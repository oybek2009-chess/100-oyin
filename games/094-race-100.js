GAMES.register({
  n: 94,
  id: 'race-100',
  name: '100 ga poyga',
  cat: 'aql',
  icon: '💯',
  players: '1–2 kishi',
  desc: "Navbatma-navbat 1 dan 10 gacha son qo'shing — 100 ga birinchi yetgan yutadi.",
  rules: "Hisob 0 dan boshlanadi. O'yinchilar navbatma-navbat umumiy hisobga 1 dan 10 gacha son qo'shadi.\nHisobni aynan 100 ga yetkazgan o'yinchi yutadi (100 dan oshirib bo'lmaydi).\nRejimlar: kompyuterga qarshi (Oson / O'rta / Qiyin) yoki ikki kishi bitta qurilmada.\nQiyin darajada kompyuter mukammal strategiyani biladi — uni yengish uchun siz ham sirni topishingiz kerak!\nKim birinchi yurishi har o'yinda almashadi. Klaviatura: 1–9 va 0 (=10).",
  start(root, ctx) {
    let mode = 'ai', diff = 'hard', total, turn, over, firstP = 0, hist, wins = 0, gid = 0;
    const modeSel = U.el('select', { onchange: e => { mode = e.target.value; diffSel.style.display = mode === 'ai' ? '' : 'none'; reset(); } }, [
      U.el('option', { value: 'ai', text: 'Kompyuterga qarshi' }), U.el('option', { value: 'pvp', text: 'Ikki kishi' })]);
    const diffSel = U.el('select', { onchange: e => { diff = e.target.value; reset(); } }, [
      U.el('option', { value: 'easy', text: 'Oson' }), U.el('option', { value: 'mid', text: "O'rta" }), U.el('option', { value: 'hard', text: 'Qiyin', selected: true })]);
    const big = U.el('div', { style: 'font-size:72px;font-weight:800;line-height:1;color:#ffb547' });
    const track = U.el('div', { style: 'position:relative;width:100%;max-width:520px;height:16px;background:#22273f;border-radius:9px;overflow:hidden' });
    const fill = U.el('div', { style: 'height:100%;width:0;background:linear-gradient(90deg,#5ad1a6,#ffb547);transition:width .35s' }); track.append(fill);
    const turnEl = U.el('div', { style: 'font-size:18px;min-height:26px' });
    const pad = U.el('div', { style: 'display:grid;grid-template-columns:repeat(5,64px);gap:8px' });
    const histEl = U.el('div', { class: 'row', style: 'max-width:540px;font-size:14px' });
    const newB = U.el('button', { class: 'btn primary', text: "Yangi o'yin", onclick: e => { e.currentTarget.blur(); reset(); } });
    root.append(U.el('div', { class: 'row' }, [modeSel, diffSel]), big, track, turnEl, pad, histEl, newB);
    const btns = [];
    for (let k = 1; k <= 10; k++) {
      const b = U.el('button', { class: 'btn', style: 'height:54px;justify-content:center;font-size:20px', text: '+' + k, onclick: e => { e.currentTarget.blur(); human(k); } });
      btns.push(b); pad.append(b);
    }
    ctx.on(window, 'keydown', e => { if (/^[0-9]$/.test(e.key)) human(e.key === '0' ? 10 : +e.key); });
    const name = p => mode === 'ai' ? (p === 0 ? 'Siz' : 'Kompyuter') : `${p + 1}-o'yinchi`;
    function reset() { gid++; total = 0; over = false; hist = []; turn = firstP; firstP = 1 - firstP; draw(); maybeAI(); }
    function draw() {
      big.textContent = total;
      fill.style.width = total + '%';
      btns.forEach((b, i) => { const dis = over || total + i + 1 > 100 || (mode === 'ai' && turn === 1); b.disabled = dis; b.style.opacity = dis ? '0.35' : ''; });
      histEl.innerHTML = '';
      hist.forEach(h => histEl.append(U.el('span', { style: `padding:2px 8px;border-radius:8px;background:#22273f;color:${h.p === 0 ? '#ffb547' : '#5ad1a6'}`, text: `+${h.k}→${h.t}` })));
      if (over) return;
      turnEl.innerHTML = '';
      turnEl.append('Navbat: ', U.el('b', { style: `color:${turn === 0 ? '#ffb547' : '#5ad1a6'}`, text: name(turn) }));
      ctx.status(mode === 'ai' && turn === 1 ? "Kompyuter o'ylayapti…" : `${name(turn)}: 1 dan 10 gacha qo'shing`);
    }
    function add(k) {
      total += k; hist.push({ p: turn, k, t: total });
      if (total === 100) {
        over = true; draw();
        turnEl.innerHTML = '';
        if (mode === 'ai') {
          if (turn === 0) { wins++; U.best('race-100-' + diff, wins); ctx.status(`Siz yutdingiz! 🎉 (${diff === 'hard' ? 'Qiyin' : diff === 'mid' ? "O'rta" : 'Oson'} darajada g'alabalar: ${wins})`); }
          else { wins = 0; ctx.status('Yutqazdingiz. Kompyuter 100 ga yetdi.'); }
        } else ctx.status(`${name(turn)} yutdi! 🎉`);
        return;
      }
      turn = 1 - turn; draw(); maybeAI();
    }
    function human(k) {
      if (over || total + k > 100 || (mode === 'ai' && turn === 1)) return;
      add(k);
    }
    function aiPick() {
      const need = 100 - total;
      if (need <= 10) return need;
      const opt = (100 - total) % 11; // move to land on 100-11m
      const optimal = opt >= 1 && opt <= 10 ? opt : null;
      const p = diff === 'hard' ? 1 : diff === 'mid' ? 0.5 : 0.1;
      if (optimal && Math.random() < p) return optimal;
      if (diff === 'hard' && !optimal) return 1; // losing position: stall with small steps, hope for a mistake
      return U.randInt(1, 10);
    }
    function maybeAI() {
      if (over || mode !== 'ai' || turn !== 1) return;
      const g = gid; ctx.after(() => { if (g === gid && !over && turn === 1) add(aiPick()); }, 650);
    }
    diffSel.addEventListener('change', () => { wins = 0; });
    reset();
  },
});
