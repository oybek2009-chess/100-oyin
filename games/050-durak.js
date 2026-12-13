// Durak — podkidnoy durak for 2 (player vs computer), 36 cards
GAMES.register({
  n: 50, id: 'durak', name: 'Durak', cat: 'karta', icon: '🃎', players: '1 kishi',
  desc: '36 kartali "podkidnoy durak": kompyuterga qarshi, kozir bilan.',
  rules: '36 karta (6 dan A gacha). Har kimga 6 tadan karta, dastaning ostki kartasi ochiladi — uning masti kozir.\n' +
    'Kartalar kuchi: 6 < 7 < 8 < 9 < 10 < J < Q < K < A. Kozir istalgan kozir bo\'lmagan kartani uradi.\n' +
    'Hujumchi karta tashlaydi. Himoyachi uni shu mastning kattaroq kartasi yoki kozir bilan urishi kerak, aks holda "Olaman" deb stoldagi hamma kartani oladi.\n' +
    'Hujumchi stolda bor qiymatdagi kartalarni qo\'shimcha tashlashi mumkin (podkidnoy). Bir yurishda ko\'pi bilan 6 ta va himoyachining kartalaridan ko\'p bo\'lmagan hujum kartasi.\n' +
    'Hammasi urilsa — "Bito": kartalar chiqib ketadi va himoyachi navbatdagi hujumchi bo\'ladi. Olgan o\'yinchi navbatni yo\'qotadi.\n' +
    'Har yurishdan keyin avval hujumchi, keyin himoyachi dastadan 6 tagacha karta oladi.\n' +
    'Dasta tugagach, kartasini birinchi tugatgan yutadi; oxirida kartasi qolgan — "durak".\n' +
    'Birinchi bo\'lib eng kichik kozirli o\'yinchi hujum qiladi.\n' +
    'Soddalashtirilgan: faqat 2 kishi, "perevodnoy" (o\'tkazish) yo\'q, birinchi yurish ham 6 kartagacha.\n' +
    'Boshqaruv: kartani bosing — hujumda tashlanadi, himoyada urilmagan kartaga qo\'yiladi. Tugmalar: "Bito", "Olaman", "Bo\'ldi".',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.dk{--cw:min(60px,calc((100vw - 50px)/7));display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:600px}
.dk .pcard{width:var(--cw);height:calc(var(--cw)*1.4375);font-size:calc(var(--cw)*.27);padding:calc(var(--cw)*.05) calc(var(--cw)*.08);transition:transform .15s,opacity .15s}
.dk .pcard span:nth-child(2){font-size:calc(var(--cw)*.42)!important}
.dk .opp{display:flex;padding-left:20px;min-height:40px}
.dk .opp .pcard{--cw:30px;margin-left:-20px;cursor:default}
.dk .mid{display:flex;gap:14px;align-items:center;justify-content:center;width:100%}
.dk .talon{position:relative;width:calc(var(--cw)*1.7);height:calc(var(--cw)*1.5);flex:none}
.dk .talon .tr{position:absolute;left:calc(var(--cw)*.5);top:calc(var(--cw)*.2);transform:rotate(90deg);cursor:default}
.dk .talon .bk{position:absolute;left:0;top:0;cursor:default}
.dk .tbl{display:flex;flex-wrap:wrap;gap:6px 10px;justify-content:center;min-height:calc(var(--cw)*1.9);flex:1;align-content:center;padding:6px;border-radius:12px;background:rgba(90,209,166,.06)}
.dk .pair{position:relative;width:calc(var(--cw)*1.3);height:calc(var(--cw)*1.85)}
.dk .pair .pcard{position:absolute;left:0;top:0;cursor:default}
.dk .pair .pcard.d{left:calc(var(--cw)*.3);top:calc(var(--cw)*.4);animation:dkd .25s ease-out}
.dk .pair .pcard.a{animation:dkd .25s ease-out}
@keyframes dkd{from{transform:translateY(-14px) scale(.9);opacity:0}}
.dk .hand{display:flex;flex-wrap:wrap;gap:4px;justify-content:center}
.dk .hand .pcard.ok:hover{transform:translateY(-6px)}
.dk .hand .pcard.dim{opacity:.5}
.dk .info{color:var(--muted);font-size:14px;text-align:center}
` }));
    const wrap = U.el('div', { class: 'dk' });
    const oppLbl = U.el('div', { class: 'info' }), oppEl = U.el('div', { class: 'opp' });
    const talonEl = U.el('div', { class: 'talon' }), tblEl = U.el('div', { class: 'tbl' });
    const handEl = U.el('div', { class: 'hand' }), actEl = U.el('div', { class: 'row' }), meLbl = U.el('div', { class: 'info' });
    wrap.append(oppLbl, oppEl, U.el('div', { class: 'mid' }, [talonEl, tblEl]), actEl, handEl, meLbl);
    root.append(U.el('div', { class: 'row' }, [U.el('button', { class: 'btn primary', onclick: newGame }, 'Yangi o\'yin')]), wrap);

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
      over = false;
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
      for (const h of [first, second]) while (h.length < 6 && deck.length) h.push(deck.pop());
    }
    function endBout(kind) {
      const attH = att === 'p' ? P : A, defH = defHand();
      if (kind === 'take') table.forEach(x => { defH.push(x.a); if (x.d) defH.push(x.d); });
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
      if (!P.length && !A.length) ctx.status('Durang! Ikkalangiz ham kartalarni tugatdingiz.');
      else if (!P.length) { const w = (U.best('durak') || 0) + 1; U.best('durak', w); ctx.status(`Siz yutdingiz! 🎉 Kompyuter — durak. (g'alabalar: ${w})`); }
      else ctx.status('Yutqazdingiz — siz durak qoldingiz 😅');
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
      A.splice(A.indexOf(c), 1); table.push({ a: c, d: null });
      busy = false; render();
      say(table.length === 1 ? `Kompyuter ${U.cardLabel(c)} bilan hujum qildi. Qaytaring yoki "Olaman".` : `Kompyuter yana tashladi: ${U.cardLabel(c)}. Qaytaring yoki "Olaman".`);
    }
    function aiThrowWhileTaking() {
      if (over) return;
      const c = aiPickAttack();
      if (c) { A.splice(A.indexOf(c), 1); table.push({ a: c, d: null }); render(); say(`Kompyuter qo'shimcha tashladi: ${U.cardLabel(c)}`); later(aiThrowWhileTaking, 600); }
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
      A.splice(A.indexOf(best), 1); x.d = best; busy = false; render();
      if (!P.some(canThrow)) { busy = true; say(`Kompyuter ${U.cardLabel(best)} bilan urdi. Bito.`); later(() => endBout('bito'), 1000); }
      else say(`Kompyuter ${U.cardLabel(best)} bilan urdi. Yana tashlang yoki "Bito".`);
    }
    // ---- player ----
    function clickCard(c) {
      if (over || busy) return;
      if (att === 'p') {
        if (!canThrow(c)) { say(table.length >= limit || table.filter(x => !x.d).length >= A.length ? 'Boshqa karta tashlab bo\'lmaydi.' : 'Faqat stoldagi qiymatdagi kartani tashlash mumkin.'); return; }
        P.splice(P.indexOf(c), 1); table.push({ a: c, d: null });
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
        if (!beats(c, x.a)) { say(`${U.cardLabel(c)} bilan ${U.cardLabel(x.a)} ni urib bo'lmaydi.`); return; }
        P.splice(P.indexOf(c), 1); x.d = c; busy = true; render();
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
      oppEl.innerHTML = ''; A.forEach(() => oppEl.append(U.cardEl(null, false)));
      oppLbl.textContent = `Kompyuter: ${A.length} karta` + (!over && att === 'a' ? ' · hujumchi' : !over ? ' · himoyachi' : '');
      if (over) { oppEl.innerHTML = ''; oppEl.style.paddingLeft = '0'; A.forEach(c => oppEl.append(U.cardEl(c, true, { style: 'margin-left:2px;--cw:40px' }))); }
      talonEl.innerHTML = '';
      if (deck.length) {
        talonEl.append(U.cardEl(trumpCard, true, { class: 'pcard tr' + (U.isRed(trumpCard) ? ' red' : '') }));
        if (deck.length > 1) talonEl.append(U.cardEl(null, false, { class: 'pcard back bk' }));
        talonEl.append(U.el('div', { style: 'position:absolute;bottom:-18px;left:0;font-size:12px', class: 'muted', text: `Dasta: ${deck.length}` }));
      } else talonEl.append(U.el('div', { style: `font-size:40px;text-align:center;color:${T === 1 || T === 2 ? '#ff6b6b' : '#e8eaf6'}`, text: U.SUITS[T] }), U.el('div', { class: 'muted', style: 'font-size:12px;text-align:center', text: 'kozir' }));
      tblEl.innerHTML = '';
      table.forEach(x => {
        const p = U.el('div', { class: 'pair' });
        p.append(U.cardEl(x.a, true, { class: 'pcard a' + (U.isRed(x.a) ? ' red' : '') }));
        if (x.d) p.append(U.cardEl(x.d, true, { class: 'pcard d' + (U.isRed(x.d) ? ' red' : '') }));
        tblEl.append(p);
      });
      if (!table.length) tblEl.append(U.el('div', { class: 'muted', style: 'font-size:13px', text: 'Stol bo\'sh' }));
      sortHand(P);
      handEl.innerHTML = '';
      const und = table && table.find(t => !t.d);
      P.forEach(c => {
        const e = U.cardEl(c, true, { onclick: () => clickCard(c) });
        if (!over && !busy) {
          const okk = att === 'p' ? canThrow(c) : (!taking && und && beats(c, und.a));
          e.classList.add(okk ? 'ok' : 'dim');
        }
        handEl.append(e);
      });
      meLbl.textContent = `Siz: ${P.length} karta` + (!over ? (att === 'p' ? ' · hujumchi' : ' · himoyachi') : '');
      actEl.innerHTML = '';
      if (over || busy) return;
      if (att === 'p' && table.length) {
        if (taking) actEl.append(U.el('button', { class: 'btn primary', onclick: () => { if (!busy) { busy = true; endBout('take'); } } }, 'Bo\'ldi (olsin)'));
        else if (table.every(t => t.d)) actEl.append(U.el('button', { class: 'btn primary', onclick: () => { if (!busy) { busy = true; endBout('bito'); } } }, 'Bito'));
      }
      if (att === 'a' && !taking && table.some(t => !t.d)) actEl.append(U.el('button', { class: 'btn primary', onclick: playerTake }, 'Olaman'));
    }
    newGame();
  },
});
