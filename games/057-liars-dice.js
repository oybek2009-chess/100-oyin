// Yolg'onchi zar — Liar's dice vs 2 computer players
GAMES.register({
  n: 57, id: 'liars-dice', name: 'Yolg\'onchi zar', cat: 'karta', icon: '🤥', players: '1 kishi',
  desc: 'Yashirin zarlar ustida taklif qiling yoki raqibni yolg\'onda ayblang.',
  rules: 'Har o\'yinchida 5 ta zar bor, ular kosacha ostida — faqat o\'zingiznikini ko\'rasiz.\n' +
    'Navbat bilan taklif qilinadi: "stolda kamida N ta X bor" (barcha o\'yinchilarning zarlari bo\'yicha). 1 lar joker — istalgan son hisoblanadi, shuning uchun X faqat 2–6.\n' +
    'Keyingi taklif kattaroq bo\'lishi kerak: sonini oshirish (istalgan X bilan) yoki shu sonda kattaroq X.\n' +
    'Yoki oldingi taklifga "Yolg\'on!" deysiz — hamma zarlar ochiladi. Taklif to\'g\'ri bo\'lsa (yetarli zar bor) — ayblovchi 1 zar yo\'qotadi, aks holda taklif qilgan yo\'qotadi.\n' +
    'Zar yo\'qotgan keyingi raundni boshlaydi. Zarlari tugagan chiqib ketadi. Oxirgi qolgan g\'olib.\n' +
    'Boshqaruv: son (− / +) va qiymatni tanlab "Taklif", yoki "Yolg\'on!".',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.ld{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:560px}
.ld .pl{display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 12px;border-radius:12px;background:var(--panel);border:2px solid transparent;min-width:150px}
.ld .pl.on{border-color:var(--accent)}
.ld .pl.out{opacity:.4}
.ld .dd{display:flex;gap:4px;flex-wrap:wrap;justify-content:center}
.ld .dd .die{width:34px;height:34px;font-size:26px;border-radius:7px;cursor:default}
.ld .dd .die.hid{background:#3b4a9e;color:#cfd6ff;font-size:16px}
.ld .dd .die.hit{outline:3px solid var(--accent2)}
.ld .me .die{width:50px;height:50px;font-size:38px}
.ld .bid{font-size:14px;color:var(--accent)}
.ld .log{font-size:13px;color:var(--muted);text-align:center;min-height:40px}
.ld .fb.on{background:var(--accent);color:#1b1b1b}
.ld .btn:disabled{opacity:.4}
.ld .big{font-size:20px;font-weight:700;min-width:30px;text-align:center}
` }));
    const wrap = U.el('div', { class: 'ld' });
    const oppEl = U.el('div', { class: 'row' }), bidEl = U.el('div', { style: 'font-size:18px;text-align:center' }), logEl = U.el('div', { class: 'log' });
    const meEl = U.el('div', {}), ctl = U.el('div', { style: 'display:flex;flex-direction:column;gap:8px;align-items:center' });
    wrap.append(oppEl, bidEl, logEl, meEl, ctl);
    root.append(U.el('div', { class: 'row' }, [U.el('button', { class: 'btn', onclick: reset }, 'Yangi o\'yin')]), wrap);
    const NAMES = ['Siz', 'Kompyuter 1', 'Kompyuter 2'];
    let cnt, dice, bid, bidder, turn, phase, selQ, selF, logs, reveal, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    const alive = p => cnt[p] > 0;
    const nextP = p => { for (let k = 1; k <= 3; k++) { const q = (p + k) % 3; if (alive(q)) return q; } return p; };
    const totalDice = () => cnt.reduce((a, b) => a + b, 0);
    const matches = (arr, f) => arr.filter(x => x === f || x === 1).length;
    function reset() { gen++; cnt = [5, 5, 5]; logs = []; newRound(0); }
    function newRound(starter) {
      dice = cnt.map(n => Array.from({ length: n }, () => U.randInt(1, 6)).sort());
      bid = null; bidder = -1; turn = alive(starter) ? starter : nextP(starter); phase = 'bid'; reveal = null;
      selQ = 1; selF = 2;
      startTurn();
    }
    function log(t) { logs.unshift(t); logs = logs.slice(0, 3); }
    function legal(q, f) { return f >= 2 && f <= 6 && q >= 1 && q <= totalDice() && (!bid || q > bid.q || (q === bid.q && f > bid.f)); }
    function startTurn() {
      if (turn === 0) {
        if (bid) { if (legal(bid.q, Math.max(selF, bid.f + 1)) && bid.f < 6) { selQ = bid.q; selF = bid.f + 1; } else { selQ = bid.q + 1; selF = bid.f; } }
        render(); ctx.status(bid ? 'Sizning navbatingiz: taklifni oshiring yoki "Yolg\'on!" deng.' : 'Siz boshlaysiz: birinchi taklifni qiling.');
      } else { render(); ctx.status(`${NAMES[turn]} o'ylayapti...`); later(aiTurn, 1100); }
    }
    function placeBid(p, q, f) {
      bid = { q, f }; bidder = p;
      log(`${NAMES[p]}: "${q} ta ${U.DIE[f]} (${f})"`);
      turn = nextP(p); startTurn();
    }
    function challenge(p) {
      const all = dice.flat(); const have = matches(all, bid.f);
      const ok = have >= bid.q;
      const loser = ok ? p : bidder;
      reveal = { f: bid.f };
      phase = 'reveal';
      cnt[loser]--;
      const msg = `${NAMES[p]}: "Yolg'on!" — stolda ${have} ta ${bid.f} (1 lar bilan). Taklif ${bid.q} ta edi — ${ok ? 'to\'g\'ri' : 'yolg\'on'}. ${NAMES[loser]} 1 zar yo'qotadi.`;
      log(msg);
      render();
      const living = [0, 1, 2].filter(alive);
      if (!alive(0)) { phase = 'over'; render(); ctx.status(msg + ' Zarlaringiz tugadi — yutqazdingiz.'); return; }
      if (living.length === 1) { phase = 'over'; const w = (U.best('liars-dice') || 0) + 1; U.best('liars-dice', w); render(); ctx.status(msg + ' Siz yutdingiz! 🎉'); return; }
      ctx.status(msg);
      phase = 'reveal'; reveal.next = loser; render();
    }
    function aiTurn() {
      if (phase !== 'bid') return;
      const p = turn, own = dice[p], unknown = totalDice() - own.length;
      const exp = f => matches(own, f) + unknown / 3;
      if (bid) {
        const e = exp(bid.f);
        if (bid.q > e + 0.8 + Math.random() * 0.8) { challenge(p); return; }
      }
      let best = null;
      for (let f = 2; f <= 6; f++) {
        let q = !bid ? Math.max(1, Math.floor(exp(f) - Math.random() * 1.5)) : (f > bid.f ? bid.q : bid.q + 1);
        if (!legal(q, f)) continue;
        const margin = exp(f) - q + Math.random() * 0.6;
        if (!best || margin > best.m) best = { q, f, m: margin };
      }
      if (!best || (bid && best.m < -1.2)) { if (bid) { challenge(p); return; } }
      if (!best) best = { q: 1, f: 6 };
      placeBid(p, best.q, best.f);
    }
    function render() {
      oppEl.innerHTML = '';
      for (const p of [1, 2]) {
        const dd = U.el('div', { class: 'dd' });
        dice[p].forEach(d => {
          const show = phase !== 'bid';
          const e = U.dieEl(show ? d : 0, { class: 'die' + (show ? '' : ' hid') + (show && reveal && (d === reveal.f || d === 1) ? ' hit' : '') });
          if (!show) e.textContent = '?';
          dd.append(e);
        });
        oppEl.append(U.el('div', { class: 'pl' + (turn === p && phase === 'bid' ? ' on' : '') + (alive(p) ? '' : ' out') }, [
          U.el('b', { text: NAMES[p] }), U.el('span', { class: 'muted', style: 'font-size:12px', text: alive(p) ? `${cnt[p]} zar` : 'chiqib ketdi' }), dd]));
      }
      bidEl.innerHTML = '';
      bidEl.append(bid ? U.el('span', {}, ['Joriy taklif: ', U.el('b', { style: 'color:var(--accent)', text: `${bid.q} ta ${U.DIE[bid.f]} ${bid.f}` }), U.el('span', { class: 'muted', text: ` (${NAMES[bidder]}) · stolda jami ${totalDice()} zar` })]) : U.el('span', { class: 'muted', text: `Taklif yo'q · stolda jami ${totalDice()} zar` }));
      logEl.innerHTML = ''; logs.forEach(t => logEl.append(U.el('div', { text: t })));
      meEl.innerHTML = '';
      const md = U.el('div', { class: 'dd me' });
      dice[0].forEach(d => md.append(U.dieEl(d, { class: 'die' + (reveal && (d === reveal.f || d === 1) ? ' hit' : '') })));
      meEl.append(U.el('div', { class: 'pl' + (turn === 0 && phase === 'bid' ? ' on' : '') + (alive(0) ? '' : ' out') }, [U.el('b', { text: `Siz · ${cnt[0]} zar` }), md]));
      ctl.innerHTML = '';
      if (phase === 'reveal') { ctl.append(U.el('button', { class: 'btn primary', onclick: () => newRound(reveal.next) }, 'Keyingi raund ▶')); return; }
      if (phase === 'over') { ctl.append(U.el('button', { class: 'btn primary', onclick: reset }, 'Yangi o\'yin')); return; }
      if (turn !== 0) return;
      const qRow = U.el('div', { class: 'row' }, [
        U.el('button', { class: 'btn', onclick: () => { selQ = Math.max(1, selQ - 1); render(); } }, '−'),
        U.el('span', { class: 'big', text: String(selQ) }),
        U.el('button', { class: 'btn', onclick: () => { selQ = Math.min(totalDice(), selQ + 1); render(); } }, '+'),
        U.el('span', { text: 'ta' })]);
      for (let f = 2; f <= 6; f++) qRow.append(U.el('button', { class: 'btn fb' + (f === selF ? ' on' : ''), style: 'font-size:22px;padding:2px 8px', onclick: () => { selF = f; render(); } }, U.DIE[f]));
      const b = U.el('button', { class: 'btn primary', onclick: () => { if (turn === 0 && phase === 'bid' && legal(selQ, selF)) placeBid(0, selQ, selF); } }, `Taklif: ${selQ} ta ${selF}`);
      if (!legal(selQ, selF)) b.disabled = true;
      const c = U.el('button', { class: 'btn', style: 'border-color:var(--bad)', onclick: () => { if (turn === 0 && phase === 'bid' && bid) challenge(0); } }, 'Yolg\'on! 🤥');
      if (!bid) c.disabled = true;
      ctl.append(qRow, U.el('div', { class: 'row' }, [b, c]));
    }
    reset();
  },
});
