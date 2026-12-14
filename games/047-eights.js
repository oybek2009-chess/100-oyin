// Sakkizlar — Crazy Eights vs 1–3 computer players
GAMES.register({
  n: 47, id: 'eights', name: 'Sakkizlar', cat: 'karta', icon: 'gi:card-8-hearts', players: '2–4 kishi',
  desc: 'Mast yoki qiymatni moslab tashlang, 8 — istalgan mastni tanlash. Birinchi bo\'lib qo\'lni bo\'shating.',
  cover: (() => {
    const P = 'eights-';
    const eight = (x, y, rot, s, red) => `<g transform="rotate(${rot} ${x + 27} ${y + 38})" fill="${red ? '#d42a3c' : '#1a1d29'}" font-family="Arial" font-weight="900"><rect x="${x}" y="${y}" width="54" height="76" rx="7" fill="url(#${P}w)" filter="url(#${P}s)"/><text x="${x + 5}" y="${y + 16}" font-size="14">8</text><text x="${x + 27}" y="${y + 54}" font-size="34" text-anchor="middle">${s}</text></g>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="${P}bg" cx=".5" cy=".55" r=".8"><stop offset="0" stop-color="#3a2a7a"/><stop offset=".6" stop-color="#1c1648"/><stop offset="1" stop-color="#0c0b24"/></radialGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e2e5ef"/></linearGradient><filter id="${P}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy="4" stdDeviation="3" flood-opacity=".55"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += `<g fill="none" stroke-width="3" opacity=".5"><circle cx="160" cy="112" r="78" stroke="#ffb547" stroke-dasharray="2 10" stroke-linecap="round"/><circle cx="160" cy="112" r="92" stroke="#6ea8ff" stroke-dasharray="1 14" stroke-linecap="round"/></g>`;
    s += eight(64, 70, -36, '♠') + eight(104, 50, -12, '♥', 1) + eight(162, 50, 12, '♣') + eight(202, 70, 36, '♦', 1);
    s += `<g font-family="Arial" font-size="22" text-anchor="middle"><text x="40" y="40" fill="#ff6b9a">♥</text><text x="282" y="44" fill="#fff" opacity=".8">♠</text><text x="28" y="178" fill="#fff" opacity=".7">♣</text><text x="292" y="176" fill="#ff6b9a">♦</text></g>`;
    return s + `</svg>`;
  })(),
  rules: 'Har kimga karta tarqatiladi (2 kishida 7 tadan, ko\'proqda 5 tadan), bitta karta ochib qo\'yiladi.\n' +
    'Navbatingizda ochiq kartaga mast yoki qiymati mos keladigan kartani tashlang.\n' +
    '8 — joker: istalgan payt tashlanadi va keyingi mastni o\'zingiz tanlaysiz.\n' +
    'Mos karta bo\'lmasa (yoki xohlasangiz) dastadan 1 ta karta oling. Shundan keyin mos kartani tashlashingiz yoki «O\'tkazish» mumkin.\n' +
    'Dasta tugasa, tashlangan kartalar (ustkisidan tashqari) aralashtirilib yangi dasta bo\'ladi.\n' +
    'Qo\'lini birinchi bo\'shatgan yutadi. Hamma ketma-ket o\'tkazsa — kartasi eng kam qolgan yutadi.\n' +
    'Boshqaruv: mos kartalar ko\'tarilib turadi — bosing; 8 uchun mastni tanlang; kolodani bosib karta oling.\n' +
    'Klaviatura: D — karta olish, P — o\'tkazish, 1–4 — 8 dan keyin mast (♠ ♥ ♦ ♣), Esc — tanlovni bekor qilish.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.e8{--cw:min(68px,15vw);display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:680px;box-sizing:border-box;padding:14px 10px 16px}
.e8 .opps{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;width:100%}
.e8 .opp{display:flex;flex-direction:column;align-items:center;gap:5px;padding:6px 10px 8px;border-radius:14px;background:rgba(0,0,0,.18);border:1px solid rgba(255,255,255,.08);transition:all .2s}
.e8 .opp.turn{border-color:var(--p2);box-shadow:0 0 0 3px rgba(90,209,166,.25);background:rgba(90,209,166,.1)}
.e8 .zl{font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.7);display:flex;align-items:center;gap:6px;white-space:nowrap}
.e8 .zl .n{padding:1px 7px;border-radius:999px;background:rgba(0,0,0,.4);color:#fff;letter-spacing:0}
.e8 .think{display:inline-flex;gap:2px}.e8 .think i{width:4px;height:4px;border-radius:50%;background:#fff;animation:e8t 1s infinite}.e8 .think i:nth-child(2){animation-delay:.15s}.e8 .think i:nth-child(3){animation-delay:.3s}
@keyframes e8t{50%{opacity:.2}}
.e8 .mini{display:flex;padding-left:calc(var(--cw)*.7);--cw:min(30px,7vw);min-height:calc(var(--cw)*1.42)}
.e8 .mini .pcard{margin-left:calc(var(--cw)*-.7);cursor:default}
.e8 .mini.rev{--cw:34px;padding-left:20px}.e8 .mini.rev .pcard{margin-left:-20px;font-size:9px}
.e8 .center{display:flex;gap:min(22px,4vw);align-items:flex-end;justify-content:center;padding:8px 0}
.e8 .zone{display:flex;flex-direction:column;align-items:center;gap:6px}
.e8 .pile{position:relative;width:var(--cw);height:calc(var(--cw)*1.42)}
.e8 .pile>*{position:absolute;left:0;top:0}
.e8 .pile.stock{cursor:pointer}
.e8 .pile.stock.glow .pcard:last-of-type{box-shadow:0 0 0 3px var(--accent),0 0 18px rgba(255,181,71,.7);animation:pulse 1s infinite}
.e8 .cnt{position:absolute;left:auto;top:auto;right:-6px;bottom:-6px;z-index:3;min-width:22px;padding:2px 6px;border-radius:999px;background:#0e1226;border:1px solid rgba(255,255,255,.25);color:#fff;font-size:11px;font-weight:800;text-align:center}
.e8 .disc .pcard{cursor:default}
.e8 .disc .pcard.under{transform:rotate(-8deg) translate(-4px,2px);filter:brightness(.9)}
.e8 .suit{width:calc(var(--cw)*.9);height:calc(var(--cw)*.9);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:calc(var(--cw)*.55);background:radial-gradient(circle at 35% 30%,#fff,#e6e8f2);color:#1a1d29;box-shadow:0 4px 12px rgba(0,0,0,.45);margin-bottom:calc(var(--cw)*.25)}
.e8 .suit.r{color:#d42a3c}.e8 .suit.ch{animation:pop .35s var(--ease) both;box-shadow:0 0 0 3px var(--accent),0 4px 12px rgba(0,0,0,.45)}
.e8 .me{display:flex;flex-direction:column;align-items:center;gap:6px;width:100%;padding-top:8px;border-top:1px dashed rgba(255,255,255,.15)}
.e8 .hand{display:flex;justify-content:center;padding:10px 0 2px;padding-left:calc(var(--cw)*var(--ov,0));min-height:calc(var(--cw)*1.42 + 12px)}
.e8 .hand .pcard{margin-left:calc(var(--cw)*var(--ov,0)*-1)}
.e8 .hand .pcard.dim{filter:brightness(.55) saturate(.6);cursor:not-allowed}
.e8 .hand .pcard.ok{transform:translateY(-10px);box-shadow:0 0 0 2px var(--accent2),0 8px 16px rgba(0,0,0,.5)}
.e8 .hand .pcard.ok:hover{transform:translateY(-16px)}
.e8 .hand .pcard.new{animation:e8n .4s var(--ease) both}
@keyframes e8n{from{transform:translateY(-80px) rotate(10deg);opacity:0}}
.e8-act{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;min-height:42px}
.e8-act .st{font-size:24px;min-width:56px}
.e8-act .st.r{color:#ff6b6b}
@media (max-width:640px){.e8-sb{gap:5px;flex-wrap:nowrap;width:100%}.e8-sb .score{min-width:0;flex:1;padding:6px 4px}.e8-sb .score small{font-size:11px;white-space:nowrap}.e8-sb .score b{font-size:20px}.e8{padding:12px 6px}.e8 .opps{gap:5px}.e8 .opp{padding:4px 6px}.e8 .opp .zl{font-size:10px;letter-spacing:0;gap:4px}}
` }));
    let nOpp = 1;
    const sb = U.scoreboard(); sb.classList.add('e8-sb');
    const felt = U.el('div', { class: 'e8 felt' });
    const oppsEl = U.el('div', { class: 'opps' }), center = U.el('div', { class: 'center' }), handEl = U.el('div', { class: 'hand' });
    const meLbl = U.el('div', { class: 'zl' });
    felt.append(oppsEl, center, U.el('div', { class: 'me' }, [handEl, meLbl]));
    const actEl = U.el('div', { class: 'e8-act' });
    root.append(U.el('div', { class: 'toolbar' }, [
      U.seg([[1, '1 raqib'], [2, '2 raqib'], [3, '3 raqib']], 1, v => { nOpp = v; newGame(); }),
      U.el('button', { class: 'btn sm primary', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin']),
    ]), sb, felt, actEl, U.el('div', { class: 'hint-text' }, 'Yashil ramkali kartalarni tashlash mumkin · 8 — istalgan mast'));
    const NAMES = ['Siz', 'Kompyuter 1', 'Kompyuter 2', 'Kompyuter 3'];
    const CLS = ['p1', 'p2', 'p3', 'p4'];

    let gen = 0;
    const later = (fn, ms) => { const g = gen; return ctx.after(() => { if (g === gen) fn(); }, ms); };
    let hands, stock, discard, suit, turn, drawn, passes, over, choosing, N, lastTop = null, newCard = null, suitChanged = false, turnNo = 0;
    const top = () => discard[discard.length - 1];
    const ok = c => c.rank === 8 || c.suit === suit || c.rank === top().rank;

    function newGame() {
      gen++;
      N = nOpp + 1;
      const d = U.shuffle(U.deck());
      const k = N === 2 ? 7 : 5;
      hands = Array.from({ length: N }, () => d.splice(0, k));
      let i = d.findIndex(c => c.rank !== 8); discard = d.splice(i, 1); stock = d;
      suit = top().suit; turn = 0; drawn = false; passes = 0; over = false; choosing = false; lastTop = null; newCard = null; turnNo = 1;
      ctx.sound('flip');
      render(true); ctx.status('Sizning navbatingiz — mos kartani tashlang.');
    }
    function drawCard(p) {
      if (!stock.length) {
        if (discard.length <= 1) return null;
        const t = discard.pop(); stock = U.shuffle(discard); discard = [t];
        ctx.toast('Tashlanganlar aralashtirilib, yangi koloda bo\'ldi');
      }
      const c = stock.pop(); hands[p].push(c); ctx.sound('flip'); return c;
    }
    function play(p, c, newSuit) {
      const h = hands[p]; h.splice(h.indexOf(c), 1);
      discard.push(c); suitChanged = c.rank === 8; suit = c.rank === 8 ? newSuit : c.suit; passes = 0;
      ctx.sound(c.rank === 8 ? 'pop' : 'place');
      const msg = p === 0 ? '' : `${NAMES[p]}: ${U.cardLabel(c)}` + (c.rank === 8 ? ` — mast ${U.SUITS[suit]}` : '');
      if (!h.length) {
        over = true; render();
        const left = hands.reduce((a, x, i) => i === p ? a : a + x.length, 0);
        if (p === 0) { const w = (U.best('eights') || 0) + 1; U.best('eights', w); ctx.toast('G\'alabalar: ' + w, 1800, 'lu:trophy'); render(); ctx.win(`Siz yutdingiz! Qo'lingiz birinchi bo'shadi (${turnNo} yurishda). Raqiblarda ${left} karta qoldi.`); }
        else ctx.lose(`${NAMES[p]} yutdi (oxirgi karta ${U.cardLabel(c)}). Sizda ${hands[0].length} karta qoldi.`);
        return;
      }
      if (h.length === 1) ctx.toast(`${NAMES[p]}: oxirgi karta!`);
      next(msg);
    }
    function pass(p) {
      passes++;
      if (passes >= N && !stock.length && discard.length <= 1) {
        over = true;
        const cnt = hands.map(h => h.length), m = Math.min(...cnt);
        const ws = cnt.map((c, i) => c === m ? i : -1).filter(i => i >= 0);
        render();
        if (ws.includes(0)) ws.length > 1 ? ctx.draw('Hech kim yura olmaydi — durang!') : ctx.win('Hech kim yura olmaydi — sizda eng kam karta!');
        else ctx.lose(`Hech kim yura olmaydi. ${NAMES[ws[0]]} yutdi (kam karta).`);
        return;
      }
      next(`${NAMES[p]} o'tkazdi.`);
    }
    function next(msg) {
      if (turn === 0) turnNo++;
      turn = (turn + 1) % N; drawn = false;
      render();
      if (turn === 0) ctx.status((msg ? msg + ' · ' : '') + 'Sizning navbatingiz.');
      else { ctx.status((msg ? msg + ' · ' : '') + `${NAMES[turn]} o'ylayapti…`); later(aiTurn, 950); }
    }
    function aiChoose(p) {
      const h = hands[p];
      const cnt = [0, 0, 0, 0]; h.forEach(c => { if (c.rank !== 8) cnt[c.suit]++; });
      const plays = h.filter(c => ok(c) && c.rank !== 8);
      if (plays.length) { plays.sort((a, b) => cnt[b.suit] - cnt[a.suit] || b.rank - a.rank); return plays[0]; }
      return h.find(c => c.rank === 8) || null;
    }
    function bestSuit(p) {
      const cnt = [0, 0, 0, 0]; hands[p].forEach(c => { if (c.rank !== 8) cnt[c.suit]++; });
      return cnt.indexOf(Math.max(...cnt));
    }
    function aiTurn() {
      if (over) return;
      const p = turn;
      let c = aiChoose(p);
      if (c) { play(p, c, bestSuit(p)); return; }
      const d = drawCard(p);
      ctx.status(`${NAMES[p]} kolodadan karta oldi…`);
      render();
      if (d && ok(d)) later(() => { if (!over) play(p, d, bestSuit(p)); }, 700);
      else later(() => { if (!over) pass(p); }, 600);
    }
    function clickCard(c) {
      if (over || turn !== 0 || choosing) return;
      if (!ok(c)) { ctx.sound('error'); ctx.status('Bu karta mos emas: mast ' + U.SUITS[suit] + ' yoki ' + U.RANKS[top().rank] + ' kerak (yoki 8).'); return; }
      if (c.rank === 8) { choosing = c; render(); ctx.status('8 — mastni tanlang:'); return; }
      play(0, c);
    }
    function clickDraw() {
      if (over || turn !== 0 || choosing) return;
      if (drawn) { ctx.sound('error'); ctx.status('Bir yurishda faqat 1 ta karta olish mumkin. Tashlang yoki o\'tkazing.'); return; }
      const c = drawCard(0); drawn = true; newCard = c;
      render(); newCard = null;
      ctx.status(c ? `Siz ${U.cardLabel(c)} oldingiz. ` + (hands[0].some(ok) ? 'Tashlang yoki o\'tkazing.' : 'Mos karta yo\'q — o\'tkazing.') : 'Koloda bo\'sh. O\'tkazing.');
    }
    function render(fresh) {
      const b = U.best('eights');
      sb.set(hands.map((h, p) => ({ label: p ? 'Komp. ' + p : 'Siz', value: h.length, cls: CLS[p], active: !over && turn === p }))
        .concat([{ label: 'G\'alaba', value: b || 0, cls: 'best' }]));
      oppsEl.innerHTML = '';
      for (let p = 1; p < N; p++) {
        const mini = U.el('div', { class: 'mini' });
        if (over) { mini.classList.add('rev'); hands[p].forEach(c => mini.append(U.cardEl(c, true))); }
        else hands[p].slice(0, 10).forEach((_, i) => { const e = U.cardEl(null, false); if (fresh) { e.classList.add('deal'); e.style.animationDelay = (i * 40 + p * 80) + 'ms'; } mini.append(e); });
        const think = turn === p && !over ? U.el('span', { class: 'think' }, [U.el('i'), U.el('i'), U.el('i')]) : null;
        oppsEl.append(U.el('div', { class: 'opp' + (turn === p && !over ? ' turn' : '') }, [U.el('div', { class: 'zl' }, [U.icon('lu:bot', { size: 14 }), ' Komp. ' + p, U.el('span', { class: 'n' }, hands[p].length), think]), mini]));
      }
      center.innerHTML = '';
      const myTurn = turn === 0 && !over && !choosing;
      const stockEl = U.el('div', { class: 'pile stock' + (myTurn && !drawn && !hands[0].some(ok) ? ' glow' : ''), onclick: clickDraw, title: 'Karta olish' });
      if (stock.length) { for (let i = Math.min(3, Math.ceil(stock.length / 10)) - 1; i >= 0; i--) stockEl.append(U.cardEl(null, false, { style: `top:${-i * 2}px;left:${-i * 2}px` })); }
      else stockEl.append(U.el('div', { class: 'slot', style: 'border-color:rgba(255,255,255,.25)' }, '∅'));
      stockEl.append(U.el('span', { class: 'cnt' }, stock.length));
      const disc = U.el('div', { class: 'pile disc' });
      if (discard.length > 1) disc.append(U.cardEl(discard[discard.length - 2], true, { class: 'pcard under' + (U.isRed(discard[discard.length - 2]) ? ' red' : '') }));
      const t = U.cardEl(top(), true); if (lastTop !== top()) t.classList.add('deal'); disc.append(t);
      lastTop = top();
      const suitEl = U.el('div', { class: 'suit' + (suit === 1 || suit === 2 ? ' r' : '') + (suitChanged ? ' ch' : ''), title: 'Joriy mast' }, U.SUITS[suit]);
      suitChanged = false;
      center.append(U.el('div', { class: 'zone' }, [U.el('div', { class: 'zl' }, 'Koloda'), stockEl]),
        U.el('div', { class: 'zone' }, [U.el('div', { class: 'zl' }, 'Tashlandi'), disc]),
        U.el('div', { class: 'zone' }, [U.el('div', { class: 'zl' }, 'Mast'), suitEl]));
      actEl.innerHTML = '';
      if (choosing) {
        U.SUITS.forEach((s, i) => actEl.append(U.el('button', { class: 'btn st' + (i === 1 || i === 2 ? ' r' : ''), onclick: () => { const c = choosing; choosing = false; play(0, c, i); } }, s)));
        actEl.append(U.el('button', { class: 'btn ghost', onclick: () => { choosing = false; render(); ctx.status('Sizning navbatingiz.'); } }, 'Bekor'));
      } else if (turn === 0 && !over) {
        const dr = U.el('button', { class: 'btn' + (!drawn && !hands[0].some(ok) ? ' primary' : ''), onclick: clickDraw }, drawn ? [U.icon('lu:check'), ' Karta olindi'] : [U.icon('gi:card-draw'), ' Karta olish']);
        if (drawn) dr.disabled = true;
        const canPass = drawn || (!stock.length && discard.length <= 1);
        actEl.append(dr, U.el('button', { class: 'btn' + (canPass && !hands[0].some(ok) ? ' primary' : ''), onclick: () => { if (turn === 0 && !over && !choosing) { if (!canPass) { ctx.sound('error'); ctx.status('Avval kolodadan karta oling.'); return; } pass(0); } } }, [U.icon('lu:skip-forward'), ' O\'tkazish']));
      } else if (over) actEl.append(U.el('button', { class: 'btn primary', onclick: newGame }, [U.icon('lu:rotate-ccw'), ' Yana o\'ynash']));
      handEl.innerHTML = '';
      const sorted = hands[0].slice().sort((a, b) => a.suit - b.suit || a.rank - b.rank);
      const n = sorted.length;
      handEl.style.setProperty('--ov', n > 5 ? Math.min(.7, (n - 5.2) / (n - 1)).toFixed(3) : '-0.08');
      sorted.forEach((c, i) => {
        const e = U.cardEl(c, true, { onclick: () => clickCard(c) });
        if (turn === 0 && !over) e.classList.add(ok(c) ? 'ok' : 'dim');
        if (choosing === c) e.classList.add('sel');
        if (c === newCard) e.classList.add('new');
        if (fresh) { e.classList.add('deal'); e.style.animationDelay = (i * 50) + 'ms'; }
        handEl.append(e);
      });
      meLbl.innerHTML = ''; meLbl.append(U.icon('lu:user', { size: 14 }), ' Siz', U.el('span', { class: 'n' }, hands[0].length));
    }
    // keyboard: D — karta olish, P — o'tkazish, 1–4 — 8 uchun mast (♠ ♥ ♦ ♣), Esc — bekor
    ctx.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (choosing && '1234'.includes(k) && k) { e.preventDefault(); const c = choosing; choosing = false; play(0, c, +k - 1); return; }
      if (choosing && k === 'escape') { choosing = false; render(); ctx.status('Sizning navbatingiz.'); return; }
      if (over || turn !== 0 || choosing) return;
      if (k === 'd') { e.preventDefault(); clickDraw(); }
      if (k === 'p') { e.preventDefault(); const b = [...actEl.querySelectorAll('.btn')].find(x => /O'tkazish/.test(x.textContent)); if (b) b.click(); }
    });
    newGame();
  },
});
