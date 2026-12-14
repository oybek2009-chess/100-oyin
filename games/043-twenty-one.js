// 21 ochko — blackjack against the dealer, with points (no money)
GAMES.register({
  n: 43, id: 'twenty-one', name: '21 ochko', cat: 'karta', icon: 'gi:card-ace-hearts', players: '1 kishi',
  desc: 'Diler bilan bellashing: 21 ga yaqinroq to\'plang, lekin oshirib yubormang.',
  cover: (() => {
    const P = 'twenty-one-';
    const card = (x, y, rot, r, s, red) => `<g transform="rotate(${rot} ${x + 24} ${y + 34})" fill="${red ? '#d42a3c' : '#1a1d29'}" font-family="Arial" font-weight="800"><rect x="${x}" y="${y}" width="48" height="68" rx="6" fill="url(#${P}w)" filter="url(#${P}s)"/><text x="${x + 5}" y="${y + 15}" font-size="13">${r}</text><text x="${x + 24}" y="${y + 47}" font-size="24" text-anchor="middle">${s}</text></g>`;
    const chip = (x, y, c) => `<g filter="url(#${P}s)"><ellipse cx="${x}" cy="${y + 4}" rx="17" ry="7" fill="#000" opacity=".35"/><ellipse cx="${x}" cy="${y}" rx="17" ry="7" fill="${c}"/><ellipse cx="${x}" cy="${y}" rx="17" ry="7" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="4 5"/><ellipse cx="${x}" cy="${y}" rx="9" ry="3.6" fill="#fff" opacity=".35"/></g>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="${P}f" cx=".5" cy="1.1" r="1.1"><stop offset="0" stop-color="#2b9064"/><stop offset=".55" stop-color="#145a3c"/><stop offset="1" stop-color="#08261a"/></radialGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e2e5ef"/></linearGradient><linearGradient id="${P}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c0394f"/><stop offset="1" stop-color="#6d1526"/></linearGradient><filter id="${P}s" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dy="3" stdDeviation="2.5" flood-opacity=".55"/></filter></defs><rect width="320" height="200" fill="url(#${P}f)"/>`;
    s += `<path d="M-20 40 Q160 -10 340 40" fill="none" stroke="#e9c46a" stroke-opacity=".45" stroke-width="2"/><path d="M10 205 Q160 105 310 205" fill="none" stroke="#e9c46a" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="5 6"/>`;
    s += `<g transform="rotate(-8 60 50)"><rect x="40" y="18" width="48" height="68" rx="6" fill="url(#${P}b)" stroke="#fff" stroke-width="3" filter="url(#${P}s)"/><path d="M48 26h32v52H48z" fill="none" stroke="#fff" stroke-opacity=".35"/></g>${card(84, 22, 6, 'K', '♣')}`;
    s += card(120, 92, -10, 'A', '♠') + card(158, 88, 8, 'K', '♥', 1);
    s += chip(250, 150, '#ffb547') + chip(250, 142, '#ff6b9a') + chip(250, 134, '#6ea8ff') + chip(278, 162, '#5ad1a6') + chip(278, 154, '#ffb547');
    s += `<circle cx="252" cy="58" r="26" fill="#ffb547" opacity=".16"/><text x="252" y="68" font-size="30" font-weight="900" font-family="Arial" text-anchor="middle" fill="#ffd27a" filter="url(#${P}s)">21</text>`;
    return s + `</svg>`;
  })(),
  rules: 'Maqsad: kartalar yig\'indisi dilernikidan ko\'p bo\'lsin, lekin 21 dan oshmasin.\n' +
    'Qiymatlar: 2–10 — o\'z qiymati, J/Q/K — 10, A — 1 yoki 11 (qaysi biri qulay bo\'lsa).\n' +
    'Har qo\'l oldidan fishkani bosib tikish miqdorini tanlang (faqat o\'yin ochkolari, pul emas). Boshida 1000 ochko.\n' +
    '«Olish» — yana karta; «Yetarli» — to\'xtash; «×2» — tikishni ikki baravar qilib, faqat bitta karta olish (faqat dastlabki 2 kartada).\n' +
    'Diler 17 va undan ko\'p bo\'lguncha karta oladi (yumshoq 17 da ham to\'xtaydi).\n' +
    'Yutuq: tikilgan ochko × 1; dastlabki 2 kartada 21 (blekjek) — × 1.5; teng — tikish qaytariladi.\n' +
    'Soddalashtirilgan: bo\'lish (split) va sug\'urta yo\'q. 4 dastali «shoe», kam qolganda qayta aralashtiriladi.\n' +
    'Klaviatura: Enter — tarqatish, H — olish, S — yetarli, D — ×2. Rekord — eng ko\'p to\'plangan ochko.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.bj{--cw:min(80px,18vw);position:relative;display:flex;flex-direction:column;gap:8px;align-items:center;width:100%;max-width:620px;box-sizing:border-box;padding:14px 10px 16px;border-radius:120px 120px 22px 22px / 60px 60px 22px 22px}
.bj .arc{position:absolute;left:8%;right:8%;top:46%;height:1px;border-top:2px dashed rgba(233,196,106,.28);border-radius:50%}
.bj .zone{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%}
.bj .zh{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.7)}
.bj .tot{min-width:34px;padding:2px 10px;border-radius:999px;background:rgba(0,0,0,.4);border:1px solid rgba(255,255,255,.2);color:#fff;font-size:15px;letter-spacing:0;text-transform:none;text-align:center;font-variant-numeric:tabular-nums}
.bj .tot.bust{background:#a83a3a;border-color:#ff6b6b}.bj .tot.bj21{background:linear-gradient(180deg,#ffd27a,#e59a1f);color:#2a1a00;border-color:#ffe2a8}
.bj .hand{display:flex;justify-content:center;min-height:calc(var(--cw)*1.42);padding-left:calc(var(--cw)*.5)}
.bj .hand .pcard{margin-left:calc(var(--cw)*-.5);cursor:default}
.bj .hand .pcard.deal{animation:bjd .35s var(--ease) both}
@keyframes bjd{from{transform:translate(120px,-90px) rotate(25deg);opacity:0}}
.bj .shoe{position:absolute;right:16px;top:14px;--cw:min(44px,10vw);display:flex;flex-direction:column;align-items:center;gap:3px}
.bj .shoe .pcard{cursor:default;transform:rotate(8deg)}
.bj .shoe small{font-size:10px;font-weight:800;color:rgba(255,255,255,.6);letter-spacing:.06em;text-transform:uppercase}
.bj .mid{min-height:34px;display:flex;align-items:center;justify-content:center;gap:10px}
.bj .res{padding:6px 16px;border-radius:999px;font-weight:800;font-size:16px;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.2);animation:pop .3s var(--ease) both}
.bj .res.w{color:#ffe2a8;border-color:rgba(255,181,71,.6)}.bj .res.l{color:#ffc0c0;border-color:rgba(255,107,107,.5)}
.bj .pot{display:flex;align-items:center;gap:6px;font-weight:800;color:#fff}
.bj-chip{--c:#6ea8ff;position:relative;width:52px;height:52px;border-radius:50%;border:0;cursor:pointer;font-weight:900;font-size:14px;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.6);background:radial-gradient(circle,var(--c) 0 46%,transparent 47%),repeating-conic-gradient(from 0deg,var(--c) 0 30deg,#fff 30deg 45deg);box-shadow:0 3px 0 rgba(0,0,0,.35),0 6px 12px rgba(0,0,0,.4),inset 0 0 0 3px rgba(0,0,0,.15);transition:transform .15s var(--ease),box-shadow .15s}
.bj-chip:hover{transform:translateY(-3px)}
.bj-chip.on{transform:translateY(-6px);box-shadow:0 0 0 3px var(--accent),0 10px 18px rgba(0,0,0,.5)}
.bj-chip:disabled{opacity:.3;cursor:default;transform:none}
.bj-chip.sm{width:30px;height:30px;font-size:0;cursor:default;box-shadow:0 2px 0 rgba(0,0,0,.35)}
.bj-chips{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.bj-act{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;min-height:48px}
.bj-act .btn{min-width:96px}
.bj-act .btn:disabled{opacity:.4;cursor:default}
@media (max-width:640px){.bj-sb{gap:6px}.bj-sb .score{min-width:70px;padding:6px 8px}.bj-sb .score b{font-size:20px}.bj{border-radius:60px 60px 18px 18px / 40px 40px 18px 18px;padding:12px 6px 14px}.bj-chip{width:46px;height:46px;font-size:13px}.bj-act .btn{min-width:0;padding:10px 16px}.bj-wide{display:none}}
` }));
    const sb = U.scoreboard(); sb.classList.add('bj-sb');
    const felt = U.el('div', { class: 'bj felt' });
    const shoeEl = U.el('div', { class: 'shoe' });
    const dTot = U.el('span', { class: 'tot' }), pTot = U.el('span', { class: 'tot' });
    const dHand = U.el('div', { class: 'hand' }), pHand = U.el('div', { class: 'hand' });
    const mid = U.el('div', { class: 'mid' });
    felt.append(U.el('div', { class: 'arc' }), shoeEl,
      U.el('div', { class: 'zone' }, [U.el('div', { class: 'zh' }, [U.icon('gi:top-hat', { size: 15 }), ' Diler', dTot]), dHand]),
      mid,
      U.el('div', { class: 'zone' }, [pHand, U.el('div', { class: 'zh' }, [U.icon('lu:user', { size: 14 }), ' Siz', pTot])]));
    const chipRow = U.el('div', { class: 'bj-chips' }), actRow = U.el('div', { class: 'bj-act' });
    root.append(U.el('div', { class: 'toolbar' }, [U.el('button', { class: 'btn sm', onclick: () => { if (phase === 'bet' || phase === 'broke') { chips = 1000; stats = { w: 0, l: 0 }; hands = 0; bjs = 0; peak = 1000; phase = 'bet'; mid.innerHTML = ''; ctx.sound('click'); ctx.status('Yangi seriya: 1000 ochko. Tikishni tanlang.'); render(); } else ctx.sound('error'); } }, [U.icon('lu:rotate-ccw'), ' Yangi seriya'])]),
      sb, felt, chipRow, actRow, U.el('div', { class: 'hint-text' }, 'Enter — tarqatish · H — olish · S — yetarli · D — ×2'));

    let hands = 0, bjs = 0, peak = 1000, shoe = [], chips = 1000, bet = 50, player = [], dealer = [], phase = 'bet', hidden = true, curBet = 0, shown = { p: 0, d: 0 }, stats = { w: 0, l: 0 };
    const BETS = [[10, '#6ea8ff'], [25, '#5ad1a6'], [50, '#ff6b9a'], [100, '#2b2f45'], [250, '#e59a1f']];
    const val = c => c.rank === 1 ? 1 : Math.min(10, c.rank);
    function total(h) { let s = 0, a = false; for (const c of h) { s += val(c); if (c.rank === 1) a = true; } const soft = a && s + 10 <= 21; return { v: soft ? s + 10 : s, soft }; }
    const isBJ = h => h.length === 2 && total(h).v === 21;
    function draw() {
      if (shoe.length < 30) { shoe = []; for (let i = 0; i < 4; i++) shoe.push(...U.deck()); U.shuffle(shoe); ctx.toast('Kartalar qayta aralashtirildi'); }
      return shoe.pop();
    }
    shoe = []; for (let i = 0; i < 4; i++) shoe.push(...U.deck()); U.shuffle(shoe);
    const chipCol = b => (BETS.find(x => x[0] === b) || BETS[0])[1];

    function renderHands() {
      const mk = (h, el, who, hide) => {
        el.innerHTML = '';
        h.forEach((c, i) => {
          const e = U.cardEl(c, !(hide && i === 1));
          if (i >= shown[who]) { e.classList.add('deal'); e.style.animationDelay = ((i - shown[who]) * 120) + 'ms'; }
          el.append(e);
        });
        if (!h.length) el.append(U.el('div', { class: 'slot', style: 'border-color:rgba(255,255,255,.22);margin-left:calc(var(--cw)*-.5)' }));
        shown[who] = h.length;
      };
      mk(dealer, dHand, 'd', hidden);
      mk(player, pHand, 'p', false);
      const setTot = (el, h, hide) => {
        el.className = 'tot';
        if (!h.length) { el.textContent = '—'; return; }
        if (hide) { el.textContent = (dealer[0].rank === 1 ? 'A' : val(dealer[0])) + ' + ?'; return; }
        const t = total(h);
        el.textContent = isBJ(h) ? '21 ★' : (t.soft && t.v < 21 ? t.v - 10 + '/' + t.v : t.v);
        if (t.v > 21) el.classList.add('bust'); else if (t.v === 21) el.classList.add('bj21');
      };
      setTot(dTot, dealer, hidden); setTot(pTot, player, false);
      shoeEl.innerHTML = ''; shoeEl.append(U.cardEl(null, false), U.el('small', {}, 'Koloda ' + shoe.length));
    }
    function renderControls() {
      const b = U.best('twenty-one');
      sb.set([
        { label: 'Ochko', value: chips, cls: 'p1', active: phase === 'play' },
        { label: 'Tikish', value: curBet || '—', cls: 'p2' },
        { label: 'Yutdi : yutqazdi', value: stats.w + ':' + stats.l },
        { label: 'Rekord', value: b == null ? '—' : b, cls: 'best' },
      ]);
      chipRow.innerHTML = ''; actRow.innerHTML = '';
      if (phase === 'broke') { actRow.append(U.el('button', { class: 'btn primary lg', onclick: () => { chips = 1000; stats = { w: 0, l: 0 }; hands = 0; bjs = 0; peak = 1000; phase = 'bet'; mid.innerHTML = ''; ctx.status('Yangi seriya: 1000 ochko.'); render(); } }, [U.icon('lu:rotate-ccw'), ' Qaytadan (1000 ochko)'])); return; }
      if (phase === 'bet') {
        if (bet > chips) bet = BETS.map(x => x[0]).filter(b => b <= chips).pop();
        BETS.forEach(([b, c]) => chipRow.append(U.el('button', { class: 'bj-chip' + (b === bet ? ' on' : ''), style: '--c:' + c, disabled: b > chips, 'aria-label': 'Tikish ' + b, onclick: () => { bet = b; ctx.sound('coin'); renderControls(); } }, String(b))));
        actRow.append(U.el('button', { class: 'btn primary lg', onclick: deal }, [U.icon('gi:card-draw'), ` Tarqatish · ${bet}`]));
      } else {
        const on = phase === 'play';
        const dbl = U.el('button', { class: 'btn lg', onclick: double }, ['×2', U.el('span', { class: 'bj-wide' }, ' Ikki baravar')]);
        if (!on || player.length !== 2 || chips < curBet) dbl.disabled = true;
        const h = U.el('button', { class: 'btn primary lg', onclick: hit }, [U.icon('lu:plus'), ' Olish']), s = U.el('button', { class: 'btn success lg', onclick: stand }, [U.icon('lu:hand'), ' Yetarli']);
        if (!on) h.disabled = s.disabled = true;
        actRow.append(h, s, dbl);
      }
    }
    function render() { renderHands(); renderControls(); }
    function showPot() {
      mid.innerHTML = '';
      if (!curBet) return;
      const pot = U.el('div', { class: 'pot' });
      const c = chipCol(bet);
      for (let i = 0; i < Math.min(4, Math.ceil(curBet / bet)); i++) pot.append(U.el('span', { class: 'bj-chip sm pop', style: `--c:${c};margin-left:${i ? -18 : 0}px` }));
      pot.append(' ' + curBet);
      mid.append(pot);
    }
    function deal() {
      if (phase !== 'bet' || bet > chips) return;
      chips -= bet; curBet = bet; hidden = true; shown = { p: 0, d: 0 };
      player = [draw(), draw()]; dealer = [draw(), draw()];
      ctx.sound('flip'); ctx.after(() => ctx.sound('flip'), 240);
      showPot();
      if (isBJ(player) || isBJ(dealer)) { phase = 'wait'; render(); ctx.after(() => { hidden = false; finish(); }, 900); return; }
      phase = 'play'; render();
      ctx.status(`Sizda ${total(player).v}. Olasizmi yoki yetarlimi?`);
    }
    function hit() {
      if (phase !== 'play') return;
      player.push(draw()); ctx.sound('flip'); render();
      const t = total(player).v;
      if (t > 21) { phase = 'wait'; ctx.after(() => { hidden = false; finish(); }, 500); }
      else if (t === 21) stand();
      else ctx.status(`Sizda ${t}. Yana olasizmi?`);
    }
    function double() {
      if (phase !== 'play' || player.length !== 2 || chips < curBet) return;
      chips -= curBet; curBet *= 2; player.push(draw()); ctx.sound('coin'); showPot(); render();
      if (total(player).v > 21) { phase = 'wait'; ctx.after(() => { hidden = false; finish(); }, 500); } else stand();
    }
    function stand() {
      if (phase !== 'play') return;
      phase = 'dealer'; render();
      ctx.status('Diler yopiq kartasini ochadi…');
      ctx.after(() => {
        hidden = false; shown.d = 1; ctx.sound('flip'); render();
        const step = () => {
          const t = total(dealer).v;
          if (t < 17) { ctx.status(`Dilerda ${t} — karta oladi…`); dealer.push(draw()); ctx.sound('flip'); render(); ctx.after(step, 750); }
          else finish();
        };
        ctx.after(step, 700);
      }, 450);
    }
    function finish() {
      phase = 'bet'; hidden = false;
      const p = total(player).v, d = total(dealer).v, pbj = isBJ(player), dbj = isBJ(dealer);
      let msg, win = 0, kind;
      if (pbj && dbj) { win = curBet; msg = 'Ikkalasida ham blekjek — durang'; kind = 'd'; }
      else if (pbj) { win = curBet + Math.floor(curBet * 1.5); msg = `Blekjek! +${Math.floor(curBet * 1.5)}`; kind = 'w'; }
      else if (dbj) { msg = `Dilerda blekjek. −${curBet}`; kind = 'l'; }
      else if (p > 21) { msg = `Oshib ketdi (${p}). −${curBet}`; kind = 'l'; }
      else if (d > 21) { win = curBet * 2; msg = `Diler oshib ketdi (${d})! +${curBet}`; kind = 'w'; }
      else if (p > d) { win = curBet * 2; msg = `${p} : ${d} — siz yutdingiz! +${curBet}`; kind = 'w'; }
      else if (p < d) { msg = `${p} : ${d} — diler yutdi. −${curBet}`; kind = 'l'; }
      else { win = curBet; msg = `${p} : ${d} — durang, tikish qaytdi`; kind = 'd'; }
      const net = win - curBet; hands++; if (pbj) bjs++;
      chips += win; curBet = 0;
      if (kind === 'w') stats.w++; if (kind === 'l') stats.l++;
      const old = U.best('twenty-one'); U.best('twenty-one', chips, true);
      if (old != null && chips > old) ctx.toast('Yangi rekord!');
      mid.innerHTML = ''; mid.append(U.el('div', { class: 'res ' + (kind === 'w' ? 'w' : kind === 'l' ? 'l' : '') }, kind === 'w' ? (pbj ? 'BLEKJEK! +' : 'G\'alaba! +') + net : kind === 'l' ? 'Yutqazdingiz −' + Math.abs(net) : 'Durang'));
      msg += ` · ${hands}-qo'l, hisob ${stats.w}:${stats.l}`;
      if (chips < BETS[0][0]) { phase = 'broke'; render(); ctx.lose(`${msg}. Ochkolar tugadi — seriya yakunlandi (${hands} qo'l, eng yuqori: ${peak}).`); return; }
      peak = Math.max(peak, chips);
      render();
      if (kind === 'w') { ctx.sound('coin'); ctx.win(msg); } else if (kind === 'l') ctx.lose(msg); else ctx.draw(msg);
    }
    ctx.on(document, 'keydown', e => {
      if (e.target.closest && e.target.closest('input,textarea')) return;
      const k = e.key.toLowerCase();
      if (k === 'enter' && phase === 'bet') { e.preventDefault(); deal(); }
      else if (k === 'h') hit(); else if (k === 's') stand(); else if (k === 'd') double();
    });
    ctx.status('Fishkani tanlang va «Tarqatish» ni bosing.');
    render();
  },
});
