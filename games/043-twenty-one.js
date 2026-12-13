// 21 ochko — blackjack against the dealer, with points (no money)
GAMES.register({
  n: 43, id: 'twenty-one', name: '21 ochko', cat: 'karta', icon: '🂱', players: '1 kishi',
  desc: 'Diler bilan bellashing: 21 ga yaqinroq to\'plang, lekin oshirib yubormang.',
  rules: 'Maqsad: kartalar yig\'indisi dilernikidan ko\'p bo\'lsin, lekin 21 dan oshmasin.\n' +
    'Qiymatlar: 2–10 — o\'z qiymati, J/Q/K — 10, A — 1 yoki 11 (qaysi biri qulay bo\'lsa).\n' +
    'Har qo\'l oldidan ochkolaringizdan tikish miqdorini tanlang (bu faqat o\'yin ochkolari, pul emas). Boshida 1000 ochko.\n' +
    '"Olish" — yana karta; "Yetarli" — to\'xtash; "Ikki baravar" — tikishni ikki baravar qilib, faqat bitta karta olish (faqat dastlabki 2 kartada).\n' +
    'Diler 17 va undan ko\'p bo\'lguncha karta oladi (yumshoq 17 da ham to\'xtaydi).\n' +
    'Yutuq: tikilgan ochko × 1; dastlabki 2 kartada 21 (blekjek) — × 1.5; teng — qaytariladi.\n' +
    'Soddalashtirilgan: bo\'lish (split) va sug\'urta yo\'q. 4 dastali "shoe", kam qolganda aralashtiriladi.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.bj{display:flex;flex-direction:column;gap:14px;align-items:center;width:100%;max-width:560px}
.bj .hand{display:flex;justify-content:center;min-height:96px;padding-left:30px}
.bj .hand .pcard{margin-left:-30px;cursor:default}
.bj .pcard.deal{animation:bjd .3s ease-out}
@keyframes bjd{from{transform:translateY(-30px) scale(.8);opacity:0}}
.bj .lbl{color:var(--muted);font-size:14px;text-align:center}
.bj .val{color:var(--accent);font-weight:700}
.bj .chips{font-size:18px}
.bj .btn.on{outline:2px solid var(--accent)}
.bj .btn:disabled{opacity:.4;cursor:default}
` }));
    const wrap = U.el('div', { class: 'bj' });
    const dLbl = U.el('div', { class: 'lbl' }), dHand = U.el('div', { class: 'hand' });
    const pLbl = U.el('div', { class: 'lbl' }), pHand = U.el('div', { class: 'hand' });
    const chipsEl = U.el('div', { class: 'chips' });
    const betRow = U.el('div', { class: 'row' }), actRow = U.el('div', { class: 'row' });
    wrap.append(dLbl, dHand, pHand, pLbl, chipsEl, betRow, actRow);
    root.append(wrap);

    let shoe = [], chips = 1000, bet = 50, player, dealer, phase = 'bet', hidden = true, curBet = 0, shown = { p: 0, d: 0 };
    const BETS = [10, 25, 50, 100, 250];
    const val = c => c.rank === 1 ? 1 : Math.min(10, c.rank);
    function total(h) { let s = 0, a = false; for (const c of h) { s += val(c); if (c.rank === 1) a = true; } const soft = a && s + 10 <= 21; return { v: soft ? s + 10 : s, soft }; }
    const isBJ = h => h.length === 2 && total(h).v === 21;
    function draw() {
      if (shoe.length < 30) { shoe = []; for (let i = 0; i < 4; i++) shoe.push(...U.deck()); U.shuffle(shoe); }
      return shoe.pop();
    }
    const btn = (t, fn, cls = 'btn') => U.el('button', { class: cls, onclick: fn }, t);

    function renderHands() {
      const mk = (h, el, who, hide) => {
        el.innerHTML = '';
        h.forEach((c, i) => {
          const e = U.cardEl(c, !(hide && i === 1));
          if (i >= shown[who]) e.classList.add('deal');
          el.append(e);
        });
        shown[who] = h.length;
      };
      mk(dealer || [], dHand, 'd', hidden);
      mk(player || [], pHand, 'p', false);
      if (dealer && dealer.length) {
        dLbl.innerHTML = '';
        dLbl.append('Diler: ', U.el('span', { class: 'val', text: hidden ? val(dealer[0]) === 1 ? 'A + ?' : val(dealer[0]) + ' + ?' : String(total(dealer).v) }));
      } else dLbl.textContent = 'Diler';
      if (player && player.length) {
        const t = total(player); pLbl.innerHTML = '';
        pLbl.append('Siz: ', U.el('span', { class: 'val', text: (t.soft && t.v < 21 ? 'yumshoq ' : '') + t.v }));
      } else pLbl.textContent = 'Siz';
    }
    function renderControls() {
      chipsEl.innerHTML = '';
      chipsEl.append('🪙 Ochko: ', U.el('b', { text: String(chips) }), curBet ? `  ·  Tikish: ${curBet}` : '', U.el('span', { class: 'muted', text: `  ·  Rekord: ${U.best('twenty-one') ?? chips}` }));
      betRow.innerHTML = ''; actRow.innerHTML = '';
      if (phase === 'bet') {
        if (chips < BETS[0]) {
          actRow.append(btn('Qaytadan (1000 ochko)', () => { chips = 1000; phase = 'bet'; ctx.status('Yangi o\'yin. Tikishni tanlang.'); renderControls(); }, 'btn primary'));
          return;
        }
        if (bet > chips) bet = BETS.filter(b => b <= chips).pop();
        BETS.forEach(b => { const e = btn(String(b), () => { bet = b; renderControls(); }, 'btn' + (b === bet ? ' on' : '')); if (b > chips) e.disabled = true; betRow.append(e); });
        actRow.append(btn('Tarqatish ▶', deal, 'btn primary'));
      } else if (phase === 'play') {
        actRow.append(btn('Olish', hit, 'btn primary'), btn('Yetarli', stand));
        const d = btn('Ikki baravar', double);
        if (player.length !== 2 || chips < curBet) d.disabled = true;
        actRow.append(d);
      }
    }
    function deal() {
      if (phase !== 'bet' || bet > chips) return;
      chips -= bet; curBet = bet; hidden = true; shown = { p: 0, d: 0 };
      player = [draw(), draw()]; dealer = [draw(), draw()];
      if (isBJ(player) || isBJ(dealer)) { phase = 'wait'; renderHands(); renderControls(); hidden = false; ctx.after(() => finish(), 700); return; }
      phase = 'play'; renderHands(); renderControls();
      ctx.status('Olasizmi yoki yetarlimi?');
    }
    function hit() {
      if (phase !== 'play') return;
      player.push(draw()); renderHands();
      const t = total(player).v;
      if (t > 21) { hidden = false; finish(); }
      else if (t === 21) stand();
      else renderControls();
    }
    function double() {
      if (phase !== 'play' || player.length !== 2 || chips < curBet) return;
      chips -= curBet; curBet *= 2; player.push(draw()); renderHands();
      if (total(player).v > 21) { hidden = false; finish(); } else stand();
    }
    function stand() {
      if (phase !== 'play') return;
      phase = 'dealer'; hidden = false; renderHands(); renderControls();
      ctx.status('Diler o\'ynayapti...');
      const step = () => {
        if (total(dealer).v < 17) { dealer.push(draw()); renderHands(); ctx.after(step, 650); }
        else finish();
      };
      ctx.after(step, 600);
    }
    function finish() {
      phase = 'bet'; hidden = false;
      const p = total(player).v, d = total(dealer).v, pbj = isBJ(player), dbj = isBJ(dealer);
      let msg, win = 0;
      if (pbj && dbj) { win = curBet; msg = 'Ikkalasida ham blekjek — durang.'; }
      else if (pbj) { win = curBet + Math.floor(curBet * 1.5); msg = `Blekjek! 🎉 +${Math.floor(curBet * 1.5)}`; }
      else if (dbj) { msg = `Dilerda blekjek. Yutqazdingiz −${curBet}`; }
      else if (p > 21) { msg = `Oshib ketdi (${p}). Yutqazdingiz −${curBet}`; }
      else if (d > 21) { win = curBet * 2; msg = `Diler oshib ketdi (${d}). Siz yutdingiz! 🎉 +${curBet}`; }
      else if (p > d) { win = curBet * 2; msg = `${p} : ${d} — Siz yutdingiz! 🎉 +${curBet}`; }
      else if (p < d) { msg = `${p} : ${d} — Yutqazdingiz −${curBet}`; }
      else { win = curBet; msg = `${p} : ${d} — Durang.`; }
      chips += win; curBet = 0;
      U.best('twenty-one', chips, true);
      if (chips < BETS[0]) msg += ' Ochkolar tugadi — o\'yin tugadi.';
      ctx.status(msg + ' Keyingi qo\'l uchun tikishni tanlang.');
      renderHands(); renderControls();
    }
    ctx.status('Tikishni tanlang va "Tarqatish" ni bosing.');
    renderHands(); renderControls();
  },
});
