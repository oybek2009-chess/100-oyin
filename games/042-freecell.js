// Erkin kataklar — FreeCell solitaire
GAMES.register({
  n: 42, id: 'freecell', name: 'Erkin kataklar', cat: 'karta', icon: '🂡', players: '1 kishi',
  desc: 'Barcha kartalar ochiq: 4 ta bo\'sh katak yordamida hammasini uylarga yig\'ing.',
  rules: 'Maqsad: 52 kartani to\'rtta uyga (yuqori o\'ngda) mast bo\'yicha A dan K gacha yig\'ish.\n' +
    'Ustunlarda karta kamayish tartibida va rangi almashib (qizil-qora) qo\'yiladi. Bo\'sh ustunga istalgan karta qo\'yiladi.\n' +
    'Yuqori chapdagi 4 ta erkin katakka bittadan istalgan kartani vaqtincha qo\'yish mumkin.\n' +
    'Bir yo\'la bir nechta kartani ko\'chirish mumkin, lekin soni cheklangan: (bo\'sh kataklar + 1) × 2^(bo\'sh ustunlar).\n' +
    'Boshqaruv: kartani bosib tanlang (u bilan pastdagi kartalar ham tanlanadi), keyin borish joyini bosing.\n' +
    'Tanlangan kartani yana bir bor bosish — avtomatik joyga yuboradi (uy → ustun → bo\'sh katak).\n' +
    'Xavfsiz kartalar uylarga o\'zi chiqadi. "Bekor qilish" — oxirgi yurishni qaytaradi.',
  start(root, ctx) {
    root.append(U.el('style', { text: `
.fc{--cw:min(64px,calc((100vw - 60px)/8 - 5px));display:flex;flex-direction:column;gap:12px;align-items:center}
.fc .pcard,.fc .slot{width:var(--cw);height:calc(var(--cw)*1.4375);font-size:calc(var(--cw)*.26);padding:calc(var(--cw)*.05) calc(var(--cw)*.08);border-radius:calc(var(--cw)*.12);transition:transform .15s}
.fc .pcard span:nth-child(2){font-size:calc(var(--cw)*.42)!important}
.fc .slot{border:2px dashed #3a4170;display:flex;align-items:center;justify-content:center;color:#4a5288;font-size:calc(var(--cw)*.36);cursor:pointer;flex:none}
.fc .slot.cell{border-style:solid;background:#141831}
.fc .g8{display:grid;grid-template-columns:repeat(8,var(--cw));gap:5px;justify-content:center}
.fc .col{display:flex;flex-direction:column;min-height:calc(var(--cw)*3);cursor:pointer}
.fc .pcard.sel{transform:translateY(calc(var(--cw)*-.08));outline:3px solid var(--accent)}
.fc .flash{animation:fcf .3s}
@keyframes fcf{50%{transform:translateX(4px)}}
` }));
    const wrap = U.el('div', { class: 'fc' });
    const topEl = U.el('div', { class: 'g8' }), tabEl = U.el('div', { class: 'g8' });
    root.append(U.el('div', { class: 'row' }, [
      U.el('button', { class: 'btn primary', onclick: deal }, 'Yangi o\'yin'),
      U.el('button', { class: 'btn', onclick: undo }, '↶ Bekor qilish'),
    ]), wrap);
    wrap.append(topEl, tabEl);

    let st, hist, moves, sel, won, secs, timerOn;
    ctx.every(() => { if (timerOn && !won) { secs++; info(); } }, 1000);
    const fmt = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
    const fits = (c, f) => f.length ? (f[f.length - 1].suit === c.suit && c.rank === f[f.length - 1].rank + 1) : c.rank === 1;
    const onTop = (c, t) => U.isRed(t) !== U.isRed(c) && t.rank === c.rank + 1;

    function deal() {
      const d = U.shuffle(U.deck());
      st = { cells: [null, null, null, null], found: [[], [], [], []], tab: [[], [], [], [], [], [], [], []] };
      d.forEach((c, i) => st.tab[i % 8].push(c));
      hist = []; moves = 0; sel = null; won = false; secs = 0; timerOn = false;
      render();
    }
    function undo() { if (!hist.length || won) return; st = JSON.parse(hist.pop()); sel = null; moves++; render(); }
    const freeCells = () => st.cells.filter(c => !c).length;
    const emptyCols = () => st.tab.filter(c => !c.length).length;
    const maxMove = destEmpty => (freeCells() + 1) * Math.pow(2, Math.max(0, emptyCols() - (destEmpty ? 1 : 0)));
    function cardsAt(src) {
      if (src.t === 'c') return st.cells[src.i] ? [st.cells[src.i]] : [];
      if (src.t === 't') return st.tab[src.i].slice(src.idx);
      return [];
    }
    function isSeq(cards) { for (let k = 1; k < cards.length; k++) if (!onTop(cards[k], cards[k - 1])) return false; return cards.length > 0; }
    function legal(src, dest) {
      const cards = cardsAt(src);
      if (!isSeq(cards)) return false;
      if (dest.t === src.t && dest.i === src.i) return false;
      if (dest.t === 'f') return cards.length === 1 && fits(cards[0], st.found[dest.i]);
      if (dest.t === 'c') return cards.length === 1 && !st.cells[dest.i];
      const col = st.tab[dest.i];
      if (cards.length > maxMove(!col.length)) return false;
      return !col.length || onTop(cards[0], col[col.length - 1]);
    }
    function take(src) {
      if (src.t === 'c') { const c = st.cells[src.i]; st.cells[src.i] = null; return [c]; }
      if (src.t === 'f') return [st.found[src.i].pop()];
      return st.tab[src.i].splice(src.idx);
    }
    function put(dest, cards) {
      if (dest.t === 'c') st.cells[dest.i] = cards[0];
      else if (dest.t === 'f') st.found[dest.i].push(cards[0]);
      else st.tab[dest.i].push(...cards);
    }
    function doMove(src, dest) {
      hist.push(JSON.stringify(st)); if (hist.length > 500) hist.shift();
      put(dest, take(src)); moves++; timerOn = true; sel = null;
      autoSafe(); render(); checkWin();
    }
    function safe(c) {
      if (!fits(c, st.found.find(f => f.length && f[0].suit === c.suit) || [])) return false;
      if (c.rank <= 2) return true;
      const reds = U.isRed(c);
      const opp = [0, 1, 2, 3].filter(s => (s === 1 || s === 2) !== reds);
      return opp.every(s => { const f = st.found.find(f => f.length && f[0].suit === s); return f && f.length >= c.rank - 1; });
    }
    function autoSafe() {
      let moved = true;
      while (moved) {
        moved = false;
        const srcs = [];
        st.cells.forEach((c, i) => c && srcs.push({ t: 'c', i }));
        st.tab.forEach((col, i) => col.length && srcs.push({ t: 't', i, idx: col.length - 1 }));
        for (const s of srcs) {
          const c = cardsAt(s)[0];
          if (!safe(c)) continue;
          const fi = st.found.findIndex(f => fits(c, f));
          if (fi < 0) continue;
          put({ t: 'f', i: fi }, take(s)); moved = true; break;
        }
      }
    }
    function autoDest(src) {
      const cards = cardsAt(src);
      if (cards.length === 1) for (let i = 0; i < 4; i++) if (legal(src, { t: 'f', i })) return { t: 'f', i };
      let empty = null;
      for (let i = 0; i < 8; i++) {
        if (!legal(src, { t: 't', i })) continue;
        if (st.tab[i].length) return { t: 't', i };
        if (empty === null && !(src.t === 't' && src.idx === 0)) empty = { t: 't', i };
      }
      if (empty) return empty;
      if (cards.length === 1 && src.t !== 'c') { const ci = st.cells.findIndex(c => !c); if (ci >= 0) return { t: 'c', i: ci }; }
      return null;
    }
    function flash(msg) {
      ctx.status(msg);
      ctx.after(() => info(), 1500);
    }
    function clickCard(src) {
      if (won) return;
      if (sel) {
        if (JSON.stringify(sel) === JSON.stringify(src)) {
          const d = autoDest(src);
          if (d) doMove(src, d); else { sel = null; render(); flash('Bu karta uchun joy yo\'q'); }
          return;
        }
        // clicking a card = clicking its pile as destination
        const dest = src.t === 'c' ? { t: 'c', i: src.i } : { t: 't', i: src.i };
        if (legal(sel, dest)) { doMove(sel, dest); return; }
      }
      const cards = cardsAt(src);
      if (!isSeq(cards)) { sel = null; render(); flash('Bu kartalar ketma-ket emas — tagidagisini tanlang'); return; }
      sel = src; render();
      const n = cards.length;
      if (src.t === 't' && n > 1 && n > maxMove(false)) flash(`Hozir ko\'pi bilan ${maxMove(false)} ta karta ko\'chirish mumkin`);
    }
    function clickPile(dest) {
      if (won || !sel) return;
      if (legal(sel, dest)) doMove(sel, dest);
      else { const n = cardsAt(sel).length; sel = null; render(); flash(n > 1 && dest.t === 't' ? `Bu yerga ${n} ta karta sig\'maydi yoki mos emas` : 'Bu yurish mumkin emas'); }
    }
    function checkWin() {
      if (st.found.every(f => f.length === 13)) {
        won = true;
        const b = U.best('freecell', moves, false);
        ctx.status(`Siz yutdingiz! 🎉 ${moves} yurish, ${fmt(secs)}. Eng yaxshi: ${b} yurish`);
      }
    }
    function info() { if (!won) ctx.status(`Yurishlar: ${moves} · Vaqt: ${fmt(secs)} · Bir yo\'la: ${maxMove(false)} ta karta`); }
    const same = (a, b) => a && b && JSON.stringify(a) === JSON.stringify(b);
    function render() {
      topEl.innerHTML = ''; tabEl.innerHTML = '';
      st.cells.forEach((c, i) => {
        const src = { t: 'c', i };
        topEl.append(c ? U.cardEl(c, true, { class: 'pcard' + (U.isRed(c) ? ' red' : '') + (same(sel, src) ? ' sel' : ''), onclick: () => clickCard(src) })
          : U.el('div', { class: 'slot cell', onclick: () => clickPile(src) }, ''));
      });
      st.found.forEach((f, i) => {
        const dest = { t: 'f', i };
        topEl.append(f.length ? U.cardEl(f[f.length - 1], true, { onclick: () => clickPile(dest) }) : U.el('div', { class: 'slot', onclick: () => clickPile(dest) }, 'A'));
      });
      st.tab.forEach((col, i) => {
        const ce = U.el('div', { class: 'col' });
        ce.addEventListener('click', e => { if (e.target === ce) clickPile({ t: 't', i }); });
        if (!col.length) ce.append(U.el('div', { class: 'slot', onclick: () => clickPile({ t: 't', i }) }));
        const selIdx = sel && sel.t === 't' && sel.i === i ? sel.idx : 99;
        const ov = col.length > 12 ? -1.16 : -1.08;
        col.forEach((c, idx) => {
          ce.append(U.cardEl(c, true, {
            class: 'pcard' + (U.isRed(c) ? ' red' : '') + (idx >= selIdx ? ' sel' : ''),
            style: idx ? `margin-top:calc(var(--cw)*${ov})` : null,
            onclick: e => { e.stopPropagation(); clickCard({ t: 't', i, idx }); },
          }));
        });
        tabEl.append(ce);
      });
      if (!won) info();
    }
    deal();
  },
});
