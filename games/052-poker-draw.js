// Video poker — Jacks or Better, 5-card draw, points only
GAMES.register({
  n: 52, id: 'poker-draw', name: 'Video poker', cat: 'karta', icon: '🂮', players: '1 kishi',
  desc: '5 karta oling, keraklilarini qoldiring va eng kuchli poker kombinatsiyasini yig\'ing.',
  rules: 'Boshida 100 ochko (faqat o\'yin ochkosi, pul emas). Har qo\'l uchun 1–5 ochko tiking.\n' +
    '"Tarqatish" — 5 karta beriladi. Qoldirmoqchi bo\'lgan kartalarni bosing ("USHLAB" belgisi chiqadi).\n' +
    '"Almashtirish" — qolganlari yangi kartalarga almashtiriladi va natija hisoblanadi.\n' +
    'To\'lov jadvali (tikish × koeffitsient): Royal flesh 250 (5 tikishda 800), Strit-flesh 50, Kare 25, Full-xaus 9, Flesh 6, Strit 4, Uchlik 3, Ikki juft 2, J yoki undan katta juft 1.\n' +
    'Ochko tugasa — o\'yin tugaydi. Eng ko\'p ochko rekord sifatida saqlanadi.\n' +
    'Boshqaruv: sichqoncha/teginish yoki klaviatura 1–5 (ushlash), Enter (tarqatish/almashtirish).',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.vp{--cw:min(76px,calc((100vw - 60px)/5));display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:520px}
.vp .pcard{width:var(--cw);height:calc(var(--cw)*1.4375);font-size:calc(var(--cw)*.26);padding:calc(var(--cw)*.05) calc(var(--cw)*.08);transition:transform .15s}
.vp .pcard span:nth-child(2){font-size:calc(var(--cw)*.42)!important}
.vp .slotc{display:flex;flex-direction:column;align-items:center;gap:4px}
.vp .hold{font-size:12px;font-weight:700;color:var(--accent);height:16px}
.vp .pcard.held{transform:translateY(-6px);box-shadow:0 0 0 3px var(--accent)}
.vp .pcard.deal{animation:vpd .3s ease-out}
@keyframes vpd{from{transform:rotateY(90deg)}}
.vp table{border-collapse:collapse;font-size:13px;width:100%;max-width:420px}
.vp td{padding:2px 8px;border-bottom:1px solid var(--line)}
.vp td:not(:first-child){text-align:right}
.vp td.cur{color:var(--accent);font-weight:700}
.vp tr.win td{background:rgba(90,209,166,.2)}
.vp .btn:disabled{opacity:.4}
` }));
    const PAY = [['Royal flesh', 250], ['Strit-flesh', 50], ['Kare', 25], ['Full-xaus', 9], ['Flesh', 6], ['Strit', 4], ['Uchlik', 3], ['Ikki juft', 2], ['J+ juft', 1]];
    const wrap = U.el('div', { class: 'vp' });
    const tbl = U.el('table'), cardsEl = U.el('div', { class: 'row' }), info = U.el('div'), ctl = U.el('div', { class: 'row' });
    wrap.append(tbl, cardsEl, info, ctl);
    root.append(wrap);
    let credits = 100, bet = 1, hand = [], held = [], deck, phase = 'bet', lastWin = -1, anim = [];

    function evaluate(h) {
      const cnt = {}; h.forEach(c => cnt[c.rank] = (cnt[c.rank] || 0) + 1);
      const groups = Object.values(cnt).sort((a, b) => b - a);
      const flush = h.every(c => c.suit === h[0].suit);
      const rs = Object.keys(cnt).map(Number).sort((a, b) => a - b);
      const royal = rs.join() === '1,10,11,12,13';
      const straight = rs.length === 5 && (rs[4] - rs[0] === 4 || royal);
      if (flush && royal) return 0;
      if (flush && straight) return 1;
      if (groups[0] === 4) return 2;
      if (groups[0] === 3 && groups[1] === 2) return 3;
      if (flush) return 4;
      if (straight) return 5;
      if (groups[0] === 3) return 6;
      if (groups[0] === 2 && groups[1] === 2) return 7;
      if (groups[0] === 2) { const r = +Object.keys(cnt).find(k => cnt[k] === 2); if (r === 1 || r >= 11) return 8; }
      return -1;
    }
    const payOf = (i, b) => i === 0 && b === 5 ? 800 * 5 : PAY[i][1] * b;
    function renderTable() {
      tbl.innerHTML = '';
      PAY.forEach((p, i) => {
        const tr = U.el('tr', { class: i === lastWin ? 'win' : '' }, [U.el('td', { text: p[0] })]);
        for (let b = 1; b <= 5; b++) tr.append(U.el('td', { class: b === bet ? 'cur' : '', text: String(payOf(i, b)) }));
        tbl.append(tr);
      });
    }
    function render() {
      renderTable();
      cardsEl.innerHTML = '';
      for (let i = 0; i < 5; i++) {
        const c = hand[i];
        const e = c ? U.cardEl(c, true, { onclick: () => toggle(i) }) : U.cardEl(null, false);
        if (held[i]) e.classList.add('held');
        if (anim.includes(i)) e.classList.add('deal');
        cardsEl.append(U.el('div', { class: 'slotc' }, [e, U.el('div', { class: 'hold', text: held[i] ? 'USHLAB' : '' })]));
      }
      anim = [];
      info.innerHTML = '';
      info.append('🪙 Ochko: ', U.el('b', { text: String(credits) }), `  ·  Tikish: ${bet}  ·  Rekord: ${U.best('poker-draw') ?? 100}`);
      ctl.innerHTML = '';
      if (phase === 'bet') {
        if (credits < 1) { ctl.append(U.el('button', { class: 'btn primary', onclick: () => { credits = 100; hand = []; lastWin = -1; ctx.status('Yangi o\'yin: 100 ochko.'); render(); } }, 'Qaytadan (100 ochko)')); return; }
        const m = U.el('button', { class: 'btn', onclick: () => { bet = Math.max(1, bet - 1); render(); } }, '−');
        const p = U.el('button', { class: 'btn', onclick: () => { bet = Math.min(5, credits, bet + 1); render(); } }, '+');
        ctl.append(m, U.el('span', { text: `Tikish ${bet}` }), p,
          U.el('button', { class: 'btn', onclick: () => { bet = Math.min(5, credits); render(); } }, 'Maks'),
          U.el('button', { class: 'btn primary', onclick: deal }, 'Tarqatish ▶'));
      } else ctl.append(U.el('button', { class: 'btn primary', onclick: draw }, 'Almashtirish ▶'));
    }
    function toggle(i) { if (phase !== 'draw') return; held[i] = !held[i]; render(); }
    function deal() {
      if (phase !== 'bet' || credits < 1) return;
      if (bet > credits) bet = credits;
      credits -= bet; deck = U.shuffle(U.deck());
      hand = deck.splice(0, 5); held = [false, false, false, false, false]; anim = [0, 1, 2, 3, 4];
      phase = 'draw'; lastWin = -1;
      const e = evaluate(hand);
      ctx.status(e >= 0 ? `Sizda: ${PAY[e][0]}. Ushlab qoladigan kartalarni tanlang.` : 'Ushlab qoladigan kartalarni tanlang, so\'ng "Almashtirish".');
      render();
    }
    function draw() {
      if (phase !== 'draw') return;
      anim = [];
      for (let i = 0; i < 5; i++) if (!held[i]) { hand[i] = deck.pop(); anim.push(i); }
      held = [false, false, false, false, false];
      const e = evaluate(hand); lastWin = e; phase = 'bet';
      if (e >= 0) { const w = payOf(e, bet); credits += w; ctx.status(`${PAY[e][0]}! 🎉 +${w} ochko`); }
      else ctx.status('Kombinatsiya yo\'q. Yana urinib ko\'ring.');
      U.best('poker-draw', credits, true);
      if (credits < 1) ctx.status('Ochkolar tugadi — o\'yin tugadi. "Qaytadan" ni bosing.');
      if (bet > credits) bet = Math.max(1, credits);
      render();
    }
    ctx.on(window, 'keydown', e => {
      if (e.key >= '1' && e.key <= '5' && phase === 'draw') toggle(+e.key - 1);
      if (e.key === 'Enter') { e.preventDefault(); phase === 'bet' ? deal() : draw(); }
    });
    ctx.status('Tikishni tanlang va "Tarqatish" ni bosing.');
    render();
  },
});
