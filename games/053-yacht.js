// Zar beshligi — five dice, 13 categories score card (solo)
GAMES.register({
  n: 53, id: 'yacht', name: 'Zar beshligi', cat: 'karta', icon: '🎲', players: '1 kishi',
  desc: '5 ta zarni uch martagacha tashlab, 13 ta katakni iloji boricha ko\'p ochko bilan to\'ldiring.',
  rules: 'O\'yin 13 raunddan iborat. Har raundda 5 ta zarni 3 martagacha tashlash mumkin.\n' +
    'Tashlashlar orasida qoldirmoqchi zarlarni bosing (sariq ramka) — ular qayta tashlanmaydi.\n' +
    'So\'ng hisob jadvalidagi bo\'sh kataklardan birini tanlang (har katak bir marta, 0 ham yozish mumkin).\n' +
    'Kataklar: Birlar…Oltilar — shu sondagi zarlar yig\'indisi. Yuqori qism 63 va undan ko\'p bo\'lsa +35 bonus.\n' +
    'Uchlik / Kare — kamida 3 / 4 ta bir xil zar bo\'lsa, barcha zarlar yig\'indisi. Full-xaus (3+2) — 25. Kichik strit (4 ketma-ket) — 30. Katta strit (5 ketma-ket) — 40. Besh xil (5 ta bir xil) — 50. Imkoniyat — istalgan, yig\'indi.\n' +
    'Soddalashtirilgan: qo\'shimcha "besh xil" bonuslari yo\'q.\n' +
    'Boshqaruv: zarlarni bosing, "Tashlash" (yoki Bo\'shliq tugmasi), keyin jadvaldagi katakni bosing.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.yt{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:460px}
.yt .die{transition:transform .2s}
.yt .die.roll{animation:ytr .35s ease-out}
@keyframes ytr{0%{transform:rotate(-120deg) scale(.7)}100%{transform:none}}
.yt .die.blank{color:#bbb}
.yt table{border-collapse:collapse;width:100%;font-size:15px}
.yt td{padding:5px 10px;border-bottom:1px solid var(--line)}
.yt td:last-child{text-align:right;width:70px;font-weight:700}
.yt tr.open{cursor:pointer}
.yt tr.open:hover td{background:var(--panel2)}
.yt tr.open td:last-child{color:var(--muted);font-weight:400;font-style:italic}
.yt tr.sum td{color:var(--accent2);font-weight:700}
` }));
    const wrap = U.el('div', { class: 'yt' });
    const diceEl = U.el('div', { class: 'row' }), ctl = U.el('div', { class: 'row' }), tbl = U.el('table');
    wrap.append(diceEl, ctl, tbl);
    root.append(wrap);
    const sum = d => d.reduce((a, b) => a + b, 0);
    const counts = d => { const c = [0, 0, 0, 0, 0, 0, 0]; d.forEach(x => c[x]++); return c; };
    const hasRun = (d, n) => { const s = new Set(d); for (let a = 1; a + n - 1 <= 6; a++) { let ok = true; for (let k = 0; k < n; k++) if (!s.has(a + k)) ok = false; if (ok) return true; } return false; };
    const CATS = [
      ['Birlar', d => d.filter(x => x === 1).length * 1],
      ['Ikkilar', d => d.filter(x => x === 2).length * 2],
      ['Uchlar', d => d.filter(x => x === 3).length * 3],
      ['To\'rtlar', d => d.filter(x => x === 4).length * 4],
      ['Beshlar', d => d.filter(x => x === 5).length * 5],
      ['Oltilar', d => d.filter(x => x === 6).length * 6],
      ['Uchlik', d => Math.max(...counts(d)) >= 3 ? sum(d) : 0],
      ['Kare', d => Math.max(...counts(d)) >= 4 ? sum(d) : 0],
      ['Full-xaus', d => { const c = counts(d).filter(Boolean).sort(); return c.join() === '2,3' ? 25 : 0; }],
      ['Kichik strit', d => hasRun(d, 4) ? 30 : 0],
      ['Katta strit', d => hasRun(d, 5) ? 40 : 0],
      ['Besh xil', d => Math.max(...counts(d)) === 5 ? 50 : 0],
      ['Imkoniyat', d => sum(d)],
    ];
    let dice, held, rolls, scores, round, over, rolledAnim;
    function reset() {
      dice = [0, 0, 0, 0, 0]; held = [false, false, false, false, false]; rolls = 0;
      scores = Array(13).fill(null); round = 1; over = false; rolledAnim = false;
      render(); ctx.status('1-raund: zarlarni tashlang.');
    }
    function roll() {
      if (over || rolls >= 3) return;
      for (let i = 0; i < 5; i++) if (!held[i] || rolls === 0) dice[i] = U.randInt(1, 6);
      if (rolls === 0) held = [false, false, false, false, false];
      rolls++; rolledAnim = true; render();
      ctx.status(rolls < 3 ? `${round}-raund: ${3 - rolls} ta tashlash qoldi. Zarlarni ushlang yoki katak tanlang.` : `${round}-raund: katakni tanlang.`);
    }
    function upper() { return scores.slice(0, 6).reduce((a, b) => a + (b || 0), 0); }
    function total() { const u = upper(); return u + (u >= 63 ? 35 : 0) + scores.slice(6).reduce((a, b) => a + (b || 0), 0); }
    function pick(i) {
      if (over || rolls === 0 || scores[i] != null) return;
      scores[i] = CATS[i][1](dice);
      round++; rolls = 0; held = [false, false, false, false, false]; dice = [0, 0, 0, 0, 0];
      if (scores.every(s => s != null)) {
        over = true; const t = total(); const b = U.best('yacht', t, true);
        render(); ctx.status(`O'yin tugadi! Jami: ${t} ochko. Rekord: ${b} 🎉`); return;
      }
      render(); ctx.status(`${round}-raund: zarlarni tashlang.`);
    }
    function render() {
      diceEl.innerHTML = '';
      dice.forEach((d, i) => {
        const e = U.dieEl(d || 0, { class: 'die' + (held[i] ? ' held' : '') + (rolledAnim && !held[i] && d ? ' roll' : '') + (d ? '' : ' blank'), onclick: () => { if (rolls > 0 && rolls < 3 && !over) { held[i] = !held[i]; render(); } } });
        if (!d) e.textContent = '·';
        diceEl.append(e);
      });
      rolledAnim = false;
      ctl.innerHTML = '';
      const rb = U.el('button', { class: 'btn primary', onclick: roll }, over ? 'O\'yin tugadi' : `🎲 Tashlash (${3 - rolls})`);
      if (over || rolls >= 3) rb.disabled = true;
      ctl.append(rb, U.el('button', { class: 'btn', onclick: reset }, 'Yangi o\'yin'));
      tbl.innerHTML = '';
      CATS.forEach(([name, f], i) => {
        if (i === 6) {
          const u = upper();
          tbl.append(U.el('tr', { class: 'sum' }, [U.el('td', { text: `Bonus (63+ → 35) · yuqori: ${u}` }), U.el('td', { text: u >= 63 ? '35' : '0' })]));
        }
        const open = scores[i] == null;
        const tr = U.el('tr', { class: open && rolls > 0 && !over ? 'open' : '', onclick: () => pick(i) }, [
          U.el('td', { text: name }),
          U.el('td', { text: open ? (rolls > 0 ? String(f(dice)) : '') : String(scores[i]) })]);
        tbl.append(tr);
      });
      tbl.append(U.el('tr', { class: 'sum' }, [U.el('td', { text: `Jami (rekord: ${U.best('yacht') ?? '—'})` }), U.el('td', { text: String(total()) })]));
    }
    ctx.on(window, 'keydown', e => { if (e.key === ' ') { e.preventDefault(); roll(); } });
    reset();
  },
});
