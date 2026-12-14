// Video poker — Jacks or Better, 5-card draw, points only
GAMES.register({
  n: 52, id: 'poker-draw', name: 'Video poker', cat: 'karta', icon: 'gi:poker-hand', players: '1 kishi',
  desc: '5 karta oling, keraklilarini qoldiring va eng kuchli poker kombinatsiyasini yig\'ing.',
  cover: (() => {
    const P = 'poker-draw-';
    const card = (x, y, r, s, red, held) => `<g fill="${red ? '#d42a3c' : '#1a1d29'}" font-family="Arial" font-weight="800"><rect x="${x}" y="${y}" width="50" height="70" rx="6" fill="url(#${P}w)" ${held ? `stroke="#ffd27a" stroke-width="3" filter="url(#${P}g)"` : `filter="url(#${P}s)"`}/><text x="${x + 5}" y="${y + 15}" font-size="13">${r}</text><text x="${x + 25}" y="${y + 49}" font-size="26" text-anchor="middle">${s}</text>${held ? `<rect x="${x + 5}" y="${y + 74}" width="40" height="10" rx="5" fill="#ffd27a"/>` : ''}</g>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${P}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a0f4a"/><stop offset="1" stop-color="#0a0a22"/></linearGradient><linearGradient id="${P}sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#13207a"/><stop offset="1" stop-color="#0a1040"/></linearGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e2e5ef"/></linearGradient><filter id="${P}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy="3" stdDeviation="2" flood-opacity=".55"/></filter><filter id="${P}g" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow stdDeviation="4" flood-color="#ffd27a" flood-opacity=".8"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += `<rect x="10" y="10" width="300" height="180" rx="16" fill="url(#${P}sc)" stroke="#ff6bd6" stroke-opacity=".7" stroke-width="2"/><rect x="14" y="14" width="292" height="172" rx="13" fill="none" stroke="#6ea8ff" stroke-opacity=".35"/>`;
    s += `<g fill="#ffd27a" opacity=".9">${[0, 1, 2, 3].map(i => `<rect x="30" y="${24 + i * 11}" width="${120 - i * 22}" height="6" rx="3" opacity="${1 - i * .2}"/><rect x="230" y="${24 + i * 11}" width="${60 - i * 10}" height="6" rx="3" opacity="${1 - i * .2}"/>`).join('')}</g>`;
    [['10', '♠'], ['J', '♠'], ['Q', '♠'], ['K', '♠'], ['A', '♠']].forEach(([r, su], i) => { s += card(28 + i * 54, 76, r, su, 0, i !== 0); });
    return s + `</svg>`;
  })(),
  rules: 'Boshida 100 ochko (faqat o\'yin ochkosi, pul emas). Har qo\'l uchun 1–5 ochko tiking.\n' +
    '«Tarqatish» — 5 karta beriladi. Qoldirmoqchi bo\'lgan kartalarni bosing («USHLAB» belgisi chiqadi).\n' +
    '«Almashtirish» — qolganlari yangi kartalarga almashtiriladi va natija hisoblanadi.\n' +
    'To\'lov jadvali (tikish × koeffitsient): Royal flesh 250 (5 tikishda 800), Strit-flesh 50, Kare 25, Full-xaus 9, Flesh 6, Strit 4, Uchlik 3, Ikki juft 2, J yoki undan katta juft 1.\n' +
    'Jadvalda joriy tikish ustuni va qo\'lingizdagi kombinatsiya yoritiladi.\n' +
    'Ochko tugasa — o\'yin tugaydi. Eng ko\'p ochko rekord sifatida saqlanadi.\n' +
    'Boshqaruv: sichqoncha/teginish yoki klaviatura 1–5 (ushlash), Enter (tarqatish/almashtirish).',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.vp{--cw:min(84px,15.2vw);display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:560px;box-sizing:border-box;padding:14px min(16px,3vw) 16px;border-radius:22px;background:linear-gradient(180deg,#1a1f6e,#0c103e);border:2px solid rgba(255,107,214,.55);box-shadow:0 0 0 4px rgba(110,168,255,.12),0 0 30px rgba(255,107,214,.2),inset 0 2px 20px rgba(0,0,0,.4)}
.vp table{border-collapse:separate;border-spacing:0;font-size:13px;width:100%;border-radius:12px;overflow:hidden;background:rgba(0,0,0,.25);font-variant-numeric:tabular-nums}
.vp td{padding:3px 8px;color:#ffd27a;font-weight:700}
.vp td:first-child{color:#ffe9b0;text-transform:uppercase;font-size:11px;letter-spacing:.04em;white-space:nowrap}
.vp td:not(:first-child){text-align:right}
.vp td.cur{background:rgba(255,107,107,.28);color:#fff}
.vp tr.now td{background:rgba(110,168,255,.22)}
.vp tr.win td{background:linear-gradient(90deg,rgba(90,209,166,.55),rgba(90,209,166,.3));color:#fff;animation:pulse .8s ease-in-out 4}
.vp .cards{display:flex;gap:min(10px,1.6vw);justify-content:center}
.vp .slotc{display:flex;flex-direction:column;align-items:center;gap:6px}
.vp .hold{font-size:11px;font-weight:900;letter-spacing:.08em;height:18px;line-height:18px;padding:0 8px;border-radius:999px;color:transparent}
.vp .hold.on{background:#ffd27a;color:#2a1400}
.vp .pcard.held{transform:translateY(-6px);box-shadow:0 0 0 3px #ffd27a,0 0 18px rgba(255,210,122,.6)}
.vp .pcard.flipin{animation:vpd .35s var(--ease) both}
.vp .pcard.wc{box-shadow:0 0 0 3px var(--accent2),0 0 18px rgba(90,209,166,.7)}
@keyframes vpd{from{transform:rotateY(90deg)}}
.vp .res{min-height:30px;font-weight:900;font-size:20px;letter-spacing:.04em;color:#fff;text-shadow:0 0 12px rgba(255,107,214,.8)}
.vp .res.pop{animation:pop .35s var(--ease) both}
.vp-ctl{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center}
@media (max-width:640px){.vp-sb{gap:6px}.vp-sb .score{min-width:70px;padding:6px 8px}.vp-sb .score b{font-size:20px}.vp table{font-size:11px}.vp td{padding:2px 4px}.vp td:first-child{font-size:9px;letter-spacing:0}}
` }));
    const PAY = [['Royal flesh', 250], ['Strit-flesh', 50], ['Kare', 25], ['Full-xaus', 9], ['Flesh', 6], ['Strit', 4], ['Uchlik', 3], ['Ikki juft', 2], ['J+ juft', 1]];
    let credits = 100, bet = 1, hand = [], held = [], deck, phase = 'bet', lastWin = -1, anim = [], winIdx = [];
    let hands = 0, wins = 0, bestHand = -1, peak = 100;
    const resetAll = () => { credits = 100; hand = []; lastWin = -1; winIdx = []; res.textContent = ''; hands = 0; wins = 0; bestHand = -1; peak = 100; bet = 1; betSeg.value = 1; ctx.sound('click'); ctx.status('Yangi o\'yin: 100 ochko. Tikishni tanlang.'); render(); };
    const betSeg = U.seg([[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']], 1, v => { if (phase !== 'bet') { betSeg.value = bet; return; } bet = Math.min(v, Math.max(1, credits)); betSeg.value = bet; ctx.sound('coin'); render(); });
    const sb = U.scoreboard(); sb.classList.add('vp-sb');
    const wrap = U.el('div', { class: 'vp' });
    const tbl = U.el('table'), cardsEl = U.el('div', { class: 'cards' }), res = U.el('div', { class: 'res' }), ctl = U.el('div', { class: 'vp-ctl' });
    wrap.append(tbl, res, cardsEl);
    root.append(U.el('div', { class: 'toolbar' }, [U.el('span', { class: 'muted', style: 'font-size:13px;font-weight:600' }, 'Tikish:'), betSeg,
      U.el('button', { class: 'btn sm', onclick: () => { if (phase === 'bet') { bet = Math.max(1, Math.min(5, credits)); betSeg.value = bet; ctx.sound('coin'); render(); } } }, 'Maks'),
      U.el('button', { class: 'btn sm', onclick: () => { if (phase === 'bet') resetAll(); } }, [U.icon('lu:rotate-ccw'), ' Yangi'])]),
      sb, wrap, ctl, U.el('div', { class: 'hint-text' }, '1–5 — ushlash · Enter — tarqatish / almashtirish'));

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
    // indices of cards that form the combination (for highlighting)
    function comboCards(h, e) {
      if (e < 0) return [];
      if (e <= 1 || e === 3 || e === 4 || e === 5) return [0, 1, 2, 3, 4];
      const cnt = {}; h.forEach(c => cnt[c.rank] = (cnt[c.rank] || 0) + 1);
      return h.map((c, i) => cnt[c.rank] >= 2 && (e !== 8 || c.rank === 1 || c.rank >= 11) ? i : -1).filter(i => i >= 0);
    }
    const payOf = (i, b) => i === 0 && b === 5 ? 800 * 5 : PAY[i][1] * b;
    function renderTable() {
      tbl.innerHTML = '';
      const now = phase === 'draw' ? evaluate(hand) : -1;
      PAY.forEach((p, i) => {
        const tr = U.el('tr', { class: i === lastWin ? 'win' : i === now ? 'now' : '' }, [U.el('td', { text: p[0] })]);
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
        if (anim.includes(i)) { e.classList.add('flipin'); e.style.animationDelay = (anim.indexOf(i) * 70) + 'ms'; }
        if (winIdx.includes(i)) e.classList.add('wc');
        cardsEl.append(U.el('div', { class: 'slotc' }, [e, U.el('div', { class: 'hold' + (held[i] ? ' on' : '') }, 'USHLAB')]));
      }
      anim = [];
      const b = U.best('poker-draw');
      sb.set([
        { label: 'Ochko', value: credits, cls: 'p1', active: true },
        { label: 'Tikish', value: bet, cls: 'p2' },
        { label: 'Yutuqli', value: hands ? wins + '/' + hands : '0' },
        { label: 'Rekord', value: Math.max(100, b == null ? 100 : b), cls: 'best' },
      ]);
      ctl.innerHTML = '';
      if (phase === 'bet') {
        if (credits < 1) { ctl.append(U.el('button', { class: 'btn primary lg', onclick: resetAll }, [U.icon('lu:rotate-ccw'), ' Qaytadan (100 ochko)'])); return; }
        ctl.append(U.el('button', { class: 'btn primary lg', onclick: deal }, [U.icon('gi:card-draw'), ` Tarqatish · ${bet}`]));
      } else ctl.append(U.el('button', { class: 'btn success lg', onclick: draw }, [U.icon('gi:card-exchange'), ` Almashtirish (${held.filter(x => !x).length})`]));
    }
    function toggle(i) { if (phase !== 'draw') return; held[i] = !held[i]; ctx.sound('click'); render(); }
    function deal() {
      if (phase !== 'bet' || credits < 1) return;
      if (bet > credits) bet = credits;
      credits -= bet; deck = U.shuffle(U.deck());
      hand = deck.splice(0, 5); held = [false, false, false, false, false]; anim = [0, 1, 2, 3, 4]; winIdx = [];
      phase = 'draw'; lastWin = -1; res.textContent = '';
      ctx.sound('flip');
      const e = evaluate(hand);
      // pre-hold the made combination to help beginners
      comboCards(hand, e).forEach(i => { if (e >= 0) held[i] = true; });
      ctx.status(e >= 0 ? `Sizda: ${PAY[e][0]} — ushlab qo'yildi. Almashtirasizmi?` : 'Ushlab qoladigan kartalarni tanlang, so\'ng «Almashtirish».');
      render();
    }
    function draw() {
      if (phase !== 'draw') return;
      anim = [];
      for (let i = 0; i < 5; i++) if (!held[i]) { hand[i] = deck.pop(); anim.push(i); }
      if (anim.length) ctx.sound('flip');
      held = [false, false, false, false, false];
      const e = evaluate(hand); lastWin = e; phase = 'bet'; winIdx = comboCards(hand, e);
      const old = U.best('poker-draw');
      hands++;
      if (e >= 0) {
        const w = payOf(e, bet); credits += w; wins++; peak = Math.max(peak, credits);
        if (bestHand < 0 || e < bestHand) bestHand = e;
        res.textContent = `${PAY[e][0]}! +${w}`; res.classList.remove('pop'); void res.offsetWidth; res.classList.add('pop');
        // the record only counts above the 100-point start
        const rec = credits > Math.max(100, old == null ? 100 : old);
        if (rec) U.best('poker-draw', credits, true);
        if (rec) ctx.toast('Yangi rekord: ' + credits + ' ochko!', 2000, 'lu:trophy');
        // only big hands (full house or better) or a new record count as a real win; smaller pays are neutral
        if (e <= 3 || rec) ctx.win(`${PAY[e][0]}! +${w} ochko${rec ? ' — yangi rekord!' : ''}`);
        else { ctx.sound('coin'); ctx.status(w > bet ? `${PAY[e][0]}! +${w} ochko (sof foyda ${w - bet}).` : `${PAY[e][0]} — tikish qaytdi (+${w}).`); }
      } else {
        res.textContent = '';
        if (credits < 1) ctx.lose(`Ochkolar tugadi. ${hands} qo'l, ${wins} ta yutuqli, eng ko'p: ${peak} ochko${bestHand >= 0 ? ', eng yaxshi qo\'l: ' + PAY[bestHand][0] : ''}. «Qaytadan» ni bosing.`);
        else { ctx.sound('error'); ctx.status(`Kombinatsiya yo'q (−${bet}). Yana tarqating!`); }
      }
      if (bet > credits) { bet = Math.max(1, credits); betSeg.value = bet; }
      render();
    }
    ctx.on(window, 'keydown', e => {
      if (e.key >= '1' && e.key <= '5' && phase === 'draw') toggle(+e.key - 1);
      if (e.key === 'Enter') { e.preventDefault(); phase === 'bet' ? deal() : draw(); }
    });
    ctx.status('Tikishni tanlang va «Tarqatish» ni bosing.');
    render();
  },
});
