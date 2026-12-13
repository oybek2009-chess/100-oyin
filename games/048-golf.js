// Golf solitari — Golf solitaire
GAMES.register({
  n: 48, id: 'golf', name: 'Golf solitari', cat: 'karta', icon: '⛳', players: '1 kishi',
  desc: 'Bir pog\'ona katta yoki kichik kartani tashlab, ustunlarni tozalang.',
  rules: 'Stolda 7 ustun, har birida 5 tadan ochiq karta. Qolgan kartalar — dasta, bittasi pastga ochib qo\'yilgan.\n' +
    'Istalgan ustunning eng pastki kartasini ochiq karta ustiga qo\'yish mumkin, agar u bir pog\'ona katta yoki kichik bo\'lsa (masti ahamiyatsiz). Masalan, 7 ustiga 6 yoki 8.\n' +
    'A faqat 2 bilan, K faqat Q bilan bog\'lanadi (aylanma yo\'q). Klassik qoida: K (qirol) ustiga hech narsa qo\'yilmaydi.\n' +
    'Yurish qolmasa, dastadan yangi karta oching.\n' +
    'Hisob: stolda qolgan kartalar soni (qancha kam — shuncha yaxshi). Hammasini tozalasangiz, dastada qolgan kartalar minus ochko bo\'ladi.\n' +
    'Boshqaruv: kartani yoki dastani bosing. "Bekor qilish" — orqaga.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.gf{--cw:min(64px,calc((100vw - 56px)/7 - 5px));display:flex;flex-direction:column;gap:16px;align-items:center}
.gf .pcard,.gf .slot{width:var(--cw);height:calc(var(--cw)*1.4375);font-size:calc(var(--cw)*.26);padding:calc(var(--cw)*.05) calc(var(--cw)*.08);border-radius:calc(var(--cw)*.12);transition:transform .15s,box-shadow .15s}
.gf .pcard span:nth-child(2){font-size:calc(var(--cw)*.42)!important}
.gf .slot{border:2px dashed #3a4170;flex:none}
.gf .g7{display:grid;grid-template-columns:repeat(7,var(--cw));gap:5px}
.gf .col{display:flex;flex-direction:column;min-height:calc(var(--cw)*1.4375)}
.gf .col .pcard+.pcard{margin-top:calc(var(--cw)*-1.0)}
.gf .pcard.can{box-shadow:0 0 0 3px var(--accent2)}
.gf .pcard.nocl{cursor:default}
.gf .deal{animation:gfd .25s ease-out}
@keyframes gfd{from{transform:translateY(-16px);opacity:.3}}
` }));
    const wrap = U.el('div', { class: 'gf' });
    const tabEl = U.el('div', { class: 'g7' });
    const botEl = U.el('div', { class: 'row', style: 'gap:18px' });
    root.append(U.el('div', { class: 'row' }, [
      U.el('button', { class: 'btn primary', onclick: deal }, 'Yangi o\'yin'),
      U.el('button', { class: 'btn', onclick: undo }, '↶ Bekor qilish')]), wrap);
    wrap.append(tabEl, botEl);
    let st, hist, over;
    const can = c => { const w = st.waste[st.waste.length - 1]; return w.rank !== 13 && Math.abs(c.rank - w.rank) === 1; };
    function deal() {
      const d = U.shuffle(U.deck());
      st = { tab: Array.from({ length: 7 }, () => d.splice(0, 5)), waste: [d.pop()], stock: d };
      hist = []; over = false; render();
    }
    const save = () => hist.push(JSON.stringify(st));
    function undo() { if (!hist.length || over) return; st = JSON.parse(hist.pop()); render(); }
    function playCol(i) {
      if (over) return;
      const col = st.tab[i]; if (!col.length) return;
      const c = col[col.length - 1];
      if (!can(c)) { ctx.status(st.waste[st.waste.length - 1].rank === 13 ? 'K ustiga hech narsa qo\'yilmaydi — dastadan oching.' : 'Bu karta mos emas (±1 bo\'lishi kerak).'); return; }
      save(); st.waste.push(col.pop()); render();
    }
    function flip() {
      if (over || !st.stock.length) return;
      save(); st.waste.push(st.stock.pop()); render();
    }
    function left() { return st.tab.reduce((a, c) => a + c.length, 0); }
    function render() {
      tabEl.innerHTML = ''; botEl.innerHTML = '';
      st.tab.forEach((col, i) => {
        const ce = U.el('div', { class: 'col' });
        if (!col.length) ce.append(U.el('div', { class: 'slot' }));
        col.forEach((c, k) => {
          const isTop = k === col.length - 1;
          const e = U.cardEl(c, true, isTop ? { onclick: () => playCol(i) } : {});
          if (isTop && can(c)) e.classList.add('can');
          if (!isTop) e.classList.add('nocl');
          ce.append(e);
        });
        tabEl.append(ce);
      });
      botEl.append(
        U.el('div', { style: 'text-align:center' }, [st.stock.length ? U.cardEl(null, false, { onclick: flip }) : U.el('div', { class: 'slot' }), U.el('div', { class: 'muted', style: 'font-size:13px', text: `Dasta: ${st.stock.length}` })]),
        U.el('div', { style: 'text-align:center' }, [Object.assign(U.cardEl(st.waste[st.waste.length - 1]), { className: 'pcard nocl deal' + (U.isRed(st.waste[st.waste.length - 1]) ? ' red' : '') }), U.el('div', { class: 'muted', style: 'font-size:13px', text: 'Ochiq' })]));
      const n = left();
      const movable = st.tab.some(c => c.length && can(c[c.length - 1]));
      if (n === 0) {
        over = true; const score = -st.stock.length;
        const b = U.best('golf', score, false);
        ctx.status(`Siz yutdingiz! 🎉 Stol toza. Hisob: ${score}. Rekord: ${b}`);
      } else if (!st.stock.length && !movable) {
        over = true; const b = U.best('golf', n, false);
        ctx.status(`O'yin tugadi. Stolda ${n} ta karta qoldi (hisob ${n}). Rekord: ${b}` + (n <= 5 ? ' — yaxshi natija!' : ''));
      } else ctx.status(`Stolda: ${n} karta · Dasta: ${st.stock.length}` + (movable ? '' : ' · Yurish yo\'q — dastani bosing'));
    }
    deal();
  },
});
