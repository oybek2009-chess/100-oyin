// Durak — podkidnoy durak for 2 (player vs computer), 36 cards
GAMES.register({
  n: 50, id: 'durak', name: 'Durak', cat: 'karta', icon: 'gi:card-discard', players: '1 kishi',
  desc: '36 kartali "podkidnoy durak": kompyuterga qarshi, kozir bilan.',
  cover: (() => {
    const P = 'durak-';
    const card = (x, y, rot, r, s, red) => `<g transform="rotate(${rot} 160 250)" fill="${red ? '#d42a3c' : '#1a1d29'}" font-family="Arial" font-weight="800"><rect x="${x}" y="${y}" width="50" height="72" rx="6" fill="url(#${P}w)" filter="url(#${P}s)"/><text x="${x + 5}" y="${y + 15}" font-size="13">${r}</text><text x="${x + 25}" y="${y + 50}" font-size="26" text-anchor="middle">${s}</text></g>`;
    let s = `<svg viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="${P}bg" cx=".5" cy=".9" r=".9"><stop offset="0" stop-color="#7a2032"/><stop offset=".6" stop-color="#3a0f22"/><stop offset="1" stop-color="#160812"/></radialGradient><linearGradient id="${P}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e2e5ef"/></linearGradient><linearGradient id="${P}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5468d8"/><stop offset="1" stop-color="#24318a"/></linearGradient><filter id="${P}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dy="3" stdDeviation="2.5" flood-opacity=".55"/></filter><filter id="${P}g" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow stdDeviation="4" flood-color="#ffd27a" flood-opacity=".9"/></filter></defs><rect width="320" height="200" fill="url(#${P}bg)"/>`;
    s += `<g transform="translate(26 40)"><g transform="rotate(90 36 36)" filter="url(#${P}g)" fill="#d42a3c" font-family="Arial" font-weight="800"><rect x="11" y="0" width="50" height="72" rx="6" fill="url(#${P}w)"/><text x="16" y="15" font-size="13">A</text><text x="36" y="50" font-size="26" text-anchor="middle">♥</text></g><rect x="0" y="-12" width="50" height="72" rx="6" fill="url(#${P}b)" stroke="#f4f5fb" stroke-width="3" filter="url(#${P}s)"/><rect x="-3" y="-15" width="50" height="72" rx="6" fill="url(#${P}b)" stroke="#f4f5fb" stroke-width="3"/></g>`;
    [['6', '♠'], ['9', '♦', 1], ['J', '♣'], ['Q', '♥', 1], ['K', '♠'], ['A', '♦', 1]].forEach(([r, su, red], i) => { s += card(160, 96, -30 + i * 12, r, su, red); });
    s += `<text x="40" y="186" font-size="22" fill="#ff6b9a" opacity=".85" font-family="Arial">♥</text>`;
    return s + `</svg>`;
  })(),
  rules: '36 karta (6 dan A gacha). Har kimga 6 tadan karta, dastaning ostki kartasi ochiladi — uning masti kozir.\n' +
    'Kartalar kuchi: 6 < 7 < 8 < 9 < 10 < J < Q < K < A. Kozir istalgan kozir bo\'lmagan kartani uradi.\n' +
    'Hujumchi karta tashlaydi. Himoyachi uni shu mastning kattaroq kartasi yoki kozir bilan urishi kerak, aks holda "Olaman" deb stoldagi hamma kartani oladi.\n' +
    'Hujumchi stolda bor qiymatdagi kartalarni qo\'shimcha tashlashi mumkin (podkidnoy). Bir yurishda ko\'pi bilan 6 ta va himoyachining kartalaridan ko\'p bo\'lmagan hujum kartasi.\n' +
    'Hammasi urilsa — "Bito": kartalar chiqib ketadi va himoyachi navbatdagi hujumchi bo\'ladi. Olgan o\'yinchi navbatni yo\'qotadi.\n' +
    'Har yurishdan keyin avval hujumchi, keyin himoyachi dastadan 6 tagacha karta oladi.\n' +
    'Dasta tugagach, kartasini birinchi tugatgan yutadi; oxirida kartasi qolgan — "durak".\n' +
    'Birinchi bo\'lib eng kichik kozirli o\'yinchi hujum qiladi.\n' +
    'Soddalashtirilgan: faqat 2 kishi, "perevodnoy" (o\'tkazish) yo\'q, birinchi yurish ham 6 kartagacha.\n' +
    'Boshqaruv: yorqin (ko\'tarilgan) kartalarni bosing — hujumda tashlanadi, himoyada urilmagan kartaga qo\'yiladi. Tugmalar: «Bito», «Olaman», «Bo\'ldi».\n' +
    'Klaviatura: Probel yoki Enter — «Bito» / «Bo\'ldi», T — «Olaman».',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.dk{--cw:min(66px,14.5vw);display:flex;flex-direction:column;gap:10px;align-items:center;width:100%;max-width:680px;box-sizing:border-box;padding:12px 10px 14px}
.dk .zone{display:flex;flex-direction:column;align-items:center;gap:5px;width:100%}
.dk .zl{display:flex;align-items:center;gap:6px;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.72);white-space:nowrap}
.dk .zl .n{padding:1px 7px;border-radius:999px;background:rgba(0,0,0,.4);color:#fff;letter-spacing:0}
.dk .role{padding:2px 8px;border-radius:999px;font-size:10px;letter-spacing:.04em;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.2)}
.dk .role.att{background:rgba(255,107,107,.25);border-color:rgba(255,107,107,.6);color:#ffd0d0}
.dk .role.def{background:rgba(110,168,255,.22);border-color:rgba(110,168,255,.6);color:#d6e6ff}
.dk .opp{display:flex;justify-content:center;--cw:min(36px,8vw);padding-left:calc(var(--cw)*.62);min-height:calc(var(--cw)*1.42)}
.dk .opp .pcard{margin-left:calc(var(--cw)*-.62);cursor:default}
.dk .opp.rev{--cw:40px}
.dk .mid{display:flex;gap:min(14px,2.5vw);align-items:center;justify-content:center;width:100%;padding:8px 0;border-top:1px dashed rgba(255,255,255,.14);border-bottom:1px dashed rgba(255,255,255,.14)}
.dk .side{display:flex;flex-direction:column;align-items:center;gap:5px;flex:none;width:calc(var(--cw)*1.5)}
.dk .talon{position:relative;width:calc(var(--cw)*1.45);height:calc(var(--cw)*1.42)}
.dk .talon .tr{position:absolute;left:calc(var(--cw)*.38);top:calc(var(--cw)*.05);transform:rotate(90deg);cursor:default}
.dk .talon .bk{position:absolute;left:0;top:0;cursor:default}
.dk .talon .big{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:calc(var(--cw)*.8);border-radius:50%;}
.dk .cnt{position:absolute;right:-4px;bottom:-6px;z-index:3;min-width:22px;padding:2px 6px;border-radius:999px;background:#0e1226;border:1px solid rgba(255,255,255,.25);color:#fff;font-size:11px;font-weight:800;text-align:center}
.dk .bito{position:relative;width:var(--cw);height:calc(var(--cw)*1.42)}
.dk .bito .pcard{position:absolute;left:0;top:0;cursor:default}
.dk .bito .slot{border-color:rgba(255,255,255,.18)}
.dk .tbl{display:flex;flex-wrap:wrap;gap:6px 8px;justify-content:center;align-content:center;min-height:calc(var(--cw)*1.9);flex:1;padding:6px;border-radius:14px;background:rgba(0,0,0,.12);border:1px solid rgba(255,255,255,.06)}
.dk .tbl .empty{color:rgba(255,255,255,.4);font-size:13px;font-weight:600}
.dk .pair{position:relative;width:calc(var(--cw)*1.3);height:calc(var(--cw)*1.85)}
.dk .pair .pcard{position:absolute;left:0;top:0;cursor:default}
.dk .pair .pcard.d{left:calc(var(--cw)*.3);top:calc(var(--cw)*.42);transform:rotate(8deg)}
.dk .pair .pcard.new{animation:dkd .3s var(--ease) both}
.dk .pair .pcard.d.new{animation-name:dkd2}
.dk .pair .pcard.open{box-shadow:0 0 0 3px var(--bad),0 5px 12px rgba(0,0,0,.45)}
@keyframes dkd{from{transform:translateY(-40px) scale(.85);opacity:0}}
@keyframes dkd2{from{transform:translateY(40px) rotate(8deg) scale(.85);opacity:0}}
.dk .hand{display:flex;justify-content:center;padding:10px 0 2px;padding-left:calc(var(--cw)*var(--ov,0));min-height:calc(var(--cw)*1.42 + 12px)}
.dk .hand .pcard{margin-left:calc(var(--cw)*var(--ov,0)*-1)}
.dk .hand .pcard.ok{transform:translateY(-10px);box-shadow:0 0 0 2px var(--accent2),0 8px 16px rgba(0,0,0,.5)}
.dk .hand .pcard.ok:hover{transform:translateY(-16px)}
.dk .hand .pcard.dim{filter:brightness(.55) saturate(.6);cursor:not-allowed}
.dk .pcard.trump::after{content:"★";position:absolute;right:calc(var(--cw)*.06);top:calc(var(--cw)*.04);font-size:calc(var(--cw)*.18);color:#e5a00d}
.dk-act{display:flex;gap:8px;justify-content:center;min-height:44px}
@media (max-width:640px){.dk-sb{gap:5px;flex-wrap:nowrap;width:100%}.dk-sb .score{min-width:0;flex:1;padding:6px 4px}.dk-sb .score small{font-size:11px;white-space:nowrap}.dk-sb .score b{font-size:20px}.dk{padding:10px 5px 12px}.dk .side{width:calc(var(--cw)*1.2)}}
` }));
    const sb = U.scoreboard(); sb.classList.add('dk-sb');
    const wrap = U.el('div', { class: 'dk felt' });
    const oppLbl = U.el('div', { class: 'zl' }), oppEl = U.el('div', { class: 'opp' });
    const talonEl = U.el('div', { class: 'talon' }), tblEl = U.el('div', { class: 'tbl' }), bitoEl = U.el('div', { class: 'bito' });
    const handEl = U.el('div', { class: 'hand' }), actEl = U.el('div', { class: 'dk-act' }), meLbl = U.el('div', { class: 'zl' });
    wrap.append(U.el('div', { class: 'zone' }, [oppLbl, oppEl]),
      U.el('div', { class: 'mid' }, [U.el('div', { class: 'side' }, [U.el('div', { class: 'zl' }, 'Koloda'), talonEl]), tblEl, U.el('div', { class: 'side' }, [U.el('div', { class: 'zl' }, 'Bito'), bitoEl])]),
      U.el('div', { class: 'zone' }, [handEl, meLbl]));
    root.append(U.el('div', { class: 'toolbar' }, [U.el('button', { class: 'btn sm primary', onclick: () => { ctx.sound('click'); newGame(); } }, [U.icon('lu:rotate-ccw'), ' Yangi o\'yin'])]),
      sb, wrap, actEl, U.el('div', { class: 'hint-text' }, 'Yashil ramkali kartalarni yurish mumkin · ★ — kozir'));
    let bitoN = 0, seen = new Set(), bouts = 0, took = { p: 0, a: 0 };
    const v = c => c.rank === 1 ? 14 : c.rank;
    let gen = 0;
    const later = (fn, ms) => { const g = gen; return ctx.after(() => { if (g === gen) fn(); }, ms); };
    let deck, T, trumpCard, P, A, att, table, taking, limit, busy, over;
    const beats = (d, a) => (d.suit === a.suit && v(d) > v(a)) || (d.suit === T && a.suit !== T);
    const cost = c => c.suit === T ? v(c) + 20 : v(c);
    const defHand = () => att === 'p' ? A : P;
    const sortHand = h => h.sort((x, y) => (x.suit === T) - (y.suit === T) || x.suit - y.suit || v(x) - v(y));
    function canThrow(c) {
      if (!table.length) return true;
      if (table.length >= limit) return false;
      const und = table.filter(x => !x.d).length;
      if (und >= defHand().length) return false;
      return table.some(x => x.a.rank === c.rank || (x.d && x.d.rank === c.rank));
    }
    function newGame() {
      gen++;
      const d = U.shuffle(U.deck(6));
      P = d.splice(0, 6); A = d.splice(0, 6); deck = d; trumpCard = deck[0]; T = trumpCard.suit;
      over = false; bitoN = 0; bouts = 0; took = { p: 0, a: 0 }; seen = new Set(); ctx.sound('flip');
      const lt = h => Math.min(99, ...h.filter(c => c.suit === T).map(v));
      att = lt(A) < lt(P) ? 'a' : 'p';
      ctx.status(`Kozir: ${U.SUITS[T]}. ` + (att === 'p' ? 'Siz boshlaysiz.' : 'Kompyuter boshlaydi (kichik koziri bor).'));
      later(startBout, 400);
      table = []; taking = false; busy = true; render();
    }
    function startBout() {
      table = []; taking = false; limit = Math.min(6, defHand().length);
      if (att === 'a') { busy = true; render(); say('Kompyuter hujum qilmoqda...'); later(aiAttack, 800); }
      else { busy = false; render(); say('Sizning hujumingiz: karta tashlang.'); }
    }
    function say(t) { if (!over) ctx.status(`Kozir ${U.SUITS[T]} · ${t}`); }
    function refill(first, second) {
      let n = 0; for (const h of [first, second]) while (h.length < 6 && deck.length) { h.push(deck.pop()); n++; }
      if (n) ctx.after(() => ctx.sound('flip'), 200);
    }
    function endBout(kind) {
      const attH = att === 'p' ? P : A, defH = defHand();
      bouts++;
      if (kind === 'take') { took[att === 'p' ? 'a' : 'p']++; table.forEach(x => { defH.push(x.a); if (x.d) defH.push(x.d); }); ctx.sound('move'); }
      else { table.forEach(x => { bitoN += x.d ? 2 : 1; }); ctx.sound('coin'); }
      table = []; taking = false;
      refill(attH, defH);
      if (kind === 'bito') att = att === 'p' ? 'a' : 'p';
      if (checkOver()) return;
      startBout();
    }
    function checkOver() {
      if (deck.length) return false;
      if (P.length && A.length) return false;
      over = true; busy = true; render();
      const sum = `${bouts} yurish, siz ${took.p} marta, kompyuter ${took.a} marta oldi.`;
      if (!P.length && !A.length) ctx.draw('Durang! Ikkalangiz ham kartalarni bir vaqtda tugatdingiz. ' + sum);
      else if (!P.length) { const w = (U.best('durak') || 0) + 1; U.best('durak', w); render(); ctx.toast('G\'alabalar: ' + w, 1800, 'lu:trophy'); ctx.win(`Siz yutdingiz! Kompyuter — durak (${A.length} karta qoldi). ` + sum); }
      else ctx.lose(`Yutqazdingiz — siz durak qoldingiz (${P.length} karta). ` + sum);
      return true;
    }
    // ---- AI ----
    function aiPickAttack() {
      if (!table.length) {
        const non = A.filter(c => c.suit !== T).sort((x, y) => v(x) - v(y));
        if (non.length) {
          // prefer a rank it holds several of
          const cnt = {}; non.forEach(c => cnt[c.rank] = (cnt[c.rank] || 0) + 1);
          const multi = non.find(c => cnt[c.rank] > 1 && v(c) <= 10);
          return multi || non[0];
        }
        return A.slice().sort((x, y) => v(x) - v(y))[0] || null;
      }
      let cand = A.filter(canThrow);
      if (deck.length && !taking) cand = cand.filter(c => c.suit !== T && v(c) <= 11);
      else if (deck.length) cand = cand.filter(c => c.suit !== T);
      cand.sort((x, y) => cost(x) - cost(y));
      return cand[0] || null;
    }
    function aiAttack() {
      if (over) return;
      const c = aiPickAttack();
      if (!c) { say('Kompyuter: "Bito".'); endBout('bito'); return; }
      A.splice(A.indexOf(c), 1); table.push({ a: c, d: null }); ctx.sound('place');
      busy = false; render();
      say(table.length === 1 ? `Kompyuter ${U.cardLabel(c)} bilan hujum qildi. Qaytaring yoki "Olaman".` : `Kompyuter yana tashladi: ${U.cardLabel(c)}. Qaytaring yoki "Olaman".`);
    }
    function aiThrowWhileTaking() {
      if (over) return;
      const c = aiPickAttack();
      if (c) { A.splice(A.indexOf(c), 1); table.push({ a: c, d: null }); ctx.sound('place'); render(); say(`Kompyuter qo'shimcha tashladi: ${U.cardLabel(c)}`); later(aiThrowWhileTaking, 600); }
      else { say('Siz kartalarni oldingiz.'); endBout('take'); }
    }
    function aiDefend() {
      if (over) return;
      const x = table.find(t => !t.d);
      if (!x) { busy = false; render(); return; }
      const cand = A.filter(c => beats(c, x.a)).sort((p, q) => cost(p) - cost(q));
      const best = cand[0];
      const reluct = best && best.suit === T && x.a.suit !== T && v(best) >= 12 && deck.length > 6;
      if (!best || reluct) {
        taking = true; busy = false; render();
        say('Kompyuter oladi. Yana karta qo\'shishingiz mumkin, keyin "Bo\'ldi".');
        if (!P.some(canThrow)) { busy = true; later(() => endBout('take'), 900); }
        return;
      }
      A.splice(A.indexOf(best), 1); x.d = best; ctx.sound('capture'); busy = false; render();
      if (!P.some(canThrow)) { busy = true; say(`Kompyuter ${U.cardLabel(best)} bilan urdi. Bito.`); later(() => endBout('bito'), 1000); }
      else say(`Kompyuter ${U.cardLabel(best)} bilan urdi. Yana tashlang yoki "Bito".`);
    }
    // ---- player ----
    function clickCard(c) {
      if (over || busy) return;
      if (att === 'p') {
        if (!canThrow(c)) { ctx.sound('error'); say(table.length >= limit || table.filter(x => !x.d).length >= A.length ? 'Boshqa karta tashlab bo\'lmaydi.' : 'Faqat stoldagi qiymatdagi kartani tashlash mumkin.'); return; }
        P.splice(P.indexOf(c), 1); table.push({ a: c, d: null }); ctx.sound('place');
        if (taking) {
          render();
          if (!P.some(canThrow)) { busy = true; say('Kompyuter kartalarni oladi.'); later(() => endBout('take'), 800); }
          else say('Kompyuter oladi. Yana qo\'shing yoki "Bo\'ldi".');
          return;
        }
        busy = true; render(); say('Kompyuter o\'ylayapti...');
        later(aiDefend, 700);
      } else {
        if (taking) return;
        const x = table.find(t => !t.d);
        if (!x) { say('Kuting...'); return; }
        if (!beats(c, x.a)) { ctx.sound('error'); say(`${U.cardLabel(c)} bilan ${U.cardLabel(x.a)} ni urib bo'lmaydi.`); return; }
        P.splice(P.indexOf(c), 1); x.d = c; ctx.sound('capture'); busy = true; render();
        say('Kompyuter o\'ylayapti...');
        later(aiAttack, 700);
      }
    }
    function playerTake() {
      if (over || busy || att !== 'a' || taking || !table.some(t => !t.d)) return;
      taking = true; busy = true; render();
      say('Siz olasiz. Kompyuter qo\'shimcha tashlashi mumkin...');
      later(aiThrowWhileTaking, 600);
    }
    function render() {
      const roleEl = who => over ? null : (att === who ? U.el('span', { class: 'role att' }, [U.icon('gi:crossed-swords', { size: 13 }), ' Hujum']) : U.el('span', { class: 'role def' }, [U.icon('lu:shield', { size: 13 }), ' Himoya']));
      const myAct = !over && !busy;
      const b = U.best('durak');
      sb.set([
        { label: 'Siz', value: P.length, cls: 'p1', active: myAct },
        { label: 'Koloda', value: deck.length },
        { label: 'Kozir', value: U.SUITS[T] },
        { label: 'Komp.', value: A.length, cls: 'p2', active: !over && busy },
        { label: 'G\'alaba', value: b || 0, cls: 'best' },
      ]);
      oppLbl.innerHTML = ''; oppLbl.append(U.icon('lu:bot', { size: 14 }), ' Kompyuter', U.el('span', { class: 'n' }, A.length)); const r1 = roleEl('a'); if (r1) oppLbl.append(r1);
      oppEl.innerHTML = ''; oppEl.classList.toggle('rev', over);
      if (over) A.forEach(c => oppEl.append(U.cardEl(c, true)));
      else A.forEach(() => oppEl.append(U.cardEl(null, false)));
      talonEl.innerHTML = '';
      if (deck.length) {
        talonEl.append(U.cardEl(trumpCard, true, { class: 'pcard tr' + (U.isRed(trumpCard) ? ' red' : '') }));
        if (deck.length > 1) talonEl.append(U.cardEl(null, false, { class: 'pcard back bk' }));
        talonEl.append(U.el('span', { class: 'cnt' }, deck.length));
      } else talonEl.append(U.el('div', { class: 'big', style: `color:${T === 1 || T === 2 ? '#ff6b6b' : '#e8eaf6'}`, title: 'kozir' }, U.SUITS[T]));
      bitoEl.innerHTML = '';
      if (bitoN) { for (let i = 0; i < Math.min(3, Math.ceil(bitoN / 6)); i++) bitoEl.append(U.cardEl(null, false, { style: `transform:rotate(${[-8, 6, -2][i]}deg)` })); bitoEl.append(U.el('span', { class: 'cnt' }, bitoN)); }
      else bitoEl.append(U.el('div', { class: 'slot' }));
      tblEl.innerHTML = '';
      table.forEach(x => {
        const p = U.el('div', { class: 'pair' });
        const ea = U.cardEl(x.a, true, { class: 'pcard a' + (U.isRed(x.a) ? ' red' : '') + (x.a.suit === T ? ' trump' : '') + (!x.d && !taking ? ' open' : '') });
        if (!seen.has(x.a)) { ea.classList.add('new'); seen.add(x.a); }
        p.append(ea);
        if (x.d) { const ed = U.cardEl(x.d, true, { class: 'pcard d' + (U.isRed(x.d) ? ' red' : '') + (x.d.suit === T ? ' trump' : '') }); if (!seen.has(x.d)) { ed.classList.add('new'); seen.add(x.d); } p.append(ed); }
        tblEl.append(p);
      });
      if (!table.length) { tblEl.append(U.el('div', { class: 'empty' }, over ? 'O\'yin tugadi' : 'Stol bo\'sh')); seen = new Set(); }
      sortHand(P);
      handEl.innerHTML = '';
      const n = P.length;
      handEl.style.setProperty('--ov', n > 6 ? Math.min(.72, (n - 6.2) / (n - 1)).toFixed(3) : '-0.06');
      const und = table && table.find(t => !t.d);
      P.forEach(c => {
        const e = U.cardEl(c, true, { onclick: () => clickCard(c) });
        if (c.suit === T) e.classList.add('trump');
        if (myAct) {
          const okk = att === 'p' ? canThrow(c) : (!taking && und && beats(c, und.a));
          e.classList.add(okk ? 'ok' : 'dim');
        }
        handEl.append(e);
      });
      meLbl.innerHTML = ''; meLbl.append(U.icon('lu:user', { size: 14 }), ' Siz', U.el('span', { class: 'n' }, P.length)); const r2 = roleEl('p'); if (r2) meLbl.append(r2);
      actEl.innerHTML = '';
      if (over) { actEl.append(U.el('button', { class: 'btn primary', onclick: newGame }, [U.icon('lu:rotate-ccw'), ' Yana o\'ynash'])); return; }
      if (busy) return;
      if (att === 'p' && table.length) {
        if (taking) actEl.append(U.el('button', { class: 'btn primary lg', onclick: () => { if (!busy) { busy = true; endBout('take'); } } }, [U.icon('lu:check'), ' Bo\'ldi (olsin)']));
        else if (table.every(t => t.d)) actEl.append(U.el('button', { class: 'btn success lg', onclick: () => { if (!busy) { busy = true; endBout('bito'); } } }, [U.icon('lu:check-check'), ' Bito']));
      }
      if (att === 'a' && !taking && table.some(t => !t.d)) actEl.append(U.el('button', { class: 'btn danger lg', onclick: playerTake }, [U.icon('lu:hand'), ' Olaman']));
    }
    // keyboard: Probel/Enter — «Bito» yoki «Bo'ldi», T — «Olaman»
    ctx.on(window, 'keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || over || busy) return;
      const k = e.key.toLowerCase();
      if (k === ' ' || k === 'enter') {
        const b = actEl.querySelector('.btn.success, .btn.primary'); if (!b) return;
        e.preventDefault(); if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); b.click();
      } else if (k === 't') { e.preventDefault(); playerTake(); }
    });
    newGame();
  },
});
