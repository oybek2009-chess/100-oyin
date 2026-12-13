// Yolg'onchi zar — Liar's dice vs 2 computer players
GAMES.register({
  n: 57, id: 'liars-dice', name: 'Yolg\'onchi zar', cat: 'karta', icon: 'gi:liar', players: '1 kishi',
  desc: 'Yashirin zarlar ustida taklif qiling yoki raqibni yolg\'onda ayblang.',
  cover: (() => {
    const P = 'liars-dice-';
    const PIPS = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
    const die = (x, y, n, r, sz = 30) => { let g = `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-sz / 2}" y="${-sz / 2}" width="${sz}" height="${sz}" rx="${sz * .2}" fill="url(#${P}d)" filter="url(#${P}s)"/>`; for (const k of PIPS[n]) g += `<circle cx="${(k % 3 - 1) * sz * .28}" cy="${(Math.floor(k / 3) - 1) * sz * .28}" r="${sz * .09}" fill="${n === 1 ? '#c81e2e' : '#1a1d29'}"/>`; return g + '</g>'; };
    const cup = (x, y, r, tilt) => `<g transform="translate(${x} ${y}) rotate(${tilt})" filter="url(#${P}s)"><path d="M${-r * .75} ${-r * 1.3} h${r * 1.5} l${r * .3} ${r * 1.3} h${-r * 2.1}z" fill="url(#${P}c)"/><ellipse cx="0" cy="0" rx="${r * 1.05}" ry="${r * .22}" fill="#3a1a0a"/><rect x="${-r * .75}" y="${-r * 1.36}" width="${r * 1.5}" height="${r * .18}" rx="3" fill="#d49a5a"/></g>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="${P}bg" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#5a1f2a"/><stop offset="1" stop-color="#14070c"/></radialGradient><linearGradient id="${P}c" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a3416"/><stop offset=".45" stop-color="#b06a32"/><stop offset="1" stop-color="#4a220c"/></linearGradient><linearGradient id="${P}d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9dce8"/></linearGradient><filter id="${P}s" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dy="4" stdDeviation="3" flood-opacity=".55"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/><ellipse cx="160" cy="160" rx="170" ry="60" fill="#2a1a10" opacity=".6"/>`;
    s += cup(70, 120, 34, -8) + cup(250, 118, 34, 6);
    s += `<g opacity=".95">${die(128, 160, 5, -12)}${die(164, 168, 1, 10)}${die(200, 156, 5, 20)}${die(146, 130, 5, -4, 26)}${die(184, 126, 3, 14, 26)}</g>`;
    s += cup(160, 74, 30, -32);
    s += `<g fill="#ffd27a"><circle cx="210" cy="40" r="2.5"/><circle cx="226" cy="54" r="1.8"/><circle cx="108" cy="44" r="2"/></g>`;
    return s + '</svg>';
  })(),
  rules: 'Har o\'yinchida 5 ta zar bor, ular kosacha ostida — faqat o\'zingiznikini ko\'rasiz.\n' +
    'Navbat bilan taklif qilinadi: «stolda kamida N ta X bor» (barcha o\'yinchilarning zarlari bo\'yicha). 1 lar joker — istalgan son hisoblanadi, shuning uchun X faqat 2–6.\n' +
    'Keyingi taklif kattaroq bo\'lishi kerak: sonini oshirish (istalgan X bilan) yoki shu sonda kattaroq X.\n' +
    'Yoki oldingi taklifga «Yolg\'on!» deysiz — hamma zarlar ochiladi. Taklif to\'g\'ri bo\'lsa (yetarli zar bor) — ayblovchi 1 zar yo\'qotadi, aks holda taklif qilgan yo\'qotadi.\n' +
    'Zar yo\'qotgan keyingi raundni boshlaydi. Zarlari tugagan chiqib ketadi. Oxirgi qolgan g\'olib.\n' +
    'Boshqaruv: son (− / +) va zar qiymatini tanlab «Taklif», yoki «Yolg\'on!». Ochilganda mos zarlar yashil bilan yoritiladi.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.ld{display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:640px}
.ld .felt{width:100%;box-sizing:border-box;padding:14px 12px;display:flex;flex-direction:column;gap:12px;align-items:center;background:radial-gradient(ellipse at 50% 40%,#7a2a36,#4a1520 65%,#2a0a12);border-color:#8a3a46}
.ld .opps{display:flex;gap:10px;width:100%;justify-content:center}
.ld .zone{flex:1;max-width:260px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 10px;border-radius:14px;background:rgba(0,0,0,.22);border:2px solid rgba(255,255,255,.12);transition:all .2s;position:relative}
.ld .zone.on{border-color:var(--accent);box-shadow:0 0 0 3px rgba(255,181,71,.2)}
.ld .zone.out{opacity:.35;filter:grayscale(1)}
.ld .zl{font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:rgba(255,255,255,.7);display:flex;gap:6px;align-items:center}
.ld .zl .n{padding:1px 7px;border-radius:999px;background:rgba(0,0,0,.4);letter-spacing:0;color:#fff}
.ld .dd{display:flex;gap:4px;flex-wrap:wrap;justify-content:center;min-height:30px}
.ld .dd .die{--d:28px;cursor:default}
.ld .cup{width:28px;height:28px;border-radius:6px 6px 10px 10px;background:linear-gradient(90deg,#4a220c,#b06a32 45%,#4a220c);box-shadow:inset 0 -4px 0 #3a1a0a,0 3px 6px rgba(0,0,0,.4)}
.ld .die.hit{box-shadow:0 0 0 3px var(--accent2),0 0 12px rgba(90,209,166,.7)}
.ld .die.miss{opacity:.4}
.ld .say{font-size:12px;font-weight:700;padding:3px 9px;border-radius:10px;background:#fff;color:#1a1d29;position:relative;min-height:18px}
.ld .say::after{content:"";position:absolute;left:50%;top:-5px;margin-left:-5px;border:5px solid transparent;border-top:0;border-bottom-color:#fff}
.ld .say.empty{visibility:hidden}
.ld .say.liar{background:var(--bad);color:#fff}.ld .say.liar::after{border-bottom-color:var(--bad)}
.ld .think{font-size:12px;color:var(--accent);font-weight:700;animation:pulse 1s infinite}
.ld .center{display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 16px;border-radius:16px;background:rgba(0,0,0,.3);border:1px dashed rgba(255,255,255,.25);min-width:220px}
.ld .center .cap{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.6)}
.ld .center .bid{display:flex;align-items:center;gap:8px;font-size:30px;font-weight:900;color:#fff}
.ld .center .bid .die{--d:38px;cursor:default}
.ld .center .bid.pop{animation:pop .35s var(--ease) both}
.ld .center small{font-size:12px;color:rgba(255,255,255,.7)}
.ld .verdict{font-size:15px;font-weight:800;padding:4px 12px;border-radius:999px}
.ld .verdict.t{background:rgba(90,209,166,.25);color:#b9f5df}.ld .verdict.f{background:rgba(255,107,107,.25);color:#ffc2c2}
.ld .me .dd .die{--d:min(50px,12vw)}
.ld .me{max-width:none;width:100%;box-sizing:border-box}
.ld .panel{display:flex;flex-direction:column;gap:10px;align-items:center;width:100%;padding:12px;border-radius:16px;background:var(--panel);border:1px solid var(--line);box-sizing:border-box}
.ld .prow{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center}
.ld .qty{display:flex;align-items:center;gap:4px;padding:3px;border-radius:12px;background:var(--bg2);border:1px solid var(--line)}
.ld .qty b{min-width:34px;text-align:center;font-size:22px;font-variant-numeric:tabular-nums}
.ld .faces{display:flex;gap:6px}
.ld .fb{padding:4px;border-radius:10px;border:2px solid transparent;background:transparent;cursor:pointer;line-height:0}
.ld .fb .die{--d:34px}
.ld .fb.on{border-color:var(--accent);background:rgba(255,181,71,.15)}
.ld .fb:disabled{opacity:.3;cursor:default}
.ld .btn:disabled{opacity:.4;cursor:default}
.ld .log{width:100%;box-sizing:border-box}
.ld .log:empty{display:none}
@media (max-width:640px){.ld-sb{gap:5px;flex-wrap:nowrap;width:100%}.ld-sb .score{min-width:0;flex:1;padding:6px 4px}.ld-sb .score small{font-size:11px;white-space:nowrap}.ld-sb .score b{font-size:19px}.ld .zone{padding:6px}.ld .opps .dd .die,.ld .cup{--d:22px;width:22px;height:22px}.ld .fb .die{--d:30px}.ld .faces{gap:2px}.ld .center{min-width:0;width:100%;box-sizing:border-box}}
` }));
    const sb = U.scoreboard(); sb.classList.add('ld-sb');
    const oppEl = U.el('div', { class: 'opps' }), centerEl = U.el('div', { class: 'center' }); let meEl = U.el('div', { class: 'zone me' });
    const ctl = U.el('div', { class: 'panel' }), logEl = U.el('div', { class: 'log' });
    const wrap = U.el('div', { class: 'ld' }, [U.el('div', { class: 'felt' }, [oppEl, centerEl, meEl]), ctl, logEl]);
    root.append(U.el('div', { class: 'toolbar' }, [U.el('button', { class: 'btn sm', onclick: () => { ctx.sound('click'); reset(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]), sb, wrap);
    const NAMES = ['Siz', 'Komp. 1', 'Komp. 2'];
    let cnt, dice, bid, bidder, turn, phase, selQ, selF, logs, reveal, said, bidAnim = false, gen = 0;
    const later = (fn, ms) => { const g = gen; ctx.after(() => { if (g === gen) fn(); }, ms); };
    const alive = p => cnt[p] > 0;
    const nextP = p => { for (let k = 1; k <= 3; k++) { const q = (p + k) % 3; if (alive(q)) return q; } return p; };
    const totalDice = () => cnt.reduce((a, b) => a + b, 0);
    const matches = (arr, f) => arr.filter(x => x === f || x === 1).length;
    function reset() { gen++; cnt = [5, 5, 5]; logs = []; newRound(0); }
    function newRound(starter) {
      dice = cnt.map(n => Array.from({ length: n }, () => U.randInt(1, 6)).sort());
      bid = null; bidder = -1; turn = alive(starter) ? starter : nextP(starter); phase = 'bid'; reveal = null; said = ['', '', ''];
      selQ = 1; selF = 2; ctx.sound('roll');
      startTurn();
    }
    function log(t) { logs.unshift(t); logs = logs.slice(0, 5); }
    function legal(q, f) { return f >= 2 && f <= 6 && q >= 1 && q <= totalDice() && (!bid || q > bid.q || (q === bid.q && f > bid.f)); }
    function startTurn() {
      if (turn === 0) {
        if (bid) { if (bid.f < 6) { selQ = bid.q; selF = bid.f + 1; } else { selQ = bid.q + 1; selF = bid.f; } }
        render(); ctx.status(bid ? 'Sizning navbatingiz: taklifni oshiring yoki «Yolg\'on!» deng.' : 'Siz boshlaysiz: birinchi taklifni qiling.');
      } else { render(); ctx.status(`${NAMES[turn]} o'ylayapti…`); later(aiTurn, 1100); }
    }
    function placeBid(p, q, f) {
      bid = { q, f }; bidder = p; said[p] = `${q} × ${f}`; bidAnim = true; ctx.sound('place');
      log(`${NAMES[p]}: «${q} ta ${f}»`);
      turn = nextP(p); startTurn();
    }
    function challenge(p) {
      const all = dice.flat(); const have = matches(all, bid.f);
      const ok = have >= bid.q;
      const loser = ok ? p : bidder;
      said[p] = 'Yolg\'on!';
      reveal = { f: bid.f, have, ok, loser, by: p };
      phase = 'reveal';
      cnt[loser]--;
      ctx.sound('flip'); ctx.after(() => ctx.sound(loser === 0 ? 'error' : 'coin'), 350);
      const msg = `${NAMES[p]}: «Yolg'on!» — stolda ${have} ta ${bid.f} (1 lar bilan), taklif ${bid.q} ta edi — ${ok ? 'to\'g\'ri' : 'yolg\'on'}. ${NAMES[loser]} 1 zar yo'qotadi.`;
      log(msg);
      const living = [0, 1, 2].filter(alive);
      if (!alive(0)) { phase = 'over'; render(); ctx.lose(msg + ' Zarlaringiz tugadi — yutqazdingiz.'); return; }
      if (living.length === 1) { phase = 'over'; const w = (U.best('liars-dice') || 0) + 1; U.best('liars-dice', w); render(); ctx.toast('G\'alabalar: ' + w + ''); ctx.win('Siz yutdingiz! Raqiblarning zarlari tugadi.'); return; }
      ctx.status(msg);
      reveal.next = loser; render();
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
    function diceRow(p, big) {
      const dd = U.el('div', { class: 'dd' });
      const show = p === 0 || phase !== 'bid';
      dice[p].forEach(d => {
        if (!show) { dd.append(U.el('div', { class: 'cup' })); return; }
        const hit = reveal && (d === reveal.f || d === 1);
        const mine = p === 0 && !reveal && bid && (d === bid.f || d === 1);
        dd.append(U.dieEl(d, { class: (hit || mine ? 'hit' : reveal ? 'miss' : '') + (phase === 'bid' && !bid && !big ? '' : '') }));
      });
      return dd;
    }
    function zone(p) {
      const z = U.el('div', { class: 'zone' + (p === 0 ? ' me' : '') + (turn === p && phase === 'bid' ? ' on' : '') + (alive(p) ? '' : ' out') });
      z.append(U.el('div', { class: 'zl' }, [U.icon(p === 0 ? 'lu:user' : 'lu:bot', { size: 14 }), ' ' + NAMES[p], U.el('span', { class: 'n' }, alive(p) ? `${cnt[p]} zar` : 'chiqdi')]));
      z.append(diceRow(p));
      if (p !== 0) {
        if (turn === p && phase === 'bid') z.append(U.el('div', { class: 'think' }, 'o\'ylayapti…'));
        else z.append(U.el('div', { class: 'say' + (said[p] ? '' : ' empty') + (said[p] === 'Yolg\'on!' ? ' liar' : '') }, said[p] || '—'));
      }
      return z;
    }
    function render() {
      const w = U.best('liars-dice');
      sb.set([
        { label: 'Siz', value: cnt[0], cls: 'p1', active: turn === 0 && phase === 'bid' },
        { label: NAMES[1], value: cnt[1], cls: 'p2', active: turn === 1 && phase === 'bid' },
        { label: NAMES[2], value: cnt[2], cls: 'p3', active: turn === 2 && phase === 'bid' },
        { label: 'G\'alaba', value: w || 0, cls: 'best' },
      ]);
      oppEl.innerHTML = ''; oppEl.append(zone(1), zone(2));
      centerEl.innerHTML = '';
      if (bid) {
        centerEl.append(U.el('div', { class: 'cap' }, `Joriy taklif · ${NAMES[bidder]}`),
          U.el('div', { class: 'bid' + (bidAnim ? ' pop' : '') }, [`${bid.q} ×`, U.dieEl(bid.f)]));
        if (reveal) centerEl.append(U.el('div', { class: 'verdict ' + (reveal.ok ? 't' : 'f') }, `Stolda: ${reveal.have} ta · ${reveal.ok ? 'to\'g\'ri' : 'yolg\'on'} → ${NAMES[reveal.loser]} −1 zar`));
        else centerEl.append(U.el('small', {}, `Stolda jami ${totalDice()} zar · sizda mos: ${matches(dice[0], bid.f)} ta`));
      } else centerEl.append(U.el('div', { class: 'cap' }, 'Taklif yo\'q'), U.el('small', {}, `Stolda jami ${totalDice()} zar · 1 lar — joker`));
      bidAnim = false;
      meEl.replaceWith(meEl = zone(0));
      logEl.innerHTML = ''; logs.forEach(t => logEl.append(U.el('div', { text: t })));
      ctl.innerHTML = '';
      if (phase === 'reveal') { ctl.append(U.el('button', { class: 'btn primary lg', onclick: () => newRound(reveal.next) }, ['Keyingi raund ', U.icon('lu:arrow-right')])); return; }
      if (phase === 'over') { ctl.append(U.el('button', { class: 'btn primary lg', onclick: reset }, [U.icon('lu:rotate-ccw'), ' Yana o\'ynash'])); return; }
      if (turn !== 0) { ctl.append(U.el('span', { class: 'muted' }, `${NAMES[turn]} navbati…`)); return; }
      const qty = U.el('div', { class: 'qty' }, [
        U.el('button', { class: 'btn sm', onclick: () => { selQ = Math.max(1, selQ - 1); render(); } }, '−'),
        U.el('b', { text: String(selQ) }),
        U.el('button', { class: 'btn sm', onclick: () => { selQ = Math.min(totalDice(), selQ + 1); render(); } }, '+')]);
      const faces = U.el('div', { class: 'faces' });
      for (let f = 2; f <= 6; f++) faces.append(U.el('button', { class: 'fb' + (f === selF ? ' on' : ''), title: String(f), onclick: () => { selF = f; ctx.sound('click'); render(); } }, U.dieEl(f)));
      const b = U.el('button', { class: 'btn primary', onclick: () => { if (turn === 0 && phase === 'bid' && legal(selQ, selF)) placeBid(0, selQ, selF); } }, `Taklif: ${selQ} × ${selF}`);
      if (!legal(selQ, selF)) b.disabled = true;
      const c = U.el('button', { class: 'btn danger', onclick: () => { if (turn === 0 && phase === 'bid' && bid) challenge(0); } }, [U.icon('gi:liar'), ' Yolg\'on!']);
      if (!bid) c.disabled = true;
      ctl.append(U.el('div', { class: 'prow' }, [qty, U.el('span', { class: 'muted' }, 'ta'), faces]), U.el('div', { class: 'prow' }, [b, c]));
    }
    reset();
  },
});
