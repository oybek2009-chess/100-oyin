// Sakkizlar — Crazy Eights vs 1–3 computer players
GAMES.register({
  n: 47, id: 'eights', name: 'Sakkizlar', cat: 'karta', icon: '8️⃣', players: '2–4 kishi',
  desc: 'Mast yoki qiymatni moslab tashlang, 8 — istalgan mastni tanlash. Birinchi bo\'lib qo\'lni bo\'shating.',
  rules: 'Har kimga karta tarqatiladi (2 kishida 7 tadan, ko\'proqda 5 tadan), bitta karta ochib qo\'yiladi.\n' +
    'Navbatingizda ochiq kartaga mast yoki qiymati mos keladigan kartani tashlang.\n' +
    '8 — joker: istalgan payt tashlanadi va keyingi mastni o\'zingiz tanlaysiz.\n' +
    'Mos karta bo\'lmasa (yoki xohlasangiz) dastadan 1 ta karta oling. Shundan keyin mos kartani tashlashingiz yoki "O\'tkazish" mumkin.\n' +
    'Dasta tugasa, tashlangan kartalar (ustkisidan tashqari) aralashtirilib yangi dasta bo\'ladi.\n' +
    'Qo\'lini birinchi bo\'shatgan yutadi. Hamma ketma-ket o\'tkazsa — kartasi eng kam qolgan yutadi.\n' +
    'Boshqaruv: kartani bosing; 8 uchun mastni tanlang; dastani bosib karta oling.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.e8{--cw:min(64px,calc((100vw - 50px)/7));display:flex;flex-direction:column;gap:12px;align-items:center;width:100%;max-width:600px}
.e8 .pcard{width:var(--cw);height:calc(var(--cw)*1.4375);font-size:calc(var(--cw)*.26);padding:calc(var(--cw)*.05) calc(var(--cw)*.08);transition:transform .15s,opacity .15s}
.e8 .pcard span:nth-child(2){font-size:calc(var(--cw)*.42)!important}
.e8 .opp{display:flex;gap:10px;align-items:center;padding:6px 12px;border-radius:10px;background:var(--panel)}
.e8 .opp.turn{outline:2px solid var(--accent)}
.e8 .mini{display:flex;padding-left:14px}
.e8 .mini .pcard{--cw:26px;margin-left:-14px;cursor:default}\n.e8 .mini.rev .pcard{--cw:40px;margin-left:-10px}
.e8 .hand{display:flex;flex-wrap:wrap;justify-content:center;gap:5px}
.e8 .hand .pcard.dim{opacity:.45}
.e8 .hand .pcard.ok:hover{transform:translateY(-6px)}
.e8 .suit{font-size:30px;padding:2px 12px;border-radius:10px;background:var(--panel2)}
.e8 .pcard.deal{animation:e8d .3s ease-out}
@keyframes e8d{from{transform:translateY(-20px);opacity:0}}
` }));
    const wrap = U.el('div', { class: 'e8' });
    const nSel = U.el('select', { onchange: newGame }, [1, 2, 3].map(n => U.el('option', { value: n, text: `${n} ta raqib` })));
    root.append(U.el('div', { class: 'row' }, [nSel, U.el('button', { class: 'btn primary', onclick: newGame }, 'Yangi o\'yin')]), wrap);
    const oppsEl = U.el('div', { class: 'row' });
    const center = U.el('div', { class: 'row', style: 'gap:16px' });
    const handEl = U.el('div', { class: 'hand' });
    const actEl = U.el('div', { class: 'row' });
    wrap.append(oppsEl, center, actEl, handEl);
    const NAMES = ['Siz', 'Kompyuter 1', 'Kompyuter 2', 'Kompyuter 3'];

    let gen = 0;
    const later = (fn, ms) => { const g = gen; return ctx.after(() => { if (g === gen) fn(); }, ms); };
    let hands, stock, discard, suit, turn, drawn, passes, over, choosing, N;
    const top = () => discard[discard.length - 1];
    const ok = c => c.rank === 8 || c.suit === suit || c.rank === top().rank;

    function newGame() {
      gen++;
      N = +nSel.value + 1;
      const d = U.shuffle(U.deck());
      const k = N === 2 ? 7 : 5;
      hands = Array.from({ length: N }, () => d.splice(0, k));
      let i = d.findIndex(c => c.rank !== 8); discard = d.splice(i, 1); stock = d;
      suit = top().suit; turn = 0; drawn = false; passes = 0; over = false; choosing = false;
      render(); ctx.status('Sizning navbatingiz.');
    }
    function drawCard(p) {
      if (!stock.length) {
        if (discard.length <= 1) return null;
        const t = discard.pop(); stock = U.shuffle(discard); discard = [t];
      }
      const c = stock.pop(); hands[p].push(c); return c;
    }
    function play(p, c, newSuit) {
      const h = hands[p]; h.splice(h.indexOf(c), 1);
      discard.push(c); suit = c.rank === 8 ? newSuit : c.suit; passes = 0;
      const msg = p === 0 ? '' : `${NAMES[p]}: ${U.cardLabel(c)}` + (c.rank === 8 ? ` — mast ${U.SUITS[suit]}` : '');
      if (!h.length) {
        over = true; render();
        if (p === 0) { const w = (U.best('eights') || 0) + 1; U.best('eights', w); ctx.status(`Siz yutdingiz! 🎉 (jami g'alabalar: ${w})`); }
        else ctx.status(`${NAMES[p]} yutdi. Yutqazdingiz.`);
        return;
      }
      next(msg);
    }
    function pass(p) {
      passes++;
      if (passes >= N && !stock.length && discard.length <= 1) {
        over = true;
        const cnt = hands.map(h => h.length), m = Math.min(...cnt);
        const ws = cnt.map((c, i) => c === m ? i : -1).filter(i => i >= 0);
        render();
        ctx.status('Hech kim yura olmaydi. ' + (ws.includes(0) ? (ws.length > 1 ? 'Durang!' : 'Siz yutdingiz! 🎉') : `${NAMES[ws[0]]} yutdi (kam karta). Yutqazdingiz.`));
        return;
      }
      next(`${NAMES[p]} o'tkazdi.`);
    }
    function next(msg) {
      turn = (turn + 1) % N; drawn = false;
      render();
      if (turn === 0) ctx.status((msg ? msg + ' · ' : '') + 'Sizning navbatingiz.');
      else { ctx.status((msg ? msg + ' · ' : '') + `${NAMES[turn]} o'ylayapti...`); later(aiTurn, 900); }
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
      render();
      if (d && ok(d)) later(() => { if (!over) play(p, d, bestSuit(p)); }, 600);
      else later(() => { if (!over) pass(p); }, 500);
    }
    function clickCard(c) {
      if (over || turn !== 0 || choosing) return;
      if (!ok(c)) { ctx.status('Bu karta mos emas: mast ' + U.SUITS[suit] + (top().rank === 8 ? '' : ' yoki ' + U.RANKS[top().rank]) + ' kerak (yoki 8).'); return; }
      if (c.rank === 8) { choosing = c; render(); ctx.status('Mastni tanlang:'); return; }
      play(0, c);
    }
    function clickDraw() {
      if (over || turn !== 0 || choosing) return;
      if (drawn) { ctx.status('Bir yurishda faqat 1 ta karta olish mumkin. Tashlang yoki o\'tkazing.'); return; }
      const c = drawCard(0); drawn = true;
      render();
      ctx.status(c ? `Siz ${U.cardLabel(c)} oldingiz. ` + (hands[0].some(ok) ? 'Tashlang yoki o\'tkazing.' : 'Mos karta yo\'q — o\'tkazing.') : 'Dasta bo\'sh. O\'tkazing.');
    }
    function render() {
      oppsEl.innerHTML = '';
      for (let p = 1; p < N; p++) {
        const mini = U.el('div', { class: 'mini' });
        hands[p].slice(0, 12).forEach(() => mini.append(U.cardEl(null, false)));
        oppsEl.append(U.el('div', { class: 'opp' + (turn === p && !over ? ' turn' : '') }, [U.el('span', { text: `${NAMES[p]}: ${hands[p].length}` }), mini]));
      }
      center.innerHTML = '';
      center.append(U.el('div', { style: 'text-align:center' }, [stock.length ? U.cardEl(null, false, { onclick: clickDraw, title: 'Karta olish' }) : U.el('div', { class: 'pcard', style: 'background:none;border:2px dashed #3a4170;box-shadow:none', onclick: clickDraw }), U.el('div', { class: 'muted', style: 'font-size:12px', text: `Dasta: ${stock.length}` })]));
      const t = U.cardEl(top(), true); t.classList.add('deal'); t.style.cursor = 'default';
      center.append(t, U.el('div', { style: 'text-align:center' }, [U.el('div', { class: 'muted', style: 'font-size:12px', text: 'Mast' }), U.el('div', { class: 'suit', style: U.isRed({ suit }) ? 'color:#ff6b6b' : '', text: U.SUITS[suit] })]));
      actEl.innerHTML = '';
      if (choosing) {
        U.SUITS.forEach((s, i) => actEl.append(U.el('button', { class: 'btn', style: 'font-size:22px;' + (i === 1 || i === 2 ? 'color:#ff6b6b' : ''), onclick: () => { const c = choosing; choosing = false; play(0, c, i); } }, s)));
        actEl.append(U.el('button', { class: 'btn', onclick: () => { choosing = false; render(); ctx.status('Sizning navbatingiz.'); } }, 'Bekor'));
      } else if (turn === 0 && !over) {
        actEl.append(U.el('button', { class: 'btn', onclick: clickDraw }, drawn ? 'Karta olindi' : '🂠 Karta olish'));
        const canPass = drawn || (!stock.length && discard.length <= 1);
        actEl.append(U.el('button', { class: 'btn' + (canPass ? ' primary' : ''), onclick: () => { if (turn === 0 && !over && !choosing) { if (!canPass) { ctx.status('Avval karta oling.'); return; } pass(0); } } }, 'O\'tkazish'));
      }
      handEl.innerHTML = '';
      const sorted = hands[0].slice().sort((a, b) => a.suit - b.suit || a.rank - b.rank);
      sorted.forEach(c => {
        const my = turn === 0 && !over;
        const e = U.cardEl(c, true, { onclick: () => clickCard(c) });
        if (my) e.classList.add(ok(c) ? 'ok' : 'dim');
        if (choosing === c) e.classList.add('sel');
        handEl.append(e);
      });
      if (over) for (let p = 1; p < N; p++) {
        // reveal remaining cards of opponents
        const mini = oppsEl.children[p - 1].querySelector('.mini'); mini.innerHTML = ''; mini.classList.add('rev');
        hands[p].forEach(c => mini.append(U.cardEl(c, true)));
      }
    }
    newGame();
  },
});
